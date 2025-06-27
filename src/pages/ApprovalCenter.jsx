import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search, 
  Filter,
  FileText,
  ShoppingCart,
  Receipt,
  User,
  Calendar,
  DollarSign,
  Eye,
  MessageSquare,
  AlertCircle
} from 'lucide-react';
import { useProcurementStore } from '../stores/procurementStore';

function ApprovalCenter() {
  const { approvals, processApproval } = useProcurementStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [selectedApproval, setSelectedApproval] = useState(null);
  const [comments, setComments] = useState('');

  const filteredApprovals = approvals.filter(approval => {
    const matchesSearch = approval.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         approval.requestor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || approval.type === typeFilter;
    const matchesPriority = priorityFilter === 'all' || approval.priority === priorityFilter;
    return matchesSearch && matchesType && matchesPriority;
  });

  const getTypeIcon = (type) => {
    switch (type) {
      case 'requisition': return <FileText className="w-4 h-4" />;
      case 'purchase_order': return <ShoppingCart className="w-4 h-4" />;
      case 'invoice': return <Receipt className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'requisition': return 'bg-blue-100 text-blue-800';
      case 'purchase_order': return 'bg-green-100 text-green-800';
      case 'invoice': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date();
  };

  const handleApproval = (approvalId, action) => {
    processApproval(approvalId, action, comments);
    setSelectedApproval(null);
    setComments('');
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
          <h1 className="text-3xl font-bold text-gray-900">Approval Center</h1>
          <p className="text-gray-600 mt-2">Review and approve pending requests and documents</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="w-4 h-4 mr-1" />
              <span>{approvals.filter(a => a.status === 'pending').length} pending</span>
            </div>
            <div className="flex items-center text-sm text-red-600">
              <AlertCircle className="w-4 h-4 mr-1" />
              <span>{approvals.filter(a => isOverdue(a.dueDate)).length} overdue</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Search and Filters Section */}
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
              placeholder="Search approvals by title, requestor, or document ID..."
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
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Types</option>
                  <option value="requisition">Requisitions</option>
                  <option value="purchase_order">Purchase Orders</option>
                  <option value="invoice">Invoices</option>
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
            </div>
            
            <div className="flex items-center gap-3 ml-auto">
              <span className="text-sm text-gray-600">
                {filteredApprovals.length} of {approvals.length} approvals
              </span>
              {(searchTerm || typeFilter !== 'all' || priorityFilter !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setTypeFilter('all');
                    setPriorityFilter('all');
                  }}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  Clear filters
                </button>
              )}
              <button className="btn-secondary">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Approvals List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        {filteredApprovals.map((approval, index) => (
          <motion.div
            key={approval.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className={`card hover:shadow-md transition-shadow ${
              isOverdue(approval.dueDate) ? 'border-l-4 border-red-500' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{approval.title}</h3>
                  <span className={`status-badge ${getTypeColor(approval.type)}`}>
                    {getTypeIcon(approval.type)}
                    <span className="ml-1 capitalize">{approval.type.replace('_', ' ')}</span>
                  </span>
                  <span className={`status-badge ${getPriorityColor(approval.priority)}`}>
                    {approval.priority} priority
                  </span>
                  {isOverdue(approval.dueDate) && (
                    <span className="status-badge bg-red-100 text-red-800">
                      <AlertCircle className="w-4 h-4" />
                      <span className="ml-1">Overdue</span>
                    </span>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <FileText className="w-4 h-4 mr-2" />
                    <span>{approval.documentId}</span>
                  </div>
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    <span>{approval.requestor}</span>
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-2" />
                    <span>${approval.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Due: {new Date(approval.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="mt-3">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Submitted:</span> {new Date(approval.submittedAt).toLocaleDateString()} • 
                    <span className="font-medium ml-2">Approver:</span> {approval.approver}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <button 
                  onClick={() => setSelectedApproval(approval)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleApproval(approval.id, 'approved')}
                  className="btn-success text-sm px-3 py-1"
                >
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Approve
                </button>
                <button 
                  onClick={() => setSelectedApproval(approval)}
                  className="btn-danger text-sm px-3 py-1"
                >
                  <XCircle className="w-4 h-4 mr-1" />
                  Reject
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Enhanced Empty State */}
      {filteredApprovals.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              {searchTerm || typeFilter !== 'all' || priorityFilter !== 'all'
                ? 'No approvals found'
                : 'All caught up!'
              }
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || typeFilter !== 'all' || priorityFilter !== 'all'
                ? 'Try adjusting your search criteria or filters to find the approvals you\'re looking for.'
                : 'No pending approvals at this time. Great work staying on top of everything!'
              }
            </p>
            {!searchTerm && typeFilter === 'all' && priorityFilter === 'all' && (
              <div className="text-sm text-gray-500">
                New approval requests will appear here when submitted.
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Approval Modal */}
      {selectedApproval && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Review Approval</h2>
                <button
                  onClick={() => setSelectedApproval(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <h3 className="font-medium text-gray-900">{selectedApproval.title}</h3>
                  <p className="text-sm text-gray-600">Document ID: {selectedApproval.documentId}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Requestor:</span>
                    <p className="text-gray-600">{selectedApproval.requestor}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Amount:</span>
                    <p className="text-gray-600">${selectedApproval.amount.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Priority:</span>
                    <p className="text-gray-600 capitalize">{selectedApproval.priority}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Due Date:</span>
                    <p className="text-gray-600">{new Date(selectedApproval.dueDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Comments (Optional)
                </label>
                <textarea
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  rows={3}
                  className="input"
                  placeholder="Add any comments or feedback..."
                />
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setSelectedApproval(null)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleApproval(selectedApproval.id, 'rejected')}
                  className="btn-danger"
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  Reject
                </button>
                <button
                  onClick={() => handleApproval(selectedApproval.id, 'approved')}
                  className="btn-success"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Approve
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default ApprovalCenter;