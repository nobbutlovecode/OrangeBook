@props(['slug'])
<form method="post" action="{{ route('store.cart', ['slug' => $slug]) }}">
    @csrf
    {{ $slot }}
</form>
