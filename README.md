# OrangeBook · CNLTW

Ứng dụng cửa hàng sách minh họa, tự viết bằng PHP 8.4, Laravel 12, Blade và Livewire 3. Livewire thực hiện AJAX qua các thuộc tính `wire:*`; dự án không có JavaScript ứng dụng viết tay, không yêu cầu Node.js hay bước build frontend. Trang sử dụng CSS gốc và danh mục hư cấu trong `config/books.php`, không lấy mã nguồn, thương hiệu, nội dung, hình ảnh hoặc dữ liệu khách hàng từ trang tham khảo.

## Chạy tại máy

Cần PHP 8.4, Composer, các extension do Composer kiểm tra, và cổng local 8000.

    composer install
    cp .env.example .env
    php artisan key:generate
    php artisan serve

Mở http://127.0.0.1:8000. Giỏ hàng dùng phiên lưu bằng file và không cần chạy migration cho bản demo. Khi triển khai trên hosting, trỏ document root vào `public/` và tắt `APP_DEBUG`.

## Phạm vi

- Trang chủ tiếng Việt, danh mục, tìm tên sách/tác giả không phân biệt dấu tiếng Việt, lọc thể loại và sắp xếp giá.
- Trang chi tiết sách, giỏ theo phiên, cập nhật số lượng AJAX, kiểm tra số lượng tồn minh họa, xóa sách và tính tiền phía máy chủ.
- Đặt hàng COD mô phỏng: chỉ dùng dữ liệu giả, không lưu tên/số điện thoại/địa chỉ, không thu tiền/không giao hàng. Mã đơn và tổng tiền demo chỉ lưu trong phiên. Không có tài khoản, trang quản trị, tồn kho thật hoặc cổng thanh toán.
- Trang trợ giúp, giao diện responsive và bìa sách minh họa bằng CSS.

## Kiểm thử

    php artisan test
    php vendor/bin/pint --test

Xem `TEST_REPORT.md` để biết kết quả hai lần chạy và giới hạn kiểm thử.
