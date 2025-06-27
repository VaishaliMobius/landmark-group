import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingCart, 
  FileText, 
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  Package,
  TrendingUp,
  TrendingDown,
  Calendar,
  Bell,
  User
} from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useProcurementStore } from '../../stores/procurementStore';

function VendorDashboard() {
  const { user } = useAuthStore();
  const { purchaseOrders, invoices } = useProcurementStore();
  const [timeframe, setTimeframe] = useState('month');
  
  // Filter orders and invoices for this vendor
  const vendorOrders = purchaseOrders.filter(po => po.vendor === user.name || po.vendorId === user.vendorId);
  const vendorInvoices = invoices.filter(inv => inv.vendor === user.name || inv.vendorId === user.vendorId);
  
  // Calculate metrics
  const totalOrders = vendorOrders.length;
  const pendingOrders = vendorOrders.filter(po => po.status === 'pending').length;
  const completedOrders = vendorOrders.filter(po => po.status === 'received').length;
  const totalRevenue = vendorOrders.reduce((sum, po) => sum + po.total, 0);
  const pendingPayments = vendorInvoices.filter(inv => inv.status === 'approved').reduce((sum, inv) => sum + inv.totalAmount, 0);
  
  // Recent orders
  const recentOrders = [...vendorOrders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
  
  // Notifications
  const notifications = [
    {
      id: 1,
      title: 'New Purchase Order',
      message: 'You have received a new purchase order (PO-2024-002)',
      time: '2 hours ago',
      isRead: false
    },
    {
      id: 2,
      title: 'Payment Processed',
      message: 'Payment for invoice INV-2024-001 has been processed',
      time: '1 day ago',
      isRead: false
    },
    {
      id: 3,
      title: 'Performance Review',
      message: 'Your quarterly performance review is now available',
      time: '3 days ago',
      isRead: true
    }
  ];
  
  // Stats cards
  const statsCards = [
    {
      title: 'Total Orders',
      value: totalOrders,
      change: '+12.5%',
      changeType: 'increase',
      icon: ShoppingCart,
      color: 'bg-blue-500'
    },
    {
      title: 'Pending Orders',
      value: pendingOrders,
      change: '+3.2%',
      changeType: 'increase', 
      icon: Clock,
      color: 'bg-amber-500'
    },
    {
      title: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      change: '+15.1%',
      changeType: 'increase',
      icon: DollarSign,
      color: 'bg-green-500'
    },
    {
      title: 'Pending Payments',
      value: `$${pendingPayments.toLocaleString()}`,
      change: '-2.3%',
      changeType: 'decrease',
      icon: FileText,
      color: 'bg-purple-500'
    }
  ];
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Vendor Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, {user.name}! Here's an overview of your account.</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="btn-primary">
            <FileText className="w-4 h-4 mr-2" />
            Create Invoice
          </button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {statsCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            whileHover={{ y: -2 }}
          >
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <div className="flex items-center mt-1">
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <div className={`flex items-center ml-2 text-sm ${
                    stat.changeType === 'increase' ? 'text-emerald-600' : 'text-red-600'
                  }`}>
                    {stat.changeType === 'increase' ? (
                      <TrendingUp className="w-4 h-4 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 mr-1" />
                    )}
                    {stat.change}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 card"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Purchase Orders</h2>
          
          {recentOrders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">PO Number</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 cursor-pointer">
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">${order.total.toLocaleString()}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          order.status === 'approved' ? 'bg-green-100 text-green-800' :
                          order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          order.status === 'received' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {order.status === 'approved' && <CheckCircle className="w-3 h-3 mr-1" />}
                          {order.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                          {order.status === 'received' && <Package className="w-3 h-3 mr-1" />}
                          <span className="capitalize">{order.status}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8">
              <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No purchase orders yet</h3>
              <p className="text-gray-600">
                You don't have any purchase orders at the moment.
              </p>
            </div>
          )}
          
          {recentOrders.length > 0 && (
            <div className="mt-4 text-right">
              <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                View All Orders
              </button>
            </div>
          )}
        </motion.div>
        
        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
            <span className="bg-primary-100 text-primary-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {notifications.filter(n => !n.isRead).length} New
            </span>
          </div>
          
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`p-3 rounded-lg ${notification.isRead ? 'bg-gray-50' : 'bg-blue-50'} cursor-pointer`}
              >
                <div className="flex items-start">
                  <div className={`mt-0.5 ${notification.isRead ? 'text-gray-400' : 'text-blue-500'}`}>
                    {notification.title.includes('Purchase Order') && <ShoppingCart className="w-5 h-5" />}
                    {notification.title.includes('Payment') && <DollarSign className="w-5 h-5" />}
                    {notification.title.includes('Performance') && <TrendingUp className="w-5 h-5" />}
                  </div>
                  <div className="ml-3 flex-1">
                    <p className={`text-sm font-medium ${notification.isRead ? 'text-gray-900' : 'text-blue-800'}`}>
                      {notification.title}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                  </div>
                  {!notification.isRead && (
                    <div className="ml-2 flex-shrink-0">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4 text-right">
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All Notifications
            </button>
          </div>
        </motion.div>
      </div>
      
      {/* Upcoming Deliveries and Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Deliveries */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Deliveries</h2>
          
          {vendorOrders.filter(o => o.status === 'approved').length > 0 ? (
            <div className="space-y-4">
              {vendorOrders
                .filter(o => o.status === 'approved')
                .slice(0, 3)
                .map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{order.id}</p>
                      <div className="flex items-center text-sm text-gray-600 mt-1">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>Due: {order.deliveryDate}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">${order.total.toLocaleString()}</p>
                      <p className="text-sm text-gray-600">{order.items?.length || 0} items</p>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No upcoming deliveries</h3>
              <p className="text-gray-600">
                You don't have any pending deliveries at the moment.
              </p>
            </div>
          )}
        </motion.div>
        
        {/* Performance Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Performance Summary</h2>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">On-Time Delivery</span>
                <span className="text-sm font-medium text-gray-700">95%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '95%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Quality Rating</span>
                <span className="text-sm font-medium text-gray-700">4.8/5</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '96%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Response Time</span>
                <span className="text-sm font-medium text-gray-700">4.5/5</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '90%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Invoice Accuracy</span>
                <span className="text-sm font-medium text-gray-700">98%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '98%' }}></div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 text-right">
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View Full Performance Report
            </button>
          </div>
        </motion.div>
      </div>
      
      {/* Quick Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="card"
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <ShoppingCart className="w-8 h-8 text-blue-500 mb-2" />
            <h3 className="font-medium text-gray-900">View Orders</h3>
            <p className="text-sm text-gray-600">Manage your purchase orders</p>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <FileText className="w-8 h-8 text-purple-500 mb-2" />
            <h3 className="font-medium text-gray-900">Create Invoice</h3>
            <p className="text-sm text-gray-600">Submit a new invoice</p>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <TrendingUp className="w-8 h-8 text-green-500 mb-2" />
            <h3 className="font-medium text-gray-900">Performance</h3>
            <p className="text-sm text-gray-600">View your performance metrics</p>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <User className="w-8 h-8 text-amber-500 mb-2" />
            <h3 className="font-medium text-gray-900">Profile</h3>
            <p className="text-sm text-gray-600">Update your company profile</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default VendorDashboard;