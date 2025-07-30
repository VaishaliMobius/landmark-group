import { useState, useMemo, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { CheckCircle, Clock, XCircle, FileText } from "lucide-react";

// Store hooks
import { useProcurementStore } from "../stores/procurementStore";
import { useAuthStore } from "../stores/authStore";

// Component imports
import RequisitionForm from "../components/requisitions/RequisitionForm";
import RequisitionFormSubmit from "../components/requisitions/RequisitionFormSubmit";
import RequisitionHeader from "../components/requisitions/RequisitionHeader";
import RequisitionFilters from "../components/requisitions/RequisitionFilters";
import RequisitionList from "../components/requisitions/RequisitionList";
import EmptyState from "../components/requisitions/EmptyState";
import PurchaseOrderModal from "../components/requisitions/PurchaseOrderModal";

// Custom hooks
import { useRequisitionFilters } from "../hooks/useRequisitionFilters";
import { usePurchaseOrderForm } from "../hooks/usePurchaseOrderForm";

/**
 * Main Requisitions component - manages requisition listing, filtering, and creation
 * @component
 */
function Requisitions() {
  // ==================== STORE HOOKS ====================
  const { user } = useAuthStore();
  const {
    requisitions,
    vendors,
    updateRequisition,
    deleteRequisition,
    addPurchaseOrder,
    exportData,
  } = useProcurementStore();

  // ==================== STATE MANAGEMENT ====================
  // Modal states
  const [showCreatePOModal, setShowCreatePOModal] = useState(false);
  const [selectedRequisition, setSelectedRequisition] = useState(null);
  const [showRequisitionModal, setShowRequisitionModal] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Custom hooks for complex state management
  const {
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    categoryFilter,
    setCategoryFilter,
    priorityFilter,
    setPriorityFilter,
    filteredRequisitions,
    clearAllFilters,
  } = useRequisitionFilters(requisitions);

  const {
    newPO,
    formErrors,
    isSubmitting,
    submitSuccess,
    handlePOInputChange,
    validatePOForm,
    resetPOForm,
    setFormErrors,
    setIsSubmitting,
    setSubmitSuccess,
  } = usePurchaseOrderForm(vendors);

  // ==================== COMPUTED VALUES ====================
  // Memoized categories for filter dropdown
  const uniqueCategories = useMemo(
    () => [...new Set(requisitions.map((r) => r.category))],
    [requisitions]
  );

  // ==================== UTILITY FUNCTIONS ====================
  /**
   * Get status icon based on requisition status
   */
  const getStatusIcon = useCallback((status) => {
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
  }, []);

  /**
   * Get status color class based on requisition status
   */
  const getStatusColor = useCallback((status) => {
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
  }, []);

  /**
   * Get priority color class based on priority level
   */
  const getPriorityColor = useCallback((priority) => {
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
  }, []);

  // ==================== EVENT HANDLERS ====================
  /**
   * Handle creating a purchase order from a requisition
   */
  const handleCreatePO = useCallback((requisition) => {
    setSelectedRequisition(requisition);
    resetPOForm(requisition);
    setShowCreatePOModal(true);
  }, [resetPOForm]);

  /**
   * Handle purchase order form submission
   */
  const handleSubmitPO = useCallback(async (e) => {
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

    try {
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
    } catch (error) {
      console.error("Failed to create purchase order:", error);
      setIsSubmitting(false);
      alert("Failed to create purchase order. Please try again.");
    }
  }, [
    validatePOForm,
    newPO,
    selectedRequisition,
    addPurchaseOrder,
    updateRequisition,
    setIsSubmitting,
    setSubmitSuccess,
    setFormErrors,
  ]);

  /**
   * Handle requisition deletion with confirmation
   */
  const handleDelete = useCallback((id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this requisition? This action cannot be undone."
      )
    ) {
      deleteRequisition(id);
    }
  }, [deleteRequisition]);

  /**
   * Handle data export with error handling
   */
  const handleExport = useCallback(async () => {
    setIsExporting(true);
    try {
      exportData("requisitions", "csv");
      setTimeout(() => setIsExporting(false), 1000);
    } catch (error) {
      console.error("Export failed:", error);
      alert("Export failed. Please try again.");
      setIsExporting(false);
    }
  }, [exportData]);

  /**
   * Handle opening requisition detail modal
   */
  const handleViewRequisition = useCallback((requisition) => {
    setSelectedRequisition(requisition);
    setShowRequisitionModal(true);
  }, []);

  /**
   * Handle closing requisition detail modal
   */
  const handleCloseRequisitionModal = useCallback(() => {
    setShowRequisitionModal(false);
    setSelectedRequisition(null);
  }, []);

  // ==================== RENDER ====================
  return (
    <div className="space-y-4 min-h-full">
      {/* Header Section */}
      <RequisitionHeader
        onExport={handleExport}
        isExporting={isExporting}
        onShowCreateModal={() => setShowRequisitionModal(true)}
      />

      {/* Filters Section */}
      <RequisitionFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
        priorityFilter={priorityFilter}
        onPriorityChange={setPriorityFilter}
        filteredCount={filteredRequisitions.length}
        totalCount={requisitions.length}
        uniqueCategories={uniqueCategories}
        onClearFilters={clearAllFilters}
      />

      {/* Requisitions List */}
      <RequisitionList
        requisitions={filteredRequisitions}
        onViewRequisition={handleViewRequisition}
        onCreatePO={handleCreatePO}
        onDelete={handleDelete}
        getStatusIcon={getStatusIcon}
        getStatusColor={getStatusColor}
        getPriorityColor={getPriorityColor}
      />

      {/* Empty State */}
      <EmptyState
        hasRequisitions={filteredRequisitions.length > 0}
        hasFilters={
          searchTerm ||
          statusFilter !== "all" ||
          categoryFilter !== "all" ||
          priorityFilter !== "all"
        }
        onShowCreateModal={() => setShowRequisitionModal(true)}
      />

      {/* Create Requisition Modal - Self-contained */}
      {/* <RequisitionFormSubmit /> */}

      {/* Purchase Order Creation Modal */}
      <PurchaseOrderModal
        isOpen={showCreatePOModal}
        onClose={() => setShowCreatePOModal(false)}
        requisition={selectedRequisition}
        formData={newPO}
        onInputChange={handlePOInputChange}
        errors={formErrors}
        onSubmit={handleSubmitPO}
        isSubmitting={isSubmitting}
        isSuccess={submitSuccess}
        vendors={vendors}
      />

      {/* Requisition Detail Modal */}
      <AnimatePresence>
        {showRequisitionModal && selectedRequisition && (
          <RequisitionForm
            requisition={selectedRequisition}
            onClose={handleCloseRequisitionModal}
            onCreatePO={handleCreatePO}
            getStatusIcon={getStatusIcon}
            getStatusColor={getStatusColor}
            getPriorityColor={getPriorityColor}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default Requisitions;
