<?php

namespace Tests\Feature;

use App\Livewire\Store;
use Livewire\Livewire;
use Tests\TestCase;

class StoreTest extends TestCase
{
    public function test_home_and_ajax_assets_use_the_real_route(): void
    {
        $this->get('/')->assertOk()->assertSee('OrangeBook')->assertSee('Dành một trang')
            ->assertSee('wire:snapshot', false)->assertSee('livewire.js', false);
        $this->get('/livewire/livewire.js')->assertOk();
    }

    public function test_catalog_supports_shareable_urls_for_search_and_detail(): void
    {
        $this->get('/?view=catalog&q=hat+giong')->assertOk()
            ->assertSee('Nhật ký của một hạt giống')->assertDontSee('Bếp nhỏ cuối tuần');
        $this->get('/?view=detail&book=vuon-nho')->assertOk()
            ->assertSee('Một người đưa thư')->assertSee('99.000 ₫');
    }

    public function test_live_search_finds_accented_title_and_shows_empty_state(): void
    {
        Livewire::test(Store::class)->set('q', 'hat giong')->assertSet('view', 'catalog')
            ->assertSee('Nhật ký của một hạt giống')
            ->assertDontSee('Vườn nhỏ trên tầng mây')
            ->set('q', 'zz-not-present')->assertSee('Không tìm thấy sách');
    }

    public function test_filters_and_sort_can_be_reset(): void
    {
        $component = Livewire::test(Store::class)->call('show', 'catalog')
            ->set('category', 'Khoa học')->set('sort', 'price_up')
            ->assertDontSee('Bếp nhỏ cuối tuần');
        $html = $component->html(true);
        $this->assertLessThan(strpos($html, 'Bản đồ những điều bé xíu'), strpos($html, 'Gió đến từ đâu?'));

        $html = $component->set('sort', 'price_down')->html(true);
        $this->assertLessThan(strpos($html, 'Gió đến từ đâu?'), strpos($html, 'Bản đồ những điều bé xíu'));
        $component->call('resetFilters')->assertSet('sort', '')->assertSet('category', '')
            ->assertSee('Bếp nhỏ cuối tuần');
    }

    public function test_valid_detail_displays_price_and_stock(): void
    {
        Livewire::test(Store::class)->call('show', 'detail', 'vuon-nho')
            ->assertSee('Một người đưa thư')->assertSee('99.000 ₫')->assertSee('Còn 12 bản');
    }

    public function test_cart_add_quantity_remove_and_total(): void
    {
        Livewire::test(Store::class)->call('change', 'vuon-nho', 1)
            ->call('change', 'vuon-nho', 1)->call('show', 'cart')->assertSee('198.000 ₫')
            ->call('change', 'vuon-nho', -1)->assertSee('Tạm tính: 99.000 ₫')
            ->call('remove', 'vuon-nho')->assertSee('Giỏ sách đang trống.');
        $this->assertSame([], session('cart'));
    }

    public function test_cart_cannot_exceed_catalog_stock(): void
    {
        $this->withSession(['cart' => ['gio' => 3]]);
        Livewire::test(Store::class)->call('change', 'gio', 1)
            ->assertSee('Số lượng đã đạt giới hạn tồn kho minh họa.');
        $this->assertSame(['gio' => 3], session('cart'));
    }

    public function test_invalid_cart_action_does_not_change_cart(): void
    {
        Livewire::test(Store::class)->call('change', 'not-in-catalog', 1)->assertStatus(422);
        $this->assertNull(session('cart'));
    }

    public function test_checkout_validation_then_confirmation_drops_personal_data(): void
    {
        $component = Livewire::test(Store::class)->call('change', 'hat-giong', 1)
            ->call('show', 'checkout')->call('checkout')
            ->assertHasErrors(['name', 'phone', 'address'])
            ->set('name', 'Nguyễn Văn Mẫu')->set('phone', '0900000000')
            ->set('address', '123 Đường Minh Họa')->call('checkout')
            ->assertHasNoErrors()->assertSet('name', '')->assertSet('phone', '')
            ->assertSet('address', '')->assertSet('view', 'confirmation')
            ->assertSet('orderTotal', 69000)->assertSee('Đã tạo đơn minh họa');
        $this->assertNull(session('cart'));
        $receipt = session('last_order');
        $this->assertSame(['code', 'total'], array_keys($receipt));
        $this->assertMatchesRegularExpression('/^OB-[A-Z0-9]{8}$/', $receipt['code']);
        $this->assertSame(69000, $receipt['total']);
        $this->get('/?view=confirmation')->assertOk()->assertSee($receipt['code']);
        $component->assertSet('orderCode', $receipt['code']);
    }

    public function test_empty_checkout_has_no_receipt(): void
    {
        Livewire::test(Store::class)->call('show', 'checkout')
            ->assertSee('Giỏ sách đang trống.')
            ->call('checkout')->assertSet('view', 'cart');
        $this->assertNull(session('last_order'));
    }

    public function test_receipt_is_not_available_in_a_new_session(): void
    {
        $this->get('/?view=confirmation')->assertOk()->assertSee('Không có đơn trong phiên này');
    }
}
