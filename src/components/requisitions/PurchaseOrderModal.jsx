import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, ShoppingCart } from "lucide-react";

/**
 * PurchaseOrderModal - Modal for creating purchase orders from requisitions
 * @param {boolean} isOpen - Whether modal is open
 * @param {Function} onClose - Close modal handler
 * @param {Object} requisition - Selected requisition data
 * @param {Object} formData - Purchase order form data
 * @param {Function} onInputChange - Form input change handler
 * @param {Object} errors - Form validation errors
 * @param {Function} onSubmit - Form submission handler
 * @param {boolean} isSubmitting - Submission loading state
 * @param {boolean} isSuccess - Success state
 * @param {Array} vendors - Available vendors
 */
const PurchaseOrderModal = ({
  isOpen,
  onClose,
  requisition,
  formData,
  onInputChange,
  errors,
  onSubmit,
  isSubmitting,
  isSuccess,
  vendors,
}) => {
  if (!isOpen || !requisition) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[95vh] overflow-y-auto"
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Create Purchase Order
              </h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="mt-3 text-lg font-medium text-gray-900">
                  Purchase Order Created Successfully!
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  The purchase order has been created and sent to the vendor. You
                  can track its progress in the Purchase Orders section.
                </p>
              </motion.div>
            ) : (
              <>
                {/* Requisition Summary */}
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <h3 className="font-medium text-gray-900 mb-2">
                    Requisition: {requisition.title}
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Requestor:</span>{" "}
                      {requisition.requestor}
                    </div>
                    <div>
                      <span className="font-medium">Department:</span>{" "}
                      {requisition.department}
                    </div>
                    <div>
                      <span className="font-medium">Total Amount:</span> $
                      {requisition.totalAmount.toLocaleString()}
                    </div>
                    <div>
                      <span className="font-medium">Items:</span>{" "}
                      {requisition.items.length}
                    </div>
                  </div>
                </div>

                <form onSubmit={onSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="vendor"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Vendor *
                      </label>
                      <select
                        id="vendor"
                        name="vendor"
                        value={formData.vendor}
                        onChange={onInputChange}
                        className={`input ${
                          errors.vendor ? "border-red-300" : ""
                        }`}
                        aria-label="Select vendor"
                      >
                        <option value="">Select Vendor</option>
                        {vendors
                          .filter((v) => v.status === "active")
                          .map((vendor) => (
                            <option key={vendor.id} value={vendor.name}>
                              {vendor.name} - {vendor.category}
                            </option>
                          ))}
                      </select>
                      {errors.vendor && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.vendor}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="paymentTerms"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Payment Terms
                      </label>
                      <select
                        id="paymentTerms"
                        name="paymentTerms"
                        value={formData.paymentTerms}
                        onChange={onInputChange}
                        className="input"
                        aria-label="Select payment terms"
                      >
                        <option value="Net 15">Net 15</option>
                        <option value="Net 30">Net 30</option>
                        <option value="Net 45">Net 45</option>
                        <option value="Net 60">Net 60</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="deliveryDate"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Delivery Date *
                      </label>
                      <input
                        id="deliveryDate"
                        name="deliveryDate"
                        type="date"
                        value={formData.deliveryDate}
                        onChange={onInputChange}
                        className={`input ${
                          errors.deliveryDate ? "border-red-300" : ""
                        }`}
                        min={new Date().toISOString().split("T")[0]}
                        aria-label="Select delivery date"
                      />
                      {errors.deliveryDate && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.deliveryDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="shippingAddress"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Shipping Address *
                      </label>
                      <textarea
                        id="shippingAddress"
                        name="shippingAddress"
                        rows="3"
                        value={formData.shippingAddress}
                        onChange={onInputChange}
                        className={`input ${
                          errors.shippingAddress ? "border-red-300" : ""
                        }`}
                        placeholder="Enter delivery address"
                        aria-label="Enter shipping address"
                      />
                      {errors.shippingAddress && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.shippingAddress}
                        </p>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <label
                        htmlFor="notes"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Notes & Special Instructions
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows="3"
                        value={formData.notes}
                        onChange={onInputChange}
                        className="input"
                        placeholder="Additional instructions, delivery requirements, etc..."
                        aria-label="Enter notes and special instructions"
                      />
                    </div>
                  </div>

                  {/* Items Preview */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">
                      Items to Order
                    </h3>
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
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                                {item.name}
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-500">
                                {item.description || "-"}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                {item.quantity}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                ${item.unitPrice.toFixed(2)}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                ${item.total.toFixed(2)}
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
                            <td className="px-4 py-3 text-sm font-medium text-gray-900">
                              ${requisition.totalAmount.toFixed(2)}
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={onClose}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                          Creating PO...
                        </div>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Create Purchase Order
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default PurchaseOrderModal;
