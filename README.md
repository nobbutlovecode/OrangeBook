# OrangeBook · CNLTW

Đồ án cửa hàng sách minh họa bằng PHP 8.4 và Laravel 12. Laravel xử lý dữ liệu, phiên và biểu mẫu ở máy chủ. Các mẫu Blade (biên dịch sang PHP) trả HTML thuần; giao diện dùng CSS nội bộ, không có JavaScript, Livewire, AJAX hay bước build frontend. Tìm kiếm và lọc dùng GET. Giỏ và tạo đơn dùng POST với CSRF rồi chuyển hướng về trang HTML.

## Chạy thử

Cần PHP 8.4 và Composer. Từ thư mục repo:

    composer setup
    composer dev

Mở http://127.0.0.1:8000. Có danh mục, tìm kiếm, lọc, sắp giá, chi tiết sách, giỏ theo phiên và đơn COD mô phỏng. Danh mục thử nằm trong config/books.php; không cần cơ sở dữ liệu để chạy các chức năng này.

Thông tin nhập ở checkout chỉ được xác thực, không lưu tên, điện thoại hoặc địa chỉ. Dữ liệu, đơn và tồn kho đều là minh họa; không có giao hàng hay thu tiền.

## Kiểm thử

    composer test
    php vendor/bin/pint --test

Xem [TEST_REPORT.md](TEST_REPORT.md) để biết các lượt chạy và giới hạn kiểm thử.
