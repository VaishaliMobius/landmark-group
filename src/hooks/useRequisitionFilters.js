import { useState, useMemo, useCallback } from "react";

/**
 * Custom hook for managing requisition filters and search
 * @param {Array} requisitions - Array of requisitions to filter
 * @returns {Object} Filter state and handlers
 */
export const useRequisitionFilters = (requisitions) => {
  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  // Memoized filtered requisitions
  const filteredRequisitions = useMemo(() => {
    return requisitions.filter((req) => {
      const matchesSearch =
        req.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.requestor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.id.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === "all" || req.status === statusFilter;
      const matchesCategory = categoryFilter === "all" || req.category === categoryFilter;
      const matchesPriority = priorityFilter === "all" || req.priority === priorityFilter;
      
      return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
    });
  }, [requisitions, searchTerm, statusFilter, categoryFilter, priorityFilter]);

  // Clear all filters
  const clearAllFilters = useCallback(() => {
    setSearchTerm("");
    setStatusFilter("all");
    setCategoryFilter("all");
    setPriorityFilter("all");
  }, []);

  // Check if any filters are active
  const hasActiveFilters = useMemo(() => {
    return (
      searchTerm ||
      statusFilter !== "all" ||
      categoryFilter !== "all" ||
      priorityFilter !== "all"
    );
  }, [searchTerm, statusFilter, categoryFilter, priorityFilter]);

  return {
    // Filter values
    searchTerm,
    statusFilter,
    categoryFilter,
    priorityFilter,
    
    // Filter setters
    setSearchTerm,
    setStatusFilter,
    setCategoryFilter,
    setPriorityFilter,
    
    // Computed values
    filteredRequisitions,
    hasActiveFilters,
    
    // Actions
    clearAllFilters,
  };
};
