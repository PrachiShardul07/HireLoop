// backend/models/posts.model.js
import mongoose from "mongoose";

const PostSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  body: {
    type: String,
    required: true
  },
  media: {
    type: String,
    default: ""
  },
  fileType: {
    type: String,
    default: ""
  },
  likes: {
    type: Number,
    default: 0
  },
  active: {
    type: Boolean,
    default: true
  },
  comments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Comment"
  }]
}, { timestamps: true });

const Post = mongoose.model("Post", PostSchema);
export default Post;
