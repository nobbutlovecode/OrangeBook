# Báo cáo OrangeBook

**Ngày:** 21/12/2026 · **Nhánh:** `hưng` · **Nền:** `ec88799`
**Duyệt:** Hưng xác nhận bản demo và cho phép đẩy lên nhánh mới. Không thay đổi `main`.

## Phạm vi bàn giao

- PHP 8.4, Laravel 12, Blade HTML và CSS responsive. Không JavaScript, AJAX, Livewire hay tài nguyên giao diện bên ngoài.
- Trang chủ, danh mục, chi tiết, giỏ, checkout và trang lỗi có giao diện mới. Bìa minh họa bằng CSS, hỗ trợ bàn phím, trạng thái hết hàng và lỗi nhập liệu rõ ràng.
- Tìm không phân biệt dấu, phân trang ổn định, giữ bộ lọc và thứ tự khi quay lại. Khi đo cục bộ với 1.000 sách giả, thời gian dựng HTML danh mục trung vị giảm từ khoảng 155 ms xuống 5 ms, không tính mạng.
- Giỏ tự điều chỉnh khi tồn kho đổi, giữ lại sách hợp lệ. Checkout từ chối giá hoặc số lượng cũ. Khóa phiên Laravel ngăn hai biên nhận COD mô phỏng khi gửi đồng thời từ một phiên trên cùng máy trong ca đã thử.
- CSS có phiên bản; nội dung không đổi trả HTTP 304 khi xác thực lại. Preview Windows chỉ chạy trên localhost.

## Kiểm thử bản đã duyệt

| Hạng mục | Lượt 1 | Lượt 2 |
|---|---|---|
| PHPUnit 11.5.58 / PHP 8.4.29 | 27/27, 425 xác nhận | 27/27, 425 xác nhận |
| Laravel Pint | Đạt | Đạt |
| Edge 320 / 390 / 1280 px, JavaScript tắt | Đạt | Đạt |
| Bàn phím và mô phỏng tương phản cao | Đạt | Đạt |
| Trang chủ, danh mục và CSS trên localhost | HTTP 200 | HTTP 200 |

Đã kiểm tìm/lọc, giỏ, hết hàng, sửa lỗi nhập liệu và COD mô phỏng. Các trang được thử ở zoom 200% không tràn ngang. Một lần Edge vòng 3 timeout; chạy lại trên cùng mã đạt, hai lượt Edge cuối không timeout.

## Chạy lại và giới hạn

Làm theo `README.md`. Chạy `php vendor/bin/phpunit` và `php vendor/bin/pint --test` từ thư mục ứng dụng. Chỉ nhập dữ liệu giả.

Không có thanh toán thật hay giữ hàng giữa các khách. Chưa thử thiết bị di động hoặc trình đọc màn hình thật, nhiều máy chủ, hay yêu cầu vượt thời hạn khóa phiên. Nhánh không chứa `.env`, khóa, phiên, vendor, ảnh kiểm thử hay bộ PHP cục bộ.
