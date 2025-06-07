const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

// Load environment variables first
dotenv.config();

const PORT = process.env.PORT || 8080;

const { router: authRoutes } = require("./routes/auth");
const { router: postRoutes } = require("./routes/post");
const { router: userRoutes } = require("./routes/user");

const app = express();

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use("/images", express.static(path.join(__dirname, "images")));

app.use("/auth", authRoutes);
app.use("/posts", postRoutes);
app.use("/user", userRoutes);

// Global error handler
app.use((err, req, res, next) => {
	console.error(err.stack);
	res.status(500).json({ message: "Something went wrong!" });
});

// Connect to MongoDB
mongoose
	.connect(process.env.M_URI, {
		connectTimeoutMS: 30000,
		socketTimeoutMS: 30000,
	})
	.then(() => {
		console.log("✅ MongoDB connected");
		app.listen(PORT, () => {
			console.log(`🚀 Server running on port ${PORT}`);
		});
	})
	.catch((err) => {
		console.error("❌ MongoDB connection error:", err.message);
		process.exit(1);
	});
