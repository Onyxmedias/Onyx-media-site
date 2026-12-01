const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

// Serve only the site page, so server files like package.json stay private.
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Send any other address back to the home page.
app.use((req, res) => {
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Onyx Media site running on port ${port}`);
});
