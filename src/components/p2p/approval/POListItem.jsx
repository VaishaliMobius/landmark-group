import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { getStatusBadge, getPriorityBadge } from '../../../utils/statusHelpers';

function POListItem({ po, isExpanded, onClick, department, creator }) {
  return (
    <div 
      className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${isExpanded ? 'border-b border-gray-200' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center">
            <h3 className="text-lg font-semibold text-gray-900">{po.id}</h3>
            <div className="ml-3">
              {getStatusBadge(po.status)}
            </div>
            <div className="ml-3">
              {getPriorityBadge(po.total)}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-2">
            <div className="text-sm text-gray-600">
              <span className="font-medium">Vendor:</span> {po.vendor}
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-medium">Department:</span> {department}
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-medium">Created:</span> {new Date(po.createdAt).toLocaleDateString()} by {creator}
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-medium">Amount:</span> ${po.total.toLocaleString()}
            </div>
          </div>
        </div>
        
        <div className="flex items-center ml-4">
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          )}
        </div>
      </div>
    </div>
  );
}

export default POListItem;