const fs = require('fs');
const DB_FILE = 'db.json';
// --- DATABASE ---
// Agar db.json nahi hai to bana do
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ contacts: [], chats: [] }));
}

function getDB() {
  return JSON.parse(fs.readFileSync(DB_FILE));
}
function saveDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname)); // Saari HTML files yahi se chalegi

// Contacts - Database se lao
app.get('/api/contacts', (req, res) => {
  res.json(getDB().contacts);
});

// Contacts - Database me save karo
app.post('/api/contacts', (req, res) => {
  const db = getDB();
  db.contacts.push(req.body);
  saveDB(db);
  res.json({ status: "success", message: "Contact Database me save ho gaya!" });
});
app.post('/api/chat', (req, res) => {
  let msg = (req.body.message || "").toLowerCase();
  let reply = "Price, Timing, Address, Offer me se kuch pucho!";
  if (msg.includes("price")) reply = "Basic ₹499, Pro ₹999, Premium ₹1999";
  if (msg.includes("timing")) reply = "Subah 9 se Raat 9 baje tak, Sunday bhi khula!";
  if (msg.includes("address")) reply = "Main Road, Aland, Karnataka - 585302";
  if (msg.includes("offer")) reply = "Pro Plan pe 20% OFF! Code: FLOW20";
  res.json({ user: req.body.message, bot: reply, status: "success" });
});

// 2. PAYMENT API
app.post('/api/payment', (req, res) => {
  let { name, amount } = req.body;
  res.json({ success: true, link: `https://razorpay.me/@whatsflowai/${amount}`, message: `${name} ke liye ₹${amount} ka link ban gaya!` });
});

// 3. DASHBOARD API
app.get('/api/dashboard', (req, res) => {
  res.json({ messages: 124, autoReply: 86, contacts: 1240, collection: 4750, team: ["Kiran", "Ahesan", "Hammad"] });
});

app.listen(PORT, () => console.log(`✅ Server chal raha hai: http://localhost:3000/home.html`));