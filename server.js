const express = require("express");
const cors = require("cors");
const http = require("http");
const socketIo = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./ads.db');

// Initialize the database table
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS ads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    url TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});
let adId = 0;

app.post("/submit-ad", (req, res) => {
  const { title, url } = req.body;
  const query = `INSERT INTO ads (title, url) VALUES (?, ?)`;

  db.run(query, [title, url], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    const newAd = { id: this.lastID, title, url };
    io.emit('new-ad', newAd); // Real-time notification to the extension
    res.json({ success: true, id: this.lastID });
  });
});

app.get("/get-ads", (req, res) => {
  db.all("SELECT * FROM ads ORDER BY timestamp DESC", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

io.on('connection', (socket) => {
  console.log('A user connected');
  socket.on('disconnect', () => {
    console.log('A user disconnected');
  });
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
