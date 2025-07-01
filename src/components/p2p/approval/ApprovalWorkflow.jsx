import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  MessageSquare,
  Paperclip
} from 'lucide-react';

function ApprovalWorkflow({ workflow, poId, onApprove, onReject, onAddComment, isSubmitting, currentUser }) {
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [comment, setComment] = useState('');

  if (!workflow) return null;
  
  const handleAddComment = () => {
    if (!comment.trim()) return;
    onAddComment(comment);
    setComment('');
    setShowCommentBox(false);
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Approval Workflow</h3>
      <div className="relative">
        {workflow.levels.map((level, index) => (
          <div key={level.level} className="mb-8 relative">
            <div className="flex">
              <div className="flex-shrink-0">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  level.status === 'approved' ? 'bg-green-100' :
                  level.status === 'rejected' ? 'bg-red-100' :
                  workflow.currentLevel === level.level ? 'bg-blue-100' : 'bg-gray-100'
                }`}>
                  {level.status === 'approved' ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : level.status === 'rejected' ? (
                    <XCircle className="w-5 h-5 text-red-600" />
                  ) : workflow.currentLevel === level.level ? (
                    <Clock className="w-5 h-5 text-blue-600" />
                  ) : (
                    <Clock className="w-5 h-5 text-gray-400" />
                  )}
                </div>
                
                {/* Vertical line connecting steps */}
                {index < workflow.levels.length - 1 && (
                  <div className={`absolute left-5 top-10 w-0.5 h-16 ${
                    level.status === 'approved' ? 'bg-green-500' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
              
              <div className="ml-4 flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                  <div>
                    <h4 className="text-base font-medium text-gray-900">Level {level.level}</h4>
                    <p className="text-sm text-gray-600">{level.approver} ({level.role})</p>
                  </div>
                  
                  <div className="flex items-center mt-2 sm:mt-0">
                    {level.status === 'approved' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Approved
                      </span>
                    ) : level.status === 'rejected' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        <XCircle className="w-3 h-3 mr-1" />
                        Rejected
                      </span>
                    ) : workflow.currentLevel === level.level ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        <Clock className="w-3 h-3 mr-1" />
                        Pending
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        <Clock className="w-3 h-3 mr-1" />
                        Waiting
                      </span>
                    )}
                    
                    {level.date && (
                      <span className="ml-2 text-xs text-gray-500">{new Date(level.date).toLocaleDateString()}</span>
                    )}
                  </div>
                </div>
                
                {level.status === 'approved' && level.date && (
                  <div className="mt-2 text-sm text-gray-600">
                    <p>Approved on {new Date(level.date).toLocaleString()}</p>
                  </div>
                )}
                
                {level.status === 'rejected' && level.date && (
                  <div className="mt-2 text-sm text-gray-600">
                    <p>Rejected on {new Date(level.date).toLocaleString()}</p>
                  </div>
                )}
                
                {workflow.currentLevel === level.level && currentUser && currentUser.name === level.approver && (
                  <div className="mt-3 flex space-x-3">
                    <button
                      onClick={() => setShowCommentBox(true)}
                      className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                    >
                      <MessageSquare className="w-3 h-3 mr-1" />
                      Add Comment
                    </button>
                    <button
                      onClick={() => onReject(poId)}
                      disabled={isSubmitting}
                      className="inline-flex items-center px-3 py-1.5 border border-red-300 text-xs font-medium rounded-md text-red-700 bg-white hover:bg-red-50"
                    >
                      <XCircle className="w-3 h-3 mr-1" />
                      Reject
                    </button>
                    <button
                      onClick={() => onApprove(poId)}
                      disabled={isSubmitting}
                      className="inline-flex items-center px-3 py-1.5 border border-green-300 text-xs font-medium rounded-md text-green-700 bg-white hover:bg-green-50"
                    >
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Approve
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Comment Box */}
      {showCommentBox && (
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
              onClick={() => setShowCommentBox(false)}
              className="btn-secondary text-sm"
            >
              Cancel
            </button>
            <button
              className="btn-secondary text-sm"
            >
              <Paperclip className="w-4 h-4 mr-2" />
              Attach Files
            </button>
            <button
              onClick={handleAddComment}
              disabled={!comment.trim()}
              className="btn-primary text-sm"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Add Comment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ApprovalWorkflow;