<x-layouts.app title="Phiên đang bận · OrangeBook">
    <main>
        <h1>Thao tác khác đang được xử lý</h1>
        <p>Vui lòng đợi vài giây rồi kiểm tra giỏ sách và đơn gần nhất trước khi gửi lại.</p>
        <p><a href="{{ route('store', ['view' => 'cart']) }}">Kiểm tra giỏ sách</a> ·
            <a href="{{ route('store', ['view' => 'confirmation']) }}">Xem đơn gần nhất</a></p>
    </main>
</x-layouts.app>
