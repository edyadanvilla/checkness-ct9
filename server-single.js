
const express = require('express');
const fs = require('fs');
const multer = require('multer');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '50mb' }));
app.use(express.static(__dirname));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, __dirname),
  filename: (req, file, cb) => {
    const ext = (file.originalname.split('.').pop() || 'jpg').toLowerCase();
    cb(null, 'photo-' + Date.now() + '-' + Math.random().toString(36).slice(2) + '.' + ext);
  }
});
const upload = multer({ storage });

app.head('/save', (req,res)=> res.sendStatus(200));

app.post('/save', (req, res) => {
  fs.writeFileSync(__dirname + '/data.json', JSON.stringify(req.body, null, 2));
  res.json({ ok: true, path: 'data.json' });
});

app.post('/upload', upload.single('photo'), (req, res) => {
  res.json({ ok: true, path: req.file.filename });
});

app.listen(PORT, () => console.log('Servidor en http://localhost:' + PORT));
