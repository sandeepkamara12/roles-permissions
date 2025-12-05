const commentSchema = new mongoose.Schema({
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
    comment:{
        type: String,
        required: true,
    }
}, { timestamps: true });

const Comments = mongoose.model("Comments", commentSchema);
export default Comments;  