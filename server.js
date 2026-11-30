
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("NEXORA Backend is Running!");
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (
    email === "vishal@gmail.com" &&
    password === "123456"
  ) {
    return res.json({
      success: true,
      message: "Login Successful!"
    });
  }

  res.status(401).json({
    success: false,
    message: "Invalid email or password"
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
