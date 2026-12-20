<x-layouts.app title="OrangeBook: lỗi">
    <main>
        <h1>Không thể mở trang ({{ $exception->getStatusCode() }})</h1>
        <p><a href="{{ route('store') }}">Về trang chủ</a></p>
    </main>
</x-layouts.app>
