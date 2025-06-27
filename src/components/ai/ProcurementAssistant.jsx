import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  X, 
  Send, 
  User, 
  Zap, 
  FileText, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Clock,
  Search,
  AlertCircle,
  CheckCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useProcurementStore } from '../../stores/procurementStore';
import { useVendorOnboardingStore } from '../../stores/vendorOnboardingStore';

function ProcurementAssistant() {
  const { 
    requisitions, 
    purchaseOrders, 
    vendors, 
    invoices, 
    approvals,
    getDashboardStats 
  } = useProcurementStore();
  
  const {
    onboardingRequests,
    analytics
  } = useVendorOnboardingStore();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'agent',
      content: "Hello! I'm your procurement assistant. How can I help you today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions, setSuggestions] = useState([
    'Show pending approvals',
    'Analyze vendor performance',
    'Summarize spend by category',
    'Identify cost-saving opportunities',
    'Onboarding status summary'
  ]);
  const [showSuggestions, setShowSuggestions] = useState(true);
  
  const messagesEndRef = useRef(null);
  
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    // Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    setShowSuggestions(false);
    
    // Process the message and generate a response
    setTimeout(() => {
      const response = generateResponse(userMessage.content);
      setMessages(prev => [...prev, {
        id: Date.now(),
        type: 'agent',
        content: response.content,
        data: response.data,
        timestamp: new Date()
      }]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // Simulate thinking time
  };

  const generateResponse = (query) => {
    const lowercaseQuery = query.toLowerCase();
    const stats = getDashboardStats();
    
    // Handle pending approvals query
    if (lowercaseQuery.includes('pending') && (lowercaseQuery.includes('approval') || lowercaseQuery.includes('approve'))) {
      const pendingApprovals = approvals.filter(a => a.status === 'pending');
      return {
        content: `I found ${pendingApprovals.length} pending approvals. Here's a summary:`,
        data: {
          type: 'approvals',
          items: pendingApprovals.map(a => ({
            id: a.id,
            title: a.title,
            amount: a.amount,
            priority: a.priority,
            dueDate: a.dueDate
          }))
        }
      };
    }
    
    // Handle vendor performance query
    if (lowercaseQuery.includes('vendor') && lowercaseQuery.includes('performance')) {
      const topVendors = [...vendors]
        .sort((a, b) => b.performance.onTimeDelivery - a.performance.onTimeDelivery)
        .slice(0, 5);
      
      return {
        content: "Here's a performance analysis of your top vendors:",
        data: {
          type: 'vendorPerformance',
          items: topVendors.map(v => ({
            name: v.name,
            onTimeDelivery: v.performance.onTimeDelivery,
            qualityRating: v.performance.qualityRating,
            totalSpend: v.totalSpend
          }))
        }
      };
    }
    
    // Handle spend analysis query
    if (lowercaseQuery.includes('spend') && (lowercaseQuery.includes('category') || lowercaseQuery.includes('categories'))) {
      // Simulate spend by category
      const spendByCategory = [
        { category: 'Technology', amount: 234000 },
        { category: 'Office Supplies', amount: 130000 },
        { category: 'Marketing', amount: 78000 },
        { category: 'Maintenance', amount: 78000 },
        { category: 'Professional Services', amount: 103000 }
      ];
      
      return {
        content: "Here's your spend breakdown by category:",
        data: {
          type: 'spendAnalysis',
          items: spendByCategory
        }
      };
    }
    
    // Handle cost savings query
    if (lowercaseQuery.includes('cost') && (lowercaseQuery.includes('saving') || lowercaseQuery.includes('savings'))) {
      // Simulate cost saving opportunities
      const savingsOpportunities = [
        { 
          area: 'Consolidate Office Supplies Vendors', 
          potentialSavings: 12500,
          difficulty: 'Low',
          timeframe: 'Short-term'
        },
        { 
          area: 'Renegotiate Technology Contracts', 
          potentialSavings: 45000,
          difficulty: 'Medium',
          timeframe: 'Medium-term'
        },
        { 
          area: 'Implement Early Payment Discounts', 
          potentialSavings: 18000,
          difficulty: 'Low',
          timeframe: 'Short-term'
        },
        { 
          area: 'Standardize Hardware Specifications', 
          potentialSavings: 32000,
          difficulty: 'Medium',
          timeframe: 'Medium-term'
        }
      ];
      
      return {
        content: "I've identified several cost-saving opportunities:",
        data: {
          type: 'costSavings',
          items: savingsOpportunities
        }
      };
    }
    
    // Handle onboarding status query
    if (lowercaseQuery.includes('onboarding') && lowercaseQuery.includes('status')) {
      const onboardingStats = {
        total: onboardingRequests.length,
        completed: onboardingRequests.filter(r => r.status === 'completed').length,
        inProgress: onboardingRequests.filter(r => r.status !== 'completed' && r.status !== 'rejected').length,
        rejected: onboardingRequests.filter(r => r.status === 'rejected').length,
        avgTime: analytics.slaMetrics.averageOnboardingTime
      };
      
      return {
        content: "Here's a summary of vendor onboarding status:",
        data: {
          type: 'onboardingStatus',
          stats: onboardingStats,
          recentVendors: onboardingRequests
            .filter(r => r.status !== 'completed')
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 3)
            .map(r => ({
              name: r.vendorName,
              status: r.status,
              progress: r.submissionProgress || 0,
              createdAt: r.createdAt
            }))
        }
      };
    }
    
    // Default response with procurement overview
    return {
      content: "Here's an overview of your procurement operations:",
      data: {
        type: 'overview',
        stats: {
          totalSpend: stats.totalSpend,
          activeVendors: stats.activeVendors,
          pendingApprovals: stats.pendingApprovals,
          pendingInvoices: stats.pendingInvoices
        }
      }
    };
  };

  const handleSuggestionClick = (suggestion) => {
    setInputValue(suggestion);
    setShowSuggestions(false);
  };

  const renderMessageContent = (message) => {
    if (message.type === 'user') {
      return <p className="text-sm">{message.content}</p>;
    }
    
    return (
      <div>
        <p className="text-sm mb-3">{message.content}</p>
        
        {message.data && (
          <div className="mt-2">
            {message.data.type === 'approvals' && (
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                  <h4 className="text-sm font-medium text-gray-900">Pending Approvals</h4>
                </div>
                <div className="divide-y divide-gray-200">
                  {message.data.items.map(item => (
                    <div key={item.id} className="px-4 py-3">
                      <div className="flex justify-between items-center">
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{item.title}</p>
                          <p className="text-xs text-gray-500">Due: {new Date(item.dueDate).toLocaleDateString()}</p>
                        </div>
                        <div className="flex items-center">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            item.priority === 'high' ? 'bg-red-100 text-red-800' :
                            item.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {item.priority}
                          </span>
                          <span className="ml-2 text-sm font-medium text-gray-900">${item.amount.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
                  <button className="text-xs font-medium text-primary-600 hover:text-primary-700">
                    View all approvals
                  </button>
                </div>
              </div>
            )}
            
            {message.data.type === 'vendorPerformance' && (
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                  <h4 className="text-sm font-medium text-gray-900">Top Vendor Performance</h4>
                </div>
                <div className="divide-y divide-gray-200">
                  {message.data.items.map(item => (
                    <div key={item.name} className="px-4 py-3">
                      <div className="flex justify-between items-center">
                        <p className="text-sm font-medium text-gray-900">{item.name}</p>
                        <span className="text-xs font-medium text-gray-500">${item.totalSpend.toLocaleString()}</span>
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-gray-500">On-Time:</span>
                            <span className="font-medium">{item.onTimeDelivery}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div 
                              className={`h-1.5 rounded-full ${
                                item.onTimeDelivery >= 90 ? 'bg-green-500' : 
                                item.onTimeDelivery >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                              }`} 
                              style={{ width: `${item.onTimeDelivery}%` }}
                            ></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-gray-500">Quality:</span>
                            <span className="font-medium">{item.qualityRating}/5</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div 
                              className={`h-1.5 rounded-full ${
                                item.qualityRating >= 4.5 ? 'bg-green-500' : 
                                item.qualityRating >= 4 ? 'bg-yellow-500' : 'bg-red-500'
                              }`} 
                              style={{ width: `${(item.qualityRating / 5) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {message.data.type === 'spendAnalysis' && (
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                  <h4 className="text-sm font-medium text-gray-900">Spend by Category</h4>
                </div>
                <div className="p-4">
                  {message.data.items.map(item => (
                    <div key={item.category} className="mb-3 last:mb-0">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-900 font-medium">{item.category}</span>
                        <span className="text-gray-900 font-medium">${item.amount.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary-600 h-2 rounded-full" 
                          style={{ width: `${(item.amount / 623000) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {message.data.type === 'costSavings' && (
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                  <h4 className="text-sm font-medium text-gray-900">Cost-Saving Opportunities</h4>
                </div>
                <div className="divide-y divide-gray-200">
                  {message.data.items.map(item => (
                    <div key={item.area} className="px-4 py-3">
                      <div className="flex justify-between items-center">
                        <p className="text-sm font-medium text-gray-900">{item.area}</p>
                        <span className="text-sm font-medium text-green-600">${item.potentialSavings.toLocaleString()}</span>
                      </div>
                      <div className="mt-1 flex items-center justify-between text-xs text-gray-500">
                        <span>Difficulty: <span className={`font-medium ${
                          item.difficulty === 'Low' ? 'text-green-600' : 
                          item.difficulty === 'Medium' ? 'text-yellow-600' : 'text-red-600'
                        }`}>{item.difficulty}</span></span>
                        <span>Timeframe: {item.timeframe}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">Total Potential Savings:</span>
                    <span className="text-sm font-medium text-green-600">
                      ${message.data.items.reduce((sum, item) => sum + item.potentialSavings, 0).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            )}
            
            {message.data.type === 'onboardingStatus' && (
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                  <h4 className="text-sm font-medium text-gray-900">Vendor Onboarding Status</h4>
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-xs text-gray-500">Total Vendors</div>
                      <div className="text-lg font-semibold text-gray-900">{message.data.stats.total}</div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-xs text-gray-500">Completed</div>
                      <div className="text-lg font-semibold text-green-600">{message.data.stats.completed}</div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-xs text-gray-500">In Progress</div>
                      <div className="text-lg font-semibold text-amber-600">{message.data.stats.inProgress}</div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-xs text-gray-500">Avg. Time</div>
                      <div className="text-lg font-semibold text-gray-900">{message.data.stats.avgTime} days</div>
                    </div>
                  </div>
                  
                  <h5 className="text-xs font-medium text-gray-700 mb-2">Recent Vendors in Process</h5>
                  <div className="space-y-2">
                    {message.data.recentVendors.map(vendor => (
                      <div key={vendor.name} className="bg-gray-50 p-2 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-900">{vendor.name}</span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                            {vendor.status.replace(/_/g, ' ')}
                          </span>
                        </div>
                        <div className="mt-2">
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-gray-500">Progress</span>
                            <span className="text-gray-700">{vendor.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div 
                              className="bg-primary-600 h-1.5 rounded-full" 
                              style={{ width: `${vendor.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {message.data.type === 'overview' && (
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                  <h4 className="text-sm font-medium text-gray-900">Procurement Overview</h4>
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center text-xs text-gray-500 mb-1">
                        <DollarSign className="w-3 h-3 mr-1" />
                        <span>Total Spend</span>
                      </div>
                      <div className="text-lg font-semibold text-gray-900">${message.data.stats.totalSpend.toLocaleString()}</div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center text-xs text-gray-500 mb-1">
                        <Users className="w-3 h-3 mr-1" />
                        <span>Active Vendors</span>
                      </div>
                      <div className="text-lg font-semibold text-gray-900">{message.data.stats.activeVendors}</div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center text-xs text-gray-500 mb-1">
                        <Clock className="w-3 h-3 mr-1" />
                        <span>Pending Approvals</span>
                      </div>
                      <div className="text-lg font-semibold text-amber-600">{message.data.stats.pendingApprovals}</div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center text-xs text-gray-500 mb-1">
                        <FileText className="w-3 h-3 mr-1" />
                        <span>Pending Invoices</span>
                      </div>
                      <div className="text-lg font-semibold text-amber-600">{message.data.stats.pendingInvoices}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Chat button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-primary-600 text-white rounded-full p-3 shadow-lg hover:bg-primary-700 transition-colors"
        >
          <Bot className="w-6 h-6" />
        </button>
      </div>
      
      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-6 w-96 max-w-[calc(100vw-2rem)] bg-white rounded-lg shadow-xl z-50 flex flex-col"
            style={{ height: '500px', maxHeight: 'calc(100vh - 8rem)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div className="flex items-center">
                <div className="bg-primary-600 rounded-full p-2 mr-3">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Procurement Assistant</h3>
                  <p className="text-xs text-gray-500">Powered by AI</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto">
              <div className="space-y-4">
                {messages.map(message => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex items-start max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`flex-shrink-0 rounded-full w-8 h-8 flex items-center justify-center ${
                        message.type === 'user' ? 'bg-primary-600' : 'bg-gray-200'
                      }`}>
                        {message.type === 'user' ? (
                          <User className="w-5 h-5 text-white" />
                        ) : (
                          <Bot className="w-5 h-5 text-gray-600" />
                        )}
                      </div>
                      <div className={`mx-2 p-3 rounded-lg ${
                        message.type === 'user' 
                          ? 'bg-primary-600 text-white' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {renderMessageContent(message)}
                      </div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 rounded-full w-8 h-8 bg-gray-200 flex items-center justify-center">
                        <Bot className="w-5 h-5 text-gray-600" />
                      </div>
                      <div className="mx-2 p-3 rounded-lg bg-gray-100">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            </div>
            
            {/* Suggestions */}
            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-4 pb-2"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-xs font-medium text-gray-500">Suggested questions</h4>
                    <button 
                      onClick={() => setShowSuggestions(false)}
                      className="text-xs text-gray-400 hover:text-gray-600"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-800 px-2 py-1 rounded-md transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask me anything about procurement..."
                  className="flex-1 input text-sm"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className={`ml-2 p-2 rounded-full ${
                    !inputValue.trim() || isTyping ? 'bg-gray-200 text-gray-400' : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              
              {!showSuggestions && (
                <button 
                  onClick={() => setShowSuggestions(true)}
                  className="mt-2 text-xs text-gray-500 hover:text-gray-700 flex items-center"
                >
                  <ChevronDown className="w-3 h-3 mr-1" />
                  Show suggestions
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default ProcurementAssistant;