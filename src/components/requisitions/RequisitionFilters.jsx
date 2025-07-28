import { motion } from "framer-motion";
import { Search, Filter } from "lucide-react";

/**
 * RequisitionFilters - Search and filter controls for requisitions
 * @param {string} searchTerm - Current search term
 * @param {Function} onSearchChange - Search term change handler
 * @param {string} statusFilter - Current status filter
 * @param {Function} onStatusChange - Status filter change handler  
 * @param {string} categoryFilter - Current category filter
 * @param {Function} onCategoryChange - Category filter change handler
 * @param {string} priorityFilter - Current priority filter
 * @param {Function} onPriorityChange - Priority filter change handler
 * @param {number} filteredCount - Number of filtered results
 * @param {number} totalCount - Total number of requisitions
 * @param {Array} uniqueCategories - Available categories for filter
 * @param {Function} onClearFilters - Clear all filters handler
 */
const RequisitionFilters = ({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  categoryFilter,
  onCategoryChange,
  priorityFilter,
  onPriorityChange,
  filteredCount,
  totalCount,
  uniqueCategories = [],
  onClearFilters,
}) => {
  // Check if any filters are active
  const hasActiveFilters = 
    searchTerm ||
    statusFilter !== "all" ||
    categoryFilter !== "all" ||
    priorityFilter !== "all";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="card"
    >
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search requisitions by title, requestor, ID, or department..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="input pl-10 w-full"
            aria-label="Search requisitions"
          />
        </div>

        {/* Filters Row */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex flex-wrap gap-3">
            {/* Status Filter */}
            <div className="min-w-[140px]">
              <select
                value={statusFilter}
                onChange={(e) => onStatusChange(e.target.value)}
                className="input"
                aria-label="Filter by status"
              >
                <option value="all">All Status</option>
                <option value="draft">Draft</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            {/* Category Filter */}
            <div className="min-w-[160px]">
              <select
                value={categoryFilter}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="input"
                aria-label="Filter by category"
              >
                <option value="all">All Categories</option>
                {uniqueCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority Filter */}
            <div className="min-w-[140px]">
              <select
                value={priorityFilter}
                onChange={(e) => onPriorityChange(e.target.value)}
                className="input"
                aria-label="Filter by priority"
              >
                <option value="all">All Priorities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>

          {/* Results Info and Actions */}
          <div className="flex items-center gap-3 ml-auto">
            <span className="text-sm text-gray-600">
              {filteredCount} of {totalCount} requisitions
            </span>
            
            {hasActiveFilters && (
              <button
                onClick={onClearFilters}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                aria-label="Clear all filters"
              >
                Clear filters
              </button>
            )}
            
            <button 
              className="btn-secondary"
              aria-label="More filter options"
            >
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RequisitionFilters;
