import { motion } from "framer-motion";
import { Plus, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";



/**
 * RequisitionHeader - Header component with title, description and action buttons
 * @param {Function} onExport - Function to handle export action
 * @param {boolean} isExporting - Export loading state
 * @param {Function} onShowCreateModal - Function to open create modal
 */
const RequisitionHeader = ({ 

  onExport, 
  isExporting = false, 
  onShowCreateModal 
}) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
    >
      {/* Title Section */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Requisitions</h1>
        <p className="text-gray-600 mt-2">
          Manage purchase requisitions and approval workflows
        </p>
      </div>

      {/* Action Buttons */}
      <div className="mt-4 sm:mt-0 flex gap-3">
        {/* Export Button */}
        <button
          onClick={onExport}
          disabled={isExporting}
          className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Export requisitions data"
        >
          {isExporting ? (
            <div className="flex items-center">
              <div className="w-4 h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin mr-2" />
              Exporting...
            </div>
          ) : (
            <>
              <Download className="w-4 h-4 mr-2" />
              Export
            </>
          )}
        </button>

        {/* Create New Button */}
        <button
          onClick={() => navigate('/requisitions-form')}
          className="btn-primary"
          aria-label="Create new requisition"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Requisition
        </button>
      </div>
    </motion.div>
  );
};

export default RequisitionHeader;
