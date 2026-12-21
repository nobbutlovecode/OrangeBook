<!doctype html>
<html lang="vi">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title ?? 'OrangeBook' }}</title>
    <link rel="stylesheet" href="/store.css?v={{ hash_file('xxh3', resource_path('store.css')) }}">
</head>
<body>
    {{ $slot }}
</body>
</html>
