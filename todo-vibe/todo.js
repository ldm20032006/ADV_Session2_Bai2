// todo.js - App Todo dòng lệnh theo HOP_DONG.md
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

// Dữ liệu lưu dạng { nextId: number, items: [...] }
function docDuLieu() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, items: [] };
  try {
    const raw = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    // Tương thích ngược: nếu file cũ là mảng thuần
    if (Array.isArray(raw)) {
      const nextId = raw.length === 0 ? 1 : Math.max(...raw.map(v => v.id)) + 1;
      return { nextId, items: raw };
    }
    return raw;
  } catch {
    return { nextId: 1, items: [] };
  }
}

function luuDuLieu(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function thoatLoi(msg) {
  console.error(msg);
  process.exit(1);
}

const args = process.argv.slice(2);
const lenh = args[0];

if (lenh === 'list') {
  const { items } = docDuLieu();
  if (items.length === 0) {
    console.log('Chưa có việc nào.');
  } else {
    for (const v of items) {
      const trangThai = v.xong ? '[x]' : '[ ]';
      const han = v.han ? ` (hạn ${v.han})` : '';
      console.log(`#${v.id} ${trangThai} ${v.ten}${han}`);
    }
  }

} else if (lenh === 'add') {
  const ten = (args[1] || '').trim();
  if (!ten) thoatLoi('Lỗi: tên việc không được rỗng.');

  // Kiểm tra --due
  let han = null;
  const iDue = args.indexOf('--due');
  if (iDue !== -1) {
    const ngay = args[iDue + 1];
    if (!ngay || ngay.startsWith('--')) thoatLoi('Lỗi: --due cần có ngày theo dạng YYYY-MM-DD.');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(ngay)) thoatLoi('Lỗi: hạn phải theo dạng YYYY-MM-DD.');
    const [y, m, d] = ngay.split('-').map(Number);
    const dt = new Date(ngay + 'T12:00:00Z');
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() + 1 !== m || dt.getUTCDate() !== d) {
      thoatLoi('Lỗi: ngày không có thật.');
    }
    han = ngay;
  }

  const data = docDuLieu();
  const soMoi = data.nextId;
  const viecMoi = { id: soMoi, ten, xong: false };
  if (han) viecMoi.han = han;
  data.items.push(viecMoi);
  data.nextId = soMoi + 1;
  luuDuLieu(data);
  console.log(`Đã thêm #${soMoi}: ${ten}`);

} else if (lenh === 'done') {
  const so = Number(args[1]);
  if (!args[1] || isNaN(so) || !Number.isInteger(so)) thoatLoi('Lỗi: cần số việc hợp lệ.');
  const data = docDuLieu();
  const v = data.items.find(x => x.id === so);
  if (!v) thoatLoi(`Lỗi: không có việc #${so}.`);
  v.xong = true;
  luuDuLieu(data);
  console.log(`Đã xong #${so}: ${v.ten}`);

} else if (lenh === 'rename') {
  const so = Number(args[1]);
  if (!args[1] || isNaN(so) || !Number.isInteger(so)) thoatLoi('Lỗi: cần số việc hợp lệ.');
  const tenMoi = (args[2] || '').trim();
  if (!tenMoi) thoatLoi('Lỗi: tên mới không được rỗng.');
  const data = docDuLieu();
  const v = data.items.find(x => x.id === so);
  if (!v) thoatLoi(`Lỗi: không có việc #${so}.`);
  v.ten = tenMoi;
  luuDuLieu(data);
  console.log(`Đã đổi tên #${so}: ${tenMoi}`);

} else if (lenh === 'delete') {
  const so = Number(args[1]);
  if (!args[1] || isNaN(so) || !Number.isInteger(so)) thoatLoi('Lỗi: cần số việc hợp lệ.');
  const data = docDuLieu();
  const idx = data.items.findIndex(x => x.id === so);
  if (idx === -1) thoatLoi(`Lỗi: không có việc #${so}.`);
  const v = data.items[idx];
  data.items.splice(idx, 1);
  luuDuLieu(data);
  console.log(`Đã xóa #${so}: ${v.ten}`);

} else {
  const msg = args.length === 0 ? 'Lỗi: chưa nhập lệnh.' : `Lỗi: không hiểu lệnh "${lenh}".`;
  thoatLoi(`${msg}\nCách dùng: node todo.js <add|list|done|rename|delete> [tham số]`);
}
