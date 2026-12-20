<x-layouts.app>
    <header>
        <p><a href="{{ route('store') }}">OrangeBook</a></p>
        <nav aria-label="Điều hướng chính">
            <a href="{{ route('store', ['view' => 'catalog']) }}">Danh mục</a> ·
            <a href="{{ route('store', ['view' => 'help']) }}">Trợ giúp</a> ·
            <a href="{{ route('store', ['view' => 'cart']) }}">Giỏ sách ({{ $cartCount }})</a>
        </nav>
    </header>
    <hr>
    <main>
        @if (session('notice'))
            <p role="status">{{ session('notice') }}</p>
        @endif
        @if ($view !== 'catalog')
            <form method="get" action="{{ route('store') }}">
                <input type="hidden" name="view" value="catalog">
                <p><label>Tìm sách <input type="search" name="q" maxlength="150"></label>
                <button type="submit">Tìm sách</button></p>
            </form>
        @endif

        @switch($view)
            @case('home')
                <h1>Dành một trang cho mình</h1>
                <p>Chọn một cuốn cho ngày rảnh, một câu chuyện cho cuối tuần.</p>
                <p><a href="{{ route('store', ['view' => 'catalog']) }}">Khám phá tủ sách</a></p>
                <section aria-label="Sách gợi ý">
                    @foreach ($featured as $slug => $item)
                        <x-card :item="$item" :slug="$slug" />
                    @endforeach
                </section>
                @break

            @case('catalog')
                <h1>Danh mục sách</h1>
                <form method="get" action="{{ route('store') }}">
                    <input type="hidden" name="view" value="catalog">
                    <p><label>Tìm sách <input type="search" name="q" maxlength="150" value="{{ $q }}"></label></p>
                    <p><label>Thể loại
                        <select name="category">
                            <option value="">Tất cả</option>
                            @foreach ($categories as $option)
                                <option value="{{ $option }}" @selected($category === $option)>{{ $option }}</option>
                            @endforeach
                        </select>
                    </label></p>
                    <p><label>Sắp xếp
                        <select name="sort">
                            <option value="">Mặc định</option>
                            <option value="price_up" @selected($sort === 'price_up')>Giá tăng dần</option>
                            <option value="price_down" @selected($sort === 'price_down')>Giá giảm dần</option>
                        </select>
                    </label></p>
                    <button type="submit">Áp dụng</button>
                    <a href="{{ route('store', ['view' => 'catalog']) }}">Xóa bộ lọc</a>
                </form>
                <p role="status">{{ count($books) }} kết quả</p>
                @forelse ($books as $slug => $item)
                    <x-card :item="$item" :slug="$slug" />
                @empty
                    <p>Không tìm thấy sách.</p>
                @endforelse
                @break

            @case('detail')
                <article>
                    <h1>{{ $selected['title'] }}</h1>
                    <p>Tác giả: {{ $selected['author'] }} · {{ $selected['category'] }}</p>
                    <p>{{ $selected['description'] }}</p>
                    <p>{{ number_format($selected['price'], 0, ',', '.') }} ₫</p>
                    <p>Còn {{ $selected['stock'] }} bản (minh họa)</p>
                    <x-cart-form :slug="$book">
                        <button name="operation" value="add">Thêm vào giỏ</button>
                    </x-cart-form>
                </article>
                @break

            @case('cart')
                <h1>Giỏ sách</h1>
                @forelse ($lines as $slug => $line)
                    <article>
                        <h2>{{ $line['title'] }}</h2>
                        <p>{{ number_format($line['price'], 0, ',', '.') }} ₫ / cuốn · Số lượng: {{ $line['qty'] }}</p>
                        <x-cart-form :slug="$slug">
                            <button name="operation" value="subtract" aria-label="Giảm {{ $line['title'] }}">Giảm</button>
                            <button name="operation" value="add" aria-label="Tăng {{ $line['title'] }}">Tăng</button>
                            <button name="operation" value="remove" aria-label="Xóa {{ $line['title'] }}">Xóa</button>
                        </x-cart-form>
                    </article>
                @empty
                    <p>Giỏ sách đang trống.</p>
                    <p><a href="{{ route('store', ['view' => 'catalog']) }}">Chọn sách</a></p>
                @endforelse
                @if ($lines)
                    <p>Tạm tính: {{ number_format($total, 0, ',', '.') }} ₫</p>
                    <p><a href="{{ route('store', ['view' => 'checkout']) }}">Tiếp tục đặt hàng</a></p>
                @endif
                @break

            @case('checkout')
                <h1>Đặt hàng thử</h1>
                @if ($lines)
                    <p>Chỉ nhập thông tin giả. Không giao hàng hay thu tiền.</p>
                    @if ($errors->any())
                        <ul role="alert">
                            @foreach ($errors->all() as $error)
                                <li>{{ $error }}</li>
                            @endforeach
                        </ul>
                    @endif
                    <form method="post" action="{{ route('store.checkout') }}" autocomplete="off">
                        @csrf
                        <p><label>Tên người nhận <input name="name" maxlength="100" required></label></p>
                        <p><label>Số điện thoại <input name="phone" type="tel" maxlength="10" required></label></p>
                        <p><label>Địa chỉ <textarea name="address" maxlength="240" required></textarea></label></p>
                        <p>Thanh toán khi nhận hàng (mô phỏng).</p>
                        <p>Tổng: {{ number_format($total, 0, ',', '.') }} ₫</p>
                        <button type="submit">Tạo đơn minh họa</button>
                    </form>
                @else
                    <p>Giỏ sách đang trống.</p>
                @endif
                @break

            @case('confirmation')
                @if ($receipt)
                    <h1>Đã tạo đơn minh họa</h1>
                    <p>Mã đơn: <strong>{{ $receipt['code'] }}</strong></p>
                    <p>Tổng: {{ number_format($receipt['total'], 0, ',', '.') }} ₫</p>
                @else
                    <h1>Không có đơn trong phiên này</h1>
                @endif
                @break

            @case('help')
                <h1>Trợ giúp</h1>
                <p>Đây là đồ án minh họa, không bán sách thật. Tên sách và tác giả là dữ liệu giả.</p>
                <p>Ứng dụng không lưu thông tin liên hệ. Giỏ và mã đơn mẫu được giữ trong phiên hiện tại.</p>
                @break
        @endswitch
    </main>
    <hr>
    <footer><p>OrangeBook · Đồ án minh họa</p></footer>
</x-layouts.app>
