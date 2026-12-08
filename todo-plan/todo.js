const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, items: [] };
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function parseId(raw) {
  if (!raw || !/^[1-9]\d*$/.test(raw)) {
    fail(`Số việc không hợp lệ: "${raw || ''}".`);
  }
  return Number(raw);
}

function cleanTitle(raw) {
  const title = (raw || '').trim();
  if (!title) {
    fail('Tên việc không được rỗng.');
  }
  return title;
}

function isRealDate(raw) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw || '');
  if (!m) return false;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function main() {
  const [cmd, ...args] = process.argv.slice(2);

  if (cmd === 'add') {
    const words = [...args];
    let due = null;
    const dueIndex = words.indexOf('--due');
    if (dueIndex !== -1) {
      const rawDue = words[dueIndex + 1];
      if (!rawDue) {
        fail('Thiếu ngày sau --due (dạng YYYY-MM-DD).');
      }
      if (!isRealDate(rawDue)) {
        fail(`Ngày hạn không hợp lệ: "${rawDue}".`);
      }
      due = rawDue;
      words.splice(dueIndex, 2);
    }
    const title = cleanTitle(words.join(' '));
    const data = loadData();
    const item = { id: data.nextId, title, done: false };
    if (due) item.due = due;
    data.items.push(item);
    data.nextId += 1;
    saveData(data);
    console.log(`Đã thêm #${item.id}: ${item.title}`);
    return;
  }

  if (cmd === 'list') {
    const data = loadData();
    if (data.items.length === 0) {
      console.log('Chưa có việc nào.');
      return;
    }
    for (const item of [...data.items].sort((a, b) => a.id - b.id)) {
      const duePart = item.due ? ` (hạn ${item.due})` : '';
      console.log(`#${item.id} [${item.done ? 'x' : ' '}] ${item.title}${duePart}`);
    }
    return;
  }

  if (cmd === 'done') {
    const id = parseId(args[0]);
    const data = loadData();
    const item = data.items.find((x) => x.id === id);
    if (!item) {
      fail(`Không tìm thấy việc #${id}.`);
    }
    item.done = true;
    saveData(data);
    console.log(`Đã xong #${item.id}: ${item.title}`);
    return;
  }

  if (cmd === 'rename') {
    const id = parseId(args[0]);
    const title = cleanTitle(args[1]);
    const data = loadData();
    const item = data.items.find((x) => x.id === id);
    if (!item) {
      fail(`Không tìm thấy việc #${id}.`);
    }
    item.title = title;
    saveData(data);
    console.log(`Đã đổi tên #${item.id}: ${item.title}`);
    return;
  }

  if (cmd === 'delete') {
    const id = parseId(args[0]);
    const data = loadData();
    const idx = data.items.findIndex((x) => x.id === id);
    if (idx === -1) {
      fail(`Không tìm thấy việc #${id}.`);
    }
    const [removed] = data.items.splice(idx, 1);
    saveData(data);
    console.log(`Đã xóa #${removed.id}: ${removed.title}`);
    return;
  }

  fail('Cách dùng: node todo.js add "<tên việc>" [--due YYYY-MM-DD] | list | done <số> | rename <số> "<tên mới>" | delete <số>');
}

main();
