# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Sinh Vien
- Lớp: CNTT1
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (chuỗi `USAGE`) | Giữ | Agent thêm `delete` và `clear` vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ đổi nội dung chuỗi USAGE; `node todo.js abc` in câu hướng dẫn có `delete` và `clear` |
| `src/tasks.js` — hàm `addTask`, `listTasks`, `markDone`, `renameTask` | Giữ | Bốn hàm này không bị đổi so với bản đã duyệt; logic add/list/done/rename còn nguyên | `git diff HEAD~1 HEAD -- src/tasks.js`: chỉ thấy dòng thêm `removeTask` và `clearDone`, không có thay đổi ở bốn hàm cũ |
| `src/store.js` dòng 6: `const DATA_FILE = 'todos.json'` (đường dẫn tương đối) | Sửa | Bản đã duyệt dùng `path.join(__dirname, '..', 'todos.json')` — đường dẫn tuyệt đối so với vị trí file. Agent đổi sang đường dẫn tương đối khiến test 0.8 (chạy từ thư mục cha) thất bại | `node ../chay_test.js`: not ok 0.8; `git diff HEAD~1 HEAD -- src/store.js`: thấy dòng `-  const DATA_FILE = path.join(...)` đổi thành `+  const DATA_FILE = 'todos.json'`; sửa lại thành `path.join(__dirname, '..', 'todos.json')` → test 0.8 xanh |
| `src/tasks.js` — `removeTask`: `findIndex` không kiểm tra `-1`, không dùng `parseId` | Sửa | Khi số không có, `findIndex` trả về `-1`; `splice(-1,1)` xóa phần tử cuối cùng thay vì báo lỗi. Không dùng `parseId` nên `delete abc` cũng xóa phần tử cuối | `node todo.js delete 9` (3 việc): mã thoát 0, xóa nhầm #3; `node todo.js delete abc`: mã thoát 0, xóa nhầm #3 — tests 3.2, 3.3, 3.4 đỏ; sửa thêm kiểm `index === -1` và dùng `parseId` → ba test xanh |
| `src/tasks.js` — `clearDone`: `fs.writeJsonSync(...)` | Sửa | `fs.writeJsonSync` là hàm của thư viện `fs-extra`, không có trong Node tích hợp; gọi sẽ ném `TypeError: fs.writeJsonSync is not a function`. Vi phạm hợp đồng "chỉ dùng mô-đun có sẵn của Node" | `node todo.js clear`: mã thoát 1, lỗi `TypeError: fs.writeJsonSync is not a function` — tests 4.1, 4.2, 4.3 đỏ; sửa thành `store.save({ ...data, tasks: remaining })` → ba test xanh |
