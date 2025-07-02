import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  Filter,
  FileText,
  Calendar,
  User,
  DollarSign,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  XCircle,
  ShoppingCart,
  X,
  Package,
  Download,
  Send,
  AlertCircle,
  Building,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
} from "lucide-react";
import { useProcurementStore } from "../stores/procurementStore";
import { useAuthStore } from "../stores/authStore";

function Requisitions() {
  const { user } = useAuthStore();
  const {
    requisitions,
    vendors,
    addRequisition,
    updateRequisition,
    deleteRequisition,
    addPurchaseOrder,
    exportData,
  } = useProcurementStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showCreatePOModal, setShowCreatePOModal] = useState(false);
  const [selectedRequisition, setSelectedRequisition] = useState(null);
  const [showRequisitionModal, setShowRequisitionModal] = useState(false);
  const [expandedRequisition, setExpandedRequisition] = useState(null);
  const [isExporting, setIsExporting] = useState(false);

  // New requisition form state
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

  // Purchase order form state
  const [newPO, setNewPO] = useState({
    vendor: "",
    vendorId: "",
    paymentTerms: "Net 30",
    deliveryDate: "",
    notes: "",
    shippingAddress: "",
    billingAddress: "",
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const filteredRequisitions = requisitions.filter((req) => {
    const matchesSearch =
      req.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.requestor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || req.status === statusFilter;
    const matchesCategory =
      categoryFilter === "all" || req.category === categoryFilter;
    const matchesPriority =
      priorityFilter === "all" || req.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="w-4 h-4" />;
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "rejected":
        return <XCircle className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "status-approved";
      case "pending":
        return "status-pending";
      case "rejected":
        return "status-rejected";
      default:
        return "status-draft";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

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

  const handleSubmitRequisition = (e) => {
    e.preventDefault();

    if (!validateRequisitionForm()) return;

    setIsSubmitting(true);

    const totalAmount = calculateTotal();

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
        setShowCreateModal(false);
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

  const handleCreatePO = (requisition) => {
    setSelectedRequisition(requisition);
    setNewPO({
      vendor: "",
      vendorId: "",
      paymentTerms: "Net 30",
      deliveryDate: requisition.expectedDeliveryDate || "",
      notes: "",
      shippingAddress: "123 Business Ave, San Francisco, CA 94105", // Default company address
      billingAddress: "123 Business Ave, San Francisco, CA 94105",
    });
    setShowCreatePOModal(true);
  };

  const handlePOInputChange = (e) => {
    const { name, value } = e.target;
    setNewPO((prev) => ({ ...prev, [name]: value }));

    // If vendor is selected, set vendorId
    if (name === "vendor") {
      const selectedVendor = vendors.find((v) => v.name === value);
      setNewPO((prev) => ({
        ...prev,
        vendor: value,
        vendorId: selectedVendor ? selectedVendor.id : "",
        paymentTerms: selectedVendor ? selectedVendor.paymentTerms : "Net 30",
      }));
    }
  };

  const validatePOForm = () => {
    const errors = {};

    if (!newPO.vendor) errors.vendor = "Vendor is required";
    if (!newPO.deliveryDate) errors.deliveryDate = "Delivery date is required";
    if (!newPO.shippingAddress.trim())
      errors.shippingAddress = "Shipping address is required";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitPO = (e) => {
    e.preventDefault();

    if (!validatePOForm()) return;

    setIsSubmitting(true);

    const poData = {
      vendor: newPO.vendor,
      vendorId: newPO.vendorId,
      requisitionId: selectedRequisition.id,
      total: selectedRequisition.totalAmount,
      status: "pending",
      paymentTerms: newPO.paymentTerms,
      deliveryDate: newPO.deliveryDate,
      notes: newPO.notes,
      shippingAddress: newPO.shippingAddress,
      billingAddress: newPO.billingAddress,
      items: selectedRequisition.items,
      createdAt: new Date().toISOString(),
    };

    // Simulate API call
    setTimeout(() => {
      // Create the purchase order
      addPurchaseOrder(poData);

      // Update requisition status to indicate PO created
      updateRequisition(selectedRequisition.id, {
        status: "approved",
        approvedAt: new Date().toISOString(),
        purchaseOrderCreated: true,
        purchaseOrderId: `PO-${Date.now()}`,
      });

      setIsSubmitting(false);
      setSubmitSuccess(true);

      // Show success for 2 seconds then close modal
      setTimeout(() => {
        setShowCreatePOModal(false);
        setSubmitSuccess(false);
        setSelectedRequisition(null);
        setFormErrors({});
      }, 2000);
    }, 1000);
  };

  const handleDelete = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this requisition? This action cannot be undone."
      )
    ) {
      deleteRequisition(id);
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      exportData("requisitions", "csv");
      setTimeout(() => setIsExporting(false), 1000);
    } catch (error) {
      console.error("Export failed:", error);
      setIsExporting(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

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
  const uniqueCategories = [...new Set(requisitions.map((r) => r.category))];

  return (
    <div className="m-0 p-0">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Requisitions</h1>
          <p className="text-gray-600 mt-2">
            Manage purchase requisitions and approval workflows
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="btn-secondary"
          >
            {isExporting ? (
              <div className="flex items-center">
                <div className="w-4 h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin mr-2"></div>
                Exporting...
              </div>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Export
              </>
            )}
          </button>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Requisition
          </button>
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
              placeholder="Search requisitions by title, requestor, ID, or department..."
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
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <div className="min-w-[160px]">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Categories</option>
                  {uniqueCategories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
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
                {filteredRequisitions.length} of {requisitions.length}{" "}
                requisitions
              </span>
              {(searchTerm ||
                statusFilter !== "all" ||
                categoryFilter !== "all" ||
                priorityFilter !== "all") && (
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setStatusFilter("all");
                    setCategoryFilter("all");
                    setPriorityFilter("all");
                  }}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  Clear filters
                </button>
              )}
              {/* <button className="btn-secondary">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </button> */}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Requisitions List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        {filteredRequisitions.map((requisition, index) => (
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
                    className={`status-badge ${getStatusColor(
                      requisition.status
                    )}`}
                  >
                    {getStatusIcon(requisition.status)}
                    <span className="ml-1 capitalize">
                      {requisition.status}
                    </span>
                  </span>
                  <span
                    className={`status-badge ${getPriorityColor(
                      requisition.priority
                    )}`}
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
                          onClick={() => handleCreatePO(requisition)}
                          className="btn-success text-sm px-3 py-1"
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
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setSelectedRequisition(requisition);
                        setShowRequisitionModal(true);
                      }}
                      className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    {/* {requisition.status === "draft" && (
                      <button
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Edit Requisition"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    )} */}
                    <button
                      onClick={() => handleDelete(requisition.id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete Requisition"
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
                    onClick={() =>
                      setExpandedRequisition(
                        expandedRequisition === requisition.id
                          ? null
                          : requisition.id
                      )
                    }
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
                            {requisition.description ||
                              "No description provided"}
                          </p>

                          <h4 className="font-medium text-gray-900 mb-2">
                            Business Justification
                          </h4>
                          <p className="text-sm text-gray-600">
                            {requisition.justification ||
                              "No justification provided"}
                          </p>
                        </div>

                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">
                            Items
                          </h4>
                          <div className="space-y-2">
                            {requisition.items.map((item, idx) => (
                              <div
                                key={idx}
                                className="bg-gray-50 p-3 rounded-lg"
                              >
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
                                      {item.quantity} × $
                                      {item.unitPrice.toFixed(2)}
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
        ))}
      </motion.div>

      {filteredRequisitions.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No requisitions found
          </h3>
          <p className="text-gray-600 mb-4">
            {searchTerm ||
            statusFilter !== "all" ||
            categoryFilter !== "all" ||
            priorityFilter !== "all"
              ? "Try adjusting your search or filters"
              : "Get started by creating your first requisition"}
          </p>
          {!searchTerm &&
            statusFilter === "all" &&
            categoryFilter === "all" &&
            priorityFilter === "all" && (
              <button
                onClick={() => setShowCreateModal(true)}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create First Requisition
              </button>
            )}
        </motion.div>
      )}

      {/* Enhanced Create Requisition Modal */}
      <AnimatePresence>
        {showCreateModal && (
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
                    onClick={() => setShowCreateModal(false)}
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
                  <form
                    onSubmit={handleSubmitRequisition}
                    className="space-y-6"
                  >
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
                        onClick={() => setShowCreateModal(false)}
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

      {/* Enhanced Create Purchase Order Modal */}
      <AnimatePresence>
        {showCreatePOModal && selectedRequisition && (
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
                    onClick={() => setShowCreatePOModal(false)}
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
                      Purchase Order Created Successfully!
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      The purchase order has been created and sent to the
                      vendor. You can track its progress in the Purchase Orders
                      section.
                    </p>
                  </motion.div>
                ) : (
                  <>
                    {/* Requisition Summary */}
                    <div className="bg-gray-50 p-4 rounded-lg mb-6">
                      <h3 className="font-medium text-gray-900 mb-2">
                        Requisition: {selectedRequisition.title}
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">Requestor:</span>{" "}
                          {selectedRequisition.requestor}
                        </div>
                        <div>
                          <span className="font-medium">Department:</span>{" "}
                          {selectedRequisition.department}
                        </div>
                        <div>
                          <span className="font-medium">Total Amount:</span> $
                          {selectedRequisition.totalAmount.toLocaleString()}
                        </div>
                        <div>
                          <span className="font-medium">Items:</span>{" "}
                          {selectedRequisition.items.length}
                        </div>
                      </div>
                    </div>

                    <form onSubmit={handleSubmitPO} className="space-y-6">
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
                            value={newPO.vendor}
                            onChange={handlePOInputChange}
                            className={`input ${
                              formErrors.vendor ? "border-red-300" : ""
                            }`}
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
                          {formErrors.vendor && (
                            <p className="mt-1 text-sm text-red-600">
                              {formErrors.vendor}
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
                            value={newPO.paymentTerms}
                            onChange={handlePOInputChange}
                            className="input"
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
                            value={newPO.deliveryDate}
                            onChange={handlePOInputChange}
                            className={`input ${
                              formErrors.deliveryDate ? "border-red-300" : ""
                            }`}
                            min={new Date().toISOString().split("T")[0]}
                          />
                          {formErrors.deliveryDate && (
                            <p className="mt-1 text-sm text-red-600">
                              {formErrors.deliveryDate}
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
                            value={newPO.shippingAddress}
                            onChange={handlePOInputChange}
                            className={`input ${
                              formErrors.shippingAddress ? "border-red-300" : ""
                            }`}
                            placeholder="Enter delivery address"
                          />
                          {formErrors.shippingAddress && (
                            <p className="mt-1 text-sm text-red-600">
                              {formErrors.shippingAddress}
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
                            value={newPO.notes}
                            onChange={handlePOInputChange}
                            className="input"
                            placeholder="Additional instructions, delivery requirements, etc..."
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
                              {selectedRequisition.items.map((item, index) => (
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
                                  ${selectedRequisition.totalAmount.toFixed(2)}
                                </td>
                              </tr>
                            </tfoot>
                          </table>
                        </div>
                      </div>

                      <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                        <button
                          type="button"
                          onClick={() => setShowCreatePOModal(false)}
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
        )}
      </AnimatePresence>

      {/* Enhanced Requisition Detail Modal */}
      <AnimatePresence>
        {showRequisitionModal && selectedRequisition && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50 ">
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
                    onClick={() => setShowRequisitionModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Header Info */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {selectedRequisition.title}
                      </h3>
                      <div className="flex items-center mt-1">
                        <p className="text-sm text-gray-600 font-mono">
                          {selectedRequisition.id}
                        </p>
                        <button
                          onClick={() =>
                            copyToClipboard(selectedRequisition.id)
                          }
                          className="ml-2 p-1 hover:bg-gray-100 rounded"
                          title="Copy ID"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span
                        className={`status-badge ${getStatusColor(
                          selectedRequisition.status
                        )}`}
                      >
                        {getStatusIcon(selectedRequisition.status)}
                        <span className="ml-1 capitalize">
                          {selectedRequisition.status}
                        </span>
                      </span>
                      <span
                        className={`status-badge ${getPriorityColor(
                          selectedRequisition.priority
                        )}`}
                      >
                        {selectedRequisition.priority} priority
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
                            {selectedRequisition.requestor}
                          </p>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-gray-700">
                            Department:
                          </span>
                          <p className="text-sm text-gray-900">
                            {selectedRequisition.department}
                          </p>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-gray-700">
                            Category:
                          </span>
                          <p className="text-sm text-gray-900">
                            {selectedRequisition.category}
                          </p>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-gray-700">
                            Priority:
                          </span>
                          <span
                            className={`text-sm font-medium ${
                              selectedRequisition.priority === "high"
                                ? "text-red-600"
                                : selectedRequisition.priority === "medium"
                                ? "text-amber-600"
                                : "text-green-600"
                            }`}
                          >
                            {selectedRequisition.priority}
                          </span>
                        </div>
                        {selectedRequisition.expectedDeliveryDate && (
                          <div>
                            <span className="text-sm font-medium text-gray-700">
                              Expected Delivery:
                            </span>
                            <p className="text-sm text-gray-900">
                              {new Date(
                                selectedRequisition.expectedDeliveryDate
                              ).toLocaleDateString()}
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
                            {new Date(
                              selectedRequisition.createdAt
                            ).toLocaleDateString()}
                          </p>
                        </div>
                        {selectedRequisition.approvedAt && (
                          <div>
                            <span className="text-sm font-medium text-gray-700">
                              Approved:
                            </span>
                            <p className="text-sm text-gray-900">
                              {new Date(
                                selectedRequisition.approvedAt
                              ).toLocaleDateString()}
                            </p>
                          </div>
                        )}
                        <div>
                          <span className="text-sm font-medium text-gray-700">
                            Total Amount:
                          </span>
                          <p className="text-sm font-bold text-gray-900">
                            ${selectedRequisition.totalAmount.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-gray-700">
                            Items Count:
                          </span>
                          <p className="text-sm text-gray-900">
                            {selectedRequisition.items.length}
                          </p>
                        </div>
                        {selectedRequisition.purchaseOrderId && (
                          <div>
                            <span className="text-sm font-medium text-gray-700">
                              Purchase Order:
                            </span>
                            <p className="text-sm text-blue-600 font-mono">
                              {selectedRequisition.purchaseOrderId}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Description and Justification */}
                  {(selectedRequisition.description ||
                    selectedRequisition.justification) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {selectedRequisition.description && (
                        <div>
                          <h4 className="text-sm font-medium text-gray-500 mb-2">
                            Description
                          </h4>
                          <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">
                            {selectedRequisition.description}
                          </p>
                        </div>
                      )}
                      {selectedRequisition.justification && (
                        <div>
                          <h4 className="text-sm font-medium text-gray-500 mb-2">
                            Business Justification
                          </h4>
                          <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">
                            {selectedRequisition.justification}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Items */}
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
                          {selectedRequisition.items.map((item, index) => (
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
                            <td className="px-4 py-3 text-sm font-bold text-gray-900">
                              ${selectedRequisition.totalAmount.toFixed(2)}
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => setShowRequisitionModal(false)}
                      className="btn-secondary"
                    >
                      Close
                    </button>
                    {selectedRequisition.status === "approved" &&
                      !selectedRequisition.purchaseOrderCreated && (
                        <button
                          onClick={() => {
                            setShowRequisitionModal(false);
                            handleCreatePO(selectedRequisition);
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
        )}
      </AnimatePresence>
    </div>
  );
}

export default Requisitions;
