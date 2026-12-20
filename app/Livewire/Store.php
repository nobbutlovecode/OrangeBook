<?php

namespace App\Livewire;

use Illuminate\Support\Str;
use Livewire\Attributes\Locked;
use Livewire\Attributes\Url;
use Livewire\Component;

class Store extends Component
{
    #[Url]
    public string $q = '';

    #[Url]
    public string $category = '';

    #[Url]
    public string $sort = '';

    #[Url]
    public string $view = 'home';

    #[Url]
    public string $book = '';

    public string $name = '';

    public string $phone = '';

    public string $address = '';

    #[Locked]
    public ?string $orderCode = null;

    #[Locked]
    public int $orderTotal = 0;

    public function show(string $view, string $book = ''): void
    {
        abort_unless(in_array($view, ['home', 'catalog', 'detail', 'cart', 'checkout', 'help'], true), 404);
        abort_if($view === 'detail' && ! isset(config('books')[$book]), 404);
        $this->resetValidation();
        $this->view = $view;
        $this->book = $view === 'detail' ? $book : '';
    }

    public function updatedQ(): void
    {
        $this->view = 'catalog';
        $this->book = '';
    }

    public function resetFilters(): void
    {
        $this->reset('q', 'category', 'sort');
    }

    public function change(string $slug, int $delta): void
    {
        $books = config('books');
        abort_unless(isset($books[$slug]) && in_array($delta, [-1, 1], true), 422);
        $cart = session('cart', []);
        $quantity = ($cart[$slug] ?? 0) + $delta;
        if ($quantity > $books[$slug]['stock']) {
            session()->flash('notice', 'Số lượng đã đạt giới hạn tồn kho minh họa.');

            return;
        }
        if ($quantity > 0) {
            $cart[$slug] = $quantity;
        } else {
            unset($cart[$slug]);
        }
        session(['cart' => $cart]);
        if ($delta > 0) {
            session()->flash('notice', 'Đã thêm sách vào giỏ.');
        }
    }

    public function remove(string $slug): void
    {
        $cart = session('cart', []);
        unset($cart[$slug]);
        session(['cart' => $cart]);
    }

    public function checkout(): void
    {
        $lines = $this->lines();
        if (empty($lines)) {
            $this->show('cart');

            return;
        }
        $data = $this->only(['name', 'phone', 'address']);
        foreach ($data as $field => $value) {
            $this->{$field} = trim($value);
        }
        $this->validate([
            'name' => 'required|string|min:2|max:100',
            'phone' => ['required', 'regex:/^0\d{9}$/'],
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

        // Demo only: do not keep the submitted contact or address.
        $this->orderCode = 'OB-'.Str::upper(Str::random(8));
        $this->orderTotal = $this->total($lines);
        session(['last_order' => ['code' => $this->orderCode, 'total' => $this->orderTotal]]);
        session()->forget('cart');
        $this->reset('name', 'phone', 'address', 'book');
        $this->view = 'confirmation';
    }

    private function lines(): array
    {
        $books = config('books');
        $lines = [];
        foreach (session('cart', []) as $slug => $qty) {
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

    public function render()
    {
        $all = config('books');
        $books = $all;
        $categories = array_values(array_unique(array_column($books, 'category')));
        $normalized = Str::lower(Str::ascii(trim($this->q)));
        if ($this->view === 'catalog') {
            $books = array_filter($books, fn ($item) => ($this->category === '' || $item['category'] === $this->category)
                && ($normalized === '' || str_contains(Str::lower(Str::ascii($item['title'].' '.$item['author'])), $normalized)));
            if ($this->sort === 'price_up' || $this->sort === 'price_down') {
                uasort($books, fn ($a, $b) => ($this->sort === 'price_up' ? 1 : -1) * ($a['price'] <=> $b['price']));
            }
        }

        $lines = $this->lines();

        return view('livewire.store', [
            'books' => $books,
            'categories' => $categories,
            'featured' => array_slice($all, 0, 4, true),
            'selected' => $all[$this->book] ?? null,
            'lines' => $lines,
            'cartCount' => array_sum(array_column($lines, 'qty')),
            'total' => $this->total($lines),
            'receipt' => session('last_order'),
        ]);
    }
}
