# So sánh Vibe coding (`todo-vibe`) và Plan mode (`todo-plan`)

## Bảng số liệu so sánh

| Tiêu chí (đo được) | Lấy từ | Vibe coding (`todo-vibe`) | Plan mode (`todo-plan`) |
|---|---|---|---|
| Số chỗ hỏng | Số dòng `Sửa` và `Quay lui` trong nhật ký | 3 | 0 |
| Số lần quay lui | Bảng số liệu | 0 | 0 |
| Số tệp bị đổi, cộng bốn lần | `kiem_tra.mjs so-sanh` | 8 (2 + 2 + 2 + 2) | 8 (2 + 2 + 2 + 2) |
| Số test qua ngay sau khi agent xong, từng lần | Bảng số liệu | Lần 0: 7/8; Lần 1: 12/12; Lần 2: 17/19; Lần 3: 25/25 | Lần 0: 8/8; Lần 1: 12/12; Lần 2: 19/19; Lần 3: 25/25 |
| Số lượt gửi cho agent | Bảng số liệu | 4 (1 + 1 + 1 + 1) | 6 (2 + 1 + 2 + 1) |

## Kết quả đo từ `node kiem_tra.mjs so-sanh todo-vibe todo-plan`

```text
D:\ADV\Session02\S02\aidd-s02\todo-vibe
  Lần 0 (8d25979): 2 tệp đổi so với commit "Lần" trước, 1 commit, test 8/8
  Lần 1 (d6d36de): 2 tệp đổi so với commit "Lần" trước, 1 commit, test 12/12
  Lần 2 (d0fc705): 2 tệp đổi so với commit "Lần" trước, 1 commit, test 19/19
  Lần 3 (fdb2c59): 2 tệp đổi so với commit "Lần" trước, 1 commit, test 25/25

D:\ADV\Session02\S02\aidd-s02\todo-plan
  Lần 0 (11bcad5): 2 tệp đổi so với commit "Lần" trước, 1 commit, test 8/8
  Lần 1 (2a0bfc1): 2 tệp đổi so với commit "Lần" trước, 1 commit, test 12/12
  Lần 2 (3dbeeaf): 2 tệp đổi so với commit "Lần" trước, 1 commit, test 19/19
  Lần 3 (a6012c0): 2 tệp đổi so với commit "Lần" trước, 1 commit, test 25/25
```

## Kết luận

1. Ở lần thử này, chế độ lập kế hoạch giúp giảm số chỗ hỏng từ 3 (ở `todo-vibe`) xuống còn 0 (ở `todo-plan`) vì các tình huống biên như tên chỉ gồm khoảng trắng, lệch múi giờ và ngày không có thật đã được soát trước khi viết mã.
2. Nhờ bắt lỗi từ bước lập kế hoạch, tỷ lệ test qua ngay lần chạy đầu ở `todo-plan` đạt 8/8 ở Lần 0 và 19/19 ở Lần 2, cao hơn mức 7/8 và 17/19 của `todo-vibe`.
3. Đổi lại, `todo-plan` cần 6 lượt trao đổi (thêm 2 lượt bổ sung kế hoạch ở Lần 0 và Lần 2) so với 4 lượt ở `todo-vibe`, trong khi tổng số tệp bị đổi qua 4 lần ở cả hai repo đều là 8 tệp và số lần quay lui đều là 0.
4. Tuy nhiên, kết quả sinh mã của agent không cố định giữa các lần chạy nên chỉ 1 cặp thử nghiệm (2 repo, 4 lần giao việc) chưa đủ để kết luận chung cho mọi dự án hay mọi mô hình.
