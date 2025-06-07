const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  name: { type: String },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  isVerified: { type: Boolean, default: false },
  imageUrl: { type: String, default: "/default-avatar.png" },
  sub: { 
    type: String, 
    default: () =>Date.now().toString(),
    index: true 
  },
  posts: [{ type: mongoose.Schema.Types.ObjectId, ref: "Post" }]
});


module.exports = mongoose.model("User", userSchema);