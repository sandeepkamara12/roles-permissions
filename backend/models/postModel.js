import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
        trim: true
    },
    description:{
        type: String,
        required: true,
        trim: true
    },
    categories:{
        type: [{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Categories',
            required:false
        }],
        required: false
    },
}, { timestamps: true });

const Posts = mongoose.model("Posts", postSchema);
export default Posts;