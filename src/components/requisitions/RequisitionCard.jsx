import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Calendar,
  User,
  DollarSign,
  Eye,
  Trash2,
  CheckCircle,
  Clock,
  XCircle,
  ShoppingCart,
  Copy,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

/**
 * RequisitionCard - Individual requisition card component
 * @param {Object} requisition - Requisition data
 * @param {number} index - Card index for animation delay
 * @param {Function} onViewRequisition - Handler for viewing requisition details
 * @param {Function} onCreatePO - Handler for creating purchase orders
 * @param {Function} onDelete - Handler for deleting requisitions
 * @param {Function} getStatusIcon - Function to get status icon
 * @param {Function} getStatusColor - Function to get status color
 * @param {Function} getPriorityColor - Function to get priority color
 */
const RequisitionCard = ({
  requisition,
  index,
  onViewRequisition,
  onCreatePO,
  onDelete,
  getStatusIcon,
  getStatusColor,
  getPriorityColor,
}) => {
  const [expandedRequisition, setExpandedRequisition] = useState(null);

  const copyToClipboard = (text) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(console.error);
    } else {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
  };

  const toggleExpansion = () => {
    setExpandedRequisition(
      expandedRequisition === requisition.id ? null : requisition.id
    );
  };

  return (
    <motion.div
      key={requisition.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.05 }}
      className="card hover:shadow-md transition-shadow"
    >
      <div className="w-full">
        <div className="flex-1">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="flex gap-2">
              <h3 className="text-lg font-semibold text-gray-900">
                {requisition.title}
              </h3>
              <span
                className={`status-badge ${getStatusColor(requisition.status)}`}
              >
                {getStatusIcon(requisition.status)}
                <span className="ml-1 capitalize">{requisition.status}</span>
              </span>
              <span
                className={`status-badge ${getPriorityColor(requisition.priority)}`}
              >
                {requisition.priority} priority
              </span>

              {requisition.purchaseOrderCreated && (
                <span className="status-badge bg-blue-100 text-blue-800">
                  <ShoppingCart className="w-4 h-4" />
                  <span className="ml-1">PO Created</span>
                </span>
              )}
            </div>

            <div className="flex items-center space-x-2 ml-4">
              {requisition.status === "approved" &&
                !requisition.purchaseOrderCreated && (
                  <button
                    onClick={() => onCreatePO(requisition)}
                    className="btn-success text-sm px-3 py-1"
                    aria-label="Create purchase order"
                  >
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    Create PO
                  </button>
                )}
              {requisition.purchaseOrderId && (
                <button
                  onClick={() =>
                    window.open(
                      `/purchase-orders?id=${requisition.purchaseOrderId}`,
                      "_blank"
                    )
                  }
                  className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
                  title="View Purchase Order"
                  aria-label="View purchase order"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => onViewRequisition(requisition)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                title="View Details"
                aria-label="View requisition details"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(requisition.id)}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete Requisition"
                aria-label="Delete requisition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
            <div className="flex items-center">
              <FileText className="w-4 h-4 mr-2" />
              <span className="font-mono">{requisition.id}</span>
              <button
                onClick={() => copyToClipboard(requisition.id)}
                className="ml-1 p-1 hover:bg-gray-100 rounded"
                title="Copy ID"
              >
                <Copy className="w-3 h-3" />
              </button>
            </div>
            <div className="flex items-center">
              <User className="w-4 h-4 mr-2" />
              <span>{requisition.requestor}</span>
            </div>
            <div className="flex items-center">
              <DollarSign className="w-4 h-4 mr-2" />
              <span>${requisition.totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              <span>
                {new Date(requisition.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>

          <div className="flex items-center w-full">
            <div className="text-sm text-gray-600">
              <span className="font-medium">Department:</span>{" "}
              {requisition.department} •
              <span className="font-medium ml-2">Category:</span>{" "}
              {requisition.category} •
              <span className="font-medium ml-2">Items:</span>{" "}
              {requisition.items.length}
            </div>

            <button
              onClick={toggleExpansion}
              className="flex items-center text-sm text-primary-600 hover:text-primary-700 ml-auto"
            >
              {expandedRequisition === requisition.id ? (
                <>
                  <span>Less details</span>
                  <ChevronUp className="w-4 h-4 ml-1" />
                </>
              ) : (
                <>
                  <span>More details</span>
                  <ChevronDown className="w-4 h-4 ml-1" />
                </>
              )}
            </button>
          </div>

          {/* Expanded Details */}
          <AnimatePresence>
            {expandedRequisition === requisition.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4 pt-4 border-t border-gray-200"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">
                      Description
                    </h4>
                    <p className="text-sm text-gray-600 mb-4">
                      {requisition.description || "No description provided"}
                    </p>

                    <h4 className="font-medium text-gray-900 mb-2">
                      Business Justification
                    </h4>
                    <p className="text-sm text-gray-600">
                      {requisition.justification || "No justification provided"}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Items</h4>
                    <div className="space-y-2">
                      {requisition.items.map((item, idx) => (
                        <div key={idx} className="bg-gray-50 p-3 rounded-lg">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <p className="font-medium text-gray-900">
                                {item.name}
                              </p>
                              {item.description && (
                                <p className="text-sm text-gray-600">
                                  {item.description}
                                </p>
                              )}
                            </div>
                            <div className="text-right">
                              <p className="font-medium">
                                ${item.total.toFixed(2)}
                              </p>
                              <p className="text-sm text-gray-600">
                                {item.quantity} × ${item.unitPrice.toFixed(2)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default RequisitionCard;
