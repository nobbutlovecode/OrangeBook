<div>
    <header>
        <div class="wrap top">
            <button class="logo" type="button" wire:click="show('home')" aria-label="Trang chủ OrangeBook">
                <span aria-hidden="true">◔</span> OrangeBook
            </button>
            <nav aria-label="Điều hướng chính">
                <button type="button" wire:click="show('catalog')">Danh mục</button>
                <button type="button" wire:click="show('help')">Trợ giúp</button>
                <button class="basket" type="button" wire:click="show('cart')">Giỏ sách <strong>{{ $cartCount }}</strong></button>
            </nav>
        </div>
        <div class="wrap searchbar">
            <label for="search">Tìm sách</label>
            <input id="search" type="search" maxlength="150" wire:model.live.debounce.300ms="q" placeholder="Nhập tên sách hoặc tác giả">
            <button type="button" wire:click="show('catalog')">Xem kết quả</button>
        </div>
    </header>

    <main class="wrap" aria-busy="false" wire:loading.attr="aria-busy">
        @if (session('notice'))
            <p class="notice" role="status">{{ session('notice') }}</p>
        @endif

        @switch($view)
            @case('home')
                <section class="hero">
                    <div>
                        <p class="eyebrow">GÓC ĐỌC SÁCH</p>
                        <h1>Dành một trang<br>cho mình.</h1>
                        <p>Chọn một cuốn cho ngày rảnh, một câu chuyện cho cuối tuần.</p>
                        <button type="button" class="action" wire:click="show('catalog')">Khám phá tủ sách ↗</button>
                    </div>
                    <div class="hero-art" aria-hidden="true"><span></span><span></span><span></span></div>
                </section>
                <section class="section">
                    <p class="eyebrow">GỢI Ý ĐỌC</p>
                    <h2>Bốn cuốn để bắt đầu</h2>
                    <div class="grid">
                        @foreach ($featured as $slug => $item)
                            <x-card :item="$item" :slug="$slug" wire:key="featured-{{ $slug }}" />
                        @endforeach
                    </div>
                </section>
                @break

            @case('catalog')
                <section class="section">
                    <p class="eyebrow">TỦ SÁCH</p>
                    <h1>Danh mục sách</h1>
                    <div class="filters">
                        <label>Thể loại
                            <select wire:model.live="category">
                                <option value="">Tất cả</option>
                                @foreach ($categories as $item)
                                    <option value="{{ $item }}">{{ $item }}</option>
                                @endforeach
                            </select>
                        </label>
                        <label>Sắp xếp
                            <select wire:model.live="sort">
                                <option value="">Mặc định</option>
                                <option value="price_up">Giá tăng dần</option>
                                <option value="price_down">Giá giảm dần</option>
                            </select>
                        </label>
                        <button type="button" class="secondary" wire:click="resetFilters">Xóa bộ lọc</button>
                    </div>
                    <p class="muted" role="status">{{ count($books) }} kết quả</p>
                    <div class="grid">
                        @forelse ($books as $slug => $item)
                            <x-card :item="$item" :slug="$slug" wire:key="book-{{ $slug }}" />
                        @empty
                            <p>Không tìm thấy sách. Thử tên khác hoặc xóa bộ lọc.</p>
                        @endforelse
                    </div>
                </section>
                @break

            @case('detail')
                @if ($selected)
                    <article class="section details">
                        <x-cover :item="$selected" />
                        <div>
                            <p class="eyebrow">{{ $selected['category'] }}</p>
                            <h1>{{ $selected['title'] }}</h1>
                            <p class="muted">Tác giả: {{ $selected['author'] }}</p>
                            <p>{{ $selected['description'] }}</p>
                            <p class="price">{{ number_format($selected['price'], 0, ',', '.') }} ₫</p>
                            <p>Còn {{ $selected['stock'] }} bản (minh họa)</p>
                            <button type="button" class="action" wire:click="change('{{ $book }}', 1)" wire:loading.attr="disabled">Thêm vào giỏ</button>
                            <button type="button" class="secondary" wire:click="show('catalog')">Về danh mục</button>
                        </div>
                    </article>
                @else
                    <section class="section"><h1>Không tìm thấy cuốn sách</h1><button class="secondary" wire:click="show('catalog')">Về danh mục</button></section>
                @endif
                @break

            @case('cart')
                <section class="section">
                    <h1>Giỏ sách</h1>
                    @forelse ($lines as $slug => $line)
                        <article class="line" wire:key="line-{{ $slug }}">
                            <div><strong>{{ $line['title'] }}</strong><p>{{ number_format($line['price'], 0, ',', '.') }} ₫ / cuốn</p></div>
                            <div class="qty">
                                <button type="button" class="icon-button" wire:click="change('{{ $slug }}', -1)" wire:loading.attr="disabled" aria-label="Giảm {{ $line['title'] }}">−</button>
                                <output aria-label="Số lượng">{{ $line['qty'] }}</output>
                                <button type="button" class="icon-button" wire:click="change('{{ $slug }}', 1)" wire:loading.attr="disabled" aria-label="Tăng {{ $line['title'] }}">+</button>
                                <button type="button" class="secondary" wire:click="remove('{{ $slug }}')" wire:loading.attr="disabled">Xóa</button>
                            </div>
                        </article>
                    @empty
                        <p>Giỏ sách đang trống.</p>
                        <button class="secondary" type="button" wire:click="show('catalog')">Chọn sách</button>
                    @endforelse
                    @if ($lines)
                        <p class="price">Tạm tính: {{ number_format($total, 0, ',', '.') }} ₫</p>
                        <button type="button" class="action" wire:click="show('checkout')">Tiếp tục đặt hàng</button>
                    @endif
                </section>
                @break

            @case('checkout')
                <section class="section">
                    <h1>Đặt hàng thử</h1>
                    @if ($lines)
                        <p>Đây là đơn hàng minh họa, không giao hàng hay thu tiền. Chỉ nhập thông tin giả.</p>
                        <form wire:submit="checkout" class="checkout">
                            <label for="order-name">Tên người nhận
                                <input id="order-name" wire:model="name" autocomplete="off" maxlength="100" placeholder="Nguyễn Văn Mẫu">
                                @error('name')<span class="error" role="alert">{{ $message }}</span>@enderror
                            </label>
                            <label for="order-phone">Số điện thoại
                                <input id="order-phone" wire:model="phone" type="tel" autocomplete="off" maxlength="10" placeholder="0900000000">
                                @error('phone')<span class="error" role="alert">{{ $message }}</span>@enderror
                            </label>
                            <label for="order-address">Địa chỉ
                                <textarea id="order-address" wire:model="address" maxlength="240" placeholder="123 Đường Minh Họa"></textarea>
                                @error('address')<span class="error" role="alert">{{ $message }}</span>@enderror
                            </label>
                            <p>Hình thức: thanh toán khi nhận hàng (mô phỏng).</p>
                            <p class="price">Tổng: {{ number_format($total, 0, ',', '.') }} ₫</p>
                            <button class="action" type="submit" wire:loading.attr="disabled">Tạo đơn minh họa</button>
                        </form>
                    @else
                        <p>Giỏ sách đang trống.</p>
                        <button class="secondary" type="button" wire:click="show('catalog')">Chọn sách</button>
                    @endif
                </section>
                @break

            @case('confirmation')
                <section class="section">
                    @if ($receipt)
                        <h1>Đã tạo đơn minh họa</h1>
                        <p>Mã đơn: <strong>{{ $receipt['code'] }}</strong></p>
                        <p>Tổng: {{ number_format($receipt['total'], 0, ',', '.') }} ₫</p>
                        <p>Không có giao hàng hoặc thanh toán thật.</p>
                    @else
                        <h1>Không có đơn trong phiên này</h1>
                    @endif
                    <button class="action" type="button" wire:click="show('catalog')">Tiếp tục xem sách</button>
                </section>
                @break

            @case('help')
                <section class="section">
                    <h1>Trợ giúp</h1>
                    <h2>Tôi có mua sách thật được không?</h2>
                    <p>Không. Tên sách, tác giả và bìa sách đều là nội dung minh họa.</p>
                    <h2>Thông tin trong biểu mẫu được lưu thế nào?</h2>
                    <p>Ứng dụng chỉ kiểm tra biểu mẫu; không lưu tên, số điện thoại hay địa chỉ. Giỏ và mã đơn mẫu được giữ trong phiên hiện tại.</p>
                </section>
                @break

            @default
                <section class="section"><h1>Trang không có trong OrangeBook</h1><button class="secondary" wire:click="show('home')">Về trang chủ</button></section>
        @endswitch
    </main>

    <footer><div class="wrap"><strong>OrangeBook</strong><span>Đồ án minh họa • Không bán hàng</span></div></footer>
</div>
