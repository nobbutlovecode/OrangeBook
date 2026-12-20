# Báo cáo kiểm thử · OrangeBook PHP + HTML

Môi trường: PHP 8.4, Laravel 12, PHPUnit và Chromium. Mỗi lượt chạy độc lập; Chromium dùng phiên mới ở 1280×800 và 375×740, với JavaScript tắt.

| Hạng mục | Lượt 1 | Lượt 2 |
|---|---:|---:|
| PHPUnit: trang HTML, tìm/lọc/sắp xếp, chi tiết, giỏ, kiểm tồn, đơn thử và dữ liệu phiên | 10/10, 86 xác nhận | 10/10, 86 xác nhận |
| Laravel Pint | Đạt | Đạt |
| Chromium máy tính: tìm kiếm đến biên nhận | Đạt | Đạt |
| Chromium di động: tìm kiếm đến biên nhận | Đạt | Đạt |
| POST thiếu CSRF bị từ chối với HTTP 419 | Đạt | Đạt |
| Tài nguyên JavaScript, CSS hoặc yêu cầu XHR/fetch trong hành trình | 0 | 0 |

Trên mỗi phiên Chromium, bảy lần POST là gửi biểu mẫu điều hướng trang. Tìm kiếm, lọc, sắp xếp, thay đổi số lượng, xóa sách, báo lỗi checkout và tạo biên nhận đều hoạt động không cần JavaScript. Tải lại trang vẫn thấy biên nhận trong phiên hiện tại.

Trong lượt dò ban đầu, PHPUnit báo cấu hình trỏ tới thư mục Unit không có trong mã nguồn; sau khi sửa, test phát hiện trang lỗi 404 mặc định của Laravel còn CSS. Đã chỉnh cả hai trước hai lượt chốt. Không có hạng mục chức năng nào trượt trong hai lượt chốt.

Phạm vi: bản demo chạy cục bộ, chưa xác minh hosting, tải lớn hoặc trình duyệt ngoài Chromium. Không có thanh toán hay giao hàng thật. HTML dùng định dạng mặc định của trình duyệt.
