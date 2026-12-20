# Kiểm thử OrangeBook

Môi trường: PHP 8.4.10; Laravel 12.77.0; Livewire 3.8.15; trình duyệt Chromium headless qua Playwright, máy chủ Laravel HTTP chạy trên loopback. Hai lượt PHP độc lập đều xóa bộ nhớ đệm trước khi chạy. Hai lượt trình duyệt bắt đầu bằng phiên mới.

| Hạng mục | Lượt 1 | Lượt 2 |
| --- | --- | --- |
| Bộ kiểm thử tự động Laravel/Livewire | PASS 11/11, 59 xác nhận | PASS 11/11, 59 xác nhận |
| Chuẩn định dạng Pint | PASS | PASS |
| Luồng mua mô phỏng trên trình duyệt | PASS: desktop 1280 × 800 | PASS: mobile 375 × 740 |
| AJAX quan sát từ trình duyệt | 13 POST đến /livewire/update | 13 POST đến /livewire/update |
| Tải lại toàn trang trong luồng AJAX | 0 | 0 |
| Làm mới thủ công giữ mã đơn cùng phiên | PASS | PASS |

Bộ PHP kiểm tra trang chủ và tài nguyên Livewire, truy cập URL trực tiếp, tìm có/không kết quả, lọc và sắp xếp, chi tiết sách, thêm/bớt/xóa và tổng giỏ, giới hạn tồn kho, hành động không hợp lệ, biểu mẫu sai/đúng, bảo toàn thông tin phiên và không lưu thông tin liên hệ, giỏ trống và phiên khác không thấy mã đơn. Trên Chromium, mở trang, tìm sách không dấu, xóa bộ lọc, lọc và kiểm tra cả hai thứ tự giá, mở chi tiết, thêm sách, tăng/giảm số lượng, thử biểu mẫu rỗng, dùng dữ liệu giả để đặt đơn, kiểm tra mã đơn, giỏ trống, không có lỗi JavaScript, rồi làm mới trang để kiểm tra phiên. Không mất bố cục theo chiều ngang ở màn hình xác nhận.

Lượt phát triển đầu tiên: 10/11; xác nhận thứ tự bản tiếng Việt tìm chuỗi chưa giải mã trong phản hồi JSON của Livewire. HTML đã hiển thị đúng; chuyển xác nhận sang HTML đã giải mã rồi chạy lại đủ hai lượt. Không còn mục fail trong các ca đã chạy. Composer validate và audit đều đạt tại thời điểm kiểm tra.

Giới hạn: không kiểm tra Safari/Firefox, không thử tải cao, không có đăng nhập/quản trị, không gọi thanh toán/giao hàng; không kiểm thử một cửa hàng đang vận hành. Thử desktop/mobile bằng hai kích thước trên Chromium không thay cho kiểm thử mọi thiết bị.
