// ===============================
// 🔥 IMPORTS
// ===============================
const express = require("express")
const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const cors = require("cors")

// ===============================
// 🔥 APP CONFIG
// ===============================
const app = express()
app.use(express.json())
app.use(cors())

// ===============================
// 🔥 DATABASE CONNECTION
// ===============================
mongoose.connect("mongodb://127.0.0.1:27017/skillforge")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ DB Error:", err))

// ===============================
// 🔥 USER SCHEMA
// ===============================
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
}, { timestamps: true })

const User = mongoose.model("User", userSchema)


// ===================================================
// 🔥 SIGNUP ROUTE
// ===================================================
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body

  try {
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" })
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = new User({
      name,
      email,
      password: hashedPassword
    })

    await newUser.save()

    res.status(201).json({ message: "Signup successful" })

  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "Server error" })
  }
})


// ===================================================
// 🔑 LOGIN ROUTE WITH JWT
// ===================================================
app.post("/login", async (req, res) => {
  const { email, password } = req.body

  try {
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" })
    }

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ message: "User not found" })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" })
    }

    const token = jwt.sign(
      { id: user._id },
      "secretkey123",
      { expiresIn: "1d" }
    )

    console.log("Generated Token:", token)

    res.json({
      message: "Login successful",
      token
    })

  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "Server error" })
  }
})


// ===================================================
// 🔐 JWT MIDDLEWARE
// ===================================================
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json({ message: "Access denied. No token provided." })
  }

  const token = authHeader.split(" ")[1]

  jwt.verify(token, "secretkey123", (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token" })
    }

    req.userId = decoded.id
    next()
  })
}


// ===================================================
// 🔒 PROTECTED DASHBOARD ROUTE
// ===================================================
app.get("/dashboard-data", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password")

    res.json({
      message: "Protected data accessed",
      user
    })

  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "Server error" })
  }
})


// ===================================================
// 🔁 FORGOT PASSWORD
// ===================================================
app.post("/forgot-password", async (req, res) => {
  const { email } = req.body

  try {
    const user = await User.findOne({ email })

    if (!user) {
      return res.status(400).json({ message: "User not found" })
    }

    res.json({ message: "Password reset feature coming soon!" })

  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "Server error" })
  }
})


// ===================================================
// 🚀 START SERVER
// ===================================================
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000")
})