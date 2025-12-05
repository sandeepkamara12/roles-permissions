import mongoose from "mongoose";

const likeSchema = new mongoose.Schema({
    user_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'Users',
        required: true,
    },
    post_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Posts',
        required: true,
    },
}, { timestamps: true });

const Likes = mongoose.model("Likes", likeSchema);
export default Likes;  