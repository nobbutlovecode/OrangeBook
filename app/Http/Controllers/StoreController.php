<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\View\View;

class StoreController extends Controller
{
    public function show(Request $request): View|RedirectResponse
    {
        $view = $request->string('view', 'home')->toString();
        abort_unless(in_array($view, ['home', 'catalog', 'detail', 'cart', 'checkout', 'confirmation', 'help'], true), 404);

        if ($view === 'cart') {
            $this->adjustStock($request);
        } elseif ($view === 'checkout' && $this->adjustStock($request)) {
            return redirect()->route('store', ['view' => 'cart']);
        }

        $all = config('books');
        $book = $request->string('book')->toString();
        $selected = $all[$book] ?? null;
        abort_if($view === 'detail' && $selected === null, 404);
        $q = Str::limit($request->string('q')->trim()->toString(), 150, '');
        $category = $request->string('category')->toString();
        $sort = $request->string('sort')->toString();
        $categories = array_values(array_unique(array_column($all, 'category')));
        $books = $view === 'catalog' ? $this->catalog($all, $q, $category, $sort) : [];

        $perPage = 20;
        $resultCount = count($books);
        $lastPage = max(1, (int) ceil($resultCount / $perPage));
        $requestedPage = max(1, $request->integer('page', 1));
        $page = $view === 'catalog' ? min($requestedPage, $lastPage) : $requestedPage;
        $filters = array_filter(compact('q', 'category', 'sort'), fn (string $value): bool => $value !== '');
        if ($page > 1) {
            $filters['page'] = $page;
        }

        $lines = $this->lines($request);

        return view('store', [
            'view' => $view,
            'book' => $book,
            'q' => $q,
            'category' => $category,
            'sort' => $sort,
            'filters' => $filters,
            'resultCount' => $resultCount,
            'page' => $page,
            'lastPage' => $lastPage,
            'pageAdjusted' => $requestedPage > $lastPage,
            'books' => $view === 'catalog' ? array_slice($books, ($page - 1) * $perPage, $perPage, true) : [],
            'categories' => $categories,
            'featured' => array_slice($all, 0, 4, true),
            'selected' => $selected,
            'lines' => $lines,
            'cartVersion' => $this->cartVersion($request, $lines),
            'cartCount' => array_sum(array_column($lines, 'qty')),
            'total' => $this->total($lines),
            'receipt' => $request->session()->get('last_order'),
        ]);
    }

    public function change(Request $request, string $slug): RedirectResponse
    {
        $books = config('books');
        if ($this->adjustStock($request)) {
            return $this->reviewCart();
        }

        $action = $request->input('operation');
        abort_unless(isset($books[$slug]) && in_array($action, ['add', 'subtract', 'remove'], true), 422);

        $cart = $request->session()->get('cart', []);
        // Catalog adds are independent of the quantities shown on the cart page.
        if (($action !== 'add' || $request->has('cart_version'))
            && $request->input('cart_version') !== $this->cartVersion($request, $this->lines($request))) {
            return $this->reviewCart();
        }

        $qty = match ($action) {
            'add' => ($cart[$slug] ?? 0) + 1,
            'subtract' => ($cart[$slug] ?? 0) - 1,
            'remove' => 0,
        };

        $notice = null;
        if ($qty > $books[$slug]['stock']) {
            $notice = 'Số lượng đã đạt giới hạn tồn kho minh họa.';
        } else {
            if ($qty > 0) {
                $cart[$slug] = $qty;
            } else {
                unset($cart[$slug]);
            }

            $request->session()->forget('stock_changes');
            $request->session()->put('cart', $cart);
            $request->session()->put('cart_revision', Str::random(24));
            if ($action === 'add') {
                $notice = 'Đã thêm sách vào giỏ.';
            }
        }

        $redirect = redirect()->route('store', ['view' => 'cart'], 303);

        return $notice === null ? $redirect : $redirect->with('notice', $notice);
    }

    public function checkout(Request $request): RedirectResponse
    {
        if ($this->adjustStock($request)) {
            return $this->reviewCart();
        }

        $lines = $this->lines($request);
        if ($lines === []) {
            return redirect()->route('store', ['view' => 'cart'], 303);
        }

        if ($request->input('cart_version') !== $this->cartVersion($request, $lines)) {
            return $this->reviewCart();
        }

        $validator = Validator::make($request->only(['name', 'phone', 'address']), [
            'name' => 'required|string|min:2|max:100',
            'phone' => ['required', 'string', 'regex:/^0[0-9]{9}$/D'],
            'address' => 'required|string|min:8|max:240',
        ], [
            'name.required' => 'Vui lòng nhập tên minh họa.',
            'name.min' => 'Tên cần ít nhất 2 ký tự.',
            'name.max' => 'Tên không quá 100 ký tự.',
            'phone.required' => 'Vui lòng nhập số điện thoại minh họa.',
            'phone.regex' => 'Nhập 10 chữ số, bắt đầu bằng 0.',
            'address.required' => 'Vui lòng nhập địa chỉ minh họa.',
            'address.min' => 'Địa chỉ cần ít nhất 8 ký tự.',
            'address.max' => 'Địa chỉ không quá 240 ký tự.',
        ]);

        if ($validator->fails()) {
            // Flash only generic errors; do not retain the contact fields.
            return redirect()->route('store', ['view' => 'checkout'], 303)->withErrors($validator);
        }

        $request->session()->put('last_order', [
            'code' => 'OB-'.Str::upper(Str::random(8)),
            'total' => $this->total($lines),
        ]);
        $request->session()->forget(['cart', 'cart_revision', 'stock_changes']);

        return redirect()->route('store', ['view' => 'confirmation'], 303);
    }

    private function adjustStock(Request $request): bool
    {
        $session = $request->session();
        $cart = $session->get('cart', []);
        $books = config('books');
        $changes = $session->get('stock_changes', []);
        $adjusted = false;

        foreach ($cart as $slug => $qty) {
            $book = $books[$slug] ?? null;
            $stock = $book['stock'] ?? 0;
            if ($qty <= $stock) {
                continue;
            }

            $adjusted = true;
            $original = $changes[$slug]['original'] ?? $qty;
            if ($stock > 0) {
                $cart[$slug] = $stock;
                $message = "{$book['title']} — Đã giảm từ $original xuống $stock bản do tồn kho thay đổi.";
            } else {
                unset($cart[$slug]);
                $message = $book
                    ? "{$book['title']} đã hết hàng khi cập nhật giỏ. Đã bỏ $original bản khỏi giỏ."
                    : "Đã bỏ $original bản ($slug) vì sách không còn trong danh mục khi cập nhật giỏ.";
            }

            $changes[$slug] = ['original' => $original, 'message' => $message];
        }

        if (! $adjusted) {
            return false;
        }

        $session->put('cart', $cart);
        $session->put('cart_revision', Str::random(24));
        // A redirect or a refresh in another tab must not consume the explanation.
        $session->put('stock_changes', $changes);

        return true;
    }

    private function cartVersion(Request $request, array $lines): string
    {
        return hash('sha256', serialize([$request->session()->get('cart_revision'), $lines]));
    }

    private function reviewCart(): RedirectResponse
    {
        return redirect()->route('store', ['view' => 'cart'], 303)
            ->with('notice', 'Giỏ sách đã thay đổi. Thao tác chưa được thực hiện. Vui lòng kiểm tra lại giỏ sách.');
    }

    private function catalog(array $books, string $query, string $category, string $sort): array
    {
        $terms = array_unique(preg_split('/[^a-z0-9]+/', Str::lower(Str::ascii($query)), -1, PREG_SPLIT_NO_EMPTY));

        $books = array_filter($books, function (array $book) use ($query, $terms, $category): bool {
            if ($category !== '' && $book['category'] !== $category) {
                return false;
            }

            if ($query === '' || $terms === []) {
                return $query === '';
            }

            $haystack = Str::lower(Str::ascii($book['title'].' '.$book['author']));

            return array_all($terms, fn (string $term): bool => str_contains($haystack, $term));
        });

        $direction = match ($sort) {
            'price_up' => 1,
            'price_down' => -1,
            default => 0,
        };
        if ($direction !== 0) {
            uasort($books, fn (array $a, array $b): int => $direction * ($a['price'] <=> $b['price']));
        }

        return $books;
    }

    private function lines(Request $request): array
    {
        $books = config('books');
        $lines = [];
        foreach ($request->session()->get('cart', []) as $slug => $qty) {
            if (isset($books[$slug]) && $qty > 0) {
                $lines[$slug] = $books[$slug] + ['qty' => $qty];
            }
        }

        return $lines;
    }

    private function total(array $lines): int
    {
        return array_sum(array_map(fn ($line) => $line['price'] * $line['qty'], $lines));
    }
}
