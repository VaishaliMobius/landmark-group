import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  ShoppingCart,
  BarChart3
} from 'lucide-react';
import { useProcurementStore } from '../../stores/procurementStore';
import { useAuthStore } from '../../stores/authStore';

// Import components
import POListItem from '../../components/p2p/approval/POListItem';
import POExpandedView from '../../components/p2p/approval/POExpandedView';
import FilterPanel from '../../components/p2p/approval/FilterPanel';
import AttachmentModal from '../../components/p2p/approval/AttachmentModal';

function PurchaseOrderApproval() {
  const { purchaseOrders, approvals, processApproval, updatePurchaseOrder } = useProcurementStore();
  const { user } = useAuthStore();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('pending');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [expandedPO, setExpandedPO] = useState(null);
  const [comment, setComment] = useState('');
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [attachments, setAttachments] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAttachmentModal, setShowAttachmentModal] = useState(false);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [comments, setComments] = useState([]);

  // Approval workflow mock data
  const [approvalWorkflows, setApprovalWorkflows] = useState({});

  useEffect(() => {
    // Generate mock approval workflows for each PO
    const workflows = {};
    purchaseOrders.forEach(po => {
      // Skip if already has workflow
      if (workflows[po.id]) return;
      
      // Create a workflow based on PO amount
      const amount = po.total;
      let levels = [];
      
      if (amount < 10000) {
        levels = [
          { 
            level: 1, 
            approver: 'David Wilson', 
            role: 'IT Manager', 
            status: po.status === 'approved' ? 'approved' : 'pending',
            date: po.status === 'approved' ? new Date().toISOString() : null
          }
        ];
      } else if (amount < 50000) {
        levels = [
          { 
            level: 1, 
            approver: 'David Wilson', 
            role: 'IT Manager', 
            status: po.status === 'approved' ? 'approved' : Math.random() > 0.5 ? 'approved' : 'pending',
            date: po.status === 'approved' || Math.random() > 0.5 ? new Date(Date.now() - 86400000).toISOString() : null
          },
          { 
            level: 2, 
            approver: 'Taylor Kim', 
            role: 'Finance Director', 
            status: po.status === 'approved' ? 'approved' : 'pending',
            date: po.status === 'approved' ? new Date().toISOString() : null
          }
        ];
      } else {
        levels = [
          { 
            level: 1, 
            approver: 'David Wilson', 
            role: 'IT Manager', 
            status: Math.random() > 0.3 ? 'approved' : 'pending',
            date: Math.random() > 0.3 ? new Date(Date.now() - 172800000).toISOString() : null
          },
          { 
            level: 2, 
            approver: 'Taylor Kim', 
            role: 'Finance Director', 
            status: po.status === 'approved' ? 'approved' : 'pending',
            date: po.status === 'approved' ? new Date(Date.now() - 86400000).toISOString() : null
          },
          { 
            level: 3, 
            approver: 'Sarah Johnson', 
            role: 'CEO', 
            status: 'pending',
            date: null
          }
        ];
      }
      
      workflows[po.id] = {
        currentLevel: levels.findIndex(l => l.status === 'pending') + 1 || levels.length,
        levels
      };
    });
    
    setApprovalWorkflows(workflows);

    // Generate mock comments for POs
    const initialComments = [
      {
        id: 'comment-1',
        poId: 'PO-2024-001',
        author: 'David Wilson',
        text: 'This purchase order aligns with our IT infrastructure upgrade plan for Q2.',
        timestamp: new Date(Date.now() - 172800000).toISOString()
      },
      {
        id: 'comment-2',
        poId: 'PO-2024-002',
        author: 'Taylor Kim',
        text: 'Please verify that these items are within the approved budget for the department.',
        timestamp: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 'comment-3',
        poId: 'PO-2024-001',
        author: 'Sarah Johnson',
        text: 'Approved as this is a critical purchase for our operations.',
        timestamp: new Date(Date.now() - 43200000).toISOString()
      }
    ];
    
    setComments(initialComments);
  }, [purchaseOrders]);

  // Filter POs based on search and filters
  const filteredPOs = purchaseOrders.filter(po => {
    const matchesSearch = 
      po.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      po.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'pending' && po.status === 'pending') ||
                         (statusFilter === 'approved' && po.status === 'approved') ||
                         (statusFilter === 'rejected' && po.status === 'rejected');
    
    // Determine priority based on amount
    const priority = po.total > 50000 ? 'high' : po.total > 10000 ? 'medium' : 'low';
    const matchesPriority = priorityFilter === 'all' || priorityFilter === priority;
    
    // Date filtering
    const poDate = new Date(po.createdAt);
    const now = new Date();
    const daysDiff = Math.floor((now - poDate) / (1000 * 60 * 60 * 24));
    
    const matchesDate = dateFilter === 'all' || 
                       (dateFilter === 'today' && daysDiff < 1) ||
                       (dateFilter === 'week' && daysDiff < 7) ||
                       (dateFilter === 'month' && daysDiff < 30);
    
    return matchesSearch && matchesStatus && matchesPriority && matchesDate;
  });

  const handleAddComment = (commentText) => {
    if (!commentText.trim() || !expandedPO) return;
    
    const newComment = {
      id: `comment-${Date.now()}`,
      poId: expandedPO.id,
      author: user.name,
      text: commentText,
      timestamp: new Date().toISOString()
    };
    
    setComments(prev => [...prev, newComment]);
  };

  const handleApprove = () => {
    if (!expandedPO) return;
    
    setIsSubmitting(true);
    
    // Find the approval for this PO
    const approval = approvals.find(a => 
      a.type === 'purchase_order' && a.documentId === expandedPO.id
    );
    
    setTimeout(() => {
      // Update the approval workflow
      const workflow = {...approvalWorkflows[expandedPO.id]};
      const currentLevel = workflow.currentLevel;
      
      if (currentLevel <= workflow.levels.length) {
        workflow.levels[currentLevel - 1].status = 'approved';
        workflow.levels[currentLevel - 1].date = new Date().toISOString();
        workflow.currentLevel = currentLevel + 1;
        
        setApprovalWorkflows(prev => ({
          ...prev,
          [expandedPO.id]: workflow
        }));
      }
      
      // If this was the final approval
      if (currentLevel >= workflow.levels.length) {
        // Process the approval
        if (approval) {
          processApproval(approval.id, 'approved', comment);
        }
        
        // Update the PO status
        updatePurchaseOrder(expandedPO.id, { 
          status: 'approved',
          approvedAt: new Date().toISOString()
        });
      }
      
      // Add approval comment if provided
      if (comment.trim()) {
        handleAddComment(comment);
        setComment('');
      }
      
      setIsSubmitting(false);
      
      // If this was the final approval, close the expanded view
      if (currentLevel >= workflow.levels.length) {
        setExpandedPO(null);
      }
    }, 1500);
  };

  const handleReject = () => {
    if (!expandedPO) return;
    
    setIsSubmitting(true);
    
    // Find the approval for this PO
    const approval = approvals.find(a => 
      a.type === 'purchase_order' && a.documentId === expandedPO.id
    );
    
    setTimeout(() => {
      // Update the approval workflow
      const workflow = {...approvalWorkflows[expandedPO.id]};
      const currentLevel = workflow.currentLevel;
      
      if (currentLevel <= workflow.levels.length) {
        workflow.levels[currentLevel - 1].status = 'rejected';
        workflow.levels[currentLevel - 1].date = new Date().toISOString();
        
        setApprovalWorkflows(prev => ({
          ...prev,
          [expandedPO.id]: workflow
        }));
      }
      
      // Process the approval
      if (approval) {
        processApproval(approval.id, 'rejected', comment);
      }
      
      // Update the PO status
      updatePurchaseOrder(expandedPO.id, { 
        status: 'rejected',
        rejectedAt: new Date().toISOString()
      });
      
      // Add rejection comment if provided
      if (comment.trim()) {
        handleAddComment(comment);
        setComment('');
      }
      
      setIsSubmitting(false);
      setExpandedPO(null);
    }, 1500);
  };

  const handleAddAttachment = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    
    // Create mock attachments
    const newAttachments = files.map(file => ({
      id: `att-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      name: file.name,
      size: file.size,
      type: file.type,
      uploadedBy: user.name,
      uploadedAt: new Date().toISOString(),
      url: URL.createObjectURL(file)
    }));
    
    setAttachments(prev => [...prev, ...newAttachments]);
    setShowAttachmentModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Purchase Order Approval</h1>
          <p className="text-gray-600 mt-2">Review and approve purchase orders in your approval queue</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button className="btn-secondary">
            <BarChart3 className="w-4 h-4 mr-2" />
            Approval Analytics
          </button>
        </div>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search purchase orders by PO number, vendor, or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>
          
          {/* Filters Row */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap gap-3">
              <div className="min-w-[140px]">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Awaiting Approval</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              
              <div className="min-w-[140px]">
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Priorities</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              
              <div className="min-w-[140px]">
                <select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Dates</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                </select>
              </div>
            </div>
            
            <div className="flex items-center gap-3 ml-auto">
              <span className="text-sm text-gray-600">
                {filteredPOs.length} of {purchaseOrders.length} purchase orders
              </span>
              <button 
                onClick={() => setShowFilterPanel(!showFilterPanel)}
                className="btn-secondary"
              >
                <Filter className="w-4 h-4 mr-2" />
                {showFilterPanel ? 'Hide Filters' : 'More Filters'}
              </button>
            </div>
          </div>
          
          {/* Advanced Filters Panel */}
          <AnimatePresence>
            {showFilterPanel && (
              <FilterPanel 
                isVisible={showFilterPanel} 
                onApplyFilters={() => setShowFilterPanel(false)} 
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Purchase Orders List */}
      <div className="space-y-4">
        {filteredPOs.length > 0 ? (
          filteredPOs.map((po) => {
            // Determine department based on requisition or mock data
            const department = po.department || 'IT';
            // Determine creator
            const creator = po.createdBy || 'Mariah Scott';
            const isExpanded = expandedPO && expandedPO.id === po.id;
            
            return (
              <motion.div
                key={po.id}
                layout
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
              >
                {/* PO Header - Always visible */}
                <POListItem 
                  po={po} 
                  isExpanded={isExpanded} 
                  onClick={() => setExpandedPO(isExpanded ? null : po)}
                  department={department}
                  creator={creator}
                />
                
                {/* Expanded Content */}
                <AnimatePresence>
                  {isExpanded && (
                    <POExpandedView 
                      po={po}
                      department={department}
                      workflow={approvalWorkflows[po.id]}
                      comments={comments}
                      attachments={attachments}
                      onApprove={handleApprove}
                      onReject={handleReject}
                      onAddComment={handleAddComment}
                      isSubmitting={isSubmitting}
                      currentUser={user}
                      showCommentBox={showCommentBox}
                      setShowCommentBox={setShowCommentBox}
                      setShowAttachmentModal={setShowAttachmentModal}
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No purchase orders found</h3>
            <p className="text-gray-600">
              {searchTerm || statusFilter !== 'all' || priorityFilter !== 'all' || dateFilter !== 'all'
                ? 'Try adjusting your search criteria or filters to find what you\'re looking for.'
                : 'There are no purchase orders requiring your attention at this time.'}
            </p>
          </div>
        )}
      </div>
      
      {/* Attachment Modal */}
      <AttachmentModal 
        isOpen={showAttachmentModal}
        onClose={() => setShowAttachmentModal(false)}
        onAttach={handleAddAttachment}
      />
    </div>
  );
}

export default PurchaseOrderApproval;