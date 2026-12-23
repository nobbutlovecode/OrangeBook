<x-layouts.app>
    <x-slot:title>{{ match ($view) {
        'catalog' => 'Danh mục sách',
        'detail' => $selected['title'],
        'cart' => 'Giỏ sách',
        'checkout' => 'Đặt hàng thử',
        'confirmation' => 'Xác nhận đơn mẫu',
        'help' => 'Trợ giúp',
        default => 'Trang chủ',
    } }} · OrangeBook</x-slot:title>
    <header>
        <a href="#main">Đến nội dung chính</a>
        <p><a href="{{ route('store') }}" @if ($view === 'home') aria-current="page" @endif>OrangeBook</a>@if ($view === 'home') <span class="sr">(trang hiện tại)</span> @endif</p>
        <nav aria-label="Điều hướng chính">
            <a href="{{ route('store', ['view' => 'catalog']) }}" @if ($view === 'catalog') aria-current="page" @endif>Danh mục</a>@if ($view === 'catalog') <span class="sr">(trang hiện tại)</span> @endif
            <a href="{{ route('store', ['view' => 'help']) }}" @if ($view === 'help') aria-current="page" @endif>Trợ giúp</a>@if ($view === 'help') <span class="sr">(trang hiện tại)</span> @endif
            <a href="{{ route('store', ['view' => 'cart']) }}" @if ($view === 'cart') aria-current="page" @endif>Giỏ sách ({{ $cartCount }})</a>@if ($view === 'cart') <span class="sr">(trang hiện tại)</span> @endif
        </nav>
    </header>
    <hr>
    <main class="page-{{ $view }}" id="main" tabindex="-1">
        @if (session('notice'))
            <p role="status">{{ session('notice') }}</p>
        @endif
        @if ($view !== 'catalog')
            <form class="lookup" method="get" action="{{ route('store') }}">
                <input type="hidden" name="view" value="catalog">
                <p><label><span class="sr">Tìm sách</span> <input placeholder="Tên sách hoặc tác giả" type="search" name="q" maxlength="150"></label>
                <button type="submit">Tìm sách</button></p>
            </form>
        @endif

        @switch($view)
            @case('home')
                <div class="hero">
                    <div class="landscape" aria-hidden="true"><span></span></div>
                <h1>Dành một trang cho mình</h1>
                <p>Chọn một cuốn cho ngày rảnh, một câu chuyện cho cuối tuần.</p>
                <p><a href="{{ route('store', ['view' => 'catalog']) }}">Khám phá tủ sách</a></p>
                </div>
                <h2 class="section-title">Sách gợi ý</h2>
                <section class="shelf" aria-label="Sách gợi ý">
                    @foreach ($featured as $slug => $item)
                        <x-card :item="$item" :slug="$slug" />
                    @endforeach
                </section>
                @break

            @case('catalog')
                <h1>Danh mục sách</h1>
                <form method="get" action="{{ route('store') }}">
                    <input type="hidden" name="view" value="catalog">
                    <p><label>Tìm theo tên sách hoặc tác giả <input type="search" name="q" maxlength="150" value="{{ $q }}" aria-describedby="search-help"></label></p>
                    <p id="search-help">Có thể gõ từ khóa không dấu, theo bất kỳ thứ tự nào.</p>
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
                <p role="status">
                    {{ $resultCount }} kết quả
                    @if ($q !== '') cho “@foreach (mb_str_split($q, 16) as $part){{ $part }}{!! $loop->last ? '' : '<wbr>' !!}@endforeach” @endif
                    @if ($category !== '') trong thể loại {{ $category }} @endif
                    @if ($sort === 'price_up') — Giá tăng dần
                    @elseif ($sort === 'price_down') — Giá giảm dần
                    @endif
                </p>
                @if ($pageAdjusted)
                    <p>Trang yêu cầu vượt phạm vi. Đang hiển thị trang {{ $page }}.</p>
                @endif
                @if ($lastPage > 1)
                    <nav aria-label="Phân trang sách">
                        @if ($page > 1)
                            <a rel="prev" href="{{ route('store', ['view' => 'catalog', 'page' => $page - 1] + $filters) }}">Trang trước</a>
                        @endif
                        <span aria-current="page">Trang {{ $page }} / {{ $lastPage }}</span>
                        @if ($page < $lastPage)
                            <a rel="next" href="{{ route('store', ['view' => 'catalog', 'page' => $page + 1] + $filters) }}">Trang sau</a>
                        @endif
                    </nav>
                @endif
                <div class="shelf">
                @forelse ($books as $slug => $item)
                    <x-card :filters="$filters" :item="$item" :slug="$slug" />
                @empty
                    <p>Không tìm thấy sách. {{ $q !== '' ? 'Thử dùng ít từ khóa hơn.' : 'Thử chọn thể loại khác.' }}</p>
                    @if ($category !== '' && $q !== '')
                        <p><a href="{{ route('store', ['view' => 'catalog', 'q' => $q, 'sort' => $sort]) }}">Tìm trong mọi thể loại</a></p>
                    @endif
                @endforelse
                </div>
                @break

            @case('detail')
                <p><a href="{{ route('store', ['view' => 'catalog'] + $filters) }}">{{ $filters ? 'Quay lại kết quả tìm kiếm' : 'Xem danh mục' }}</a></p>
                <article class="detail">
                    <x-cover :slug="$book" :item="$selected" />
                    <h1>{{ $selected['title'] }}</h1>
                    <p>Tác giả: {{ $selected['author'] }} <span class="category">{{ $selected['category'] }}</span></p>
                    <p>{{ $selected['description'] }}</p>
                    <p>{{ number_format($selected['price'], 0, ',', '.') }} ₫</p>
                    @if ($selected['stock'] > 0)
                        <p>Còn {{ $selected['stock'] }} bản (minh họa)</p>
                        <x-cart-form :slug="$book">
                            <button name="operation" value="add">Thêm vào giỏ</button>
                        </x-cart-form>
                    @else
                        <p>Hết hàng</p>
                    @endif
                </article>
                @break

            @case('cart')
                <h1>Giỏ sách</h1>
                @if (session('stock_changes'))
                    <div role="alert">
                        <p>{{ $lines ? 'Giỏ đã cập nhật theo tồn kho. Hãy kiểm tra lại số lượng và giá trước khi đặt hàng.' : 'Không còn sách nào trong giỏ có thể đặt.' }}</p>
                        <ul>
                            @foreach (session('stock_changes') as $change)
                                <li>{{ $change['message'] ?? $change }}</li>
                            @endforeach
                        </ul>
                    </div>
                @endif
                @forelse ($lines as $slug => $line)
                    <article>
                        <h2>{{ $line['title'] }}</h2>
                        <p>{{ number_format($line['price'], 0, ',', '.') }} ₫ / cuốn <span class="qty">Số lượng: {{ $line['qty'] }}</span></p>
                        <x-cart-form :slug="$slug">
                            <input type="hidden" name="cart_version" value="{{ $cartVersion }}">
                            @if ($line['qty'] > 1)
                                <button name="operation" value="subtract" aria-label="Giảm {{ $line['title'] }}">Giảm</button>
                            @endif
                            <button name="operation" value="add" aria-label="Tăng {{ $line['title'] }}" @disabled($line['qty'] >= $line['stock'])>Tăng</button>
                            @if ($line['qty'] >= $line['stock'])
                                <span>Đã đạt giới hạn tồn kho.</span>
                            @endif
                            <button name="operation" value="remove" aria-label="Xóa {{ $line['title'] }}">Xóa</button>
                        </x-cart-form>
                    </article>
                @empty
                    <p>Giỏ sách đang trống.</p>
                    @if ($receipt)
                        <p>Nếu bạn vừa gửi đơn, hãy <a href="{{ route('store', ['view' => 'confirmation']) }}">xem đơn gần nhất</a> trước khi đặt lại.</p>
                    @endif
                    <p><a class="action" href="{{ route('store', ['view' => 'catalog']) }}">Chọn sách</a></p>
                @endforelse
                @if ($lines)
                    <p class="total">Tạm tính: {{ number_format($total, 0, ',', '.') }} ₫</p>
                    <p><a href="{{ route('store', ['view' => 'checkout']) }}">Tiếp tục đặt hàng</a></p>
                    <p><a href="{{ route('store', ['view' => 'catalog']) }}">Tiếp tục chọn sách</a></p>
                @endif
                @break

            @case('checkout')
                <h1>Đặt hàng thử</h1>
                @if ($lines)
                    <p>Chỉ nhập thông tin giả. Không giao hàng hay thu tiền.</p>
                    @if ($errors->any())
                        <div role="alert" aria-labelledby="checkout-errors" tabindex="-1" autofocus>
                            <h2 id="checkout-errors">Có {{ count($errors->keys()) }} trường cần sửa</h2>
                            <p>Vì thông tin không được lưu, hãy nhập lại cả ba trường.</p>
                            <ul>
                                @foreach ($errors->keys() as $field)
                                    <li><a href="#{{ $field }}">{{ match ($field) {
                                        'name' => 'Tên người nhận',
                                        'phone' => 'Số điện thoại',
                                        'address' => 'Địa chỉ',
                                        default => 'Thông tin đặt hàng',
                                    } }} – {{ $errors->first($field) }}</a></li>
                                @endforeach
                            </ul>
                        </div>
                    @endif
                    <form method="post" action="{{ route('store.checkout') }}" autocomplete="off">
                        @csrf
                        <input type="hidden" name="cart_version" value="{{ $cartVersion }}">
                        <p>
                            <label for="name">Tên người nhận</label>
                            <input maxlength="100" id="name" name="name" required
                                aria-describedby="name-help" @error('name') aria-invalid="true" @enderror>
                            <span id="name-help">@error('name')<strong>{{ $message }}</strong>@else 2–100 ký tự. @enderror</span>
                        </p>
                        <p>
                            <label for="phone">Số điện thoại</label>
                            <input type="tel" inputmode="numeric" maxlength="10" id="phone" name="phone" required
                                aria-describedby="phone-help" @error('phone') aria-invalid="true" @enderror>
                            <span id="phone-help">@error('phone')<strong>{{ $message }}</strong>@else 10 chữ số, bắt đầu bằng 0. @enderror</span>
                        </p>
                        <p>
                            <label for="address">Địa chỉ</label>
                            <textarea maxlength="240" id="address" name="address" required
                                aria-describedby="address-help" @error('address') aria-invalid="true" @enderror></textarea>
                            <span id="address-help">@error('address')<strong>{{ $message }}</strong>@else 8–240 ký tự. @enderror</span>
                        </p>
                        <p>Thanh toán khi nhận hàng (mô phỏng).</p>
                        <p class="total">Tổng: {{ number_format($total, 0, ',', '.') }} ₫</p>
                        <button type="submit">Tạo đơn minh họa</button>
                    </form>
                    <p><a href="{{ route('store', ['view' => 'cart']) }}">Sửa giỏ sách</a></p>
                @else
                    <p><a class="action" href="{{ route('store', ['view' => 'catalog']) }}">Chọn sách</a></p>
                    <p>Giỏ sách đang trống.</p>
                @endif
                @break

            @case('confirmation')
                @if ($receipt)
                    <h1>Đã tạo đơn minh họa</h1>
                    <p>Mã đơn: <strong>{{ $receipt['code'] }}</strong></p>
                    <p class="total">Tổng: {{ number_format($receipt['total'], 0, ',', '.') }} ₫</p>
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
    <footer><p>OrangeBook <span>Đồ án minh họa</span></p></footer>
</x-layouts.app>
