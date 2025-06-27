import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  Eye, 
  Edit, 
  Trash2, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Calendar,
  Users,
  Plus,
  X,
  ChevronDown,
  ChevronUp,
  Pen,
  Send,
  RefreshCw
} from 'lucide-react';
import { format, addMonths, differenceInDays } from 'date-fns';
import { useVendorOnboardingStore } from '../../stores/vendorOnboardingStore';
import { useProcurementStore } from '../../stores/procurementStore';

function ContractManagement() {
  const { contracts } = useVendorOnboardingStore();
  const { vendors } = useProcurementStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [contractItems, setContractItems] = useState([]);
  const [selectedContract, setSelectedContract] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSignatureModal, setShowSignatureModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [contractStats, setContractStats] = useState({
    total: 0,
    active: 0,
    expiringSoon: 0,
    pendingSignature: 0
  });
  const [expandedContract, setExpandedContract] = useState(null);
  const [newContract, setNewContract] = useState({
    vendorId: '',
    templateType: 'standard_services',
    contractTerms: {
      duration: '2 years',
      paymentTerms: 'Net 30',
      deliveryTerms: 'FOB Destination',
      warrantyPeriod: '1 year',
      terminationClause: '30 days notice'
    }
  });

  useEffect(() => {
    // Simulate API call to get contract data
    setTimeout(() => {
      generateContractData();
      setIsLoading(false);
    }, 1000);
  }, [contracts, vendors]);

  const generateContractData = () => {
    // Create contract items from contracts and vendors
    const items = [];
    let active = 0;
    let expiringSoon = 0;
    let pendingSignature = 0;
    
    // Add existing contracts from store
    contracts.forEach(contract => {
      const vendor = vendors.find(v => v.id === contract.vendorId);
      
      if (vendor) {
        // Calculate expiry date based on contract terms and creation date
        const creationDate = new Date(contract.generatedAt);
        const durationYears = parseInt(contract.contractTerms.duration.split(' ')[0]);
        const expiryDate = addMonths(creationDate, durationYears * 12);
        
        // Calculate days until expiry
        const today = new Date();
        const daysUntilExpiry = differenceInDays(expiryDate, today);
        
        // Determine contract status
        let status = contract.status;
        if (status === 'executed') {
          if (daysUntilExpiry <= 0) {
            status = 'expired';
          } else if (daysUntilExpiry <= 90) {
            status = 'expiring_soon';
            expiringSoon++;
          } else {
            active++;
          }
        } else if (status === 'partially_signed' || status === 'generated') {
          pendingSignature++;
        }
        
        items.push({
          id: contract.id,
          title: `${vendor.name} - ${contract.templateType.replace(/_/g, ' ')}`,
          vendor: vendor.name,
          vendorId: vendor.id,
          type: contract.templateType,
          status: status,
          createdAt: new Date(contract.generatedAt),
          expiryDate: expiryDate,
          daysUntilExpiry: daysUntilExpiry,
          value: vendor.totalSpend,
          terms: contract.contractTerms,
          signatures: contract.eSignature,
          documents: [
            { name: 'Main Contract', type: 'pdf', size: '1.2 MB' },
            { name: 'Terms & Conditions', type: 'pdf', size: '0.8 MB' },
            { name: 'Service Level Agreement', type: 'pdf', size: '0.5 MB' }
          ],
          contract: contract
        });
      }
    });
    
    // Add some additional mock contracts
    const mockContractTypes = [
      'Master Service Agreement',
      'Statement of Work',
      'Maintenance Contract',
      'Software License',
      'Consulting Agreement'
    ];
    
    vendors.forEach(vendor => {
      // Skip vendors that already have contracts
      if (items.some(item => item.vendorId === vendor.id)) return;
      
      // Only add contracts for some vendors
      if (Math.random() < 0.5) return;
      
      const contractType = mockContractTypes[Math.floor(Math.random() * mockContractTypes.length)];
      const creationDate = new Date();
      creationDate.setMonth(creationDate.getMonth() - Math.floor(Math.random() * 12));
      
      const durationYears = Math.floor(Math.random() * 3) + 1;
      const expiryDate = addMonths(creationDate, durationYears * 12);
      const daysUntilExpiry = differenceInDays(expiryDate, new Date());
      
      // Determine status
      let status;
      if (daysUntilExpiry <= 0) {
        status = 'expired';
      } else if (daysUntilExpiry <= 90) {
        status = 'expiring_soon';
        expiringSoon++;
      } else {
        status = 'executed';
        active++;
      }
      
      // Randomly make some contracts pending signature
      if (Math.random() < 0.2) {
        status = 'partially_signed';
        pendingSignature++;
      }
      
      items.push({
        id: `CTR-MOCK-${vendor.id}`,
        title: `${vendor.name} - ${contractType}`,
        vendor: vendor.name,
        vendorId: vendor.id,
        type: contractType.toLowerCase().replace(/ /g, '_'),
        status: status,
        createdAt: creationDate,
        expiryDate: expiryDate,
        daysUntilExpiry: daysUntilExpiry,
        value: vendor.totalSpend,
        terms: {
          duration: `${durationYears} years`,
          paymentTerms: vendor.paymentTerms,
          deliveryTerms: 'FOB Destination',
          warrantyPeriod: '1 year',
          terminationClause: '30 days notice'
        },
        signatures: {
          vendorSigned: status === 'executed' || status === 'expiring_soon' || status === 'expired' || (status === 'partially_signed' && Math.random() < 0.5),
          companySigned: status === 'executed' || status === 'expiring_soon' || status === 'expired' || (status === 'partially_signed' && Math.random() < 0.5),
          vendorSignedAt: status !== 'generated' ? new Date(creationDate.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString() : null,
          companySignedAt: status === 'executed' || status === 'expiring_soon' || status === 'expired' ? new Date(creationDate.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString() : null
        },
        documents: [
          { name: 'Main Contract', type: 'pdf', size: '1.2 MB' },
          { name: 'Terms & Conditions', type: 'pdf', size: '0.8 MB' }
        ]
      });
    });
    
    // Update contract stats
    setContractStats({
      total: items.length,
      active,
      expiringSoon,
      pendingSignature
    });
    
    // Sort by creation date (newest first)
    items.sort((a, b) => b.createdAt - a.createdAt);
    
    setContractItems(items);
  };

  const filteredContracts = contractItems.filter(contract => {
    const matchesSearch = 
      contract.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'active' && (contract.status === 'executed' && contract.daysUntilExpiry > 90)) ||
                         (statusFilter === 'expiring_soon' && contract.status === 'expiring_soon') ||
                         (statusFilter === 'pending' && (contract.status === 'generated' || contract.status === 'partially_signed')) ||
                         (statusFilter === 'expired' && contract.status === 'expired');
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'executed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Active
          </span>
        );
      case 'expiring_soon':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
            <AlertTriangle className="w-3 h-3 mr-1" />
            Expiring Soon
          </span>
        );
      case 'generated':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            <Clock className="w-3 h-3 mr-1" />
            Pending Signature
          </span>
        );
      case 'partially_signed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
            <Pen className="w-3 h-3 mr-1" />
            Partially Signed
          </span>
        );
      case 'expired':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <X className="w-3 h-3 mr-1" />
            Expired
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            <Clock className="w-3 h-3 mr-1" />
            {status.replace(/_/g, ' ')}
          </span>
        );
    }
  };

  const handleViewDetails = (contract) => {
    setSelectedContract(contract);
    setShowDetailModal(true);
  };

  const handleDownloadContract = (contract) => {
    // Create a mock PDF content for demonstration
    const contractContent = `
Contract: ${contract.title}
Vendor: ${contract.vendor}
Status: ${contract.status}
Created: ${format(contract.createdAt, 'MMMM dd, yyyy')}
Expires: ${format(contract.expiryDate, 'MMMM dd, yyyy')}
Value: $${contract.value.toLocaleString()}

Terms:
- Duration: ${contract.terms.duration}
- Payment Terms: ${contract.terms.paymentTerms}
- Delivery Terms: ${contract.terms.deliveryTerms}
- Warranty Period: ${contract.terms.warrantyPeriod}
- Termination Clause: ${contract.terms.terminationClause}

Signatures:
- Vendor Signed: ${contract.signatures.vendorSigned ? 'Yes' : 'No'}
- Company Signed: ${contract.signatures.companySigned ? 'Yes' : 'No'}
    `;

    // Create a blob with the contract content
    const blob = new Blob([contractContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    
    // Create a temporary download link
    const link = document.createElement('a');
    link.href = url;
    link.download = `${contract.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_contract.txt`;
    
    // Trigger the download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Clean up the URL
    window.URL.revokeObjectURL(url);
    
    // Show a success message (you could use a toast notification library)
    console.log(`Downloaded contract: ${contract.title}`);
  };

  const handleDownloadDocument = (contract, document) => {
    // Create mock document content
    const documentContent = `
${document.name}
Contract: ${contract.title}
Vendor: ${contract.vendor}
Document Type: ${document.type.toUpperCase()}
Generated: ${format(new Date(), 'MMMM dd, yyyy HH:mm')}

This is a mock ${document.name.toLowerCase()} document for the contract between ${contract.vendor} and the company.

Document Details:
- Size: ${document.size}
- Format: ${document.type.toUpperCase()}
- Status: Active
    `;

    // Create a blob with the document content
    const blob = new Blob([documentContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    
    // Create a temporary download link
    const link = document.createElement('a');
    link.href = url;
    link.download = `${contract.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_${document.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
    
    // Trigger the download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Clean up the URL
    window.URL.revokeObjectURL(url);
    
    // Show a success message
    console.log(`Downloaded document: ${document.name} for ${contract.title}`);
  };

  const handleCreateContract = () => {
    // Simulate creating a new contract
    setShowCreateModal(false);
    
    // Show loading state
    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      // Generate new contract data
      const vendor = vendors.find(v => v.id === newContract.vendorId);
      
      if (vendor) {
        const newContractItem = {
          id: `CTR-${Date.now()}`,
          title: `${vendor.name} - ${newContract.templateType.replace(/_/g, ' ')}`,
          vendor: vendor.name,
          vendorId: vendor.id,
          type: newContract.templateType,
          status: 'generated',
          createdAt: new Date(),
          expiryDate: addMonths(new Date(), parseInt(newContract.contractTerms.duration) * 12),
          daysUntilExpiry: differenceInDays(addMonths(new Date(), parseInt(newContract.contractTerms.duration) * 12), new Date()),
          value: vendor.totalSpend,
          terms: newContract.contractTerms,
          signatures: {
            vendorSigned: false,
            companySigned: false,
            vendorSignedAt: null,
            companySignedAt: null
          },
          documents: [
            { name: 'Main Contract', type: 'pdf', size: '1.2 MB' },
            { name: 'Terms & Conditions', type: 'pdf', size: '0.8 MB' }
          ]
        };
        
        // Update contract items
        setContractItems([newContractItem, ...contractItems]);
        
        // Update stats
        setContractStats(prev => ({
          ...prev,
          total: prev.total + 1,
          pendingSignature: prev.pendingSignature + 1
        }));
      }
      
      // Reset form
      setNewContract({
        vendorId: '',
        templateType: 'standard_services',
        contractTerms: {
          duration: '2 years',
          paymentTerms: 'Net 30',
          deliveryTerms: 'FOB Destination',
          warrantyPeriod: '1 year',
          terminationClause: '30 days notice'
        }
      });
      
      setIsLoading(false);
    }, 2000);
  };

  const handleSignContract = () => {
    if (!selectedContract) return;
    
    // Simulate signing the contract
    const updatedContracts = contractItems.map(contract => {
      if (contract.id === selectedContract.id) {
        // Determine new status
        let newStatus = contract.status;
        let newSignatures = { ...contract.signatures };
        
        // If vendor hasn't signed yet, simulate vendor signature
        if (!contract.signatures.vendorSigned) {
          newSignatures.vendorSigned = true;
          newSignatures.vendorSignedAt = new Date().toISOString();
          newStatus = 'partially_signed';
        } 
        // If vendor has signed but company hasn't, simulate company signature
        else if (!contract.signatures.companySigned) {
          newSignatures.companySigned = true;
          newSignatures.companySignedAt = new Date().toISOString();
          newStatus = 'executed';
        }
        
        return {
          ...contract,
          status: newStatus,
          signatures: newSignatures
        };
      }
      return contract;
    });
    
    // Update contract items
    setContractItems(updatedContracts);
    
    // Update selected contract
    const updated = updatedContracts.find(c => c.id === selectedContract.id);
    setSelectedContract(updated);
    
    // Update stats
    if (updated.status === 'executed') {
      setContractStats(prev => ({
        ...prev,
        active: prev.active + 1,
        pendingSignature: prev.pendingSignature - 1
      }));
    }
    
    setShowSignatureModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Contract Management</h1>
          <p className="text-gray-600 mt-2">Digital contract generation, e-signatures, and lifecycle management</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button className="btn-secondary">
            <Upload className="w-4 h-4 mr-2" />
            Import
          </button>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Contract
          </button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Contracts</p>
              <p className="text-2xl font-bold text-gray-900">{contractStats.total}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Active Contracts</p>
              <p className="text-2xl font-bold text-green-600">{contractStats.active}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Expiring Soon</p>
              <p className="text-2xl font-bold text-amber-600">{contractStats.expiringSoon}</p>
            </div>
            <div className="p-3 bg-amber-100 rounded-full">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Pending Signature</p>
              <p className="text-2xl font-bold text-purple-600">{contractStats.pendingSignature}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Pen className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Search and Filters Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card"
      >
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search contracts by title, vendor, or contract type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>
          
          {/* Filters Row */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap gap-3">
              <div className="min-w-[160px]">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="expiring_soon">Expiring Soon</option>
                  <option value="pending">Pending Signature</option>
                  <option value="expired">Expired</option>
                </select>
              </div>
            </div>
            
            <div className="flex items-center gap-3 ml-auto">
              <span className="text-sm text-gray-600">
                {filteredContracts.length} of {contractItems.length} contracts
              </span>
              {(searchTerm || statusFilter !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setStatusFilter('all');
                  }}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  Clear filters
                </button>
              )}
              <button className="btn-secondary">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Contracts List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
      >
        {isLoading ? (
          <div className="p-8 text-center">
            <div className="inline-block w-8 h-8 border-4 border-gray-200 border-t-primary-600 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-600">Loading contracts...</p>
          </div>
        ) : filteredContracts.length === 0 ? (
          <div className="p-16 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {searchTerm || statusFilter !== 'all'
                  ? 'No contracts found'
                  : 'No contracts yet'
                }
              </h3>
              <p className="text-gray-600 mb-6">
                {searchTerm || statusFilter !== 'all'
                  ? 'Try adjusting your search criteria or filters to find the contracts you\'re looking for.'
                  : 'Get started by creating your first contract or generating one from vendor onboarding.'
                }
              </p>
              {!searchTerm && statusFilter === 'all' && (
                <button 
                  onClick={() => setShowCreateModal(true)}
                  className="btn-primary"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create First Contract
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contract
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vendor
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Expiry
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Value
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredContracts.map((contract) => (
                  <tr 
                    key={contract.id} 
                    className={`hover:bg-gray-50 ${expandedContract === contract.id ? 'bg-gray-50' : ''}`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      <button 
                        className="flex items-center focus:outline-none"
                        onClick={() => setExpandedContract(expandedContract === contract.id ? null : contract.id)}
                      >
                        {expandedContract === contract.id ? (
                          <ChevronUp className="w-4 h-4 text-gray-400 mr-2" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-gray-400 mr-2" />
                        )}
                        {contract.title}
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {contract.vendor}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {format(contract.createdAt, 'MMM dd, yyyy')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {format(contract.expiryDate, 'MMM dd, yyyy')}
                      {contract.daysUntilExpiry <= 90 && contract.daysUntilExpiry > 0 && (
                        <span className="ml-2 text-xs text-amber-600">({contract.daysUntilExpiry} days left)</span>
                      )}
                      {contract.daysUntilExpiry <= 0 && (
                        <span className="ml-2 text-xs text-red-600">(Expired)</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {getStatusBadge(contract.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      ${contract.value.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleViewDetails(contract)}
                        className="text-primary-600 hover:text-primary-900 mr-3"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {}}
                        className="text-gray-600 hover:text-gray-900 mr-3"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDownloadContract(contract)}
                        className="text-gray-600 hover:text-gray-900"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      {/* Detail Modal */}
      {showDetailModal && selectedContract && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <h2 className="text-xl font-semibold text-gray-900">{selectedContract.title}</h2>
                  {getStatusBadge(selectedContract.status)}
                </div>
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {/* Contract Details */}
                <div className="md:col-span-2 bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Contract Details</h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-500">Contract ID</p>
                      <p className="text-base font-medium text-gray-900">{selectedContract.id}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Vendor</p>
                      <p className="text-base font-medium text-gray-900">{selectedContract.vendor}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Contract Type</p>
                      <p className="text-base font-medium text-gray-900 capitalize">{selectedContract.type.replace(/_/g, ' ')}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Contract Value</p>
                      <p className="text-base font-medium text-gray-900">${selectedContract.value.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Created Date</p>
                      <p className="text-base font-medium text-gray-900">{format(selectedContract.createdAt, 'MMMM dd, yyyy')}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Expiry Date</p>
                      <p className="text-base font-medium text-gray-900">{format(selectedContract.expiryDate, 'MMMM dd, yyyy')}</p>
                    </div>
                  </div>
                </div>
                
                {/* Signature Status */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Signature Status</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full ${selectedContract.signatures.vendorSigned ? 'bg-green-500' : 'bg-amber-500'}`}></div>
                        <span className="ml-2 text-sm text-gray-600">Vendor</span>
                      </div>
                      <span className="text-sm font-medium">
                        {selectedContract.signatures.vendorSigned ? (
                          <span className="text-green-600">Signed</span>
                        ) : (
                          <span className="text-amber-600">Pending</span>
                        )}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full ${selectedContract.signatures.companySigned ? 'bg-green-500' : 'bg-amber-500'}`}></div>
                        <span className="ml-2 text-sm text-gray-600">Company</span>
                      </div>
                      <span className="text-sm font-medium">
                        {selectedContract.signatures.companySigned ? (
                          <span className="text-green-600">Signed</span>
                        ) : (
                          <span className="text-amber-600">Pending</span>
                        )}
                      </span>
                    </div>
                    
                    {(selectedContract.status === 'generated' || selectedContract.status === 'partially_signed') && (
                      <button
                        onClick={() => {
                          setShowDetailModal(false);
                          setShowSignatureModal(true);
                        }}
                        className="btn-primary w-full mt-4"
                      >
                        <Pen className="w-4 h-4 mr-2" />
                        {selectedContract.signatures.vendorSigned ? 'Sign (Company)' : 'Sign (Vendor)'}
                      </button>
                    )}
                    
                    {selectedContract.status === 'executed' && selectedContract.daysUntilExpiry <= 90 && (
                      <button
                        onClick={() => {}}
                        className="btn-warning w-full mt-4"
                      >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Renew Contract
                      </button>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Contract Terms */}
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Contract Terms</h3>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Duration</p>
                    <p className="text-base font-medium text-gray-900">{selectedContract.terms.duration}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Payment Terms</p>
                    <p className="text-base font-medium text-gray-900">{selectedContract.terms.paymentTerms}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Delivery Terms</p>
                    <p className="text-base font-medium text-gray-900">{selectedContract.terms.deliveryTerms}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Warranty Period</p>
                    <p className="text-base font-medium text-gray-900">{selectedContract.terms.warrantyPeriod}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Termination Clause</p>
                    <p className="text-base font-medium text-gray-900">{selectedContract.terms.terminationClause}</p>
                  </div>
                </div>
              </div>
              
              {/* Documents */}
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Documents</h3>
                
                <div className="space-y-3">
                  {selectedContract.documents.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                      <div className="flex items-center">
                        <FileText className="w-5 h-5 text-gray-400 mr-3" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                          <p className="text-xs text-gray-500">{doc.type.toUpperCase()} • {doc.size}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDownloadDocument(selectedContract, doc)}
                          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="btn-secondary"
                >
                  Close
                </button>
                
                <button
                  onClick={() => handleDownloadContract(selectedContract)}
                  className="btn-primary"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Create Contract Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Create New Contract</h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Vendor Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Vendor
                  </label>
                  <select
                    value={newContract.vendorId}
                    onChange={(e) => setNewContract({...newContract, vendorId: e.target.value})}
                    className="input w-full"
                  >
                    <option value="">Select a vendor</option>
                    {vendors.filter(v => v.status === 'active').map(vendor => (
                      <option key={vendor.id} value={vendor.id}>{vendor.name}</option>
                    ))}
                  </select>
                </div>
                
                {/* Contract Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contract Type
                  </label>
                  <select
                    value={newContract.templateType}
                    onChange={(e) => setNewContract({...newContract, templateType: e.target.value})}
                    className="input w-full"
                  >
                    <option value="standard_services">Standard Services Agreement</option>
                    <option value="master_services">Master Services Agreement</option>
                    <option value="statement_of_work">Statement of Work</option>
                    <option value="software_license">Software License Agreement</option>
                    <option value="maintenance_contract">Maintenance Contract</option>
                  </select>
                </div>
                
                {/* Contract Terms */}
                <div>
                  <h3 className="text-base font-medium text-gray-900 mb-3">Contract Terms</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Duration
                      </label>
                      <select
                        value={newContract.contractTerms.duration}
                        onChange={(e) => setNewContract({
                          ...newContract, 
                          contractTerms: {...newContract.contractTerms, duration: e.target.value}
                        })}
                        className="input w-full"
                      >
                        <option value="1 year">1 Year</option>
                        <option value="2 years">2 Years</option>
                        <option value="3 years">3 Years</option>
                        <option value="5 years">5 Years</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Payment Terms
                      </label>
                      <select
                        value={newContract.contractTerms.paymentTerms}
                        onChange={(e) => setNewContract({
                          ...newContract, 
                          contractTerms: {...newContract.contractTerms, paymentTerms: e.target.value}
                        })}
                        className="input w-full"
                      >
                        <option value="Net 15">Net 15</option>
                        <option value="Net 30">Net 30</option>
                        <option value="Net 45">Net 45</option>
                        <option value="Net 60">Net 60</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Delivery Terms
                      </label>
                      <select
                        value={newContract.contractTerms.deliveryTerms}
                        onChange={(e) => setNewContract({
                          ...newContract, 
                          contractTerms: {...newContract.contractTerms, deliveryTerms: e.target.value}
                        })}
                        className="input w-full"
                      >
                        <option value="FOB Destination">FOB Destination</option>
                        <option value="FOB Origin">FOB Origin</option>
                        <option value="DDP">DDP (Delivered Duty Paid)</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Warranty Period
                      </label>
                      <select
                        value={newContract.contractTerms.warrantyPeriod}
                        onChange={(e) => setNewContract({
                          ...newContract, 
                          contractTerms: {...newContract.contractTerms, warrantyPeriod: e.target.value}
                        })}
                        className="input w-full"
                      >
                        <option value="30 days">30 Days</option>
                        <option value="90 days">90 Days</option>
                        <option value="6 months">6 Months</option>
                        <option value="1 year">1 Year</option>
                        <option value="2 years">2 Years</option>
                      </select>
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Termination Clause
                      </label>
                      <select
                        value={newContract.contractTerms.terminationClause}
                        onChange={(e) => setNewContract({
                          ...newContract, 
                          contractTerms: {...newContract.contractTerms, terminationClause: e.target.value}
                        })}
                        className="input w-full"
                      >
                        <option value="30 days notice">30 Days Notice</option>
                        <option value="60 days notice">60 Days Notice</option>
                        <option value="90 days notice">90 Days Notice</option>
                      </select>
                    </div>
                  </div>
                </div>
                
                {/* Additional Options */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="text-base font-medium text-blue-800 mb-3">Additional Options</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <input
                        id="includeNDA"
                        type="checkbox"
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <label htmlFor="includeNDA" className="ml-2 text-sm text-blue-700">
                        Include Non-Disclosure Agreement
                      </label>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        id="includeSLA"
                        type="checkbox"
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <label htmlFor="includeSLA" className="ml-2 text-sm text-blue-700">
                        Include Service Level Agreement
                      </label>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        id="autoRenewal"
                        type="checkbox"
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <label htmlFor="autoRenewal" className="ml-2 text-sm text-blue-700">
                        Enable Auto-Renewal
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end space-x-3">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                
                <button
                  onClick={handleCreateContract}
                  disabled={!newContract.vendorId}
                  className={`btn-primary ${!newContract.vendorId ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Contract
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* E-Signature Modal */}
      {showSignatureModal && selectedContract && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">E-Signature</h2>
                <button
                  onClick={() => setShowSignatureModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-base font-medium text-gray-900 mb-3">Contract Information</h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-500">Contract</p>
                      <p className="text-sm text-gray-900">{selectedContract.title}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Vendor</p>
                      <p className="text-sm text-gray-900">{selectedContract.vendor}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Created</p>
                      <p className="text-sm text-gray-900">{format(selectedContract.createdAt, 'MMMM dd, yyyy')}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Expires</p>
                      <p className="text-sm text-gray-900">{format(selectedContract.expiryDate, 'MMMM dd, yyyy')}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <Users className="h-5 w-5 text-blue-400" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-blue-800">Signature Required</h3>
                      <div className="mt-2 text-sm text-blue-700">
                        <p>
                          {!selectedContract.signatures.vendorSigned
                            ? 'Vendor signature is required on this contract.'
                            : 'Company signature is required on this contract.'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Signature Area */}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                  <div className="text-center">
                    <Pen className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">
                      {!selectedContract.signatures.vendorSigned
                        ? 'Sign as Vendor Representative'
                        : 'Sign as Company Representative'}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Click below to apply your electronic signature
                    </p>
                    
                    <div className="mt-4 flex flex-col items-center">
                      <div className="w-64 h-24 border border-gray-300 rounded-lg mb-4 flex items-center justify-center bg-white">
                        <span className="text-gray-400 italic">Signature will appear here</span>
                      </div>
                      
                      <button className="btn-secondary text-sm">
                        <Pen className="w-4 h-4 mr-2" />
                        Draw Signature
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Confirmation */}
                <div className="flex items-center">
                  <input
                    id="confirmSignature"
                    type="checkbox"
                    className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <label htmlFor="confirmSignature" className="ml-2 text-sm text-gray-700">
                    I confirm that I am authorized to sign this contract and agree to its terms and conditions.
                  </label>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end space-x-3">
                <button
                  onClick={() => setShowSignatureModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                
                <button
                  onClick={handleSignContract}
                  className="btn-primary"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Sign & Submit
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default ContractManagement;