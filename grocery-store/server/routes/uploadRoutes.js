const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');

router.post('/', upload.single('image'), (req, res) => {
  res.send(`/${req.file.path.replace('\\', '/')}`);
});

module.exports = router;
