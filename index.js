const express = require('express');
const app = express();

app.get('/', (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  console.log("🚨 Target terdeteksi! IP: " + ip);
  
  // Mengarahkan ke Google agar mereka tidak curiga
  res.redirect('https://www.google.com');
});

app.listen(3000, () => {
  console.log('Radar aktif! Tunggu target...');
});