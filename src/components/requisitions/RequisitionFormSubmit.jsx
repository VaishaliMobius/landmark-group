import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Send,
  X,
  CheckCircle,
  Copy,
  Trash2,
} from 'lucide-react';
import { useProcurementStore } from '../../stores/procurementStore';
import { useAuthStore } from '../../stores/authStore';

const RequisitionFormSubmit = () => {
  const { user } = useAuthStore();
  const { addRequisition } = useProcurementStore();

  // Modal state - completely self-managed
  const [isOpen, setIsOpen] = useState(false);

  // Function to open modal (can be called externally if needed)
  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  // Form state management
  const [newRequisition, setNewRequisition] = useState({
    title: "",
    department: "",
    requestor: user?.name || "",
    category: "",
    priority: "medium",
    description: "",
    justification: "",
    expectedDeliveryDate: "",
    items: [
      {
        name: "",
        description: "",
        quantity: 1,
        unitPrice: 0,
        total: 0,
        specifications: "",
      },
    ],
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Static data
  const departments = [
    "Administration",
    "IT",
    "Marketing",
    "Operations",
    "Finance",
    "HR",
    "Facilities",
    "Legal",
    "R&D",
  ];

  const categories = [
    "Technology",
    "Office Supplies",
    "Marketing",
    "Furniture",
    "Services",
    "Maintenance",
    "Software",
    "Hardware",
    "Other",
  ];

  // Form handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRequisition((prev) => ({ ...prev, [name]: value }));

    // Clear error when field is edited
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...newRequisition.items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };

    // Calculate total for this item
    if (field === "quantity" || field === "unitPrice") {
      const quantity =
        field === "quantity"
          ? parseFloat(value) || 0
          : updatedItems[index].quantity;
      const unitPrice =
        field === "unitPrice"
          ? parseFloat(value) || 0
          : updatedItems[index].unitPrice;
      updatedItems[index].total = quantity * unitPrice;
    }

    setNewRequisition((prev) => ({ ...prev, items: updatedItems }));
  };

  const addItem = () => {
    setNewRequisition((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          name: "",
          description: "",
          quantity: 1,
          unitPrice: 0,
          total: 0,
          specifications: "",
        },
      ],
    }));
  };

  const removeItem = (index) => {
    if (newRequisition.items.length > 1) {
      setNewRequisition((prev) => ({
        ...prev,
        items: prev.items.filter((_, i) => i !== index),
      }));
    }
  };

  const duplicateItem = (index) => {
    const itemToDuplicate = { ...newRequisition.items[index] };
    setNewRequisition((prev) => ({
      ...prev,
      items: [
        ...prev.items.slice(0, index + 1),
        itemToDuplicate,
        ...prev.items.slice(index + 1),
      ],
    }));
  };

  const calculateTotal = () => {
    return newRequisition.items.reduce(
      (sum, item) => sum + (item.total || 0),
      0
    );
  };

  const validateRequisitionForm = () => {
    const errors = {};

    if (!newRequisition.title.trim()) errors.title = "Title is required";
    if (!newRequisition.department.trim())
      errors.department = "Department is required";
    if (!newRequisition.requestor.trim())
      errors.requestor = "Requestor is required";
    if (!newRequisition.category) errors.category = "Category is required";
    if (!newRequisition.justification.trim())
      errors.justification = "Business justification is required";

    // Validate items
    const hasValidItems = newRequisition.items.some(
      (item) => item.name.trim() && item.quantity > 0 && item.unitPrice > 0
    );
    if (!hasValidItems) {
      errors.items = "At least one valid item is required";
    }

    // Validate individual items
    newRequisition.items.forEach((item, index) => {
      if (item.name.trim() && (!item.quantity || item.quantity <= 0)) {
        errors[`item_${index}_quantity`] = "Quantity must be greater than 0";
      }
      if (item.name.trim() && (!item.unitPrice || item.unitPrice <= 0)) {
        errors[`item_${index}_unitPrice`] = "Unit price must be greater than 0";
      }
    });

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateRequisitionForm()) return;
    
    setIsSubmitting(true);

    const totalAmount = newRequisition.items.reduce(
      (sum, item) => sum + (item.total || 0),
      0
    );

    const requisitionData = {
      ...newRequisition,
      totalAmount,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    // Simulate API call
    setTimeout(() => {
      addRequisition(requisitionData);
      setIsSubmitting(false);
      setSubmitSuccess(true);

      // Show success for 2 seconds then close modal
      setTimeout(() => {
        closeModal();
        setSubmitSuccess(false);

        // Reset form
        setNewRequisition({
          title: "",
          department: "",
          requestor: user?.name || "",
          category: "",
          priority: "medium",
          description: "",
          justification: "",
          expectedDeliveryDate: "",
          items: [
            {
              name: "",
              description: "",
              quantity: 1,
              unitPrice: 0,
              total: 0,
              specifications: "",
            },
          ],
        });
        setFormErrors({});
      }, 2000);
    }, 1000);
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={openModal}
        className="btn-primary"
      >
        <Plus className="w-4 h-4 mr-2" />
        Create Requisition
      </button>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-lg shadow-xl max-w-5xl w-full mx-4 max-h-[95vh] overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Create New Requisition
                  </h2>
                  <button
                    onClick={closeModal}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {submitSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-12"
                  >
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="mt-3 text-lg font-medium text-gray-900">
                      Requisition Created Successfully!
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      Your requisition has been submitted for approval. You will
                      be notified of any status changes.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label
                          htmlFor="title"
                          className="block text-sm font-medium text-gray-700 mb-2"
                        >
                          Requisition Title *
                        </label>
                        <input
                          id="title"
                          name="title"
                          type="text"
                          value={newRequisition.title}
                          onChange={handleInputChange}
                          className={`input ${
                            formErrors.title ? "border-red-300" : ""
                          }`}
                          placeholder="e.g., Office Supplies Q1 2024"
                        />
                        {formErrors.title && (
                          <p className="mt-1 text-sm text-red-600">
                            {formErrors.title}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="department"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Department *
                      </label>
                      <select
                        id="department"
                        name="department"
                        value={newRequisition.department}
                        onChange={handleInputChange}
                        className={`input ${
                          formErrors.department ? "border-red-300" : ""
                        }`}
                      >
                        <option value="">Select Department</option>
                        {departments.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept}
                          </option>
                        ))}
                      </select>
                      {formErrors.department && (
                        <p className="mt-1 text-sm text-red-600">
                          {formErrors.department}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="requestor"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Requestor *
                      </label>
                      <input
                        id="requestor"
                        name="requestor"
                        type="text"
                        value={newRequisition.requestor}
                        onChange={handleInputChange}
                        className={`input ${
                          formErrors.requestor ? "border-red-300" : ""
                        }`}
                        placeholder="Your name"
                      />
                      {formErrors.requestor && (
                        <p className="mt-1 text-sm text-red-600">
                          {formErrors.requestor}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="category"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Category *
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={newRequisition.category}
                        onChange={handleInputChange}
                        className={`input ${
                          formErrors.category ? "border-red-300" : ""
                        }`}
                      >
                        <option value="">Select Category</option>
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      {formErrors.category && (
                        <p className="mt-1 text-sm text-red-600">
                          {formErrors.category}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="priority"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Priority
                      </label>
                      <select
                        id="priority"
                        name="priority"
                        value={newRequisition.priority}
                        onChange={handleInputChange}
                        className="input"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="expectedDeliveryDate"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Expected Delivery Date
                      </label>
                      <input
                        id="expectedDeliveryDate"
                        name="expectedDeliveryDate"
                        type="date"
                        value={newRequisition.expectedDeliveryDate}
                        onChange={handleInputChange}
                        className="input"
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label
                        htmlFor="description"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Description
                      </label>
                      <textarea
                        id="description"
                        name="description"
                        rows="3"
                        value={newRequisition.description}
                        onChange={handleInputChange}
                        className="input"
                        placeholder="Provide a detailed description of what you need..."
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label
                        htmlFor="justification"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Business Justification *
                      </label>
                      <textarea
                        id="justification"
                        name="justification"
                        rows="3"
                        value={newRequisition.justification}
                        onChange={handleInputChange}
                        className={`input ${
                          formErrors.justification ? "border-red-300" : ""
                        }`}
                        placeholder="Explain why this purchase is necessary for business operations..."
                      />
                      {formErrors.justification && (
                        <p className="mt-1 text-sm text-red-600">
                          {formErrors.justification}
                        </p>
                      )}
                    </div>

                    {/* Items */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-medium text-gray-900">
                          Items *
                        </h3>
                        <button
                          type="button"
                          onClick={addItem}
                          className="btn-secondary text-sm"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Add Item
                        </button>
                      </div>

                      <div className="space-y-4">
                        {newRequisition.items.map((item, index) => (
                          <div
                            key={index}
                            className="p-4 bg-gray-50 rounded-lg border"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                              <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Item Name *
                                </label>
                                <input
                                  type="text"
                                  value={item.name}
                                  onChange={(e) =>
                                    handleItemChange(
                                      index,
                                      "name",
                                      e.target.value
                                    )
                                  }
                                  className={`input ${
                                    formErrors[`item_${index}_name`]
                                      ? "border-red-300"
                                      : ""
                                  }`}
                                  placeholder="Item description"
                                />
                                {formErrors[`item_${index}_name`] && (
                                  <p className="mt-1 text-sm text-red-600">
                                    {formErrors[`item_${index}_name`]}
                                  </p>
                                )}
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Quantity *
                                </label>
                                <input
                                  type="number"
                                  min="1"
                                  value={item.quantity}
                                  onChange={(e) =>
                                    handleItemChange(
                                      index,
                                      "quantity",
                                      e.target.value
                                    )
                                  }
                                  className={`input ${
                                    formErrors[`item_${index}_quantity`]
                                      ? "border-red-300"
                                      : ""
                                  }`}
                                />
                                {formErrors[`item_${index}_quantity`] && (
                                  <p className="mt-1 text-sm text-red-600">
                                    {formErrors[`item_${index}_quantity`]}
                                  </p>
                                )}
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Unit Price ($) *
                                </label>
                                <input
                                  type="number"
                                  min="0"
                                  step="0.01"
                                  value={item.unitPrice}
                                  onChange={(e) =>
                                    handleItemChange(
                                      index,
                                      "unitPrice",
                                      e.target.value
                                    )
                                  }
                                  className={`input ${
                                    formErrors[`item_${index}_unitPrice`]
                                      ? "border-red-300"
                                      : ""
                                  }`}
                                />
                                {formErrors[`item_${index}_unitPrice`] && (
                                  <p className="mt-1 text-sm text-red-600">
                                    {formErrors[`item_${index}_unitPrice`]}
                                  </p>
                                )}
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Total ($)
                                </label>
                                <input
                                  type="text"
                                  value={item.total.toFixed(2)}
                                  readOnly
                                  className="input bg-gray-100"
                                />
                              </div>

                              <div className="flex items-end space-x-2">
                                <button
                                  type="button"
                                  onClick={() => duplicateItem(index)}
                                  className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
                                  title="Duplicate Item"
                                >
                                  <Copy className="w-4 h-4" />
                                </button>
                                {newRequisition.items.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => removeItem(index)}
                                    className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                                    title="Remove Item"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            </div>

                            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Description
                                </label>
                                <textarea
                                  rows="2"
                                  value={item.description}
                                  onChange={(e) =>
                                    handleItemChange(
                                      index,
                                      "description",
                                      e.target.value
                                    )
                                  }
                                  className="input"
                                  placeholder="Additional details about this item..."
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Specifications
                                </label>
                                <textarea
                                  rows="2"
                                  value={item.specifications}
                                  onChange={(e) =>
                                    handleItemChange(
                                      index,
                                      "specifications",
                                      e.target.value
                                    )
                                  }
                                  className="input"
                                  placeholder="Technical specifications, model numbers, etc..."
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {formErrors.items && (
                        <p className="mt-2 text-sm text-red-600">
                          {formErrors.items}
                        </p>
                      )}

                      <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-medium text-gray-900">
                            Total Amount:
                          </span>
                          <span className="text-xl font-bold text-blue-600">
                            ${calculateTotal().toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                      <button
                        type="button"
                        onClick={closeModal}
                        className="btn-secondary"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-primary"
                      >
                        {isSubmitting ? (
                          <div className="flex items-center">
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                            Creating...
                          </div>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Submit Requisition
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default RequisitionFormSubmit;