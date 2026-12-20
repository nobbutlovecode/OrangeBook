<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="OrangeBook, cửa hàng sách minh họa bằng Laravel và Livewire.">
    <title>OrangeBook — Dành một trang cho mình</title>
    <link rel="stylesheet" href="{{ asset('store.css') }}">
    @livewireStyles
</head>
<body>
    {{ $slot }}
    @livewireScripts
</body>
</html>
