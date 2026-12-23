@props(['item', 'slug', 'filters' => []])
<article>
    <x-cover :slug="$slug" :item="$item" />
    <h2><a href="{{ route('store', ['view' => 'detail', 'book' => $slug] + $filters) }}">{{ $item['title'] }}</a></h2>
    <p>{{ $item['author'] }} <span class="category">{{ $item['category'] }}</span></p>
    <p class="price"><strong>{{ number_format($item['price'], 0, ',', '.') }} ₫</strong></p>
    @if ($item['stock'] > 0)
        <x-cart-form :slug="$slug">
            <button name="operation" value="add" aria-label="Thêm {{ $item['title'] }} vào giỏ">Thêm vào giỏ</button>
        </x-cart-form>
    @else
        <p>Hết hàng</p>
    @endif
</article>
