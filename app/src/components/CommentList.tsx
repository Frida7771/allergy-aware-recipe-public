import React from 'react';
import { Comment } from '../models/Comment';
import CommentItem from './CommentItem';
import styles from '../styles/components/CommentList.module.css';

interface CommentListProps {
  comments: Comment[];
  onDelete: (commentId: string) => void;
}

const CommentList: React.FC<CommentListProps> = ({ comments, onDelete }) => (
  <div className={styles.commentList}>
    {comments.map((comment) => (
      <CommentItem key={comment.id} comment={comment} onDelete={onDelete} />
    ))}
  </div>
);

export default CommentList;
