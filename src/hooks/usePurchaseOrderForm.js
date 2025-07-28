import { useState, useCallback } from "react";

/**
 * Custom hook for managing purchase order form state and validation
 * @param {Array} vendors - Array of available vendors
 * @returns {Object} Form state and handlers
 */
export const usePurchaseOrderForm = (vendors) => {
  // Form state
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

  // Handle input changes
  const handlePOInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setNewPO((prev) => ({ ...prev, [name]: value }));

    // Clear error when field is edited
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: null }));
    }

    // If vendor is selected, auto-populate vendor details
    if (name === "vendor") {
      const selectedVendor = vendors.find((v) => v.name === value);
      setNewPO((prev) => ({
        ...prev,
        vendor: value,
        vendorId: selectedVendor ? selectedVendor.id : "",
        paymentTerms: selectedVendor ? selectedVendor.paymentTerms : "Net 30",
      }));
    }
  }, [vendors, formErrors]);

  // Form validation
  const validatePOForm = useCallback(() => {
    const errors = {};

    if (!newPO.vendor) {
      errors.vendor = "Vendor is required";
    }
    if (!newPO.deliveryDate) {
      errors.deliveryDate = "Delivery date is required";
    }
    if (!newPO.shippingAddress.trim()) {
      errors.shippingAddress = "Shipping address is required";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }, [newPO]);

  // Reset form to initial state
  const resetPOForm = useCallback((requisition = null) => {
    setNewPO({
      vendor: "",
      vendorId: "",
      paymentTerms: "Net 30",
      deliveryDate: requisition?.expectedDeliveryDate || "",
      notes: "",
      shippingAddress: "123 Business Ave, San Francisco, CA 94105",
      billingAddress: "123 Business Ave, San Francisco, CA 94105",
    });
    setFormErrors({});
    setIsSubmitting(false);
    setSubmitSuccess(false);
  }, []);

  // Update specific form field
  const updatePOField = useCallback((field, value) => {
    setNewPO((prev) => ({ ...prev, [field]: value }));
  }, []);

  return {
    // Form state
    newPO,
    formErrors,
    isSubmitting,
    submitSuccess,
    
    // Form handlers
    handlePOInputChange,
    validatePOForm,
    resetPOForm,
    updatePOField,
    
    // State setters (for external control)
    setNewPO,
    setFormErrors,
    setIsSubmitting,
    setSubmitSuccess,
  };
};
