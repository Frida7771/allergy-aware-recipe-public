import React from 'react';
import { Comment } from '../models/comment';
import styles from '../styles/components/CommentItem.module.css';

interface CommentItemProps {
  comment: Comment;
  onDelete: (commentId: string) => void;
}

const CommentItem: React.FC<CommentItemProps> = ({ comment, onDelete }) => {
  const handleDelete = () => {
    onDelete(comment.id);
  };

  return (
    <div className={styles.commentItem}>
      <div className={styles.header}>
        <strong>{comment.creator}</strong>
        <span>{new Date(comment.creationTime).toLocaleString()}</span>
        <button onClick={handleDelete} className={styles.deleteButton}>
          Delete
        </button>
      </div>
      <p>{comment.content}</p>
    </div>
  );
};

export default CommentItem;
