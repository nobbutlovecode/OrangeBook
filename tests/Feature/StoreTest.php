<?php

namespace Tests\Feature;

use Tests\TestCase;

class StoreTest extends TestCase
{
    public function test_public_pages_render_html_with_local_css(): void
    {
        foreach (['/', '/?view=catalog', '/?view=detail&book=vuon-nho', '/?view=cart', '/?view=checkout', '/?view=confirmation', '/?view=help', '/?view=missing'] as $url) {
            $response = $this->get($url)->assertStatus($url === '/?view=missing' ? 404 : 200);
            $response->assertSee('rel="stylesheet" href="/store.css?v='.hash_file('xxh3', resource_path('store.css')).'"', false);
            $this->assertDoesNotMatchRegularExpression('/<script\b|<style\b|\bstyle=|\bwire:/i', $response->getContent());
        }
        $this->get('/livewire/livewire.js')->assertNotFound();
        $css = $this->get('/store.css')->assertOk()->assertHeader('Content-Type', 'text/css; charset=UTF-8');
        $this->get('/store.css', ['If-None-Match' => $css->headers->get('ETag')])->assertStatus(304);
        $this->get('/store.css', ['If-Modified-Since' => $css->headers->get('Last-Modified')])->assertStatus(304);
        $this->get('/store.css', ['If-None-Match' => '"old"'])->assertOk();
        $this->get('/up')->assertOk()->assertSee('OK');
    }

    public function test_search_and_empty_state(): void
    {
        $this->get('/?view=catalog&q=hat+giong')->assertOk()
            ->assertSee('Nhật ký của một hạt giống')->assertDontSee('Bếp nhỏ cuối tuần');
        $this->get('/?view=catalog&q=zz-not-present')->assertOk()->assertSee('Không tìm thấy sách');
        $search = '<script>alert(1)</script>';
        $this->get(route('store', ['view' => 'catalog', 'q' => $search]))
            ->assertOk()->assertSee($search)->assertDontSee($search, false);
    }

    public function test_catalog_search_matches_all_terms_across_title_and_author(): void
    {
        $params = ['view' => 'catalog', 'q' => 'NHIÊN,  giong hạt hạt'];
        $this->get(route('store', $params + ['category' => 'Thiếu nhi']))->assertOk()
            ->assertSee('1 kết quả')
            ->assertSee('Nhật ký của một hạt giống')
            ->assertDontSee('Trạm vũ trụ sau giờ học');
        $this->get(route('store', $params + ['category' => 'Văn học']))->assertOk()
            ->assertSee('0 kết quả')->assertSee('Không tìm thấy sách');
        $this->get(route('store', ['view' => 'catalog', 'q' => '!!!']))->assertOk()
            ->assertSee('0 kết quả');
        $this->get(route('store', ['view' => 'catalog', 'q' => '   ']))->assertOk()
            ->assertSee('8 kết quả');
    }

    public function test_filters_and_sort_work_in_both_directions(): void
    {
        $params = ['view' => 'catalog', 'category' => 'Khoa học'];
        $this->get(route('store', $params + ['sort' => 'price_up']))
            ->assertOk()->assertDontSee('Bếp nhỏ cuối tuần')
            ->assertSeeInOrder(['Gió đến từ đâu?', 'Bản đồ những điều bé xíu']);
        $this->get(route('store', $params + ['sort' => 'price_down']))
            ->assertOk()->assertSeeInOrder(['Bản đồ những điều bé xíu', 'Gió đến từ đâu?']);
        $this->get('/?view=catalog')->assertOk()->assertSee('Bếp nhỏ cuối tuần');
    }

    public function test_detail_displays_price_and_stock(): void
    {
        $this->get('/?view=detail&book=vuon-nho')->assertOk()
            ->assertSee('Một người đưa thư')->assertSee('99.000 ₫')->assertSee('Còn 12 bản');
        $this->get('/?view=detail&book=unknown')->assertNotFound();
    }

    public function test_cart_add_quantity_remove_and_total(): void
    {
        $url = '/cart/vuon-nho';
        $this->post($url, ['operation' => 'add'])->assertStatus(303)->assertRedirect('/?view=cart');
        $this->post($url, ['operation' => 'add'])->assertSessionHas('cart.vuon-nho', 2);
        $this->get('/?view=cart')->assertSee('Tạm tính: 198.000 ₫');
        $this->post($url, ['operation' => 'subtract', 'cart_version' => $this->version()])->assertSessionHas('cart.vuon-nho', 1);
        $this->get('/?view=cart')->assertSee('Tạm tính: 99.000 ₫');
        $this->post($url, ['operation' => 'remove', 'cart_version' => $this->version()])->assertSessionHas('cart', []);
        $this->get('/?view=cart')->assertSee('Giỏ sách đang trống.');
    }

    public function test_cart_cannot_exceed_stock(): void
    {
        $this->withSession(['cart' => ['gio' => 3]])->post('/cart/gio', ['operation' => 'add'])
            ->assertStatus(303)->assertSessionHas('cart.gio', 3);
        $this->get('/?view=cart')->assertSee('Số lượng đã đạt giới hạn tồn kho minh họa.')
            ->assertSee('Đã đạt giới hạn tồn kho.')
            ->assertSee('disabled>Tăng</button>', false);
    }

    public function test_invalid_actions_do_not_change_cart(): void
    {
        $this->post('/cart/unknown', ['operation' => 'add'])->assertUnprocessable()->assertSessionMissing('cart');
        $this->post('/cart/gio', ['operation' => 'invalid'])->assertUnprocessable()->assertSessionMissing('cart');
        $this->get('/cart/gio?operation=add')->assertMethodNotAllowed()->assertSessionMissing('cart');
    }

    public function test_checkout_preserves_only_receipt_and_ignores_submitted_total(): void
    {
        $this->withSession(['cart' => ['hat-giong' => 1]])->post('/checkout', [
            'cart_version' => $this->version(),
            'name' => 'Nguyễn Văn Mẫu', 'phone' => '123', 'address' => '123 Đường Minh Họa',
        ])->assertStatus(303)->assertRedirect('/?view=checkout')
            ->assertSessionHasErrors('phone')->assertSessionMissing('_old_input')
            ->assertSessionMissing('last_order')->assertSessionHas('cart.hat-giong', 1);
        $this->get('/?view=checkout')->assertSee('Có 1 trường cần sửa')->assertSee('Nhập 10 chữ số, bắt đầu bằng 0.')
            ->assertDontSee('Nguyễn Văn Mẫu')->assertDontSee('123 Đường Minh Họa');
        $this->post('/checkout', [
            'cart_version' => $this->version(),
            'name' => 'Nguyễn Văn Mẫu', 'phone' => '0900000000', 'address' => '123 Đường Minh Họa',
            'total' => '1',
        ])->assertStatus(303)->assertRedirect('/?view=confirmation')
            ->assertSessionMissing('cart')->assertSessionMissing('_old_input');
        $receipt = session('last_order');
        $this->assertSame(['code', 'total'], array_keys($receipt));
        $this->assertMatchesRegularExpression('/^OB-[A-Z0-9]{8}$/', $receipt['code']);
        $this->assertSame(69000, $receipt['total']);
        $this->get('/?view=confirmation')->assertOk()->assertSee($receipt['code']);
    }

    public function test_empty_checkout_has_no_receipt(): void
    {
        $this->get('/?view=checkout')->assertSee('Giỏ sách đang trống.');
        $this->post('/checkout')->assertStatus(303)->assertRedirect('/?view=cart')->assertSessionMissing('last_order');
    }

    public function test_receipt_is_not_available_in_a_new_session(): void
    {
        $this->get('/?view=confirmation')->assertOk()->assertSee('Không có đơn trong phiên này');
    }

    public function test_detail_keeps_only_catalog_filters(): void
    {
        $filters = ['q' => 'nhien & hạt', 'category' => 'Thiếu nhi', 'sort' => 'price_down'];
        $catalog = ['view' => 'catalog'];
        $detail = ['view' => 'detail', 'book' => 'hat-giong'];
        $extra = ['return' => 'https://example.invalid'];

        $this->get(route('store', $catalog + $filters + $extra))
            ->assertSee(route('store', $detail + $filters))->assertDontSee('example.invalid');
        $this->get(route('store', $detail + $filters + $extra))
            ->assertSee(route('store', $catalog + $filters))->assertDontSee('example.invalid');
        $this->get(route('store', $detail))->assertOk()->assertSee('Xem danh mục');
        $this->get(route('store', $detail + ['q' => '0']))->assertSee(route('store', $catalog + ['q' => '0']));
    }

    public function test_checkout_errors_link_to_empty_fields_and_keep_cart(): void
    {
        $cart = ['gio' => 1];
        $input = ['name' => 'X', 'phone' => '12345', 'address' => 'abcxyz'];
        $this->withSession(['cart' => $cart])->post('/checkout', $input + ['cart_version' => $this->version()])
            ->assertSessionHasErrors(array_keys($input))->assertSessionMissing('_old_input')
            ->assertSessionHas('cart', $cart)->assertSessionMissing('last_order');
        $page = $this->get('/?view=checkout')->assertOk()
            ->assertSee('Có 3 trường cần sửa')
            ->assertSee('aria-labelledby="checkout-errors" tabindex="-1" autofocus', false)
            ->assertSee('Số điện thoại – Nhập 10 chữ số, bắt đầu bằng 0.');
        foreach (array_keys($input) as $field) {
            $page->assertSee('href="#'.$field.'"', false)
                ->assertSee('aria-describedby="'.$field.'-help"', false);
            $this->assertMatchesRegularExpression('/id="'.$field.'"[^>]*aria-invalid="true"/', $page->getContent());
        }
        $page->assertDontSee('12345')->assertDontSee('abcxyz');
    }

    public function test_navigation_identifies_the_current_page_and_skip_target(): void
    {
        foreach (['home', 'catalog', 'help', 'cart'] as $view) {
            $page = $this->get('/?view='.$view)->assertOk()
                ->assertSee('href="#main"', false)
                ->assertSee('id="main" tabindex="-1"', false);
            $this->assertSame(1, substr_count($page->getContent(), 'aria-current="page"'));
        }
        $this->get('/?view=cart')->assertSee('Chọn sách')->assertDontSee('Tiếp tục chọn sách');
        $this->withSession(['cart' => ['gio' => 1]])->get('/?view=cart')->assertSee('Tiếp tục chọn sách');
    }

    public function test_empty_search_can_drop_category_without_losing_query_or_sort(): void
    {
        $params = ['view' => 'catalog', 'q' => 'nhien giong', 'sort' => 'price_up'];
        $this->get(route('store', $params + ['category' => 'Văn học']))
            ->assertSeeInOrder(['0 kết quả', '“nhien giong”', 'trong thể loại Văn học', 'Giá tăng dần'])
            ->assertSee(route('store', $params))->assertSee('Tìm trong mọi thể loại');
        $this->get(route('store', $params))->assertSee('1 kết quả')->assertDontSee('Tìm trong mọi thể loại');
    }

    public function test_catalog_pages_preserve_order_and_ties(): void
    {
        $books = [];
        foreach (range(0, 42) as $i) {
            $books["demo-$i"] = ['price' => $i % 2] + config('books.gio');
        }
        config(['books' => $books]);

        foreach (['', 'price_up', 'price_down'] as $sort) {
            $expected = array_keys($books);
            if ($sort !== '') {
                $even = array_map(fn ($i) => "demo-$i", range(0, 42, 2));
                $odd = array_map(fn ($i) => "demo-$i", range(1, 41, 2));
                $expected = $sort === 'price_up' ? [...$even, ...$odd] : [...$odd, ...$even];
            }
            foreach ([0, 1, 2, 3, 999] as $page) {
                $current = min(3, max(1, $page));
                $response = $this->get(route('store', ['view' => 'catalog', 'page' => $page, 'sort' => $sort]))
                    ->assertOk()->assertSee('43 kết quả')->assertSee('<span aria-current="page">Trang '.$current.' / 3</span>', false);
                $this->assertSame(array_slice($expected, ($current - 1) * 20, 20), array_keys($response->viewData('books')));
                if ($page === 999) {
                    $response->assertSee('Trang yêu cầu vượt phạm vi')->assertDontSee('Trang sau');
                }
            }
        }
    }

    public function test_stale_forms_cannot_change_or_confirm_a_revised_cart(): void
    {
        $this->post('/cart/gio', ['operation' => 'add']);
        $old = ['cart_version' => $this->version()];
        $data = ['name' => 'Test Demo', 'phone' => '0900000000', 'address' => 'Demo Street'];
        $this->post('/cart/gio', $old + ['operation' => 'add']);
        foreach (['add', 'subtract', 'remove'] as $action) {
            $this->post('/cart/gio', $old + ['operation' => $action])
                ->assertSessionHas('cart.gio', 2)->assertSessionHas('notice');
        }
        foreach ([$old, []] as $form) {
            $this->post('/checkout', $form + $data)->assertStatus(303)->assertRedirect('/?view=cart')
                ->assertSessionHas('cart.gio', 2)->assertSessionMissing('last_order')->assertSessionMissing('_old_input');
        }
        $this->post('/cart/gio', ['operation' => 'subtract', 'cart_version' => $this->version()]);
        $this->post('/checkout', $old + $data)->assertSessionMissing('last_order');
        $fresh = ['cart_version' => $this->version()] + $data;
        $this->post('/checkout', $fresh)->assertSessionHas('last_order.total', 105000);
        $receipt = session('last_order');
        $this->post('/checkout', $fresh)->assertSessionHas('last_order', $receipt);
        $this->post('/cart/gio', ['operation' => 'add']);
        $this->post('/checkout', $fresh)->assertSessionHas('last_order', $receipt)->assertSessionHas('cart.gio', 1);
    }

    public function test_store_routes_share_session_blocking(): void
    {
        foreach (['store', 'store.cart', 'store.checkout'] as $name) {
            $route = app('router')->getRoutes()->getByName($name);
            $this->assertSame(10, $route->locksFor());
            $this->assertSame(2, $route->waitsFor());
        }
    }

    public function test_unavailable_books_and_long_empty_search(): void
    {
        config(['books.gio.stock' => 0]);
        foreach (['/?view=catalog&q=khanh+truc', '/?view=detail&book=gio'] as $url) {
            $this->get($url)->assertOk()->assertSee('Hết hàng')->assertDontSee('Thêm vào giỏ');
        }
        $query = str_repeat('x', 150);
        $this->get('/?view=catalog&q='.$query)->assertOk()->assertSee('0 kết quả')
            ->assertSee('<wbr>', false)->assertSee($query);
    }

    public function test_stock_drop_before_checkout_requires_review_and_keeps_other_books(): void
    {
        $this->withSession(['cart' => ['gio' => 3, 'hat-giong' => 1]]);
        config(['books.gio.stock' => 1]);
        $this->get('/?view=checkout')->assertRedirect('/?view=cart');
        $this->get('/?view=cart')->assertSee('Đã giảm từ 3 xuống 1')->assertSee('174.000 ₫')
            ->assertSessionHas('cart', ['gio' => 1, 'hat-giong' => 1]);
        config(['books.gio.stock' => 0]);
        $this->get('/?view=cart')->assertSee('đã hết hàng')->assertSessionHas('cart', ['hat-giong' => 1]);
        config(['books' => []]);
        $this->get('/?view=cart')->assertSee('không còn trong danh mục')->assertSee('Giỏ sách đang trống.')
            ->assertSessionHas('cart', []);
    }

    public function test_catalog_changes_invalidate_checkout_and_require_new_total(): void
    {
        $original = config('books');
        foreach (['low' => 168000, 'zero' => 69000, 'gone' => 69000, 'price' => 289000] as $mode => $total) {
            $this->flushSession();
            config(['books' => $original]);
            $this->withSession(['cart' => ['vuon-nho' => 2, 'hat-giong' => 1]]);
            $old = $this->version();
            $books = $original;
            if ($mode === 'gone') {
                unset($books['vuon-nho']);
            } elseif ($mode === 'price') {
                $books['vuon-nho']['price'] = 110000;
            } else {
                $books['vuon-nho']['stock'] = $mode === 'low' ? 1 : 0;
            }
            config(['books' => $books]);
            $data = ['name' => 'Demo Test', 'phone' => '0900000000', 'address' => 'Demo Street'];
            $this->post('/checkout', $data + ['cart_version' => $old])->assertRedirect('/?view=cart')
                ->assertSessionMissing('last_order')->assertSessionMissing('_old_input')->assertSessionHas('cart.hat-giong', 1);
            $this->get('/?view=cart')->assertSee(number_format($total, 0, ',', '.').' ₫');
            $this->post('/checkout', $data + ['cart_version' => $this->version()])
                ->assertSessionHas('last_order.total', $total)->assertSessionMissing('cart');
        }
    }

    private function version(): string
    {
        return $this->get('/?view=checkout')->viewData('cartVersion');
    }
}
