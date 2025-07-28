import { motion } from "framer-motion";
import { FileText, Plus } from "lucide-react";

/**
 * EmptyState - Shows when no requisitions are found or available
 * @param {boolean} hasRequisitions - Whether requisitions exist
 * @param {boolean} hasFilters - Whether any filters are active
 * @param {Function} onShowCreateModal - Handler to show create modal
 */
const EmptyState = ({
  hasRequisitions,
  hasFilters,
  onShowCreateModal,
}) => {
  // Don't show if there are requisitions
  if (hasRequisitions) return null;

  return (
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
        {hasFilters
          ? "Try adjusting your search or filters"
          : "Get started by creating your first requisition"}
      </p>
      {!hasFilters && (
        <button
          onClick={onShowCreateModal}
          className="btn-primary"
          aria-label="Create first requisition"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create First Requisition
        </button>
      )}
    </motion.div>
  );
};

export default EmptyState;
