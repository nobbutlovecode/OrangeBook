<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\View\View;

class StoreController extends Controller
{
    public function show(Request $request): View
    {
        $view = $request->string('view', 'home')->toString();
        abort_unless(in_array($view, ['home', 'catalog', 'detail', 'cart', 'checkout', 'confirmation', 'help'], true), 404);

        $all = config('books');
        $book = $request->string('book')->toString();
        $selected = $all[$book] ?? null;
        abort_if($view === 'detail' && $selected === null, 404);
        $q = Str::limit($request->string('q')->trim()->toString(), 150, '');
        $category = $request->string('category')->toString();
        $sort = $request->string('sort')->toString();
        $categories = array_values(array_unique(array_column($all, 'category')));
        $normalized = Str::lower(Str::ascii($q));
        $books = array_filter($all, fn ($item) => ($category === '' || $item['category'] === $category)
            && ($normalized === '' || str_contains(Str::lower(Str::ascii($item['title'].' '.$item['author'])), $normalized)));

        if (in_array($sort, ['price_up', 'price_down'], true)) {
            uasort($books, fn ($a, $b) => ($sort === 'price_up' ? 1 : -1) * ($a['price'] <=> $b['price']));
        }

        $lines = $this->lines($request);

        return view('store', [
            'view' => $view,
            'book' => $book,
            'q' => $q,
            'category' => $category,
            'sort' => $sort,
            'books' => $books,
            'categories' => $categories,
            'featured' => array_slice($all, 0, 4, true),
            'selected' => $selected,
            'lines' => $lines,
            'cartCount' => array_sum(array_column($lines, 'qty')),
            'total' => $this->total($lines),
            'receipt' => $request->session()->get('last_order'),
        ]);
    }

    public function change(Request $request, string $slug): RedirectResponse
    {
        $books = config('books');
        $action = $request->input('operation');
        abort_unless(isset($books[$slug]) && in_array($action, ['add', 'subtract', 'remove'], true), 422);

        $cart = $request->session()->get('cart', []);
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

            $request->session()->put('cart', $cart);
            if ($action === 'add') {
                $notice = 'Đã thêm sách vào giỏ.';
            }
        }

        $redirect = redirect()->route('store', ['view' => 'cart'], 303);

        return $notice === null ? $redirect : $redirect->with('notice', $notice);
    }

    public function checkout(Request $request): RedirectResponse
    {
        $lines = $this->lines($request);
        if ($lines === []) {
            return redirect()->route('store', ['view' => 'cart'], 303);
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
        $request->session()->forget('cart');

        return redirect()->route('store', ['view' => 'confirmation'], 303);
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
