import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm, useFieldArray } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";

import Select from "react-select";
import {
  Plus,
  Trash2,
  Upload,
  FileText,
  Calculator,
  Building2,
  User,
  Calendar,
  Hash,
  MapPin,
  Package,
  DollarSign,
  PenTool,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";

const PurchaseOrderForm = () => {
  const navigate = useNavigate();
  const {
    register,
    control,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      purchaseOrderNo: "PO001",
      purchaseOrderDate: new Date().toISOString().split("T")[0],
      orderBy: {
        name: "",
        company: "",
        gstin: "",
        vendorGstin: "",
        city: "",
        state: "",
        customFields: [],
      },
      orderTo: {
        name: "",
        company: "",
        gstin: "",
        vendorGstin: "",
        city: "",
        state: "",
        customFields: [],
      },
      items: [
        {
          itemName: "",
          product: "",
          quantity: 1,
          rate: "",
          amount: "",
          hasDescription: false,
          hasDiscount: false,
        },
      ],
      currency: "INR",
      subTotal: 0,
      totalAmount: 0,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const [attachments, setAttachments] = useState([]);
  const [showTerms, setShowTerms] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showSignature, setShowSignature] = useState(false);
  const watchedItems = watch("items");
  const watchedCurrency = watch("currency");

  // Currency options
  const currencyOptions = [
    { value: "USD", label: "USD ($)", symbol: "$" },
    { value: "EUR", label: "EUR (€)", symbol: "€" },
    { value: "GBP", label: "GBP (£)", symbol: "£" },
    { value: "INR", label: "INR (₹)", symbol: "₹" },
  ];

  // Vendor options (mock data)
  const vendorOptions = [
    { value: "vendor1", label: "Acme Supplies Ltd." },
    { value: "vendor2", label: "Global Tech Solutions" },
    { value: "vendor3", label: "Premium Office Supplies" },
  ];

  // Product options (mock data)
  const productOptions = [
    { value: "product1", label: "Office Supplies" },
    { value: "product2", label: "Computer Hardware" },
    { value: "product3", label: "Software License" },
    { value: "product4", label: "Furniture" },
  ];

  // Get currency symbol
  const getCurrencySymbol = () => {
    const selectedCurrency = currencyOptions.find(
      (c) => c.value === watchedCurrency
    );
    return selectedCurrency ? selectedCurrency.symbol : "₹";
  };

  // Calculate totals
  React.useEffect(() => {
    const subTotal = watchedItems.reduce((sum, item) => {
      const amount = parseFloat(item.amount) || 0;
      return sum + amount;
    }, 0);

    setValue("subTotal", subTotal);
    setValue("totalAmount", subTotal);
  }, [watchedItems, setValue]);

  // Calculate item amount when quantity or rate changes
  const calculateItemAmount = (index) => {
    const quantity = parseFloat(watch(`items.${index}.quantity`)) || 0;
    const rate = parseFloat(watch(`items.${index}.rate`)) || 0;
    const amount = quantity * rate;
    setValue(`items.${index}.amount`, amount.toFixed(2));
  };

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    setAttachments((prev) => [...prev, ...files]);
  };

  const removeAttachment = (index) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const addCustomField = (section) => {
    const currentFields = watch(`${section}.customFields`) || [];
    setValue(`${section}.customFields`, [
      ...currentFields,
      { label: "", value: "" },
    ]);
  };

  const removeCustomField = (section, index) => {
    const currentFields = watch(`${section}.customFields`) || [];
    setValue(
      `${section}.customFields`,
      currentFields.filter((_, i) => i !== index)
    );
  };

  const toggleItemOption = (index, option) => {
    setValue(`items.${index}.${option}`, !watch(`items.${index}.${option}`));
  };

  const onSubmit = (data) => {
    console.log("Purchase Order Data:", data);
    // Handle form submission
    // You can add API call here to save the purchase order
    
    // After successful submission, navigate back to purchase orders
    // For now, we'll use a timeout to simulate API call
    setTimeout(() => {
      alert('Purchase Order created successfully!');
      navigate('/purchase-orders');
    }, 1000);
  };

  return (
     <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-lg shadow-xl  w-full mx-4 max-h-[95vh] overflow-y-auto"
      >
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Back Navigation */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate('/purchase-orders')}
            className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Purchase Orders
          </button>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Header */}
          <div className="card">
            <div className="flex items-start justify-between mb-8">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3 mb-2">
                  <FileText className="h-8 w-8 text-primary-600" />
                  Purchase Order
                </h1>
                <p className="text-gray-600 text-sm">
                  Create and manage your purchase orders
                </p>
              </div>
              <div className="flex items-center gap-4">
                <label
                  htmlFor="business-logo-upload"
                  className="w-28 h-28 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <Upload className="h-6 w-6 text-gray-400 mb-1" />
                  <span className="text-xs text-gray-500 text-center px-2">
                    Add Business Logo
                  </span>
                  <input
                    type="file"
                    id="business-logo-upload"
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                </label>
              </div>
            </div>

            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  <Hash className="inline h-4 w-4 mr-2 text-primary-600" />
                  Purchase Order No. *
                </label>
                <input
                  {...register("purchaseOrderNo", {
                    required: "PO number is required",
                  })}
                  className="input"
                  placeholder="e.g., PO001"
                />
                {errors.purchaseOrderNo && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.purchaseOrderNo.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  <Calendar className="inline h-4 w-4 mr-2 text-primary-600" />
                  Purchase Order Date *
                </label>
                <input
                  type="date"
                  {...register("purchaseOrderDate", {
                    required: "Date is required",
                  })}
                  className="input"
                />
                {errors.purchaseOrderDate && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.purchaseOrderDate.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  <DollarSign className="inline h-4 w-4 mr-2 text-primary-600" />
                  Currency
                </label>
                <Select
                  options={currencyOptions}
                  defaultValue={currencyOptions[3]} // INR
                  onChange={(selected) => setValue("currency", selected.value)}
                  className="react-select-container"
                  classNamePrefix="react-select"
                />
              </div>
            </div>
          </div>

          {/* Order By & Order To */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* Order By */}
            <div className="card">
              <div className="border-b border-gray-200 pb-4 mb-6">
                <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-3">
                  <div className="p-2 bg-primary-50 rounded-lg">
                    <User className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <span className="block">Order By</span>
                    <span className="text-sm text-gray-500 font-normal">
                      Your Details
                    </span>
                  </div>
                </h3>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Name
                    </label>
                    <input
                      {...register("orderBy.name")}
                      className="input"
                      placeholder="Enter name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Company Name *
                    </label>
                    <input
                      {...register("orderBy.company", {
                        required: "Company name is required",
                      })}
                      className="input"
                      placeholder="Enter company name"
                    />
                    {errors.orderBy?.company && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.orderBy.company.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Your GSTIN
                    </label>
                    <input
                      {...register("orderBy.gstin")}
                      className="input"
                      placeholder="Enter GSTIN"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Vendor's GSTIN
                    </label>
                    <input
                      {...register("orderBy.vendorGstin")}
                      className="input"
                      placeholder="Enter vendor's GSTIN"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      City
                    </label>
                    <input
                      {...register("orderBy.city")}
                      className="input"
                      placeholder="Enter city"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      State
                    </label>
                    <input
                      {...register("orderBy.state")}
                      className="input"
                      placeholder="Enter state"
                    />
                  </div>
                </div>

                {/* Custom Fields */}
                {watch("orderBy.customFields")?.map((field, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg border"
                  >
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Field Label
                      </label>
                      <input
                        {...register(`orderBy.customFields.${index}.label`)}
                        className="input"
                        placeholder="Enter field label"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Field Value
                      </label>
                      <div className="flex gap-2">
                        <input
                          {...register(`orderBy.customFields.${index}.value`)}
                          className="input flex-1"
                          placeholder="Enter field value"
                        />
                        <button
                          type="button"
                          onClick={() => removeCustomField("orderBy", index)}
                          className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-md transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => addCustomField("orderBy")}
                  className="flex items-center gap-2 text-primary-600 hover:text-primary-700 text-sm font-medium py-2 px-3 rounded-md hover:bg-primary-50 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  Add More Fields
                </button>
              </div>
            </div>

            {/* Order To */}
            <div className="card">
              <div className="border-b border-gray-200 pb-4 mb-6">
                <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-3">
                  <div className="p-2 bg-emerald-50 rounded-lg">
                    <Building2 className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <span className="block">Order To</span>
                    <span className="text-sm text-gray-500 font-normal">
                      Vendor's Details
                    </span>
                  </div>
                </h3>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Vendor Name *
                    </label>
                    <Select
                      options={vendorOptions}
                      className="react-select-container"
                      classNamePrefix="react-select"
                      placeholder="Select vendor"
                      onChange={(selected) =>
                        setValue("orderTo.name", selected?.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Company Name *
                    </label>
                    <input
                      {...register("orderTo.company", {
                        required: "Company name is required",
                      })}
                      className="input"
                      placeholder="Enter company name"
                    />
                    {errors.orderTo?.company && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.orderTo.company.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Your GSTIN
                    </label>
                    <input
                      {...register("orderTo.gstin")}
                      className="input"
                      placeholder="Enter GSTIN"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Vendor's GSTIN
                    </label>
                    <input
                      {...register("orderTo.vendorGstin")}
                      className="input"
                      placeholder="Enter vendor's GSTIN"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      City
                    </label>
                    <input
                      {...register("orderTo.city")}
                      className="input"
                      placeholder="Enter city"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      State
                    </label>
                    <input
                      {...register("orderTo.state")}
                      className="input"
                      placeholder="Enter state"
                    />
                  </div>
                </div>

                {/* Custom Fields */}
                {watch("orderTo.customFields")?.map((field, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg border"
                  >
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Field Label
                      </label>
                      <input
                        {...register(`orderTo.customFields.${index}.label`)}
                        className="input"
                        placeholder="Enter field label"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Field Value
                      </label>
                      <div className="flex gap-2">
                        <input
                          {...register(`orderTo.customFields.${index}.value`)}
                          className="input flex-1"
                          placeholder="Enter field value"
                        />
                        <button
                          type="button"
                          onClick={() => removeCustomField("orderTo", index)}
                          className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-md transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => addCustomField("orderTo")}
                  className="flex items-center gap-2 text-primary-600 hover:text-primary-700 text-sm font-medium py-2 px-3 rounded-md hover:bg-primary-50 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  Add More Fields
                </button>
              </div>
            </div>
          </div>

          {/* Items Table */}
          <div className="card">
            <div className="border-b border-gray-200 pb-4 mb-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-3">
                  <div className="p-2 bg-purple-50 rounded-lg">
                    <Package className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <span className="block">Line Items</span>
                    <span className="text-sm text-gray-500 font-normal">
                      Add products and services
                    </span>
                  </div>
                </h3>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-600">Currency:</span>
                  <Select
                    options={currencyOptions}
                    value={currencyOptions.find(
                      (c) => c.value === watchedCurrency
                    )}
                    onChange={(selected) =>
                      setValue("currency", selected.value)
                    }
                    className="react-select-container w-40"
                    classNamePrefix="react-select"
                    isSearchable={false}
                  />
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-hidden border border-gray-200 rounded-lg">
              {/* Table Header */}
              <div className="bg-[rgb(50,84,196)]">
                <div className="grid grid-cols-12 gap-4 px-6 py-4 text-white font-semibold text-sm">
                  <div className="col-span-1 text-center">#</div>
                  <div className="col-span-4">Item Details</div>
                  <div className="col-span-2 text-center">Quantity</div>
                  <div className="col-span-2 text-center">Rate</div>
                  <div className="col-span-2 text-right">Amount</div>
                  <div className="col-span-1 text-center">Action</div>
                </div>
              </div>

              {/* Table Body */}
              <div className="divide-y divide-gray-200 bg-white">
                {fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="grid grid-cols-12 gap-4 px-6 py-6 hover:bg-gray-50 transition-colors"
                  >
                    {/* Item Number */}
                    <div className="col-span-1 flex items-start justify-center pt-2">
                      <span className="text-sm font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                        {index + 1}
                      </span>
                    </div>

                    {/* Item Details */}
                    <div className="col-span-4 space-y-3">
                      <div>
                        <input
                          {...register(`items.${index}.itemName`)}
                          className="input text-sm font-medium"
                          placeholder="Enter item name"
                        />
                      </div>

                      <div className="flex items-center gap-4">
                        <label className="flex items-center text-xs text-gray-600 cursor-pointer hover:text-gray-800 transition-colors">
                          <input
                            type="checkbox"
                            className="mr-2 text-primary-600 rounded"
                            onChange={() =>
                              toggleItemOption(index, "hasDescription")
                            }
                          />
                          Add Description
                        </label>
                        <label className="flex items-center text-xs text-purple-600 cursor-pointer hover:text-purple-800 transition-colors">
                          <input
                            type="checkbox"
                            className="mr-2 text-purple-600 rounded"
                            onChange={() =>
                              toggleItemOption(index, "hasDiscount")
                            }
                          />
                          Add Discount
                        </label>
                      </div>

                      {watch(`items.${index}.hasDescription`) && (
                        <div>
                          <textarea
                            {...register(`items.${index}.description`)}
                            className="input text-sm h-20 resize-none"
                            placeholder="Enter item description..."
                          />
                        </div>
                      )}

                      {watch(`items.${index}.hasDiscount`) && (
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            {...register(`items.${index}.discountValue`)}
                            type="number"
                            step="0.01"
                            className="input text-sm"
                            placeholder="Discount value"
                          />
                          <select
                            {...register(`items.${index}.discountType`)}
                            className="input text-sm"
                          >
                            <option value="%">Percentage (%)</option>
                            <option value="fixed">Fixed Amount</option>
                          </select>
                        </div>
                      )}
                    </div>

                    {/* Quantity */}
                    <div className="col-span-2 space-y-3">
                      <div>
                        <input
                          {...register(`items.${index}.quantity`, {
                            onChange: () => calculateItemAmount(index),
                            min: 0,
                          })}
                          type="number"
                          step="0.01"
                          min="0"
                          className="input text-sm text-center font-medium"
                          placeholder="1"
                        />
                      </div>
                      <button
                        type="button"
                        className="text-xs text-primary-600 hover:text-primary-800 hover:underline transition-colors w-full text-center"
                      >
                        Add Custom Fields
                      </button>
                    </div>

                    {/* Rate */}
                    <div className="col-span-2 space-y-3">
                      <div>
                        <input
                          {...register(`items.${index}.rate`, {
                            onChange: () => calculateItemAmount(index),
                            min: 0,
                          })}
                          type="number"
                          step="0.01"
                          min="0"
                          className="input text-sm text-center font-medium"
                          placeholder="0.00"
                        />
                      </div>
                      <button
                        type="button"
                        className="text-xs text-primary-600 hover:text-primary-800 hover:underline transition-colors w-full text-center"
                      >
                        Add Custom Fields
                      </button>
                    </div>

                    {/* Amount */}
                    <div className="col-span-2 flex items-start justify-end pt-2">
                      <span className="text-sm font-bold text-gray-900 bg-gray-100 px-3 py-2 rounded-lg">
                        {getCurrencySymbol()}
                        {watch(`items.${index}.amount`) || "0.00"}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="col-span-1 flex items-start justify-center pt-2">
                      {fields.length > 1 && (
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-md transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Add New Line */}
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() =>
                  append({
                    itemName: "",
                    product: "",
                    quantity: 1,
                    rate: "",
                    amount: "",
                    hasDescription: false,
                    hasDiscount: false,
                  })
                }
                className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 bg-primary-50 hover:bg-primary-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <Plus className="h-4 w-4" />
                Add New Line Item
              </button>
            </div>
          </div>

          {/* Summary Section */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Additional Options */}
            <div className="xl:col-span-2">
              <div className="card">
                <div className="border-b border-gray-200 pb-4 mb-6">
                  <h3 className="text-xl font-semibold text-gray-900">
                    Additional Options
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Customize your purchase order
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors">
                      <div className="flex items-center gap-3">
                        <Calculator className="h-5 w-5 text-primary-600" />
                        <span className="font-medium text-gray-900">
                          Discounts/Additional Charges
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowTerms(!showTerms)}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium px-3 py-1 rounded-md hover:bg-primary-50 transition-colors"
                      >
                        Add
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-primary-600" />
                        <span className="font-medium text-gray-900">
                          Terms & Conditions
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowTerms(!showTerms)}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium px-3 py-1 rounded-md hover:bg-primary-50 transition-colors"
                      >
                        {showTerms ? "Hide" : "Add"}
                      </button>
                    </div>

                    {showTerms && (
                      <div className="p-4 bg-gray-50 rounded-lg border">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Terms & Conditions
                        </label>
                        <textarea
                          {...register("termsConditions")}
                          className="input w-full h-24 resize-none text-sm"
                          placeholder="Enter terms and conditions..."
                        />
                      </div>
                    )}
                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors">
                      <div className="flex items-center gap-3">
                        <Package className="h-5 w-5 text-primary-600" />
                        <span className="font-medium text-gray-900">Notes</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowNotes(!showNotes)}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium px-3 py-1 rounded-md hover:bg-primary-50 transition-colors"
                      >
                        {showNotes ? "Hide" : "Add"}
                      </button>
                    </div>

                    {showNotes && (
                      <div className="p-4 bg-gray-50 rounded-lg border">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Additional Notes
                        </label>
                        <textarea
                          {...register("notes")}
                          className="input w-full h-24 resize-none text-sm"
                          placeholder="Enter additional notes..."
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors">
                      <div className="flex items-center gap-3">
                        <PenTool className="h-5 w-5 text-primary-600" />
                        <span className="font-medium text-gray-900">
                          Signature
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowSignature(!showSignature)}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium px-3 py-1 rounded-md hover:bg-primary-50 transition-colors"
                      >
                        {showSignature ? "Hide" : "Add"}
                      </button>
                    </div>

                    {showSignature && (
                      <div className="p-4 bg-gray-50 rounded-lg border space-y-3">
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 h-32 flex items-center justify-center bg-white">
                          <div className="text-center">
                            <PenTool className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                            <span className="text-gray-500 text-sm">
                              Signature Area
                            </span>
                          </div>
                        </div>
                        <input
                          {...register("signatureName")}
                          className="input text-sm"
                          placeholder="Signature name"
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors">
                      <div className="flex items-center gap-3">
                        <Upload className="h-5 w-5 text-primary-600" />
                        <span className="font-medium text-gray-900">
                          Attachments
                        </span>
                      </div>
                      <label
                        htmlFor="file-upload"
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium px-3 py-1 rounded-md hover:bg-primary-50 transition-colors cursor-pointer"
                      >
                        Upload
                      </label>
                    </div>
                  </div>
                </div>

                {/* File Upload Area */}
                <div className="mt-6">
                  <input
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />

                  {attachments.length === 0 ? (
                    <label
                      htmlFor="file-upload"
                      className="flex items-center justify-center gap-3 p-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary-500 hover:bg-primary-50 transition-colors"
                    >
                      <Upload className="h-6 w-6 text-gray-400" />
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-900">
                          Upload files or drag and drop
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          PDF, DOC, XLS up to 10MB each
                        </p>
                      </div>
                    </label>
                  ) : (
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-gray-700">
                        Attached Files ({attachments.length})
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {attachments.map((file, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border"
                          >
                            <div className="flex items-center gap-2">
                              <FileText className="h-4 w-4 text-gray-500" />
                              <span className="text-sm text-gray-700 truncate">
                                {file.name}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeAttachment(index)}
                              className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded transition-colors"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Total Summary */}
            <div className="xl:col-span-1">
              <div className="card sticky top-6">
                <div className="border-b border-gray-200 pb-4 mb-6">
                  <h3 className="text-xl font-semibold text-gray-900">
                    Order Summary
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Review your purchase order
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-semibold text-lg">
                      {getCurrencySymbol()}
                      {watch("subTotal")?.toFixed(2) || "0.00"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-t border-gray-200">
                    <span className="text-gray-600">Tax:</span>
                    <span className="font-semibold">TBD</span>
                  </div>

                  <div className="flex justify-between items-center py-3 border-t-2 border-gray-300 bg-gradient-to-r from-gray-50 to-primary-50 px-4 rounded-lg">
                    <span className="text-lg font-bold text-gray-900">
                      Total ({watchedCurrency}):
                    </span>
                    <span className="text-xl font-bold text-primary-600">
                      {getCurrencySymbol()}
                      {watch("totalAmount")?.toFixed(2) || "0.00"}
                    </span>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-gray-200">
                    <h4 className="font-medium text-gray-900">
                      Vendor Options
                    </h4>
                    <div className="space-y-2">
                      <label className="flex items-center text-sm">
                        <input
                          type="checkbox"
                          className="mr-3 text-primary-600 rounded"
                          {...register("autoSaveToVendor")}
                        />
                        <span className="text-gray-700">
                          Auto Save to Vendor
                        </span>
                      </label>

                      <label className="flex items-center text-sm">
                        <input
                          type="checkbox"
                          className="mr-3 text-primary-600 rounded"
                          {...register("showSaveToVendor")}
                        />
                        <span className="text-gray-700">
                          Show Save to Vendor Option
                        </span>
                      </label>

                      <div className="text-sm text-gray-600 mt-2">
                        <span>✓ Automatic Update Quantity</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">
                        Order Status
                      </h4>
                      <div className="text-sm text-blue-800">
                        <p>• {fields.length} item(s) added</p>
                        <p>• All required fields completed</p>
                        <p>• Ready to submit</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-8">
            <button
              type="button"
              onClick={() => navigate('/purchase-orders')}
              className="btn bg-gray-500 text-white px-4 py-2 text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn bg-[rgb(50,84,196)] text-white px-4 py-2 text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
            >
              Save & Continue
            </button>
          </div>
        </form>
      </div>

      {/* Custom Styles for React Select */}
      <style jsx>{`
        .react-select-container .react-select__control {
          border: 1px solid rgb(209 213 219);
          border-radius: 0.5rem;
          min-height: 42px;
        }

        .react-select-container .react-select__control:hover {
          border-color: rgb(59 130 246);
        }

        .react-select-container .react-select__control--is-focused {
          border-color: rgb(59 130 246);
          box-shadow: 0 0 0 1px rgb(59 130 246);
        }

        .react-select-container .react-select__option--is-selected {
          background-color: rgb(59 130 246);
        }

        .react-select-container .react-select__option--is-focused {
          background-color: rgb(219 234 254);
        }
      `}</style>
    </div>
    </motion.div>
  );
};

export default PurchaseOrderForm;
