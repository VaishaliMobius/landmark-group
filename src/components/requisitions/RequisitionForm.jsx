import React from 'react'
import { motion } from 'framer-motion'
import { X, Copy, ShoppingCart } from 'lucide-react'

/**
 * RequisitionForm - Detailed view modal for a requisition
 * @param {Object} requisition - Requisition data to display
 * @param {Function} onClose - Close modal handler
 * @param {Function} onCreatePO - Create purchase order handler
 * @param {Function} getStatusIcon - Function to get status icon
 * @param {Function} getStatusColor - Function to get status color
 * @param {Function} getPriorityColor - Function to get priority color
 */
const RequisitionForm = ({
  requisition, 
  onClose, 
  onCreatePO, 
  getStatusIcon, 
  getStatusColor, 
  getPriorityColor
}) => {
  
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

  // Early return if no requisition data
  if (!requisition) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        style={{ margin: 0 }} 
        className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[95vh] overflow-y-auto"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Requisition Details
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Header Info */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {requisition.title}
                </h3>
                <div className="flex items-center mt-1">
                  <p className="text-sm text-gray-600 font-mono">
                    {requisition.id}
                  </p>
                  <button
                    onClick={() => copyToClipboard(requisition.id)}
                    className="ml-2 p-1 hover:bg-gray-100 rounded"
                    title="Copy ID"
                    aria-label="Copy requisition ID"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span
                  className={`status-badge ${getStatusColor(requisition.status)}`}
                >
                  {getStatusIcon(requisition.status)}
                  <span className="ml-1 capitalize">
                    {requisition.status}
                  </span>
                </span>
                <span
                  className={`status-badge ${getPriorityColor(requisition.priority)}`}
                >
                  {requisition.priority} priority
                </span>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-3">
                  Requisition Information
                </h4>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-700">
                      Requestor:
                    </span>
                    <p className="text-sm text-gray-900">
                      {requisition.requestor}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-700">
                      Department:
                    </span>
                    <p className="text-sm text-gray-900">
                      {requisition.department}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-700">
                      Category:
                    </span>
                    <p className="text-sm text-gray-900">
                      {requisition.category}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-700">
                      Priority:
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        requisition.priority === "high"
                          ? "text-red-600"
                          : requisition.priority === "medium"
                          ? "text-amber-600"
                          : "text-green-600"
                      }`}
                    >
                      {requisition.priority}
                    </span>
                  </div>
                  {requisition.expectedDeliveryDate && (
                    <div>
                      <span className="text-sm font-medium text-gray-700">
                        Expected Delivery:
                      </span>
                      <p className="text-sm text-gray-900">
                        {new Date(requisition.expectedDeliveryDate).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-3">
                  Status Information
                </h4>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-700">
                      Created:
                    </span>
                    <p className="text-sm text-gray-900">
                      {new Date(requisition.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  {requisition.approvedAt && (
                    <div>
                      <span className="text-sm font-medium text-gray-700">
                        Approved:
                      </span>
                      <p className="text-sm text-gray-900">
                        {new Date(requisition.approvedAt).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                  <div>
                    <span className="text-sm font-medium text-gray-700">
                      Total Amount:
                    </span>
                    <p className="text-sm font-bold text-gray-900">
                      ${requisition.totalAmount.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-700">
                      Items Count:
                    </span>
                    <p className="text-sm text-gray-900">
                      {requisition.items?.length || 0}
                    </p>
                  </div>
                  {requisition.purchaseOrderId && (
                    <div>
                      <span className="text-sm font-medium text-gray-700">
                        Purchase Order:
                      </span>
                      <p className="text-sm text-blue-600 font-mono">
                        {requisition.purchaseOrderId}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Description and Justification */}
            {(requisition.description || requisition.justification) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {requisition.description && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">
                      Description
                    </h4>
                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">
                      {requisition.description}
                    </p>
                  </div>
                )}
                {requisition.justification && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">
                      Business Justification
                    </h4>
                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">
                      {requisition.justification}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Items */}
            {requisition.items && requisition.items.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-3">
                  Requested Items
                </h4>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Item
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Description
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Quantity
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Unit Price
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Total
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {requisition.items.map((item, index) => (
                        <tr key={index}>
                          <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                            {item.name}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-500">
                            {item.description || "-"}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                            {item.quantity}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                            ${item.unitPrice?.toFixed(2) || '0.00'}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                            ${item.total?.toFixed(2) || '0.00'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-gray-50">
                      <tr>
                        <td
                          colSpan="4"
                          className="px-4 py-3 text-sm font-medium text-gray-900 text-right"
                        >
                          Total:
                        </td>
                        <td className="px-4 py-3 text-sm font-bold text-gray-900">
                          ${requisition.totalAmount?.toFixed(2) || '0.00'}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            )}

            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <button
                onClick={onClose}
                className="btn-secondary"
              >
                Close
              </button>
              {requisition.status === "approved" &&
                !requisition.purchaseOrderCreated && (
                  <button
                    onClick={() => {
                      onClose();
                      onCreatePO(requisition);
                    }}
                    className="btn-primary"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Create Purchase Order
                  </button>
                )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default RequisitionForm
