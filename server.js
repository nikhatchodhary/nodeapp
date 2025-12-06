import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json()); 
app.use(express.static("."));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Schema
const userSchema = new mongoose.Schema({
  email: String,
  username: String,
  password: String,
});

const User = mongoose.model("User", userSchema);

// Handle signup
app.post("/signup", async (req, res) => {
  const { email, username, password } = req.body;

  await User.create({ email, username, password });

  res.send(`<h2>Signup Successful!</h2><a href="/">Go Back</a>`);
});

// 🆕 Get all users
app.get("/users", async (req, res) => {
  {
    try{
      const users=await User.find({});
      res.status(200).json({
        count:users.length,
        users,
      });
    }catch(error){
      res.status(500).json({message:"Error fetching users",error});
    }
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));