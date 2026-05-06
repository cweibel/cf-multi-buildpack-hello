const express = require('express');
const { exec } = require('child_process');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  // Call Python script
  exec('python hello.py', (error, stdout, stderr) => {
    if (error) {
      res.send(`Hello from Node.js! (Python error: ${error.message})`);
      return;
    }
    res.send(`Hello from Node.js!<br>Python says: ${stdout}`);
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
