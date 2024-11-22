import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
    id: { 
        type: String, 
        required: true 
    },
    recipeId: { 
        type: String, 
        required: true 
    },
    creator: {
        type: String, 
        required: true 
    },
    createdTime: { 
        type: String, 
        required: true 
    },
    content: {
        type: String,
        required: true
    }
});

const CommentModel = mongoose.model('Comment', commentSchema);
export default CommentModel;