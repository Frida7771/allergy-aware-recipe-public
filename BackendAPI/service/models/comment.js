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
    creationTime: {
        type: Date,
        default: Date.now, // Auto-generate creation time
        immutable: true
    },
    content: {
        type: String,
        required: true
    }
});

const CommentModel = mongoose.model('Comment', commentSchema);
export default CommentModel;