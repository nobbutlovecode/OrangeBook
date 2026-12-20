<?php

namespace Tests\Feature;

use Tests\TestCase;

class StoreTest extends TestCase
{
    public function test_public_pages_only_render_html(): void
    {
        foreach (['/', '/?view=catalog', '/?view=detail&book=vuon-nho', '/?view=cart', '/?view=checkout', '/?view=confirmation', '/?view=help', '/?view=missing'] as $url) {
            $response = $this->get($url)->assertStatus($url === '/?view=missing' ? 404 : 200);
            $this->assertDoesNotMatchRegularExpression('/<script\b|<style\b|rel=["\x27]stylesheet|\bstyle=|\bwire:/i', $response->getContent());
        }
        $this->get('/livewire/livewire.js')->assertNotFound();
        $this->get('/store.css')->assertNotFound();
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
        $this->post($url, ['operation' => 'subtract'])->assertSessionHas('cart.vuon-nho', 1);
        $this->get('/?view=cart')->assertSee('Tạm tính: 99.000 ₫');
        $this->post($url, ['operation' => 'remove'])->assertSessionHas('cart', []);
        $this->get('/?view=cart')->assertSee('Giỏ sách đang trống.');
    }

    public function test_cart_cannot_exceed_stock(): void
    {
        $this->withSession(['cart' => ['gio' => 3]])->post('/cart/gio', ['operation' => 'add'])
            ->assertStatus(303)->assertSessionHas('cart.gio', 3);
        $this->get('/?view=cart')->assertSee('Số lượng đã đạt giới hạn tồn kho minh họa.');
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
            'name' => 'Nguyễn Văn Mẫu', 'phone' => '123', 'address' => '123 Đường Minh Họa',
        ])->assertStatus(303)->assertRedirect('/?view=checkout')
            ->assertSessionHasErrors('phone')->assertSessionMissing('_old_input')
            ->assertSessionMissing('last_order')->assertSessionHas('cart.hat-giong', 1);
        $this->get('/?view=checkout')->assertSee('Nhập 10 chữ số, bắt đầu bằng 0.')
            ->assertDontSee('Nguyễn Văn Mẫu')->assertDontSee('123 Đường Minh Họa');
        $this->post('/checkout', [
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
}
