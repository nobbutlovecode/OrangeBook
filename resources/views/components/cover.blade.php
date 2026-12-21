@props(['slug', 'item'])
<div class="art" aria-hidden="true">
    <div class="book {{ $slug }}">{{ $item['title'] }}<small>{{ $item['author'] }}</small></div>
</div>
