import { create } from 'zustand';
import { mockData } from '../data/mockData';

const useProcurementStore = create((set, get) => ({
  // Data
  requisitions: mockData.requisitions,
  purchaseOrders: mockData.purchaseOrders,
  vendors: mockData.vendors,
  invoices: mockData.invoices,
  approvals: mockData.approvals,
  
  // Requisitions
  addRequisition: (requisition) => {
    const newRequisition = {
      ...requisition,
      id: `REQ-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'pending' // Changed from draft to pending to trigger approval workflow
    };
    set((state) => ({
      requisitions: [newRequisition, ...state.requisitions]
    }));
    
    // Create approval for the new requisition
    get().createApproval('requisition', newRequisition.id, newRequisition.title, newRequisition.totalAmount, newRequisition.requestor);
    
    return newRequisition;
  },
  
  updateRequisition: (id, updates) => {
    set((state) => ({
      requisitions: state.requisitions.map(req =>
        req.id === id ? { ...req, ...updates } : req
      )
    }));
    
    // Create approval if status changed to pending
    if (updates.status === 'pending') {
      const requisition = get().requisitions.find(r => r.id === id);
      if (requisition) {
        get().createApproval('requisition', id, requisition.title, requisition.totalAmount, requisition.requestor);
      }
    }
  },
  
  deleteRequisition: (id) => {
    set((state) => ({
      requisitions: state.requisitions.filter(req => req.id !== id)
    }));
    
    // Also remove any related approvals
    set((state) => ({
      approvals: state.approvals.filter(approval => 
        !(approval.type === 'requisition' && approval.documentId === id)
      )
    }));
  },
  
  // Purchase Orders
  addPurchaseOrder: (purchaseOrder) => {
    const newPO = {
      ...purchaseOrder,
      id: `PO-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    set((state) => ({
      purchaseOrders: [newPO, ...state.purchaseOrders]
    }));
    
    // Create approval for the new purchase order
    get().createApproval('purchase_order', newPO.id, `PO for ${newPO.vendor}`, newPO.total, 'System');
    
    return newPO;
  },
  
  updatePurchaseOrder: (id, updates) => {
    set((state) => ({
      purchaseOrders: state.purchaseOrders.map(po =>
        po.id === id ? { ...po, ...updates } : po
      )
    }));
    
    // Create approval if status changed to pending
    if (updates.status === 'pending') {
      const po = get().purchaseOrders.find(p => p.id === id);
      if (po) {
        get().createApproval('purchase_order', id, `PO for ${po.vendor}`, po.total, 'System');
      }
    }
  },
  
  deletePurchaseOrder: (id) => {
    set((state) => ({
      purchaseOrders: state.purchaseOrders.filter(po => po.id !== id)
    }));
    
    // Also remove any related approvals
    set((state) => ({
      approvals: state.approvals.filter(approval => 
        !(approval.type === 'purchase_order' && approval.documentId === id)
      )
    }));
  },
  
  // Vendors
  addVendor: (vendor) => {
    const newVendor = {
      ...vendor,
      id: `VEN-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'active',
      rating: 0,
      totalOrders: 0,
      totalSpend: 0,
      performance: {
        onTimeDelivery: 0,
        qualityRating: 0,
        responsiveness: 0,
        invoiceAccuracy: 0,
        priceCompetitiveness: 0
      }
    };
    set((state) => ({
      vendors: [newVendor, ...state.vendors]
    }));
    return newVendor;
  },
  
  updateVendor: (id, updates) => {
    set((state) => ({
      vendors: state.vendors.map(vendor =>
        vendor.id === id ? { ...vendor, ...updates } : vendor
      )
    }));
  },
  
  deleteVendor: (id) => {
    set((state) => ({
      vendors: state.vendors.filter(vendor => vendor.id !== id)
    }));
  },
  
  // Invoices
  addInvoice: (invoice) => {
    const newInvoice = {
      ...invoice,
      id: `INV-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    set((state) => ({
      invoices: [newInvoice, ...state.invoices]
    }));
    
    // Create approval for invoice
    get().createApproval('invoice', newInvoice.id, `Invoice from ${newInvoice.vendor}`, newInvoice.totalAmount, 'System');
    
    return newInvoice;
  },
  
  updateInvoice: (id, updates) => {
    set((state) => ({
      invoices: state.invoices.map(invoice =>
        invoice.id === id ? { ...invoice, ...updates } : invoice
      )
    }));
  },
  
  deleteInvoice: (id) => {
    set((state) => ({
      invoices: state.invoices.filter(invoice => invoice.id !== id)
    }));
    
    // Also remove any related approvals
    set((state) => ({
      approvals: state.approvals.filter(approval => 
        !(approval.type === 'invoice' && approval.documentId === id)
      )
    }));
  },
  
  // Approvals
  createApproval: (type, documentId, title, amount, requestor) => {
    const newApproval = {
      id: `APP-${Date.now()}`,
      type,
      documentId,
      title,
      amount,
      requestor,
      approver: 'Sarah Wilson', // Default approver
      status: 'pending',
      priority: amount > 10000 ? 'high' : amount > 5000 ? 'medium' : 'low',
      submittedAt: new Date().toISOString(),
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString() // 5 days from now
    };
    
    set((state) => ({
      approvals: [newApproval, ...state.approvals]
    }));
    
    return newApproval;
  },
  
  processApproval: (id, action, comments) => {
    const approval = get().approvals.find(a => a.id === id);
    if (!approval) return;
    
    // Update the approval
    set((state) => ({
      approvals: state.approvals.map(approval =>
        approval.id === id ? {
          ...approval,
          status: action,
          approvedAt: action === 'approved' ? new Date().toISOString() : null,
          rejectedAt: action === 'rejected' ? new Date().toISOString() : null,
          comments
        } : approval
      )
    }));
    
    // Update the related document
    if (approval.type === 'requisition') {
      get().updateRequisition(approval.documentId, { 
        status: action,
        approvedAt: action === 'approved' ? new Date().toISOString() : null,
        rejectedAt: action === 'rejected' ? new Date().toISOString() : null
      });
    } else if (approval.type === 'purchase_order') {
      get().updatePurchaseOrder(approval.documentId, { 
        status: action,
        approvedAt: action === 'approved' ? new Date().toISOString() : null,
        rejectedAt: action === 'rejected' ? new Date().toISOString() : null
      });
    } else if (approval.type === 'invoice') {
      get().updateInvoice(approval.documentId, { 
        status: action,
        approvedAt: action === 'approved' ? new Date().toISOString() : null,
        rejectedAt: action === 'rejected' ? new Date().toISOString() : null
      });
    }
  },
  
  // Analytics
  getDashboardStats: () => {
    const state = get();
    
    return {
      totalRequisitions: state.requisitions.length,
      pendingApprovals: state.approvals.filter(a => a.status === 'pending').length,
      totalPurchaseOrders: state.purchaseOrders.length,
      totalSpend: state.purchaseOrders.reduce((sum, po) => sum + po.total, 0),
      activeVendors: state.vendors.filter(v => v.status === 'active').length,
      pendingInvoices: state.invoices.filter(i => i.status === 'pending').length,
    };
  },
  
  // Export functionality
  exportData: (type, format = 'csv') => {
    const state = get();
    let data = [];
    let filename = '';
    
    switch (type) {
      case 'requisitions':
        data = state.requisitions;
        filename = 'requisitions';
        break;
      case 'purchaseOrders':
        data = state.purchaseOrders;
        filename = 'purchase-orders';
        break;
      case 'vendors':
        data = state.vendors;
        filename = 'vendors';
        break;
      case 'invoices':
        data = state.invoices;
        filename = 'invoices';
        break;
      case 'approvals':
        data = state.approvals;
        filename = 'approvals';
        break;
      default:
        data = state.requisitions;
        filename = 'data';
    }
    
    if (format === 'csv') {
      const csv = convertToCSV(data);
      downloadFile(csv, `${filename}-${new Date().toISOString().split('T')[0]}.csv`, 'text/csv');
    } else if (format === 'json') {
      const json = JSON.stringify(data, null, 2);
      downloadFile(json, `${filename}-${new Date().toISOString().split('T')[0]}.json`, 'application/json');
    }
  }
}));

// Helper functions
const convertToCSV = (data) => {
  if (!data || data.length === 0) return '';
  
  const headers = Object.keys(data[0]);
  const csvHeaders = headers.join(',');
  
  const csvRows = data.map(row => {
    return headers.map(header => {
      const value = row[header];
      if (typeof value === 'object' && value !== null) {
        return `"${JSON.stringify(value).replace(/"/g, '""')}"`;
      }
      return `"${String(value).replace(/"/g, '""')}"`;
    }).join(',');
  });
  
  return [csvHeaders, ...csvRows].join('\n');
};

const downloadFile = (content, filename, contentType) => {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export { useProcurementStore };