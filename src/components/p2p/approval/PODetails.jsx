import { Building, User, DollarSign, Calendar } from 'lucide-react';

function PODetails({ po, department }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <h4 className="text-sm font-medium text-gray-500 mb-2">Vendor Information</h4>
        <div className="space-y-3">
          <div className="flex items-start">
            <Building className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
            <div>
              <p className="font-medium text-gray-900">{po.vendor}</p>
              <p className="text-sm text-gray-600">Vendor ID: {po.vendorId || 'VEN-001'}</p>
            </div>
          </div>
          <div className="flex items-start">
            <User className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
            <div>
              <p className="font-medium text-gray-900">Contact Person</p>
              <p className="text-sm text-gray-600">John Smith, Account Manager</p>
            </div>
          </div>
          <div className="flex items-start">
            <DollarSign className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
            <div>
              <p className="font-medium text-gray-900">Payment Terms</p>
              <p className="text-sm text-gray-600">{po.paymentTerms || 'Net 30'}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div>
        <h4 className="text-sm font-medium text-gray-500 mb-2">Order Information</h4>
        <div className="space-y-3">
          <div className="flex items-start">
            <User className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
            <div>
              <p className="font-medium text-gray-900">Department</p>
              <p className="text-sm text-gray-600">{department}</p>
            </div>
          </div>
          <div className="flex items-start">
            <Calendar className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
            <div>
              <p className="font-medium text-gray-900">Delivery Date</p>
              <p className="text-sm text-gray-600">{po.deliveryDate || 'Not specified'}</p>
            </div>
          </div>
          <div className="flex items-start">
            <DollarSign className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
            <div>
              <p className="font-medium text-gray-900">Total Amount</p>
              <p className="text-sm text-gray-600">${po.total.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PODetails;