const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const authRoutes = require("./routes/auth");
const profileRoutes = require("./routes/profile");

const app = express();
const PORT = 5001;


app.use(cors());
app.use(bodyParser.json());


app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);


app.get("/", (req, res) => {
  res.send("UGCC Backend Running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
