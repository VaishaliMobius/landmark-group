import { motion } from 'framer-motion';
import { MessageSquare, Paperclip, XCircle, CheckCircle } from 'lucide-react';
import PODetails from './PODetails';
import LineItems from './LineItems';
import ApprovalWorkflow from './ApprovalWorkflow';
import Comments from './Comments';
import AttachmentList from './AttachmentList';
import CommentBox from './CommentBox';

function POExpandedView({ 
  po, 
  department, 
  workflow, 
  comments, 
  attachments, 
  onApprove, 
  onReject, 
  onAddComment, 
  isSubmitting, 
  currentUser,
  showCommentBox,
  setShowCommentBox,
  setShowAttachmentModal
}) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
      className="p-6 bg-gray-50"
    >
      <div className="space-y-6">
        {/* PO Details */}
        <PODetails po={po} department={department} />
        
        {/* Line Items */}
        <LineItems items={po.items} total={po.total} />
        
        {/* Approval Workflow */}
        <ApprovalWorkflow 
          workflow={workflow} 
          poId={po.id} 
          onApprove={onApprove} 
          onReject={onReject} 
          onAddComment={onAddComment}
          isSubmitting={isSubmitting}
          currentUser={currentUser}
          setShowCommentBox={setShowCommentBox}
        />
        
        {/* Comments Section */}
        <Comments comments={comments} poId={po.id} />
        
        {/* Comment Box */}
        {showCommentBox && (
          <CommentBox 
            onAddComment={onAddComment}
            onShowAttachmentModal={() => setShowAttachmentModal(true)}
            onCancel={() => setShowCommentBox(false)}
          />
        )}
        
        {/* Attachments */}
        {attachments && attachments.length > 0 && (
          <AttachmentList attachments={attachments} onRemove={(id) => {}} />
        )}
        
        {/* Action Buttons */}
        <div className="pt-4 border-t border-gray-200 flex justify-end space-x-3">
          {po.status === 'pending' && (
            <>
              <button
                onClick={() => setShowCommentBox(true)}
                className="btn-secondary"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Add Comment
              </button>
              <button
                onClick={() => setShowAttachmentModal(true)}
                className="btn-secondary"
              >
                <Paperclip className="w-4 h-4 mr-2" />
                Add Attachment
              </button>
              <button
                onClick={() => onReject(po.id)}
                disabled={isSubmitting}
                className="btn-danger"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Processing...
                  </div>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </>
                )}
              </button>
              <button
                onClick={() => onApprove(po.id)}
                disabled={isSubmitting}
                className="btn-success"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Processing...
                  </div>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default POExpandedView;