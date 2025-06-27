import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  FileText, 
  Shield, 
  CreditCard, 
  Building2,
  Users,
  AlertTriangle,
  Calendar,
  ChevronRight,
  Award,
  Upload,
  Download,
  Eye,
  Edit,
  Trash2,
  Plus,
  Mail,
  Phone,
  Star,
  TrendingUp,
  DollarSign,
  Package,
  Activity,
  Globe,
  Zap
} from 'lucide-react';
import { useVendorOnboardingStore } from '../../stores/vendorOnboardingStore';

function VendorOnboardingFlow({ vendor }) {
  const { 
    onboardingRequests, 
    documentProcessing, 
    complianceQuestionnaires, 
    approvalWorkflows,
    contracts,
    bankingSetup,
    erpIntegration,
    performanceBaselines,
    riskScoring,
    monitoringAlerts,
    createBuyerInitiatedRequest
  } = useVendorOnboardingStore();

  const [showNewRequestModal, setShowNewRequestModal] = useState(false);

  // Find onboarding request for this vendor
  const vendorRequest = onboardingRequests.find(req => 
    req.vendorName.toLowerCase() === vendor.name.toLowerCase() || req.vendorId === vendor.id
  );

  // Find documents for this vendor
  const vendorDocuments = documentProcessing.filter(doc => 
    doc.vendorId === (vendorRequest?.id || vendor.id)
  );

  // Find compliance questionnaires for this vendor
  const vendorQuestionnaires = complianceQuestionnaires.filter(q => 
    q.vendorId === (vendorRequest?.id || vendor.id)
  );

  // Find approval workflow for this vendor
  const vendorApproval = approvalWorkflows.find(wf => 
    wf.vendorId === (vendorRequest?.id || vendor.id)
  );

  // Find contract for this vendor
  const vendorContract = contracts.find(c => 
    c.vendorId === (vendorRequest?.id || vendor.id)
  );

  // Find banking setup for this vendor
  const vendorBanking = bankingSetup.find(bs => 
    bs.vendorId === (vendorRequest?.id || vendor.id)
  );

  // Find ERP integration for this vendor
  const vendorERP = erpIntegration.find(erp => 
    erp.vendorId === (vendorRequest?.id || vendor.id)
  );

  // Find performance baseline for this vendor
  const vendorBaseline = performanceBaselines.find(pb => 
    pb.vendorId === (vendorRequest?.id || vendor.id)
  );

  // Find risk scoring for this vendor
  const vendorRisk = riskScoring.find(rs => 
    rs.vendorId === (vendorRequest?.id || vendor.id)
  );

  // Find monitoring alerts for this vendor
  const vendorAlerts = monitoringAlerts.filter(alert => 
    alert.vendorId === (vendorRequest?.id || vendor.id) && alert.status === 'active'
  );

  // Determine onboarding status
  const getOnboardingStatus = () => {
    if (!vendorRequest) return 'not_started';
    return vendorRequest.status;
  };

  const onboardingStatus = getOnboardingStatus();

  // Get status color
  const getStatusColor = (status) => {
    if (!status) return 'bg-gray-100 text-gray-800';
    if (status.includes('completed') || status === 'verified' || status === 'approved' || status === 'executed') return 'bg-green-100 text-green-800';
    if (status.includes('pending') || status.includes('in_progress') || status === 'processing') return 'bg-amber-100 text-amber-800';
    if (status.includes('rejected') || status === 'failed') return 'bg-red-100 text-red-800';
    return 'bg-blue-100 text-blue-800';
  };

  // Get status icon
  const getStatusIcon = (status) => {
    if (!status) return <Clock className="w-4 h-4" />;
    if (status.includes('completed') || status === 'verified' || status === 'approved' || status === 'executed') return <CheckCircle className="w-4 h-4" />;
    if (status.includes('pending') || status.includes('in_progress') || status === 'processing') return <Clock className="w-4 h-4" />;
    if (status.includes('rejected') || status === 'failed') return <XCircle className="w-4 h-4" />;
    return <Clock className="w-4 h-4" />;
  };

  // Calculate overall progress
  const calculateProgress = () => {
    if (!vendorRequest) return 0;
    
    const steps = [
      !!vendorRequest,
      vendorDocuments.length > 0 && vendorDocuments.every(d => d.status === 'verified'),
      vendorQuestionnaires.length > 0,
      vendorApproval && vendorApproval.status === 'approved',
      vendorContract && vendorContract.status === 'executed',
      vendorBanking && vendorBanking.status === 'verified',
      vendorERP && vendorERP.status === 'completed',
      !!vendorBaseline
    ];
    
    const completedSteps = steps.filter(Boolean).length;
    return Math.round((completedSteps / steps.length) * 100);
  };

  const progress = calculateProgress();

  // Handle new onboarding request
  const handleNewRequest = () => {
    createBuyerInitiatedRequest({
      vendorName: vendor.name,
      vendorId: vendor.id,
      requestedBy: 'Current User',
      department: 'Procurement',
      category: vendor.category,
      businessJustification: 'Vendor onboarding initiated from vendor management',
      status: 'pending_vendor_response',
      priority: 'medium',
      createdAt: new Date().toISOString(),
      estimatedValue: 50000,
      timeline: 'Q2 2024',
      contactInfo: {
        email: vendor.email,
        phone: vendor.phone,
        website: vendor.website || ''
      }
    });
    
    setShowNewRequestModal(false);
  };

  // Render the onboarding status section
  const renderStatusSection = () => (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Onboarding Status</h3>
          <p className="text-gray-600 mt-1">
            {onboardingStatus === 'not_started' 
              ? 'Onboarding not yet initiated' 
              : `Onboarding ${onboardingStatus.replace(/_/g, ' ')}`}
          </p>
        </div>
        
        {onboardingStatus === 'not_started' ? (
          <button 
            onClick={() => setShowNewRequestModal(true)}
            className="mt-4 md:mt-0 btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            Initiate Onboarding
          </button>
        ) : (
          <div className="mt-4 md:mt-0">
            <span className={`status-badge ${getStatusColor(onboardingStatus)}`}>
              {getStatusIcon(onboardingStatus)}
              <span className="ml-1 capitalize">{onboardingStatus.replace(/_/g, ' ')}</span>
            </span>
          </div>
        )}
      </div>
      
      {vendorRequest && (
        <>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-gray-700">Overall Progress</span>
              <span className="font-medium text-gray-700">{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-primary-600 h-2.5 rounded-full" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4 mr-1" />
                <span>Started</span>
              </div>
              <p className="text-gray-900">{new Date(vendorRequest.createdAt).toLocaleDateString()}</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <Users className="w-4 h-4 mr-1" />
                <span>Requested By</span>
              </div>
              <p className="text-gray-900">{vendorRequest.requestedBy || 'Self-Service'}</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <AlertTriangle className="w-4 h-4 mr-1" />
                <span>Priority</span>
              </div>
              <p className="capitalize text-gray-900">{vendorRequest.priority || 'Medium'}</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4 mr-1" />
                <span>Est. Completion</span>
              </div>
              <p className="text-gray-900">
                {vendorApproval?.status === 'approved' ? 'Completed' : 
                 new Date(new Date(vendorRequest.createdAt).getTime() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString()}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );

  // Render the onboarding timeline section
  const renderTimelineSection = () => {
    if (!vendorRequest) return null;
    
    const timelineSteps = [
      {
        id: 'request',
        title: 'Vendor Request',
        description: 'Initial request or application',
        status: vendorRequest ? vendorRequest.status : 'not_started',
        date: vendorRequest ? new Date(vendorRequest.createdAt).toLocaleDateString() : null,
        icon: Building2,
        details: vendorRequest ? {
          type: vendorRequest.type === 'buyer_initiated' ? 'Buyer Initiated' : 'Self-Service',
          requestedBy: vendorRequest.requestedBy || 'N/A',
          department: vendorRequest.department || 'N/A',
          estimatedValue: vendorRequest.estimatedValue ? `$${vendorRequest.estimatedValue.toLocaleString()}` : 'N/A'
        } : null
      },
      {
        id: 'documents',
        title: 'Document Verification',
        description: 'Business documents processed and verified',
        status: vendorDocuments.length > 0 ? 
          vendorDocuments.every(d => d.status === 'verified') ? 'completed' : 'in_progress' 
          : 'not_started',
        date: vendorDocuments.length > 0 ? new Date(vendorDocuments[0].processedAt).toLocaleDateString() : null,
        icon: FileText,
        details: vendorDocuments.length > 0 ? {
          documentsVerified: vendorDocuments.filter(d => d.status === 'verified').length,
          totalDocuments: vendorDocuments.length,
          types: vendorDocuments.map(d => d.documentType.replace(/_/g, ' ')).join(', ')
        } : null
      },
      {
        id: 'compliance',
        title: 'Compliance Review',
        description: 'ESG and AML compliance verification',
        status: vendorQuestionnaires.length > 0 ? 'completed' : 'not_started',
        date: vendorQuestionnaires.length > 0 ? new Date(vendorQuestionnaires[0].completedAt).toLocaleDateString() : null,
        icon: Shield,
        details: vendorQuestionnaires.length > 0 ? {
          esgScore: vendorQuestionnaires.find(q => q.type === 'esg')?.score || 'N/A',
          amlScore: vendorQuestionnaires.find(q => q.type === 'aml')?.score || 'N/A',
          riskLevel: vendorQuestionnaires.find(q => q.type === 'esg')?.riskLevel || 'N/A'
        } : null
      },
      {
        id: 'approval',
        title: 'Approval Process',
        description: 'Multi-stage approval workflow',
        status: vendorApproval ? vendorApproval.status : 'not_started',
        date: vendorApproval?.steps.find(s => s.step === 'final_approval')?.completedAt ? 
          new Date(vendorApproval.steps.find(s => s.step === 'final_approval').completedAt).toLocaleDateString() : null,
        icon: Users,
        details: vendorApproval ? {
          currentStep: vendorApproval.currentStep.replace(/_/g, ' '),
          approvers: vendorApproval.steps.map(s => s.assignee).join(', '),
          completedSteps: vendorApproval.steps.filter(s => s.status === 'completed').length,
          totalSteps: vendorApproval.steps.length
        } : null
      },
      {
        id: 'contract',
        title: 'Contract Execution',
        description: 'Contract generation and e-signatures',
        status: vendorContract ? vendorContract.status : 'not_started',
        date: vendorContract?.eSignature.companySignedAt ? 
          new Date(vendorContract.eSignature.companySignedAt).toLocaleDateString() : null,
        icon: FileText,
        details: vendorContract ? {
          type: vendorContract.templateType.replace(/_/g, ' '),
          duration: vendorContract.contractTerms.duration,
          paymentTerms: vendorContract.contractTerms.paymentTerms,
          signatureStatus: vendorContract.eSignature.vendorSigned && vendorContract.eSignature.companySigned ? 
            'Fully Executed' : 'Partially Signed'
        } : null
      },
      {
        id: 'banking',
        title: 'Banking Setup',
        description: 'Secure payment information verification',
        status: vendorBanking ? vendorBanking.status : 'not_started',
        date: vendorBanking?.bankDetails.verifiedAt ? 
          new Date(vendorBanking.bankDetails.verifiedAt).toLocaleDateString() : null,
        icon: CreditCard,
        details: vendorBanking ? {
          bank: vendorBanking.bankDetails.bankName,
          paymentMethods: vendorBanking.paymentMethods.join(', '),
          preferredMethod: vendorBanking.preferredMethod
        } : null
      },
      {
        id: 'erp',
        title: 'System Integration',
        description: 'ERP integration and vendor setup',
        status: vendorERP ? vendorERP.status : 'not_started',
        date: vendorERP?.status === 'completed' ? 
          new Date().toLocaleDateString() : null,
        icon: Building2,
        details: vendorERP ? {
          system: vendorERP.systemType,
          vendorCode: vendorERP.vendorCode,
          completedSteps: vendorERP.integrationSteps.filter(s => s.status === 'completed').length,
          totalSteps: vendorERP.integrationSteps.length
        } : null
      },
      {
        id: 'baseline',
        title: 'Performance Baseline',
        description: 'Initial performance metrics established',
        status: vendorBaseline ? 'completed' : 'not_started',
        date: vendorBaseline?.establishedAt ? 
          new Date(vendorBaseline.establishedAt).toLocaleDateString() : null,
        icon: Award,
        details: vendorBaseline ? {
          onTimeTarget: `${vendorBaseline.metrics.onTimeDelivery.target}%`,
          qualityTarget: vendorBaseline.metrics.qualityRating.target,
          reviewPeriod: vendorBaseline.reviewPeriod,
          nextReview: new Date(vendorBaseline.nextReview).toLocaleDateString()
        } : null
      }
    ];

    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Onboarding Timeline</h3>
        
        <div className="relative">
          {timelineSteps.map((step, index) => (
            <div key={step.id} className="mb-8 relative">
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step.status === 'completed' ? 'bg-green-100' :
                    step.status === 'in_progress' || step.status.includes('pending') ? 'bg-amber-100' :
                    step.status === 'not_started' ? 'bg-gray-100' : 'bg-blue-100'
                  }`}>
                    <step.icon className={`w-5 h-5 ${
                      step.status === 'completed' ? 'text-green-600' :
                      step.status === 'in_progress' || step.status.includes('pending') ? 'text-amber-600' :
                      step.status === 'not_started' ? 'text-gray-500' : 'text-blue-600'
                    }`} />
                  </div>
                  
                  {/* Vertical line connecting steps */}
                  {index < timelineSteps.length - 1 && (
                    <div className={`absolute left-5 top-10 w-0.5 h-16 ${
                      step.status === 'completed' ? 'bg-green-500' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>
                
                <div className="ml-4 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <div>
                      <h4 className="text-base font-medium text-gray-900">{step.title}</h4>
                      <p className="text-sm text-gray-600">{step.description}</p>
                    </div>
                    
                    <div className="flex items-center mt-2 sm:mt-0">
                      <span className={`status-badge mr-3 ${getStatusColor(step.status)}`}>
                        {getStatusIcon(step.status)}
                        <span className="ml-1 capitalize">{step.status.replace(/_/g, ' ')}</span>
                      </span>
                      
                      {step.date && (
                        <span className="text-sm text-gray-500">{step.date}</span>
                      )}
                    </div>
                  </div>
                  
                  {/* Step details */}
                  {step.details && step.status !== 'not_started' && (
                    <div className="mt-3 bg-gray-50 p-3 rounded-lg">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                        {Object.entries(step.details).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                            <span className="font-medium text-gray-900">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Render the risk and compliance section
  const renderRiskSection = () => {
    if (!vendorRisk && vendorQuestionnaires.length === 0) return null;
    
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Risk & Compliance</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Risk Score */}
          {vendorRisk && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-gray-900">Risk Assessment</h4>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                  vendorRisk.overallScore >= 90 ? 'bg-green-100 text-green-800' :
                  vendorRisk.overallScore >= 70 ? 'bg-amber-100 text-amber-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  Score: {vendorRisk.overallScore}
                </div>
              </div>
              
              <div className="space-y-3">
                {Object.entries(vendorRisk.factors).map(([factor, data]) => (
                  <div key={factor}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600 capitalize">{factor}</span>
                      <span className="text-sm font-medium text-gray-900">{data.score}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full ${
                          data.score >= 90 ? 'bg-green-500' :
                          data.score >= 70 ? 'bg-amber-500' :
                          'bg-red-500'
                        }`} 
                        style={{ width: `${data.score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 pt-3 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Last Updated:</span>
                  <span className="font-medium">{new Date(vendorRisk.lastUpdated).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          )}
          
          {/* Compliance Scores */}
          {vendorQuestionnaires.length > 0 && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-4">Compliance Verification</h4>
              
              <div className="space-y-4">
                {vendorQuestionnaires.map((questionnaire) => (
                  <div key={questionnaire.id} className="bg-white p-3 rounded-md border border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <Shield className="w-4 h-4 text-gray-500 mr-2" />
                        <span className="font-medium text-gray-900">
                          {questionnaire.type === 'esg' ? 'ESG Assessment' : 'AML Screening'}
                        </span>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                        questionnaire.riskLevel === 'low' ? 'bg-green-100 text-green-800' :
                        questionnaire.riskLevel === 'medium' ? 'bg-amber-100 text-amber-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {questionnaire.riskLevel} risk
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Score:</span>
                      <span className="text-sm font-medium">{questionnaire.score}/100</span>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mb-3">
                      <div 
                        className={`h-1.5 rounded-full ${
                          questionnaire.score >= 90 ? 'bg-green-500' :
                          questionnaire.score >= 70 ? 'bg-amber-500' :
                          'bg-red-500'
                        }`} 
                        style={{ width: `${questionnaire.score}%` }}
                      ></div>
                    </div>
                    
                    <div className="text-xs text-gray-500">
                      Completed: {new Date(questionnaire.completedAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {/* Active Alerts */}
        {vendorAlerts.length > 0 && (
          <div className="mt-6">
            <h4 className="font-medium text-gray-900 mb-3">Active Alerts</h4>
            
            <div className="space-y-3">
              {vendorAlerts.map((alert) => (
                <div 
                  key={alert.id} 
                  className={`p-3 rounded-lg border-l-4 ${
                    alert.severity === 'high' ? 'border-red-500 bg-red-50' :
                    alert.severity === 'medium' ? 'border-amber-500 bg-amber-50' :
                    'border-blue-500 bg-blue-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-medium text-gray-900">{alert.type.replace(/_/g, ' ')}</h5>
                      <p className="text-sm text-gray-600">{alert.message}</p>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      alert.severity === 'high' ? 'bg-red-100 text-red-800' :
                      alert.severity === 'medium' ? 'bg-amber-100 text-amber-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {alert.severity}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Render the contract and banking section
  const renderContractSection = () => {
    if (!vendorContract && !vendorBanking) return null;
    
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Contract & Payment</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Contract Information */}
          {vendorContract && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-gray-900">Contract Details</h4>
                <span className={`status-badge ${getStatusColor(vendorContract.status)}`}>
                  {getStatusIcon(vendorContract.status)}
                  <span className="ml-1 capitalize">{vendorContract.status.replace(/_/g, ' ')}</span>
                </span>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Contract Type:</span>
                  <span className="text-sm font-medium text-gray-900 capitalize">{vendorContract.templateType.replace(/_/g, ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Duration:</span>
                  <span className="text-sm font-medium text-gray-900">{vendorContract.contractTerms.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Payment Terms:</span>
                  <span className="text-sm font-medium text-gray-900">{vendorContract.contractTerms.paymentTerms}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Generated:</span>
                  <span className="text-sm font-medium text-gray-900">{new Date(vendorContract.generatedAt).toLocaleDateString()}</span>
                </div>
              </div>
              
              <div className="mt-4 pt-3 border-t border-gray-200">
                <h5 className="text-sm font-medium text-gray-700 mb-2">Signature Status</h5>
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full ${vendorContract.eSignature.vendorSigned ? 'bg-green-500' : 'bg-amber-500'}`}></div>
                    <span className="ml-2 text-sm text-gray-600">Vendor</span>
                  </div>
                  <span className="text-sm font-medium">
                    {vendorContract.eSignature.vendorSigned ? 
                      `Signed on ${new Date(vendorContract.eSignature.vendorSignedAt).toLocaleDateString()}` : 
                      'Pending'}
                  </span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full ${vendorContract.eSignature.companySigned ? 'bg-green-500' : 'bg-amber-500'}`}></div>
                    <span className="ml-2 text-sm text-gray-600">Company</span>
                  </div>
                  <span className="text-sm font-medium">
                    {vendorContract.eSignature.companySigned ? 
                      `Signed on ${new Date(vendorContract.eSignature.companySignedAt).toLocaleDateString()}` : 
                      'Pending'}
                  </span>
                </div>
              </div>
            </div>
          )}
          
          {/* Banking Information */}
          {vendorBanking && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-gray-900">Payment Information</h4>
                <span className={`status-badge ${getStatusColor(vendorBanking.status)}`}>
                  {getStatusIcon(vendorBanking.status)}
                  <span className="ml-1 capitalize">{vendorBanking.status.replace(/_/g, ' ')}</span>
                </span>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Bank Name:</span>
                  <span className="text-sm font-medium text-gray-900">{vendorBanking.bankDetails.bankName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Account Type:</span>
                  <span className="text-sm font-medium text-gray-900">{vendorBanking.bankDetails.accountType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Account Number:</span>
                  <span className="text-sm font-medium text-gray-900">{vendorBanking.bankDetails.accountNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Preferred Method:</span>
                  <span className="text-sm font-medium text-gray-900">{vendorBanking.preferredMethod}</span>
                </div>
              </div>
              
              <div className="mt-4 pt-3 border-t border-gray-200">
                <h5 className="text-sm font-medium text-gray-700 mb-2">Available Payment Methods</h5>
                <div className="flex flex-wrap gap-2">
                  {vendorBanking.paymentMethods.map((method) => (
                    <span 
                      key={method} 
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        method === vendorBanking.preferredMethod ? 
                        'bg-primary-100 text-primary-800' : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Render the performance and integration section
  const renderPerformanceSection = () => {
    if (!vendorBaseline && !vendorERP) return null;
    
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Performance & Integration</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Performance Baseline */}
          {vendorBaseline && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-4">Performance Baseline</h4>
              
              <div className="space-y-4">
                {Object.entries(vendorBaseline.metrics).map(([metric, data]) => (
                  <div key={metric}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600 capitalize">{metric.replace(/([A-Z])/g, ' $1').trim()}</span>
                      <span className="text-sm font-medium text-gray-900">
                        Target: {typeof data.target === 'number' && metric.includes('Rating') ? data.target.toFixed(1) : data.target}
                        {metric.includes('Delivery') || metric.includes('Accuracy') || metric.includes('Competitiveness') ? '%' : ''}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className="bg-primary-600 h-1.5 rounded-full" 
                        style={{ width: `${typeof data.target === 'number' ? 
                          (metric.includes('Rating') ? (data.target / 5) * 100 : data.target) : 50}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 pt-3 border-t border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Review Period:</span>
                  <span className="font-medium text-gray-900 capitalize">{vendorBaseline.reviewPeriod}</span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-600">Next Review:</span>
                  <span className="font-medium text-gray-900">{new Date(vendorBaseline.nextReview).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          )}
          
          {/* ERP Integration */}
          {vendorERP && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-gray-900">System Integration</h4>
                <span className={`status-badge ${getStatusColor(vendorERP.status)}`}>
                  {getStatusIcon(vendorERP.status)}
                  <span className="ml-1 capitalize">{vendorERP.status.replace(/_/g, ' ')}</span>
                </span>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">System:</span>
                  <span className="text-sm font-medium text-gray-900">{vendorERP.systemType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Vendor Code:</span>
                  <span className="text-sm font-medium text-gray-900">{vendorERP.vendorCode || 'Pending'}</span>
                </div>
              </div>
              
              <div className="mt-4 pt-3 border-t border-gray-200">
                <h5 className="text-sm font-medium text-gray-700 mb-2">Integration Progress</h5>
                <div className="space-y-2">
                  {vendorERP.integrationSteps.map((step, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center">
                        {step.status === 'completed' ? (
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        ) : step.status === 'in_progress' ? (
                          <Clock className="w-4 h-4 text-amber-500 mr-2" />
                        ) : (
                          <div className="w-4 h-4 rounded-full border border-gray-300 mr-2"></div>
                        )}
                        <span className="text-sm text-gray-600 capitalize">{step.step.replace(/_/g, ' ')}</span>
                      </div>
                      <span className={`text-xs font-medium ${
                        step.status === 'completed' ? 'text-green-600' :
                        step.status === 'in_progress' ? 'text-amber-600' :
                        'text-gray-500'
                      }`}>
                        {step.status.replace(/_/g, ' ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // New Request Modal
  const renderNewRequestModal = () => {
    if (!showNewRequestModal) return null;
    
    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Initiate Vendor Onboarding</h2>
              <button
                onClick={() => setShowNewRequestModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <Users className="h-5 w-5 text-blue-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-blue-800">Start Onboarding Process</h3>
                    <div className="mt-2 text-sm text-blue-700">
                      <p>This will initiate the formal onboarding process for {vendor.name}. The vendor will be notified and asked to complete the required steps.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Vendor Information</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Name:</span>
                    <p className="font-medium text-gray-900">{vendor.name}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Category:</span>
                    <p className="font-medium text-gray-900">{vendor.category}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Email:</span>
                    <p className="font-medium text-gray-900">{vendor.email}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Phone:</span>
                    <p className="font-medium text-gray-900">{vendor.phone}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Onboarding Process</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center mt-0.5">
                      <span className="text-white text-xs">1</span>
                    </div>
                    <span className="ml-2">Vendor will receive an invitation email</span>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center mt-0.5">
                      <span className="text-white text-xs">2</span>
                    </div>
                    <span className="ml-2">Document collection and verification</span>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center mt-0.5">
                      <span className="text-white text-xs">3</span>
                    </div>
                    <span className="ml-2">Compliance and risk assessment</span>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center mt-0.5">
                      <span className="text-white text-xs">4</span>
                    </div>
                    <span className="ml-2">Approval workflow and contract generation</span>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center mt-0.5">
                      <span className="text-white text-xs">5</span>
                    </div>
                    <span className="ml-2">System integration and go-live</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowNewRequestModal(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleNewRequest}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Start Onboarding
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Onboarding Status Overview */}
      {renderStatusSection()}
      
      {/* Onboarding Timeline */}
      {renderTimelineSection()}
      
      {/* Risk & Compliance */}
      {renderRiskSection()}
      
      {/* Contract & Payment */}
      {renderContractSection()}
      
      {/* Performance & Integration */}
      {renderPerformanceSection()}
      
      {/* New Request Modal */}
      {renderNewRequestModal()}
    </div>
  );
}

export default VendorOnboardingFlow;