import { MessageSquare, Paperclip } from 'lucide-react';
import { useState } from 'react';

function CommentBox({ onAddComment, onShowAttachmentModal, onCancel }) {
  const [comment, setComment] = useState('');

  const handleSubmit = () => {
    if (!comment.trim()) return;
    onAddComment(comment);
    setComment('');
    onCancel();
  };

  return (
    <div className="mt-6 bg-white p-4 rounded-lg border border-gray-200">
      <h4 className="text-sm font-medium text-gray-700 mb-2">Add Comment</h4>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows="3"
        className="input w-full"
        placeholder="Enter your comments here..."
      ></textarea>
      <div className="mt-3 flex justify-end space-x-3">
        <button
          onClick={onCancel}
          className="btn-secondary text-sm"
        >
          Cancel
        </button>
        <button
          onClick={onShowAttachmentModal}
          className="btn-secondary text-sm"
        >
          <Paperclip className="w-4 h-4 mr-2" />
          Attach Files
        </button>
        <button
          onClick={handleSubmit}
          disabled={!comment.trim()}
          className={`btn-primary text-sm ${!comment.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <MessageSquare className="w-4 h-4 mr-2" />
          Add Comment
        </button>
      </div>
    </div>
  );
}

export default CommentBox;