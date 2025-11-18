import React, { useState, useContext } from 'react';
import { useClipboard } from '../hooks/useClipboard';
import { CopyIcon, CheckIcon, DeleteIcon } from '../components/icons';
import { DataContext } from '../context/DataContext';
import type { Comment } from '../types';

const CommentCard: React.FC<{ comment: Comment; onDelete: (id: string) => void }> = ({ comment, onDelete }) => {
  const [copyStatus, copy] = useClipboard();

  return (
    <div className="bg-white p-4 rounded-lg border border-slate-200 flex flex-col sm:flex-row justify-between sm:items-center gap-4 transition-all hover:shadow-md hover:border-slate-300">
      <p className="text-slate-700 font-mono text-sm flex-grow">{comment.text}</p>
      <div className="flex-shrink-0 flex items-center gap-2 self-end sm:self-center">
        <button
          onClick={() => copy(comment.text)}
          className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-indigo-600 bg-indigo-100 rounded-lg hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          aria-label={`Copy comment: ${comment.text}`}
        >
          {copyStatus === 'copied' ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
          {copyStatus === 'copied' ? 'Copied' : 'Copy'}
        </button>
        <button
          onClick={() => onDelete(comment.id)}
          className="p-1.5 text-slate-400 hover:text-red-600 rounded-full hover:bg-red-100 transition-colors"
          aria-label={`Delete comment: ${comment.text}`}
        >
          <DeleteIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

const CommentsPage: React.FC = () => {
  const context = useContext(DataContext);
  const [newCommentText, setNewCommentText] = useState('');

  if (!context) {
    return <div>Loading...</div>;
  }
  const { comments, addComment, deleteComment } = context;

  const handleAddNewComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCommentText.trim()) {
      addComment(newCommentText.trim());
      setNewCommentText('');
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-slate-200 space-y-6">
      <div className="text-left">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Standard Comments</h1>
        <p className="mt-2 text-md text-slate-600">Quickly copy, add, or delete standard screening comments for your reports.</p>
      </div>
      <div className="space-y-4">
        {comments.map((comment) => (
          <CommentCard key={comment.id} comment={comment} onDelete={deleteComment} />
        ))}
      </div>
      <div className="mt-8 pt-6 border-t border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Add New Comment</h2>
        <form onSubmit={handleAddNewComment} className="flex flex-col sm:flex-row gap-4 items-start">
            <textarea
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                placeholder="Enter new comment text..."
                className="flex-grow w-full px-4 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition"
                rows={2}
                required
            />
            <button type="submit" className="px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg shadow-sm hover:bg-indigo-700 transition-colors transform hover:-translate-y-0.5">
                Add Comment
            </button>
        </form>
      </div>
    </div>
  );
};

export default CommentsPage;