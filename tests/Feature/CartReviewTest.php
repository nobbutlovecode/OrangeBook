<?php

namespace Tests\Feature;

use Tests\TestCase;

class CartReviewTest extends TestCase
{
    private function openCheckout(): array
    {
        foreach (['vuon-nho', 'hat-giong', 'hat-giong', 'ban-do', 'buoi-sang', 'song-qua-pho'] as $slug) {
            $this->post('/cart/'.$slug, ['operation' => 'add'])->assertRedirect('/?view=cart');
        }
        $page = $this->get('/?view=checkout')->assertSee('Tổng: 560.000 ₫');

        return [
            'cart_version' => $page->viewData('cartVersion'),
            'name' => 'Demo Test',
            'phone' => '0900000000',
            'address' => 'Demo Street',
        ];
    }

    public function test_mixed_changes_require_review_then_allow_one_receipt(): void
    {
        $form = $this->openCheckout();
        $books = config('books');
        $books['vuon-nho']['stock'] = 0;
        $books['hat-giong']['stock'] = 1;
        unset($books['ban-do']);
        $books['buoi-sang']['price'] = 90000;
        config(['books' => $books]);

        $this->post('/checkout', $form)->assertRedirect('/?view=cart')
            ->assertSessionMissing('last_order')->assertSessionMissing('_old_input')
            ->assertSessionHas('cart', ['hat-giong' => 1, 'buoi-sang' => 1, 'song-qua-pho' => 1]);
        $this->get('/?view=cart')->assertSeeInOrder([
            'đã hết hàng', 'Đã giảm từ 2 xuống 1', '(ban-do)', '69.000 ₫', '90.000 ₫', '115.000 ₫', 'Tạm tính: 274.000 ₫',
        ]);
        $page = $this->get('/?view=checkout')->assertSee('Tổng: 274.000 ₫');
        $form['cart_version'] = $page->viewData('cartVersion');
        $this->post('/checkout', $form)->assertRedirect('/?view=confirmation')->assertSessionHas('last_order.total', 274000);
        $receipt = session('last_order');
        $this->post('/checkout', $form)->assertRedirect('/?view=cart')->assertSessionHas('last_order', $receipt);
        $this->get('/?view=cart')->assertSee('xem đơn gần nhất')->assertDontSee('Tiếp tục đặt hàng');
        $this->get('/?view=confirmation')->assertSee($receipt['code'])->assertSee('274.000 ₫');
    }

    public function test_removed_catalog_explains_empty_cart_without_checkout(): void
    {
        $form = $this->openCheckout();
        config(['books' => []]);
        $this->post('/checkout', $form)->assertRedirect('/?view=cart')
            ->assertSessionHas('cart', [])->assertSessionMissing('last_order');
        $this->get('/?view=cart')->assertSeeInOrder([
            'Không còn sách nào', '(vuon-nho)', '2 bản (hat-giong)', '(ban-do)', '(buoi-sang)', '(song-qua-pho)', 'Giỏ sách đang trống.',
        ])->assertDontSee('Tiếp tục đặt hàng')->assertDontSee('xem đơn gần nhất');
    }

    public function test_catalog_in_another_tab_does_not_consume_stock_review(): void
    {
        $form = $this->openCheckout();
        config(['books.hat-giong.stock' => 1]);
        $this->get('/?view=checkout')->assertRedirect('/?view=cart');
        $this->get('/?view=catalog')->assertOk()->assertDontSee('Đã giảm từ 2 xuống 1');
        foreach ([1, 2] as $tab) {
            $page = $this->get('/?view=cart')->assertSee('Tạm tính: 491.000 ₫');
            $this->assertSame(1, substr_count($page->getContent(), 'Đã giảm từ 2 xuống 1'));
        }
        $this->post('/checkout', $form)->assertRedirect('/?view=cart')->assertSessionMissing('last_order');
        $this->get('/?view=cart')->assertSee('Đã giảm từ 2 xuống 1');
        $form['cart_version'] = $this->get('/?view=checkout')->viewData('cartVersion');
        $this->post('/checkout', $form)->assertSessionHas('last_order.total', 491000)
            ->assertSessionMissing('stock_changes');
    }

    public function test_stock_notice_survives_cart_reload_until_cart_edit(): void
    {
        $this->openCheckout();
        config(['books.hat-giong.stock' => 1]);
        $this->get('/?view=cart')->assertSee('Đã giảm từ 2 xuống 1');
        $page = $this->get('/?view=cart')->assertSee('Đã giảm từ 2 xuống 1');
        $this->post('/cart/hat-giong', ['operation' => 'remove', 'cart_version' => $page->viewData('cartVersion')])
            ->assertSessionMissing('stock_changes');
        $this->get('/?view=cart')->assertDontSee('Đã giảm từ 2 xuống 1');
    }

    public function test_two_adjustments_before_cart_review_preserve_each_original_quantity(): void
    {
        $this->withSession(['cart' => ['gio' => 3, 'hat-giong' => 2, 'vuon-nho' => 1]]);
        $old = $this->get('/?view=checkout')->assertSee('552.000 ₫')->viewData('cartVersion');
        config(['books.gio.stock' => 2, 'books.hat-giong.stock' => 0, 'books.vuon-nho.price' => 110000]);
        $this->get('/?view=checkout')->assertRedirect('/?view=cart');
        config(['books.gio.stock' => 1, 'books.vuon-nho.price' => 120000]);
        $page = $this->get('/?view=cart')->assertSee('225.000 ₫');
        $page->assertSeeInOrder(['Đã giảm từ 3 xuống 1', 'đã hết hàng', 'Đã bỏ 2 bản'])
            ->assertDontSee('Đã giảm từ 3 xuống 2')->assertDontSee('Đã giảm từ 2 xuống 1');
        $data = ['name' => 'Demo Test', 'phone' => '0900000000', 'address' => 'Demo Street'];
        $this->post('/checkout', $data + ['cart_version' => $old])->assertRedirect('/?view=cart')->assertSessionMissing('last_order');
        $current = $this->get('/?view=checkout')->assertSee('225.000 ₫')->viewData('cartVersion');
        $this->post('/checkout', $data + ['cart_version' => $current])
            ->assertSessionHas('last_order.total', 225000)->assertSessionMissing('stock_changes');
    }

    public function test_stock_recovery_does_not_claim_a_current_shortage(): void
    {
        $this->withSession(['cart' => ['gio' => 3]]);
        config(['books.gio.stock' => 1]);
        $this->get('/?view=checkout')->assertRedirect('/?view=cart');
        config(['books.gio.stock' => 3]);
        $this->get('/?view=cart')->assertSee('Đã giảm từ 3 xuống 1')
            ->assertDontSee('chỉ còn 1 bản')->assertSessionHas('cart.gio', 1);
    }
}
