import Comment from "../models/comment.js";
import User from "../models/user-model.js"; // Import the User model to fetch the username
/**
 * Get all comments for a specific recipe
 */
export const getCommentsByRecipeId = async (recipeId) => {
    try {
        return await Comment.find( {recipeId });
    } catch (error) {
        throw new Error(`Error fetching comments for recipe ID ${recipeId}: ${error.message}`);
    }
};

/**
 * Get all comments for a specific user
 */
/**
 * Get all comments for a specific user and include the username
 */
export const getCommentsByUserId = async (userId) => {
    try {
        console.log(`Fetching comments for userId: ${userId}`); // Debugging log
        // Fetch comments for the specific user
        const comments = await Comment.find({ creator: userId });
        console.log("Fetched Comments:", comments); // Log fetched comments

        // Map comments to include the username
        const commentsWithUsernames = await Promise.all(
            comments.map(async (comment) => {
                const user = await User.findById(comment.creator);
                if (user) {
                    comment.creator = user.userName; // Replace creator ID with username
                } else {
                    comment.creator = 'Unknown User'; // Default if user not found
                }
                return comment;
            })
        );

        console.log("Comments with usernames:", commentsWithUsernames); // Log comments with usernames
        return commentsWithUsernames;
    } catch (error) {
        console.error("Error fetching comments:", error); // Log error for debugging
        throw new Error(`Error fetching comments for user ID ${userId}: ${error.message}`);
    }
};



/**
 * Add a comment to a specific recipe
 */
export const addCommentToRecipe = async (recipeId, commentData) => {
    try {
        const newComment = new Comment({
            ...commentData,
            recipeId, // Ensure the recipeId is correctly associated
        });
        return await newComment.save();
    } catch (error) {
        throw new Error(`Error adding comment to recipe ID ${recipeId}: ${error.message}`);
    }
};

/**
 * Delete all comments for a specific recipe
 */
export const deleteComment = async (commentId) => {
    try {
        const result = await Comment.findByIdAndDelete(commentId);
        if (!result) {
            throw new Error("Comment not found");
        }
    } catch (error) {
        throw new Error(`Error deleting comment with ID ${commentId}: ${error.message}`);
    }
};

export const addCommentByUserId = async (userId, commentData) => {
    try {
        // Fetch the user details
        const user = await User.findById(userId);
        if (!user) {
            throw new Error(`User with ID ${userId} not found`);
        }

        console.log("Fetched User:", user); // Log the entire user object
        const username = user.userName; // Correctly reference userName
        if (!username) {
            throw new Error("Username is missing for the fetched user");
        }

        console.log("Username assigned to comment:", username); // Debug log

        // Create a new comment with all required fields
        const newComment = new Comment({
            id: commentData.id || userId, // Use provided ID or fallback to userId
            recipeId: commentData.recipeId,
            content: commentData.content,
            creator: username, // Set the creator explicitly
        });

        console.log("New Comment Object:", newComment); // Log the comment object before saving

        // Save the new comment
        return await newComment.save();
    } catch (error) {
        console.error("Error in addCommentByUserId:", error); // Log the error for debugging
        throw new Error(`Error adding comment for user ID ${userId}: ${error.message}`);
    }
};


export const deleteCommentByUserId = async (userId, commentId) => {
    try {
        const comment = await Comment.findOneAndDelete({ _id: commentId, creator: userId });
        return comment;
    } catch (error) {
        throw new Error(`Error deleting comment with ID ${commentId} for user ID ${userId}: ${error.message}`);
    }
};
