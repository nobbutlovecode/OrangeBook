@props(['item', 'slug'])
<article {{ $attributes->class('card') }}>
    <button type="button" class="cover-button" wire:click="show('detail', '{{ $slug }}')" aria-label="Xem {{ $item['title'] }}">
        <x-cover :item="$item" />
    </button>
    <p class="eyebrow">{{ $item['category'] }}</p>
    <h3><button type="button" wire:click="show('detail', '{{ $slug }}')">{{ $item['title'] }}</button></h3>
    <p class="muted">{{ $item['author'] }}</p>
    <div class="card-bottom">
        <strong>{{ number_format($item['price'], 0, ',', '.') }} ₫</strong>
        <button type="button" class="icon-button" wire:click="change('{{ $slug }}', 1)" wire:loading.attr="disabled" aria-label="Thêm {{ $item['title'] }} vào giỏ">+</button>
    </div>
</article>
