const express = require("express");
const cors = require("cors");

require("dotenv").config();

const connectDB = require("./config/db");
const blogRoutes = require("./routes/blogRoutes");

const authRoutes = require("./routes/authRoutes");
const cookieParser = require("cookie-parser");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();

app.use(cors({ origin: ["http://localhost:5173"], credentials: true }));
app.use(express.json());
app.use(cookieParser())

app.use("/api/blogs", authMiddleware, blogRoutes);
app.use("/api/auth", authRoutes);

connectDB();

const PORT = process.env.PORT || 5000;
app.get("/", (req, res) => {
    return res.send("Hello World!");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});