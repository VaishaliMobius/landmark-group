import { motion } from "framer-motion";
import RequisitionCard from "./RequisitionCard";

/**
 * RequisitionList - Renders a list of requisition cards
 * @param {Array} requisitions - Array of requisitions to display
 * @param {Function} onViewRequisition - Handler for viewing requisition details
 * @param {Function} onCreatePO - Handler for creating purchase orders
 * @param {Function} onDelete - Handler for deleting requisitions
 * @param {Function} getStatusIcon - Function to get status icon
 * @param {Function} getStatusColor - Function to get status color
 * @param {Function} getPriorityColor - Function to get priority color
 */
const RequisitionList = ({
  requisitions = [],
  onViewRequisition,
  onCreatePO,
  onDelete,
  getStatusIcon,
  getStatusColor,
  getPriorityColor,
}) => {
  // Don't render if no requisitions
  if (!requisitions || requisitions.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="space-y-4"
    >
      {requisitions.map((requisition, index) => (
        <RequisitionCard
          key={requisition.id}
          requisition={requisition}
          index={index}
          onViewRequisition={onViewRequisition}
          onCreatePO={onCreatePO}
          onDelete={onDelete}
          getStatusIcon={getStatusIcon}
          getStatusColor={getStatusColor}
          getPriorityColor={getPriorityColor}
        />
      ))}
    </motion.div>
  );
};

export default RequisitionList;
