# TikTok Phát Nền

Tiện ích Microsoft Edge giữ clip TikTok đang phát khi bạn chuyển sang tab hoặc cửa sổ khác. Bạn vẫn có thể bấm **Pause** để dừng clip theo ý muốn.

Đã thử thành công trên **TikTok 1.0.5.0 từ Microsoft Store trên Windows**. Bản app này chạy bằng Microsoft Edge và dùng tiện ích của hồ sơ Edge tương ứng.

## Cài đặt và sử dụng

1. Tải hoặc clone repo về máy. Nếu tải ZIP từ GitHub, hãy giải nén trước.
2. Mở `edge://extensions` trong Microsoft Edge. Nếu dùng app TikTok từ Microsoft Store, hãy mở hồ sơ Edge mà app sử dụng. Trên máy đã thử, đó là hồ sơ mặc định.
3. Bật **Developer mode** và bấm **Load unpacked**.
4. Chọn thư mục chứa `manifest.json`.
5. Mở lại app TikTok hoặc tải lại tab TikTok. Phát một clip có tiếng rồi chuyển tab hoặc bấm **Alt+Tab** để thử.

Bạn có thể tắt hoặc gỡ tiện ích trong `edge://extensions`, sau đó mở lại TikTok. [Hướng dẫn cài tiện ích cục bộ của Microsoft](https://learn.microsoft.com/en-us/microsoft-edge/extensions/getting-started/extension-sideloading)

## Cách hoạt động

Tiện ích dùng Manifest V3. Script chạy khi trang vừa mở và xử lý tín hiệu mất tiêu điểm của cửa sổ hoặc thay đổi trạng thái hiển thị để TikTok tiếp tục phát clip. Các thao tác với trình phát như **Pause** vẫn hoạt động bình thường.

Script chỉ chạy trên `tiktok.com` và `www.tiktok.com` qua HTTPS. Tiện ích không gửi dữ liệu đi. Bạn có thể nạp mã nguồn trực tiếp vào Edge mà không cần cài thư viện hay chạy lệnh build.
