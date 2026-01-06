const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());

function logger(req, res, next) {
  const log = `${new Date().toISOString()} | ${req.method} ${req.url}\n`;
  fs.appendFile("server.log", log, err => {
    if (err) console.error("Log write failed");
  });
  next();
}

app.use(logger);

app.get("/", (req, res) => {
  res.json({ message: "Logging system active" });
});

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

app.listen(3000, () => {
  console.log("Backend logging system running on port 3000");
});
