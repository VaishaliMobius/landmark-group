import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Search, 
  Filter, 
  Star, 
  TrendingUp, 
  DollarSign, 
  CheckCircle,
  AlertTriangle,
  Award,
  Zap,
  ChevronDown,
  ChevronUp,
  X
} from 'lucide-react';
import { useProcurementStore } from '../../stores/procurementStore';

function VendorRecommendationEngine({ category, onSelect }) {
  const { vendors } = useProcurementStore();
  const [isLoading, setIsLoading] = useState(true);
  const [recommendations, setRecommendations] = useState([]);
  const [filters, setFilters] = useState({
    minRating: 0,
    maxRating: 5,
    minOnTime: 0,
    showActiveOnly: true
  });
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('score');
  
  useEffect(() => {
    // Simulate API call to get recommendations
    const timer = setTimeout(() => {
      generateRecommendations();
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [category, filters, sortBy]);
  
  const generateRecommendations = () => {
    // Filter vendors based on category and other criteria
    let filteredVendors = [...vendors];
    
    // Apply category filter if provided
    if (category) {
      filteredVendors = filteredVendors.filter(v => v.category === category);
    }
    
    // Apply other filters
    filteredVendors = filteredVendors.filter(v => 
      v.rating >= filters.minRating && 
      v.rating <= filters.maxRating &&
      v.performance.onTimeDelivery >= filters.minOnTime &&
      (!filters.showActiveOnly || v.status === 'active')
    );
    
    // Calculate recommendation score (simplified algorithm)
    const vendorsWithScore = filteredVendors.map(v => {
      const qualityScore = v.performance.qualityRating * 20; // Convert to 0-100 scale
      const deliveryScore = v.performance.onTimeDelivery;
      const responseScore = v.performance.responsiveness * 20; // Convert to 0-100 scale
      
      // Weighted score calculation
      const score = (qualityScore * 0.4) + (deliveryScore * 0.4) + (responseScore * 0.2);
      
      return {
        ...v,
        recommendationScore: Math.round(score)
      };
    });
    
    // Sort based on selected criteria
    switch (sortBy) {
      case 'score':
        vendorsWithScore.sort((a, b) => b.recommendationScore - a.recommendationScore);
        break;
      case 'rating':
        vendorsWithScore.sort((a, b) => b.rating - a.rating);
        break;
      case 'onTime':
        vendorsWithScore.sort((a, b) => b.performance.onTimeDelivery - a.performance.onTimeDelivery);
        break;
      case 'spend':
        vendorsWithScore.sort((a, b) => a.totalSpend - b.totalSpend); // Lower spend first
        break;
    }
    
    // Take top 5 recommendations
    setRecommendations(vendorsWithScore.slice(0, 5));
  };
  
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };
  
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };
  
  const getScoreColor = (score) => {
    if (score >= 90) return 'text-emerald-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-amber-600';
    return 'text-red-600';
  };
  
  const getScoreBadgeColor = (score) => {
    if (score >= 90) return 'bg-emerald-100 text-emerald-800';
    if (score >= 80) return 'bg-blue-100 text-blue-800';
    if (score >= 70) return 'bg-amber-100 text-amber-800';
    return 'bg-red-100 text-red-800';
  };
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">AI Vendor Recommendations</h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Filter className="w-4 h-4" />
          </button>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-sm border border-gray-300 rounded-md px-2 py-1"
          >
            <option value="score">Sort by: Match Score</option>
            <option value="rating">Sort by: Rating</option>
            <option value="onTime">Sort by: On-Time</option>
            <option value="spend">Sort by: Cost</option>
          </select>
        </div>
      </div>
      
      {/* Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4"
          >
            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-gray-700">Filters</h4>
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Minimum Rating
                  </label>
                  <select
                    value={filters.minRating}
                    onChange={(e) => handleFilterChange('minRating', parseFloat(e.target.value))}
                    className="w-full text-sm border border-gray-300 rounded-md px-2 py-1"
                  >
                    <option value={0}>Any Rating</option>
                    <option value={3}>3+ Stars</option>
                    <option value={4}>4+ Stars</option>
                    <option value={4.5}>4.5+ Stars</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Minimum On-Time %
                  </label>
                  <select
                    value={filters.minOnTime}
                    onChange={(e) => handleFilterChange('minOnTime', parseInt(e.target.value))}
                    className="w-full text-sm border border-gray-300 rounded-md px-2 py-1"
                  >
                    <option value={0}>Any</option>
                    <option value={80}>80%+</option>
                    <option value={90}>90%+</option>
                    <option value={95}>95%+</option>
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="showActiveOnly"
                      checked={filters.showActiveOnly}
                      onChange={(e) => handleFilterChange('showActiveOnly', e.target.checked)}
                      className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                    />
                    <label htmlFor="showActiveOnly" className="ml-2 text-xs text-gray-700">
                      Show active vendors only
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Loading state */}
      {isLoading ? (
        <div className="py-8 text-center">
          <div className="inline-block w-8 h-8 border-4 border-gray-200 border-t-primary-600 rounded-full animate-spin mb-2"></div>
          <p className="text-sm text-gray-600">Finding the best vendors for you...</p>
        </div>
      ) : recommendations.length === 0 ? (
        <div className="py-8 text-center">
          <AlertTriangle className="w-12 h-12 text-amber-400 mx-auto mb-2" />
          <h4 className="text-lg font-medium text-gray-900 mb-1">No vendors found</h4>
          <p className="text-sm text-gray-600">Try adjusting your filters or category selection</p>
        </div>
      ) : (
        <div className="space-y-3">
          {recommendations.map((vendor) => (
            <div 
              key={vendor.id}
              className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors cursor-pointer"
              onClick={() => onSelect && onSelect(vendor)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mr-3">
                    <Users className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">{vendor.name}</h4>
                    <div className="flex items-center mt-0.5">
                      <div className="flex mr-1">
                        {renderStars(vendor.rating)}
                      </div>
                      <span className="text-xs text-gray-500">{vendor.rating}/5</span>
                    </div>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getScoreBadgeColor(vendor.recommendationScore)}`}>
                  {vendor.recommendationScore}% match
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-2 mt-3">
                <div className="bg-white p-2 rounded border border-gray-200">
                  <div className="flex items-center text-xs text-gray-500 mb-1">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    <span>On-Time</span>
                  </div>
                  <div className="text-sm font-medium text-gray-900">{vendor.performance.onTimeDelivery}%</div>
                </div>
                
                <div className="bg-white p-2 rounded border border-gray-200">
                  <div className="flex items-center text-xs text-gray-500 mb-1">
                    <Star className="w-3 h-3 mr-1" />
                    <span>Quality</span>
                  </div>
                  <div className="text-sm font-medium text-gray-900">{vendor.performance.qualityRating}/5</div>
                </div>
                
                <div className="bg-white p-2 rounded border border-gray-200">
                  <div className="flex items-center text-xs text-gray-500 mb-1">
                    <DollarSign className="w-3 h-3 mr-1" />
                    <span>Orders</span>
                  </div>
                  <div className="text-sm font-medium text-gray-900">{vendor.totalOrders}</div>
                </div>
              </div>
              
              {vendor.recommendationScore >= 90 && (
                <div className="mt-2 flex items-center text-xs text-emerald-600">
                  <Award className="w-3 h-3 mr-1" />
                  <span>Highly Recommended</span>
                </div>
              )}
              
              {vendor.performance.onTimeDelivery >= 95 && (
                <div className="mt-1 flex items-center text-xs text-blue-600">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  <span>Excellent Delivery Performance</span>
                </div>
              )}
              
              {vendor.performance.qualityRating >= 4.8 && (
                <div className="mt-1 flex items-center text-xs text-purple-600">
                  <Zap className="w-3 h-3 mr-1" />
                  <span>Top Quality Rating</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      
      <div className="mt-4 pt-3 border-t border-gray-200">
        <div className="flex items-center text-xs text-gray-500">
          <Zap className="w-3 h-3 mr-1 text-primary-600" />
          <span>Recommendations based on performance data, compliance status, and category fit</span>
        </div>
      </div>
    </div>
  );
}

export default VendorRecommendationEngine;