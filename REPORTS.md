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

## Bản giao diện chờ Hưng xem — nhánh hưng, nền 7c85ceeb8ed6ef621e894792b0b797af2c141619

Checkout mới trên Dot Cloud, chưa commit, push hay triển khai. Các ghi chú duyệt phía trên chỉ áp dụng cho bản cũ. Graphify chạy cục bộ trước khi đọc mã (228 nút, 282 cạnh). Đối chiếu trực tiếp Blade và CSS cho các phần không có ký hiệu trong đồ thị.

### Hallmark 2.0.0 — redesign, full, app, editorial

- Mục tiêu là để người đọc Việt nhìn được sách, giá và đường vào giỏ ngay từ đầu. Giữ tên OrangeBook, lời giới thiệu, dữ liệu tám sách minh họa, giá, tác giả, liên kết, biểu mẫu và trình tự thao tác. Không thêm đánh giá hay nội dung bán hàng.
- Trước sửa, trên khung 1280 × 800, ô tìm kiếm riêng và hình lớn đẩy giá cùng nút mua xuống dưới màn hình. Bốn bìa chung một cảnh, khung lồng nhau làm khó phân biệt từng sách. Nút bị vô hiệu hóa chỉ giảm độ mờ. Cảnh báo checkout trải rộng hơn biểu mẫu. Bản cũ có lợi thế là bìa trên điện thoại lớn hơn.
- Bản mới giữ cam cháy cho hành động chính, dùng nền giấy, tiêu đề serif và chữ hệ thống. Tìm kiếm cùng hàng điều hướng trên màn hình rộng. Hình trang trí tách khỏi chữ. Kệ hai cột trên điện thoại và bốn cột trên desktop, tên sách đầy đủ được xuống dòng. Đáy cả bốn nút trang chủ ở 783,56 px trên khung 1280 × 800. Tại 320 px rút gọn gợi ý mới thành “Tên sách hoặc tác giả”, giữ nhãn “Tìm sách”. Ngăn cách tác giả, thể loại, số lượng bằng khoảng cách và đường kẻ. Không cắt nội dung.
- Chi tiết, giỏ, checkout và thông báo dùng cùng thang khoảng cách, màu và tiêu điểm. Căn điều khiển giỏ cạnh thông tin sách khi đủ rộng. Căn cảnh báo theo form và giữ liên kết tới từng trường sai. Giữ chế độ tương phản cao, không chuyển động, không tài nguyên ngoài, không mã JavaScript phía ứng dụng. Chỉ sửa resources/store.css, resources/views/store.blade.php, resources/views/components/card.blade.php và nối báo cáo này.

### Kiểm tra trước và sau

Chạy sloplint.mjs trên resources/store.css với --genre editorial --scope app --render, lần đầu --before và lần sau --kept, qua URL đang chạy. Sáu màn hình gồm trang chủ, danh mục, chi tiết vuon-nho, giỏ trống, checkout trống và trợ giúp. Mỗi lần có 30 ảnh. Khi hai lần chạy dùng hai phiên Laravel khác nhau, kiểm tra kept ban đầu so cả giá trị CSRF ngẫu nhiên và báo mất trường. Chạy lại cả cặp qua bộ chuyển tiếp GET cục bộ giữ cookie trong một phiên trống, không sửa phản hồi hoặc cấu hình CSRF. Kiểm tra giao dịch bên dưới chạy trực tiếp qua public/index.php trong phiên riêng.

| Hallmark | FAIL | REFLEX chưa xử lý | WARN | WAIVED |
|---|---:|---:|---:|---:|
| Trước | 36 | 29 | 20 | 0 |
| Sau | 0 | 0 | 1 | 11 |

Giữ 13/13 liên kết, 6/6 trường và 14/14 tiêu đề theo kept. Miễn 49b cho 11 lần xuất hiện liên kết tựa sách hai dòng ở 320 px để giữ nguyên tên và cỡ chữ. F7 cảnh báo nhóm điều khiển chung quy tắc khung. Giữ chiều cao chạm đồng nhất, phân biệt bằng màu nền, viền và chữ. Ảnh đối chiếu trong compare.html đi kèm, ảnh có dữ liệu giỏ, thanh toán và lỗi ở thư mục journeys.

### Hai lượt độc lập trên cùng mã giao diện

| Kiểm tra | Lượt 1 | Lượt 2 |
|---|---|---|
| PHP 8.4.28, PHPUnit 11.5.58 | 27/27, 425 xác nhận | 27/27, 425 xác nhận |
| Pint --test | Đạt | Đạt |
| Chromium 143, JavaScript tắt, giảm chuyển động, 320 / 390 / 768 / 1280 / 1920 px | 5/5 | 5/5 |
| CSS đúng tệp, HTTP 200, text/css, không tràn ngang | Đạt | Đạt |
| Tồn kho giả bằng không trên máy chủ thử, danh mục và chi tiết ở 320 / 1280 | Đạt | Đạt |

Mỗi lượt kiểm tra Tab qua liên kết bỏ qua, logo, danh mục, trợ giúp, giỏ và tìm kiếm. Dùng bàn phím để tìm không dấu, chọn thể loại và thứ tự giá, mở sách, thêm, tăng, giảm, sang checkout, nhập sai điện thoại, theo liên kết cảnh báo, nhập lại và nhận mã OB-. Có kiểm tra giỏ trống, truy vấn dài không kết quả, lỗi 404 và đích liên kết bỏ qua. Không có yêu cầu script, XHR, fetch hay tài nguyên ngoài từ trang. Lần dò ban đầu dùng select_option chưa xác nhận bộ lọc như mong đợi. Đã đổi sang thao tác bàn phím thực và xác minh số kết quả.

Giới hạn zoom: Chromium headless không áp dụng mức zoom trong hồ sơ thử (DPR vẫn 1). Chrome for Testing 143 bị môi trường từ chối socket khi khởi động. Hai lượt kiểm tra bổ sung đều chạy toàn luồng ở 640 × 400 CSS px, DPR 2, tương ứng vùng nội dung của 1280 × 800 thu hẹp một nửa. Đây là mô phỏng reflow, chưa xác minh thao tác zoom 200% thật.

Chưa thử thiết bị di động thật, trình đọc màn hình, Safari hoặc Firefox. Luồng đặt hàng chỉ là mô phỏng.

## Phản hồi khi bấm và chuyển trang — 23/12/2026

Tiếp nối bản Hallmark ở trên trên nhánh `hưng`. Khôi phục đúng checkout và đối chiếu gói trước bằng SHA-256 cùng phép kiểm tra áp ngược. Không đổi tuyến, PHP xử lý nghiệp vụ, dữ liệu, kiểm thử ứng dụng hoặc cơ chế xác thực. Đây là kết quả kiểm thử kỹ thuật, không phải biên bản duyệt giao diện.

### Quan sát và quyết định

- Trước sửa, trên Chromium 143 tắt JavaScript, nút giữ ở trạng thái active vẫn có transform none, thời gian chuyển 0 giây. Liên kết logo cao 36 px, tiêu đề đầu tiên cao 41 px ở 390 và 25 px ở 1280. Từ trang chủ tới danh mục chưa có hoạt ảnh.
- Bản chốt tăng vùng bấm lên tối thiểu 44 px, giới hạn hover cho con trỏ chính xác, giữ viền bàn phím tức thì. Bấm xuống 1 px trong 72 ms và trở về trong 120 ms. Trình duyệt gửi form bình thường khi thả nút. Không chờ animation, không giả lập tiến độ hoặc thêm JavaScript.
- Khi hỗ trợ chuyển tài liệu cùng nguồn và không yêu cầu giảm chuyển động, CSS dùng `@view-transition` với navigation auto, đặt tên riêng cho tiêu đề và làm dịu nội dung trong 140 ms. Chỉ animate transform và opacity. Bản thử chụp toàn trang hoặc main làm thao tác nhanh trúng HTML hoặc BODY thay vì điều khiển. Bản chốt chỉ chụp h1. Đã kiểm tra điểm bấm trong lúc chuyển trên thanh điều hướng, logo, ô tìm kiếm và nút lọc.
- Với reduced motion, không bật chuyển tài liệu và không dịch nút. Sáu điều hướng thử khi gỡ riêng khai báo opt-in trong trình thử đều hiển thị ngay, không ghi nhận hoạt ảnh. Đây là mô phỏng thiếu tính năng, chưa chạy trên engine không hỗ trợ. Không hứa mọi lần chuyển, đặc biệt Back/Forward hay redirect, đều có hiệu ứng.
- Đo tham khảo trên máy chủ phát triển ở loopback, sáu lần qua lại trang chủ và danh mục mỗi chế độ. Trung vị TTFB / DOMContentLoaded lần lượt 121 / 173 ms khi bật và 109 / 129 ms khi mô phỏng bỏ opt-in. Mẫu nhỏ, khác điều kiện chặn CSS, không dùng để kết luận tải nhanh hơn. Một phép dò kéo chuột khỏi nút khi đang giữ bị treo và lần dò có giới hạn thời gian không hoàn thành. Hai lượt cuối dùng bấm và thả trên đúng nút, chưa xác nhận hủy bằng kéo ra ngoài.

### Kiểm tra mã chốt

Hai lượt độc lập, mỗi lượt khởi động PHP lại và dùng ngữ cảnh Chromium mới. JavaScript tắt. Vào trực tiếp public/index.php. Không có request script, XHR, fetch hoặc tài nguyên từ xa trong luồng đã đo.

| Phép thử | Lượt 1 | Lượt 2 |
|---|---|---|
| PHPUnit 11.5.58 trên PHP 8.4.28 | 27/27, 425 xác nhận | 27/27, 425 xác nhận |
| Pint --test | Đạt | Đạt |
| Bàn phím, CSS HTTP 200 đúng MIME và nội dung, không tràn ngang, mục tiêu bấm hiển thị từ 44 px, 320/390/768/1280/1920 | 5/5 | 5/5 |
| Cảm ứng mô phỏng 320/390/768, chuột 1280/1920, thêm lần giảm chuyển động ở 1280 | 6/6 | 6/6 |
| Chuyển sang danh mục ghi nhận page-in khi cho phép, không có animation khi giảm chuyển động | 4/4 thường, 2/2 giảm | 4/4 thường, 2/2 giảm |
| Biên nhận, Back/Forward, mỗi hành trình chuột/chạm đúng 4 POST (thêm, tăng, giảm, đặt) | Đạt | Đạt |
| Tìm kiếm, lọc, lỗi điện thoại và quay lại trường sai, giỏ trống, hết hàng thử, 404, reflow 640 × 400 DPR 2 | Đạt | Đạt |

Hallmark sloplint --render --kept trên cùng sáu màn hình so với nền Git vẫn giữ 13/13 liên kết, 6/6 trường, 14/14 tiêu đề. Kết quả 0 FAIL, 0 REFLEX chưa xử lý, 1 WARN F7 và 11 WAIVED 49b với lý do như trên. Không có miễn trừ cho chuyển động. Ở 1280 × 800, đáy bốn nút trên trang chủ sau khi tăng vùng bấm ở khoảng 790,5 px. Chưa thử màn hình cảm ứng vật lý, trình đọc màn hình, zoom trình duyệt thật, Firefox hay Safari.

SHA-256 của các tệp UI trước và sau mỗi lượt trùng nhau.

```text
c0d4078f11a134663c5f0c95eb0a905b2b898e35e5790c44b4b8b09e9eddc123  resources/store.css
e8d6e56f5bc7fb2e6954932c31eb4f1e6df50ad1660f4d5e46fbbeac9b26b657  resources/views/store.blade.php
18b2501d60de6c66e8f84698686eb527a195851a1bd67b05fff9604bda7f8cf3  resources/views/components/card.blade.php
```

### Kiểm tra bổ sung sau khi push 2393a1f — 23/12/2026

Đã xác nhận GitHub nhánh hưng ở 2393a1ffa635c135ec3d92fe8a68e04c56ed60bc, main vẫn ở ec88799. Không sửa mã ứng dụng. Kiểm tra bổ sung trên Chromium 143.0.7499.0 tắt JavaScript, hai lượt độc lập đều đạt 6/6 trường hợp. Mỗi lượt thử chuột 1280 px và cảm ứng mô phỏng 390 px với ba chế độ thường, giảm chuyển động và giả lập không bật chuyển tài liệu.

- Dùng CDP giữ nút thêm 180 ms, kéo chuột ra ngoài 72 px rồi thả hoặc gửi touchCancel. Sau 260 ms không còn :active hoặc transform, không đổi trang, không POST. Bấm lại đúng nút gửi một POST, giỏ có đúng một cuốn. Phép dò chuột xác nhận :active khi đang giữ. Với touchStart mô phỏng, Chromium không báo :active tại thời điểm đo nên chỉ xác nhận hủy an toàn.
- Vào danh mục rồi bấm ngay liên kết giỏ bằng tọa độ, không chờ hiệu ứng kết thúc. Điểm bấm nằm trong liên kết ở cả 12 trường hợp. Cả 4 mẫu thường ghi nhận page-in và content-in ngay trước bấm. 8 mẫu giảm chuyển động và dự phòng không thấy hoạt ảnh. Không bấm hụt. Thời gian từ lúc bắt đầu lần bấm tiếp tới tải xong trang đích trên loopback là 131–295 ms, bao gồm xử lý máy chủ, không phải số đo độ trễ cảm ứng.
- Firefox không có sẵn. Dự phòng được mô phỏng bằng cách bỏ riêng khai báo navigation auto trong phản hồi CSS qua Playwright. Phép thăm dò ban đầu đọc tọa độ khi DOMContentLoaded nhưng CSS bị chặn để mô phỏng còn đang tải. Hai lượt chốt lấy tọa độ tại load, không thêm thời gian chờ cố định khi chuyển từ danh mục sang giỏ. Chưa xác minh Firefox hoặc thiết bị cảm ứng thật.
- Chưa xác minh zoom 200% thật. Kiểm tra trước đó ở 640 × 400 CSS px với DPR 2 chỉ mô phỏng bố cục khi vùng hiển thị thu hẹp.
