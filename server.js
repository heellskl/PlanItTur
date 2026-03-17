const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Сервируем фронтенд из папки public
app.use(express.static(path.join(__dirname, 'public')));

const DB_PATH = path.join(__dirname, "database.json");

// Читаем базу данных
function readDB() {
  if (!fs.existsSync(DB_PATH)) fs.writeFileSync(DB_PATH, JSON.stringify({ users: [] }));
  const data = fs.readFileSync(DB_PATH, "utf8");
  return JSON.parse(data || '{"users":[]}');
}

// Пишем в базу данных
function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// Регистрация
app.post("/register", (req, res) => {
  const db = readDB();
  const { firstname, lastname, age, email, pass } = req.body;

  if (!firstname || !lastname || !age || !email || !pass) {
    return res.json({ success: false, message: "Fill all fields" });
  }

  if (db.users.some(u => u.email === email)) {
    return res.json({ success: false, message: "Email already exists" });
  }

  db.users.push({ firstname, lastname, age, email, pass });
  writeDB(db);

  res.json({ success: true, message: "Registration successful!" });
});

// Логин
app.post("/login", (req, res) => {
  const db = readDB();
  const { email, password } = req.body;

  const user = db.users.find(u => u.email === email && u.pass === password);

  if (!user) {
    return res.json({ success: false, message: "Invalid credentials" });
  }

  res.json({ 
    success: true, 
    message: "Login successful!", 
    user: user, 
    redirect: "home_page.html" 
  });
});

// Запуск сервера
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
