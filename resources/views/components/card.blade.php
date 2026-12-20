@props(['item', 'slug'])
<article>
    <h2><a href="{{ route('store', ['view' => 'detail', 'book' => $slug]) }}">{{ $item['title'] }}</a></h2>
    <p>{{ $item['author'] }} · {{ $item['category'] }} · {{ number_format($item['price'], 0, ',', '.') }} ₫</p>
    <x-cart-form :slug="$slug">
        <button name="operation" value="add" aria-label="Thêm {{ $item['title'] }} vào giỏ">Thêm vào giỏ</button>
    </x-cart-form>
</article>
