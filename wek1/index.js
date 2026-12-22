mkdir -p /workspace/wek1
cat << 'EOF' > /workspace/wek1/index.js
const express = require("express");

const app = express();

function greet(name) {
  return `Hello, ${name}!`;
}

app.get("/hello", (req, res) => {
  res.send(greet("World"));
});

app.get("/bye", (req, res) => {
  res.send("Goodbye, World!");
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
EOF