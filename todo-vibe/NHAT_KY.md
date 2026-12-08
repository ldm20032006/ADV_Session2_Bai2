# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Sinh Vien
- Lớp: CNTT1
- Bản Claude Code (`claude --version`): 2.1.274 (Claude Code)
- Chế độ đã dùng: manual mode on
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 0`: # pass 8, # fail 0 — toàn bộ 8 test lần 0 qua, bao gồm kiểm tên rỗng, khoảng trắng, chạy từ thư mục khác | Giữ |
| 1 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 1`: # pass 12, # fail 0 — 4 test rename qua, test lần 0 vẫn xanh | Giữ |
| 2 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 2`: # pass 19, # fail 0 — 7 test hạn qua, bao gồm kiểm múi giờ Việt Nam/UTC/New York và ngày không có thật | Giữ |
| 3 | Sau khi xóa việc cuối (#3) rồi add, việc mới được số 3 thay vì 4 — vi phạm quy tắc "số không được dùng lại" | `node ../starter/kiem_thu/chay.js 3`: # pass 24, # fail 1 (not ok 3.5: list sau delete 3 rồi add mong đợi #4 nhưng thực tế #3) | Sửa: đổi cấu trúc lưu dữ liệu sang `{ nextId, items }` để nextId không reset về max(id)+1 sau khi xóa; chạy lại test: # pass 25, # fail 0 |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 (todo.js mới) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | 1 (todo.js sửa) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 (todo.js sửa) | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | 1 (todo.js sửa) | 24 / 25 | 25 / 25 | 1 | 0 |
