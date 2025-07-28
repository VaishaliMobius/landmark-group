import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  FileText, 
  Shield, 
  CreditCard, 
  CheckCircle, 
  Upload, 
  AlertCircle,
  Clock,
  Eye,
  Download,
  Zap,
  Award,
  Globe,
  Users,
  DollarSign,
  Calendar,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import { useVendorOnboardingStore } from '../../stores/vendorOnboardingStore';

function VendorOnboardingPortal() {
  const {
    submitSelfServiceApplication,
    processDocumentWithOCR,
    submitComplianceQuestionnaire,
    performWatchListCheck,
    setupBankingDetails
  } = useVendorOnboardingStore();

  const [currentStep, setCurrentStep] = useState(1);
  const [applicationData, setApplicationData] = useState({
    vendorName: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    website: '',
    category: '',
    description: '',
    estimatedValue: '',
    taxId: '',
    yearFounded: '',
    employees: '',
    annualRevenue: ''
  });

  const [documents, setDocuments] = useState({
    taxCertificate: null,
    insuranceCertificate: null,
    businessLicense: null
  });

  const [esgResponses, setEsgResponses] = useState({
    environmentalPolicy: '',
    carbonFootprintReporting: '',
    wasteManagement: '',
    socialResponsibility: '',
    diversityInclusion: '',
    governanceStructure: '',
    ethicsPolicy: '',
    whistleblowerPolicy: ''
  });

  const [amlResponses, setAmlResponses] = useState({
    sanctionsScreening: '',
    pepScreening: '',
    ownershipStructure: '',
    sourceOfFunds: '',
    geographicalRisk: '',
    businessModel: ''
  });

  const [bankingData, setBankingData] = useState({
    bankName: '',
    accountType: '',
    routingNumber: '',
    accountNumber: '',
    swiftCode: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const steps = [
    { number: 1, title: 'Company Information', icon: Building2, description: 'Basic company details and contact information' },
    { number: 2, title: 'Document Upload', icon: FileText, description: 'Upload required business documents' },
    { number: 3, title: 'ESG Compliance', icon: Shield, description: 'Environmental, Social, and Governance questionnaire' },
    { number: 4, title: 'AML Screening', icon: Globe, description: 'Anti-Money Laundering compliance check' },
    { number: 5, title: 'Banking Setup', icon: CreditCard, description: 'Payment and banking information' },
    { number: 6, title: 'Review & Submit', icon: CheckCircle, description: 'Review all information and submit' }
  ];

  const categories = [
    'Technology Hardware',
    'Software & IT Services',
    'Office Supplies',
    'Furniture',
    'Marketing Materials',
    'Professional Services',
    'Manufacturing Supplies',
    'Logistics & Shipping',
    'Facilities Management',
    'Environmental Services',
    'Other'
  ];

  const handleInputChange = (section, field, value) => {
    if (section === 'application') {
      setApplicationData(prev => ({ ...prev, [field]: value }));
    } else if (section === 'esg') {
      setEsgResponses(prev => ({ ...prev, [field]: value }));
    } else if (section === 'aml') {
      setAmlResponses(prev => ({ ...prev, [field]: value }));
    } else if (section === 'banking') {
      setBankingData(prev => ({ ...prev, [field]: value }));
    }

    // Clear errors
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleFileUpload = (documentType, file) => {
    setDocuments(prev => ({ ...prev, [documentType]: file }));
    
    // Simulate OCR processing
    processDocumentWithOCR('temp-vendor-id', {
      documentType,
      fileName: file.name,
      fileSize: file.size
    });
  };

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!applicationData.vendorName) newErrors.vendorName = 'Company name is required';
        if (!applicationData.contactPerson) newErrors.contactPerson = 'Contact person is required';
        if (!applicationData.email) newErrors.email = 'Email is required';
        if (!applicationData.phone) newErrors.phone = 'Phone is required';
        if (!applicationData.category) newErrors.category = 'Category is required';
        break;
      case 2:
        // Documents are optional but recommended
        break;
      case 3:
        const requiredEsgFields = ['environmentalPolicy', 'socialResponsibility', 'ethicsPolicy'];
        requiredEsgFields.forEach(field => {
          if (!esgResponses[field]) newErrors[field] = 'This field is required';
        });
        break;
      case 4:
        const requiredAmlFields = ['ownershipStructure', 'sourceOfFunds', 'businessModel'];
        requiredAmlFields.forEach(field => {
          if (!amlResponses[field]) newErrors[field] = 'This field is required';
        });
        break;
      case 5:
        if (!bankingData.bankName) newErrors.bankName = 'Bank name is required';
        if (!bankingData.routingNumber) newErrors.routingNumber = 'Routing number is required';
        if (!bankingData.accountNumber) newErrors.accountNumber = 'Account number is required';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => prev - 1);
    window.scrollTo(0, 0);
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setIsSubmitting(true);

    try {
      // Submit application
      const application = await submitSelfServiceApplication(applicationData);
      
      // Submit compliance questionnaires
      await submitComplianceQuestionnaire(application.id, 'esg', esgResponses);
      await submitComplianceQuestionnaire(application.id, 'aml', amlResponses);
      
      // Perform watch list checks
      await performWatchListCheck(application.id, 'sanctions');
      await performWatchListCheck(application.id, 'pep');
      
      // Setup banking
      await setupBankingDetails(application.id, bankingData);

      setSubmitSuccess(true);
    } catch (error) {
      setErrors({ general: 'Failed to submit application. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Building2 className="w-16 h-16 text-primary-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900">Company Information</h2>
              <p className="text-gray-600">Tell us about your company and what you do</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  value={applicationData.vendorName}
                  onChange={(e) => handleInputChange('application', 'vendorName', e.target.value)}
                  className={`input ${errors.vendorName ? 'border-red-300' : ''}`}
                  placeholder="Your company's legal name"
                />
                {errors.vendorName && <p className="mt-1 text-sm text-red-600">{errors.vendorName}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Contact *
                </label>
                <input
                  type="text"
                  value={applicationData.contactPerson}
                  onChange={(e) => handleInputChange('application', 'contactPerson', e.target.value)}
                  className={`input ${errors.contactPerson ? 'border-red-300' : ''}`}
                  placeholder="Contact person name"
                />
                {errors.contactPerson && <p className="mt-1 text-sm text-red-600">{errors.contactPerson}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={applicationData.email}
                  onChange={(e) => handleInputChange('application', 'email', e.target.value)}
                  className={`input ${errors.email ? 'border-red-300' : ''}`}
                  placeholder="contact@company.com"
                />
                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={applicationData.phone}
                  onChange={(e) => handleInputChange('application', 'phone', e.target.value)}
                  className={`input ${errors.phone ? 'border-red-300' : ''}`}
                  placeholder="+1 (555) 123-4567"
                />
                {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Category *
                </label>
                <select
                  value={applicationData.category}
                  onChange={(e) => handleInputChange('application', 'category', e.target.value)}
                  className={`input ${errors.category ? 'border-red-300' : ''}`}
                >
                  <option value="">Select a category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
                {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Address
                </label>
                <textarea
                  rows="3"
                  value={applicationData.address}
                  onChange={(e) => handleInputChange('application', 'address', e.target.value)}
                  className="input"
                  placeholder="Complete business address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Website
                </label>
                <input
                  type="url"
                  value={applicationData.website}
                  onChange={(e) => handleInputChange('application', 'website', e.target.value)}
                  className="input"
                  placeholder="https://www.company.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Estimated Annual Value
                </label>
                <input
                  type="number"
                  value={applicationData.estimatedValue}
                  onChange={(e) => handleInputChange('application', 'estimatedValue', e.target.value)}
                  className="input"
                  placeholder="Expected annual business value"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Description
                </label>
                <textarea
                  rows="4"
                  value={applicationData.description}
                  onChange={(e) => handleInputChange('application', 'description', e.target.value)}
                  className="input"
                  placeholder="Describe your company, products, and services"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <FileText className="w-16 h-16 text-primary-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900">Document Upload</h2>
              <p className="text-gray-600">Upload your business documents for verification</p>
            </div>

            <div className="space-y-6">
              {[
                { key: 'taxCertificate', title: 'Tax Certificate', description: 'W-9 or equivalent tax document' },
                { key: 'insuranceCertificate', title: 'Insurance Certificate', description: 'General liability insurance certificate' },
                { key: 'businessLicense', title: 'Business License', description: 'Valid business license or registration' }
              ].map(({ key, title, description }) => (
                <div key={key} className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                  <div className="text-center">
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="mt-4">
                      <h3 className="text-lg font-medium text-gray-900">{title}</h3>
                      <p className="text-sm text-gray-600">{description}</p>
                    </div>
                    
                    {documents[key] ? (
                      <div className="mt-4 p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                          <span className="text-sm font-medium text-green-800">{documents[key].name}</span>
                        </div>
                        <div className="mt-2 flex items-center justify-center space-x-2">
                          <Zap className="w-4 h-4 text-blue-500" />
                          <span className="text-xs text-blue-600">OCR Processing Complete</span>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-4">
                        <label htmlFor={key} className="cursor-pointer">
                          <span className="mt-2 block text-sm font-medium text-primary-600 hover:text-primary-500">
                            Click to upload or drag and drop
                          </span>
                          <input
                            id={key}
                            name={key}
                            type="file"
                            className="sr-only"
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={(e) => handleFileUpload(key, e.target.files[0])}
                          />
                        </label>
                        <p className="text-xs text-gray-500">PDF, JPG, PNG up to 10MB</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Zap className="h-5 w-5 text-blue-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">Automated Document Processing</h3>
                  <div className="mt-2 text-sm text-blue-700">
                    <p>Our AI-powered OCR system automatically extracts and verifies information from your documents, speeding up the review process.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Shield className="w-16 h-16 text-primary-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900">ESG Compliance</h2>
              <p className="text-gray-600">Environmental, Social, and Governance questionnaire</p>
            </div>

            <div className="space-y-6">
              {[
                { key: 'environmentalPolicy', question: 'Does your company have a formal environmental policy?', required: true },
                { key: 'carbonFootprintReporting', question: 'Do you report on your carbon footprint?' },
                { key: 'wasteManagement', question: 'What type of waste management program do you have?', type: 'select', options: ['none', 'basic', 'comprehensive'] },
                { key: 'socialResponsibility', question: 'Does your company have social responsibility initiatives?', required: true },
                { key: 'diversityInclusion', question: 'What diversity and inclusion programs do you have?', type: 'select', options: ['none', 'informal', 'formal_program'] },
                { key: 'governanceStructure', question: 'How is your company governed?', type: 'select', options: ['owner_managed', 'board_oversight', 'independent_board'] },
                { key: 'ethicsPolicy', question: 'Do you have a formal ethics policy?', required: true },
                { key: 'whistleblowerPolicy', question: 'Do you have a whistleblower protection policy?' }
              ].map(({ key, question, required, type, options }) => (
                <div key={key} className="bg-gray-50 p-4 rounded-lg">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {question} {required && <span className="text-red-500">*</span>}
                  </label>
                  {type === 'select' ? (
                    <select
                      value={esgResponses[key]}
                      onChange={(e) => handleInputChange('esg', key, e.target.value)}
                      className={`input ${errors[key] ? 'border-red-300' : ''}`}
                    >
                      <option value="">Select an option</option>
                      {options.map(option => (
                        <option key={option} value={option}>
                          {option.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <select
                      value={esgResponses[key]}
                      onChange={(e) => handleInputChange('esg', key, e.target.value)}
                      className={`input ${errors[key] ? 'border-red-300' : ''}`}
                    >
                      <option value="">Select an option</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                      <option value="in_development">In Development</option>
                    </select>
                  )}
                  {errors[key] && <p className="mt-1 text-sm text-red-600">{errors[key]}</p>}
                </div>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Globe className="w-16 h-16 text-primary-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900">AML Screening</h2>
              <p className="text-gray-600">Anti-Money Laundering compliance verification</p>
            </div>

            <div className="space-y-6">
              {[
                { key: 'ownershipStructure', question: 'How transparent is your ownership structure?', type: 'select', options: ['transparent', 'partially_disclosed', 'complex'], required: true },
                { key: 'sourceOfFunds', question: 'What is the primary source of your business funds?', type: 'select', options: ['legitimate_business', 'investment', 'loans', 'other'], required: true },
                { key: 'geographicalRisk', question: 'What is your geographical risk profile?', type: 'select', options: ['low', 'medium', 'high'] },
                { key: 'businessModel', question: 'How would you describe your business model?', type: 'select', options: ['standard', 'complex', 'high_risk'], required: true }
              ].map(({ key, question, type, options, required }) => (
                <div key={key} className="bg-gray-50 p-4 rounded-lg">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {question} {required && <span className="text-red-500">*</span>}
                  </label>
                  <select
                    value={amlResponses[key]}
                    onChange={(e) => handleInputChange('aml', key, e.target.value)}
                    className={`input ${errors[key] ? 'border-red-300' : ''}`}
                  >
                    <option value="">Select an option</option>
                    {options.map(option => (
                      <option key={option} value={option}>
                        {option.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </option>
                    ))}
                  </select>
                  {errors[key] && <p className="mt-1 text-sm text-red-600">{errors[key]}</p>}
                </div>
              ))}
            </div>

            <div className="bg-amber-50 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <AlertCircle className="h-5 w-5 text-amber-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-amber-800">Automated Screening</h3>
                  <div className="mt-2 text-sm text-amber-700">
                    <p>Your information will be automatically screened against global sanctions lists and PEP databases for compliance verification.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <CreditCard className="w-16 h-16 text-primary-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900">Banking Setup</h2>
              <p className="text-gray-600">Secure payment and banking information</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bank Name *
                </label>
                <input
                  type="text"
                  value={bankingData.bankName}
                  onChange={(e) => handleInputChange('banking', 'bankName', e.target.value)}
                  className={`input ${errors.bankName ? 'border-red-300' : ''}`}
                  placeholder="Your bank's name"
                />
                {errors.bankName && <p className="mt-1 text-sm text-red-600">{errors.bankName}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account Type
                </label>
                <select
                  value={bankingData.accountType}
                  onChange={(e) => handleInputChange('banking', 'accountType', e.target.value)}
                  className="input"
                >
                  <option value="">Select account type</option>
                  <option value="checking">Business Checking</option>
                  <option value="savings">Business Savings</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Routing Number *
                </label>
                <input
                  type="text"
                  value={bankingData.routingNumber}
                  onChange={(e) => handleInputChange('banking', 'routingNumber', e.target.value)}
                  className={`input ${errors.routingNumber ? 'border-red-300' : ''}`}
                  placeholder="9-digit routing number"
                />
                {errors.routingNumber && <p className="mt-1 text-sm text-red-600">{errors.routingNumber}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account Number *
                </label>
                <input
                  type="text"
                  value={bankingData.accountNumber}
                  onChange={(e) => handleInputChange('banking', 'accountNumber', e.target.value)}
                  className={`input ${errors.accountNumber ? 'border-red-300' : ''}`}
                  placeholder="Account number"
                />
                {errors.accountNumber && <p className="mt-1 text-sm text-red-600">{errors.accountNumber}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  SWIFT Code (International)
                </label>
                <input
                  type="text"
                  value={bankingData.swiftCode}
                  onChange={(e) => handleInputChange('banking', 'swiftCode', e.target.value)}
                  className="input"
                  placeholder="SWIFT/BIC code"
                />
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Shield className="h-5 w-5 text-blue-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">Secure Banking</h3>
                  <div className="mt-2 text-sm text-blue-700">
                    <p>Your banking information is encrypted and will be verified through micro-deposits for security.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <CheckCircle className="w-16 h-16 text-primary-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900">Review & Submit</h2>
              <p className="text-gray-600">Review your information and submit your application</p>
            </div>

            <div className="space-y-6">
              {/* Company Information Summary */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Company Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm font-medium text-gray-500">Company Name:</span>
                    <p className="text-gray-900">{applicationData.vendorName}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Contact Person:</span>
                    <p className="text-gray-900">{applicationData.contactPerson}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Email:</span>
                    <p className="text-gray-900">{applicationData.email}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Category:</span>
                    <p className="text-gray-900">{applicationData.category}</p>
                  </div>
                </div>
              </div>

              {/* Documents Summary */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Documents</h3>
                <div className="space-y-2">
                  {Object.entries(documents).map(([key, file]) => (
                    <div key={key} className="flex items-center">
                      {file ? (
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-amber-500 mr-2" />
                      )}
                      <span className="text-sm text-gray-700">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                        {file ? ` - ${file.name}` : ' - Not uploaded'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compliance Summary */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Compliance</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm font-medium text-gray-500">ESG Responses:</span>
                    <p className="text-gray-900">{Object.values(esgResponses).filter(Boolean).length} completed</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">AML Responses:</span>
                    <p className="text-gray-900">{Object.values(amlResponses).filter(Boolean).length} completed</p>
                  </div>
                </div>
              </div>

              {/* Banking Summary */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Banking Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm font-medium text-gray-500">Bank:</span>
                    <p className="text-gray-900">{bankingData.bankName || 'Not provided'}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Account Type:</span>
                    <p className="text-gray-900">{bankingData.accountType || 'Not specified'}</p>
                  </div>
                </div>
              </div>
            </div>

            {errors.general && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {errors.general}
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full mx-4"
        >
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Application Submitted!</h2>
            <p className="text-gray-600 mb-6">
              Thank you for your application. We'll review your information and get back to you within 5-7 business days.
            </p>
            <div className="space-y-3">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium text-gray-900 mb-2">What happens next?</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Document verification (1-2 days)</li>
                  <li>• Compliance review (2-3 days)</li>
                  <li>• Final approval (1-2 days)</li>
                  <li>• Contract generation & signing</li>
                  <li>• ERP integration & go-live</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen  bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 ">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div 
            className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-2xl mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Building2 className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-900">Vendor Registration Portal</h1>
          <p className="text-gray-600 mt-2">Join our vendor network with our streamlined onboarding process</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex-1 relative">
                <div className="flex items-center">
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                    currentStep > step.number ? 'bg-primary-600' : 
                    currentStep === step.number ? 'bg-primary-600' : 'bg-gray-200'
                  }`}>
                    {currentStep > step.number ? (
                      <CheckCircle className="w-6 h-6 text-white" />
                    ) : (
                      <span className={`text-sm font-medium ${currentStep === step.number ? 'text-white' : 'text-gray-500'}`}>
                        {step.number}
                      </span>
                    )}
                  </div>
                  <div className={`ml-3 hidden md:block ${currentStep === step.number ? 'font-medium' : 'font-normal'} ${
                    currentStep >= step.number ? 'text-gray-900' : 'text-gray-500'
                  }`}>
                    <div className="text-sm">{step.title}</div>
                    <div className="text-xs text-gray-500">{step.description}</div>
                  </div>
                </div>
                
                {index < steps.length - 1 && (
                  <div className={`absolute top-5 left-10 w-full h-0.5 ${
                    currentStep > step.number ? 'bg-primary-600' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-xl shadow-sm p-6 md:p-8"
        >
          {renderStepContent()}
          
          {/* Navigation Buttons */}
          <div className="mt-8 pt-6 border-t border-gray-200 flex justify-between">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className={`btn-secondary ${currentStep === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              Previous
            </button>
            
            {currentStep < steps.length ? (
              <button
                type="button"
                onClick={handleNext}
                className="btn-primary"
              >
                Next Step
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="btn-primary"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Submitting...
                  </div>
                ) : (
                  <>
                    Submit Application
                    <CheckCircle className="w-4 h-4 ml-2" />
                  </>
                )}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default VendorOnboardingPortal;