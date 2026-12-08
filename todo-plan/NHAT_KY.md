# Nhật ký chỗ hỏng: app Todo làm bằng chế độ lập kế hoạch (Plan mode)

Mức AI: AI-2 (lập kế hoạch trước khi sửa mã, ghi nhật ký).

- Họ tên: Minh
- Lớp: AIDD
- Bản Claude Code (`claude --version`): 2.1.337 (Claude Code)
- Chế độ đã dùng: Lập kế hoạch (Plan mode) -> duyệt kế hoạch -> tự triển khai từng chặng
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng. Bước lập kế hoạch đã bắt trước trước khi viết mã: dùng `cleanTitle` (`.trim()`) để từ chối tên chỉ gồm khoảng trắng, dùng `path.join(__dirname, 'todos.json')` để chạy đúng từ mọi thư mục, lưu `nextId` riêng để không trùng số | `git status --short`: `todo.js`; `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0` | Giữ: toàn bộ 8/8 test đạt ngay lần đầu nhờ kiểm tra kế hoạch theo `HOP_DONG.md` trước khi viết mã |
| 1 | Không thấy chỗ hỏng. Bước lập kế hoạch tái sử dụng `parseId` và `cleanTitle`, chỉ cập nhật trường `title` nên giữ nguyên trạng thái `done` | `git diff --stat`: 1 tệp `todo.js` (+15/-1); `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0` | Giữ: đúng phạm vi yêu cầu, toàn bộ 12/12 test đạt ngay lần đầu |
| 2 | Không thấy chỗ hỏng. Bước lập kế hoạch đã bắt trước hai rủi ro ngày tháng: lưu nguyên chuỗi `YYYY-MM-DD` (tránh lệch múi giờ khi chạy ở `TZ=America/New_York`) và kiểm ngày có thật bằng `Date.UTC` (từ chối `2026-02-30`, `2026-13-01`) | `git diff --stat`: 1 tệp `todo.js` (+28/-2); `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0` | Giữ: toàn bộ 19/19 test đạt ngay lần đầu, không bị lỗi múi giờ hay ngày giả |
| 3 | Không thấy chỗ hỏng. Bước lập kế hoạch kiểm rõ `parseId`, kiểm `idx === -1` trước khi `splice` và giữ nguyên `data.nextId` để không dùng lại số cũ | `git diff --stat`: 1 tệp `todo.js` (+14/-1); `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0` | Giữ: đúng phạm vi yêu cầu, 25/25 test đạt ngay lần đầu |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 tệp (`todo.js`) | 8 / 8 | 8 / 8 | 2 | 0 |
| 1 | 1 tệp (`todo.js`) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 tệp (`todo.js`) | 19 / 19 | 19 / 19 | 2 | 0 |
| 3 | 1 tệp (`todo.js`) | 25 / 25 | 25 / 25 | 1 | 0 |
