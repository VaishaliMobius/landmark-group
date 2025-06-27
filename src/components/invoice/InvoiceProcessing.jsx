import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  DollarSign, 
  Calendar,
  FileText,
  CreditCard,
  ArrowRight
} from 'lucide-react';
import { useProcurementStore } from '../../stores/procurementStore';

function InvoiceProcessing({ invoice }) {
  const { updateInvoice } = useProcurementStore();
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  
  const handleApproveInvoice = () => {
    setProcessing(true);
    setError(null);
    
    // Simulate API call
    setTimeout(() => {
      try {
        updateInvoice(invoice.id, { 
          status: 'approved',
          approvedDate: new Date().toISOString()
        });
        setSuccess(true);
        setProcessing(false);
      } catch (err) {
        setError('Failed to approve invoice. Please try again.');
        setProcessing(false);
      }
    }, 1500);
  };
  
  const handleRejectInvoice = () => {
    setProcessing(true);
    setError(null);
    
    // Simulate API call
    setTimeout(() => {
      try {
        updateInvoice(invoice.id, { 
          status: 'rejected',
          rejectedDate: new Date().toISOString()
        });
        setSuccess(true);
        setProcessing(false);
      } catch (err) {
        setError('Failed to reject invoice. Please try again.');
        setProcessing(false);
      }
    }, 1500);
  };
  
  const handlePayInvoice = () => {
    setProcessing(true);
    setError(null);
    
    // Simulate API call
    setTimeout(() => {
      try {
        updateInvoice(invoice.id, { 
          status: 'paid',
          paymentDate: new Date().toISOString()
        });
        setSuccess(true);
        setProcessing(false);
      } catch (err) {
        setError('Failed to process payment. Please try again.');
        setProcessing(false);
      }
    }, 1500);
  };
  
  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-5 h-5 text-emerald-600" />;
      case 'pending': return <Clock className="w-5 h-5 text-amber-600" />;
      case 'rejected': return <XCircle className="w-5 h-5 text-red-600" />;
      case 'paid': return <CreditCard className="w-5 h-5 text-blue-600" />;
      default: return <FileText className="w-5 h-5 text-gray-600" />;
    }
  };
  
  const getStatusText = (status) => {
    switch (status) {
      case 'approved': return 'Approved';
      case 'pending': return 'Pending Approval';
      case 'rejected': return 'Rejected';
      case 'paid': return 'Paid';
      default: return 'Unknown';
    }
  };
  
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };
  
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      {success ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-8"
        >
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
            <CheckCircle className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="mt-3 text-lg font-medium text-gray-900">Invoice {invoice.status === 'paid' ? 'Payment' : invoice.status} Successful</h3>
          <p className="mt-2 text-sm text-gray-500">
            {invoice.status === 'approved' && 'The invoice has been approved and is ready for payment.'}
            {invoice.status === 'rejected' && 'The invoice has been rejected.'}
            {invoice.status === 'paid' && 'The invoice has been paid successfully.'}
          </p>
          <div className="mt-6">
            <button
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              Continue
            </button>
          </div>
        </motion.div>
      ) : (
        <>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              {getStatusIcon(invoice.status)}
              <span className="ml-2 text-sm font-medium text-gray-700">{getStatusText(invoice.status)}</span>
            </div>
            <div className="text-sm text-gray-500">
              Invoice #{invoice.invoiceNumber}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-2">Vendor</h3>
              <p className="font-medium text-gray-900">{invoice.vendor}</p>
              <p className="text-sm text-gray-600">PO: {invoice.purchaseOrderId}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-2">Amount</h3>
              <p className="font-medium text-gray-900">${invoice.totalAmount.toLocaleString()}</p>
              <div className="flex space-x-4 text-sm text-gray-600">
                <p>Base: ${invoice.amount.toLocaleString()}</p>
                <p>Tax: ${invoice.taxAmount.toLocaleString()}</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Received Date</h3>
              <p className="text-gray-900">{formatDate(invoice.receivedDate)}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Due Date</h3>
              <p className="text-gray-900">{formatDate(invoice.dueDate)}</p>
            </div>
            
            {invoice.status === 'approved' && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Approved Date</h3>
                <p className="text-gray-900">{formatDate(invoice.approvedDate)}</p>
              </div>
            )}
            
            {invoice.status === 'paid' && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Payment Date</h3>
                <p className="text-gray-900">{formatDate(invoice.paymentDate)}</p>
              </div>
            )}
          </div>
          
          {invoice.items && invoice.items.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Line Items</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit Price</th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {invoice.items.map((item, index) => (
                      <tr key={index}>
                        <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                        <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{item.quantity}</td>
                        <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">${item.unitPrice.toFixed(2)}</td>
                        <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">${item.total.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {error && (
            <div className="mb-6 p-3 bg-red-50 text-red-700 rounded-md">
              {error}
            </div>
          )}
          
          <div className="flex flex-wrap justify-end space-x-3">
            {invoice.status === 'pending' && (
              <>
                <button
                  onClick={handleRejectInvoice}
                  disabled={processing}
                  className="btn-danger"
                >
                  {processing ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject Invoice
                    </>
                  )}
                </button>
                
                <button
                  onClick={handleApproveInvoice}
                  disabled={processing}
                  className="btn-success"
                >
                  {processing ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve Invoice
                    </>
                  )}
                </button>
              </>
            )}
            
            {invoice.status === 'approved' && (
              <button
                onClick={handlePayInvoice}
                disabled={processing}
                className="btn-primary"
              >
                {processing ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  <>
                    <DollarSign className="w-4 h-4 mr-2" />
                    Process Payment
                  </>
                )}
              </button>
            )}
            
            {invoice.status === 'paid' && (
              <div className="flex items-center text-emerald-600">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span className="font-medium">Payment Completed</span>
              </div>
            )}
          </div>
          
          {invoice.status === 'approved' && (
            <div className="mt-6 bg-blue-50 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <DollarSign className="h-5 w-5 text-blue-600" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">Early Payment Opportunity</h3>
                  <div className="mt-2 text-sm text-blue-700">
                    <p>Pay this invoice by {formatDate(new Date(new Date(invoice.dueDate).getTime() - 7 * 24 * 60 * 60 * 1000))} to receive a 2% discount.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default InvoiceProcessing;