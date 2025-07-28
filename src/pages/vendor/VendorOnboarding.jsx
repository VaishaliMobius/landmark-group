import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  CheckCircle, 
  FileText, 
  Shield, 
  CreditCard, 
  Truck, 
  Users, 
  ChevronRight,
  AlertCircle,
  Upload,
  X,
  LogOut
} from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';

function VendorOnboarding() {
  const navigate = useNavigate();
  const { user, completeOnboarding, logout } = useAuthStore();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    companyInfo: {
      legalName: user?.name || '',
      taxId: '',
      yearFounded: '',
      numberOfEmployees: '',
      annualRevenue: '',
      website: ''
    },
    contactInfo: {
      primaryContact: '',
      contactEmail: user?.email || '',
      contactPhone: '',
      billingAddress: '',
      shippingAddress: ''
    },
    businessDocuments: {
      taxDocument: null,
      insuranceCertificate: null,
      businessLicense: null
    },
    complianceInfo: {
      hasEthicsPolicy: false,
      hasSustainabilityPolicy: false,
      hasQualityControl: false,
      certifications: []
    },
    paymentInfo: {
      bankName: '',
      accountNumber: '',
      routingNumber: '',
      paymentTerms: '30'
    },
    serviceCapabilities: {
      categories: [],
      leadTime: '',
      minimumOrderValue: '',
      maximumCapacity: ''
    }
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // If user is not a vendor or already completed onboarding, redirect
  if (!user || user.role !== 'Vendor' || user.onboardingCompleted) {
    navigate(user?.role === 'Vendor' ? '/vendor-dashboard' : '/login');
    return null;
  }
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  const handleChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
    
    // Clear error when field is edited
    if (errors[`${section}.${field}`]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[`${section}.${field}`];
        return newErrors;
      });
    }
  };
  
  const handleFileChange = (section, field, file) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: file
      }
    }));
  };
  
  const handleFileRemove = (section, field) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: null
      }
    }));
  };
  
  const validateStep = (step) => {
    const newErrors = {};
    
    switch (step) {
      case 1: // Company Info
        if (!formData.companyInfo.legalName) newErrors['companyInfo.legalName'] = 'Legal name is required';
        if (!formData.companyInfo.taxId) newErrors['companyInfo.taxId'] = 'Tax ID is required';
        break;
        
      case 2: // Contact Info
        if (!formData.contactInfo.primaryContact) newErrors['contactInfo.primaryContact'] = 'Primary contact is required';
        if (!formData.contactInfo.contactEmail) newErrors['contactInfo.contactEmail'] = 'Email is required';
        if (!formData.contactInfo.contactPhone) newErrors['contactInfo.contactPhone'] = 'Phone is required';
        if (!formData.contactInfo.billingAddress) newErrors['contactInfo.billingAddress'] = 'Billing address is required';
        break;
        
      case 3: // Business Documents
        // Documents are optional for demo
        break;
        
      case 4: // Compliance Info
        // Compliance info is optional for demo
        break;
        
      case 5: // Payment Info
        if (!formData.paymentInfo.bankName) newErrors['paymentInfo.bankName'] = 'Bank name is required';
        if (!formData.paymentInfo.accountNumber) newErrors['paymentInfo.accountNumber'] = 'Account number is required';
        if (!formData.paymentInfo.routingNumber) newErrors['paymentInfo.routingNumber'] = 'Routing number is required';
        break;
        
      case 6: // Service Capabilities
        if (formData.serviceCapabilities.categories.length === 0) newErrors['serviceCapabilities.categories'] = 'Select at least one category';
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
    if (validateStep(currentStep)) {
      setIsSubmitting(true);
      
      try {
        // In a real app, this would send data to the backend
        // For demo, we'll just simulate a delay and complete onboarding
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        completeOnboarding();
        navigate('/vendor-dashboard');
      } catch (error) {
        setErrors({ general: 'Failed to complete onboarding. Please try again.' });
      } finally {
        setIsSubmitting(false);
      }
    }
  };
  
  const steps = [
    { number: 1, title: 'Company Information', icon: Building2 },
    { number: 2, title: 'Contact Details', icon: Users },
    { number: 3, title: 'Business Documents', icon: FileText },
    { number: 4, title: 'Compliance', icon: Shield },
    { number: 5, title: 'Payment Information', icon: CreditCard },
    { number: 6, title: 'Service Capabilities', icon: Truck }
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
    'Other'
  ];
  
  const certifications = [
    'ISO 9001',
    'ISO 14001',
    'ISO 27001',
    'LEED',
    'Fair Trade',
    'Minority-Owned Business',
    'Women-Owned Business',
    'Veteran-Owned Business',
    'Small Business'
  ];
  
  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Company Information</h2>
            <p className="text-gray-600">Please provide basic information about your company.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label htmlFor="legalName" className="block text-sm font-medium text-gray-700 mb-2">
                  Legal Company Name
                </label>
                <input
                  id="legalName"
                  type="text"
                  value={formData.companyInfo.legalName}
                  onChange={(e) => handleChange('companyInfo', 'legalName', e.target.value)}
                  className={`input ${errors['companyInfo.legalName'] ? 'border-red-300' : ''}`}
                />
                {errors['companyInfo.legalName'] && <p className="mt-1 text-sm text-red-600">{errors['companyInfo.legalName']}</p>}
              </div>
              
              <div>
                <label htmlFor="taxId" className="block text-sm font-medium text-gray-700 mb-2">
                  Tax ID / EIN
                </label>
                <input
                  id="taxId"
                  type="text"
                  value={formData.companyInfo.taxId}
                  onChange={(e) => handleChange('companyInfo', 'taxId', e.target.value)}
                  className={`input ${errors['companyInfo.taxId'] ? 'border-red-300' : ''}`}
                  placeholder="XX-XXXXXXX"
                />
                {errors['companyInfo.taxId'] && <p className="mt-1 text-sm text-red-600">{errors['companyInfo.taxId']}</p>}
              </div>
              
              <div>
                <label htmlFor="yearFounded" className="block text-sm font-medium text-gray-700 mb-2">
                  Year Founded
                </label>
                <input
                  id="yearFounded"
                  type="number"
                  value={formData.companyInfo.yearFounded}
                  onChange={(e) => handleChange('companyInfo', 'yearFounded', e.target.value)}
                  className="input"
                  placeholder="YYYY"
                />
              </div>
              
              <div>
                <label htmlFor="numberOfEmployees" className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Employees
                </label>
                <select
                  id="numberOfEmployees"
                  value={formData.companyInfo.numberOfEmployees}
                  onChange={(e) => handleChange('companyInfo', 'numberOfEmployees', e.target.value)}
                  className="input"
                >
                  <option value="">Select...</option>
                  <option value="1-10">1-10</option>
                  <option value="11-50">11-50</option>
                  <option value="51-200">51-200</option>
                  <option value="201-500">201-500</option>
                  <option value="501-1000">501-1000</option>
                  <option value="1000+">1000+</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="annualRevenue" className="block text-sm font-medium text-gray-700 mb-2">
                  Annual Revenue
                </label>
                <select
                  id="annualRevenue"
                  value={formData.companyInfo.annualRevenue}
                  onChange={(e) => handleChange('companyInfo', 'annualRevenue', e.target.value)}
                  className="input"
                >
                  <option value="">Select...</option>
                  <option value="<1M">Less than $1M</option>
                  <option value="1M-10M">$1M - $10M</option>
                  <option value="10M-50M">$10M - $50M</option>
                  <option value="50M-100M">$50M - $100M</option>
                  <option value="100M-500M">$100M - $500M</option>
                  <option value="500M+">$500M+</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
                  Company Website
                </label>
                <input
                  id="website"
                  type="url"
                  value={formData.companyInfo.website}
                  onChange={(e) => handleChange('companyInfo', 'website', e.target.value)}
                  className="input"
                  placeholder="https://www.example.com"
                />
              </div>
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Contact Details</h2>
            <p className="text-gray-600">Provide contact information for your company.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="primaryContact" className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Contact Name
                </label>
                <input
                  id="primaryContact"
                  type="text"
                  value={formData.contactInfo.primaryContact}
                  onChange={(e) => handleChange('contactInfo', 'primaryContact', e.target.value)}
                  className={`input ${errors['contactInfo.primaryContact'] ? 'border-red-300' : ''}`}
                />
                {errors['contactInfo.primaryContact'] && <p className="mt-1 text-sm text-red-600">{errors['contactInfo.primaryContact']}</p>}
              </div>
              
              <div>
                <label htmlFor="contactEmail" className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Email
                </label>
                <input
                  id="contactEmail"
                  type="email"
                  value={formData.contactInfo.contactEmail}
                  onChange={(e) => handleChange('contactInfo', 'contactEmail', e.target.value)}
                  className={`input ${errors['contactInfo.contactEmail'] ? 'border-red-300' : ''}`}
                />
                {errors['contactInfo.contactEmail'] && <p className="mt-1 text-sm text-red-600">{errors['contactInfo.contactEmail']}</p>}
              </div>
              
              <div>
                <label htmlFor="contactPhone" className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Phone
                </label>
                <input
                  id="contactPhone"
                  type="tel"
                  value={formData.contactInfo.contactPhone}
                  onChange={(e) => handleChange('contactInfo', 'contactPhone', e.target.value)}
                  className={`input ${errors['contactInfo.contactPhone'] ? 'border-red-300' : ''}`}
                />
                {errors['contactInfo.contactPhone'] && <p className="mt-1 text-sm text-red-600">{errors['contactInfo.contactPhone']}</p>}
              </div>
              
              <div className="md:col-span-2">
                <label htmlFor="billingAddress" className="block text-sm font-medium text-gray-700 mb-2">
                  Billing Address
                </label>
                <textarea
                  id="billingAddress"
                  rows="3"
                  value={formData.contactInfo.billingAddress}
                  onChange={(e) => handleChange('contactInfo', 'billingAddress', e.target.value)}
                  className={`input ${errors['contactInfo.billingAddress'] ? 'border-red-300' : ''}`}
                ></textarea>
                {errors['contactInfo.billingAddress'] && <p className="mt-1 text-sm text-red-600">{errors['contactInfo.billingAddress']}</p>}
              </div>
              
              <div className="md:col-span-2">
                <label htmlFor="shippingAddress" className="block text-sm font-medium text-gray-700 mb-2">
                  Shipping Address (if different from billing)
                </label>
                <textarea
                  id="shippingAddress"
                  rows="3"
                  value={formData.contactInfo.shippingAddress}
                  onChange={(e) => handleChange('contactInfo', 'shippingAddress', e.target.value)}
                  className="input"
                ></textarea>
              </div>
            </div>
          </div>
        );
        
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Business Documents</h2>
            <p className="text-gray-600">Upload required business documents for verification.</p>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tax Document (W-9 or equivalent)
                </label>
                {formData.businessDocuments.taxDocument ? (
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-700">{formData.businessDocuments.taxDocument.name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleFileRemove('businessDocuments', 'taxDocument')}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="mt-2">
                      <label htmlFor="taxDocument" className="cursor-pointer">
                        <span className="mt-2 block text-sm font-medium text-gray-900">Click to upload</span>
                        <input
                          id="taxDocument"
                          name="taxDocument"
                          type="file"
                          className="sr-only"
                          onChange={(e) => handleFileChange('businessDocuments', 'taxDocument', e.target.files[0])}
                        />
                      </label>
                      <p className="text-xs text-gray-500">PDF, JPG, PNG up to 10MB</p>
                    </div>
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Insurance Certificate
                </label>
                {formData.businessDocuments.insuranceCertificate ? (
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-700">{formData.businessDocuments.insuranceCertificate.name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleFileRemove('businessDocuments', 'insuranceCertificate')}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="mt-2">
                      <label htmlFor="insuranceCertificate" className="cursor-pointer">
                        <span className="mt-2 block text-sm font-medium text-gray-900">Click to upload</span>
                        <input
                          id="insuranceCertificate"
                          name="insuranceCertificate"
                          type="file"
                          className="sr-only"
                          onChange={(e) => handleFileChange('businessDocuments', 'insuranceCertificate', e.target.files[0])}
                        />
                      </label>
                      <p className="text-xs text-gray-500">PDF, JPG, PNG up to 10MB</p>
                    </div>
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business License
                </label>
                {formData.businessDocuments.businessLicense ? (
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-700">{formData.businessDocuments.businessLicense.name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleFileRemove('businessDocuments', 'businessLicense')}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="mt-2">
                      <label htmlFor="businessLicense" className="cursor-pointer">
                        <span className="mt-2 block text-sm font-medium text-gray-900">Click to upload</span>
                        <input
                          id="businessLicense"
                          name="businessLicense"
                          type="file"
                          className="sr-only"
                          onChange={(e) => handleFileChange('businessDocuments', 'businessLicense', e.target.files[0])}
                        />
                      </label>
                      <p className="text-xs text-gray-500">PDF, JPG, PNG up to 10MB</p>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="bg-blue-50 p-4 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <AlertCircle className="h-5 w-5 text-blue-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-blue-800">Document Verification</h3>
                    <div className="mt-2 text-sm text-blue-700">
                      <p>All documents will be reviewed as part of our vendor verification process. This typically takes 2-3 business days.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Compliance Information</h2>
            <p className="text-gray-600">Tell us about your compliance policies and certifications.</p>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Company Policies</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="hasEthicsPolicy"
                        type="checkbox"
                        checked={formData.complianceInfo.hasEthicsPolicy}
                        onChange={(e) => handleChange('complianceInfo', 'hasEthicsPolicy', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="hasEthicsPolicy" className="font-medium text-gray-700">Ethics and Code of Conduct Policy</label>
                      <p className="text-gray-500">Our company has a formal ethics policy that all employees must follow</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="hasSustainabilityPolicy"
                        type="checkbox"
                        checked={formData.complianceInfo.hasSustainabilityPolicy}
                        onChange={(e) => handleChange('complianceInfo', 'hasSustainabilityPolicy', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="hasSustainabilityPolicy" className="font-medium text-gray-700">Sustainability Policy</label>
                      <p className="text-gray-500">Our company has a formal sustainability or environmental policy</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="hasQualityControl"
                        type="checkbox"
                        checked={formData.complianceInfo.hasQualityControl}
                        onChange={(e) => handleChange('complianceInfo', 'hasQualityControl', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="hasQualityControl" className="font-medium text-gray-700">Quality Control Process</label>
                      <p className="text-gray-500">Our company has a formal quality control process</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Certifications</h3>
                <p className="text-sm text-gray-500 mb-3">Select all certifications that apply to your business:</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {certifications.map(cert => (
                    <div key={cert} className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id={`cert-${cert}`}
                          type="checkbox"
                          checked={formData.complianceInfo.certifications.includes(cert)}
                          onChange={(e) => {
                            const updatedCerts = e.target.checked
                              ? [...formData.complianceInfo.certifications, cert]
                              : formData.complianceInfo.certifications.filter(c => c !== cert);
                            handleChange('complianceInfo', 'certifications', updatedCerts);
                          }}
                          className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label htmlFor={`cert-${cert}`} className="font-medium text-gray-700">{cert}</label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-amber-50 p-4 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <AlertCircle className="h-5 w-5 text-amber-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-amber-800">Compliance Verification</h3>
                    <div className="mt-2 text-sm text-amber-700">
                      <p>We may request additional documentation to verify compliance information during the review process.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Payment Information</h2>
            <p className="text-gray-600">Provide your banking details for payment processing.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label htmlFor="bankName" className="block text-sm font-medium text-gray-700 mb-2">
                  Bank Name
                </label>
                <input
                  id="bankName"
                  type="text"
                  value={formData.paymentInfo.bankName}
                  onChange={(e) => handleChange('paymentInfo', 'bankName', e.target.value)}
                  className={`input ${errors['paymentInfo.bankName'] ? 'border-red-300' : ''}`}
                />
                {errors['paymentInfo.bankName'] && <p className="mt-1 text-sm text-red-600">{errors['paymentInfo.bankName']}</p>}
              </div>
              
              <div>
                <label htmlFor="accountNumber" className="block text-sm font-medium text-gray-700 mb-2">
                  Account Number
                </label>
                <input
                  id="accountNumber"
                  type="text"
                  value={formData.paymentInfo.accountNumber}
                  onChange={(e) => handleChange('paymentInfo', 'accountNumber', e.target.value)}
                  className={`input ${errors['paymentInfo.accountNumber'] ? 'border-red-300' : ''}`}
                />
                {errors['paymentInfo.accountNumber'] && <p className="mt-1 text-sm text-red-600">{errors['paymentInfo.accountNumber']}</p>}
              </div>
              
              <div>
                <label htmlFor="routingNumber" className="block text-sm font-medium text-gray-700 mb-2">
                  Routing Number
                </label>
                <input
                  id="routingNumber"
                  type="text"
                  value={formData.paymentInfo.routingNumber}
                  onChange={(e) => handleChange('paymentInfo', 'routingNumber', e.target.value)}
                  className={`input ${errors['paymentInfo.routingNumber'] ? 'border-red-300' : ''}`}
                />
                {errors['paymentInfo.routingNumber'] && <p className="mt-1 text-sm text-red-600">{errors['paymentInfo.routingNumber']}</p>}
              </div>
              
              <div>
                <label htmlFor="paymentTerms" className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Payment Terms
                </label>
                <select
                  id="paymentTerms"
                  value={formData.paymentInfo.paymentTerms}
                  onChange={(e) => handleChange('paymentInfo', 'paymentTerms', e.target.value)}
                  className="input"
                >
                  <option value="15">Net 15</option>
                  <option value="30">Net 30</option>
                  <option value="45">Net 45</option>
                  <option value="60">Net 60</option>
                </select>
              </div>
              
              <div className="md:col-span-2">
                <div className="bg-blue-50 p-4 rounded-md">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <Shield className="h-5 w-5 text-blue-400" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-blue-800">Secure Information</h3>
                      <div className="mt-2 text-sm text-blue-700">
                        <p>Your banking information is encrypted and securely stored. We use this information only for processing payments.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 6:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Service Capabilities</h2>
            <p className="text-gray-600">Tell us about the products or services you offer.</p>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product/Service Categories
                </label>
                <p className="text-sm text-gray-500 mb-3">Select all categories that apply to your business:</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {categories.map(category => (
                    <div key={category} className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id={`category-${category}`}
                          type="checkbox"
                          checked={formData.serviceCapabilities.categories.includes(category)}
                          onChange={(e) => {
                            const updatedCategories = e.target.checked
                              ? [...formData.serviceCapabilities.categories, category]
                              : formData.serviceCapabilities.categories.filter(c => c !== category);
                            handleChange('serviceCapabilities', 'categories', updatedCategories);
                          }}
                          className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label htmlFor={`category-${category}`} className="font-medium text-gray-700">{category}</label>
                      </div>
                    </div>
                  ))}
                </div>
                {errors['serviceCapabilities.categories'] && <p className="mt-1 text-sm text-red-600">{errors['serviceCapabilities.categories']}</p>}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="leadTime" className="block text-sm font-medium text-gray-700 mb-2">
                    Average Lead Time (days)
                  </label>
                  <input
                    id="leadTime"
                    type="number"
                    value={formData.serviceCapabilities.leadTime}
                    onChange={(e) => handleChange('serviceCapabilities', 'leadTime', e.target.value)}
                    className="input"
                    min="0"
                  />
                </div>
                
                <div>
                  <label htmlFor="minimumOrderValue" className="block text-sm font-medium text-gray-700 mb-2">
                    Minimum Order Value ($)
                  </label>
                  <input
                    id="minimumOrderValue"
                    type="number"
                    value={formData.serviceCapabilities.minimumOrderValue}
                    onChange={(e) => handleChange('serviceCapabilities', 'minimumOrderValue', e.target.value)}
                    className="input"
                    min="0"
                  />
                </div>
                
                <div>
                  <label htmlFor="maximumCapacity" className="block text-sm font-medium text-gray-700 mb-2">
                    Maximum Monthly Capacity ($)
                  </label>
                  <input
                    id="maximumCapacity"
                    type="number"
                    value={formData.serviceCapabilities.maximumCapacity}
                    onChange={(e) => handleChange('serviceCapabilities', 'maximumCapacity', e.target.value)}
                    className="input"
                    min="0"
                  />
                </div>
              </div>
              
              <div className="bg-green-50 p-4 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-green-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-green-800">Final Step</h3>
                    <div className="mt-2 text-sm text-green-700">
                      <p>You're almost done! After submitting, our team will review your information and you'll be notified once your account is approved.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header with Logout Option */}
        <div className="flex justify-between items-center mb-8">
          <div className="text-center flex-1">
            <motion.div 
              className="inline-flex items-center justify-center w-12 h-12 bg-primary-600 rounded-2xl mb-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <Building2 className="w-6 h-6 text-white" />
            </motion.div>
            <h1 className="text-2xl font-bold text-gray-900">Vendor Onboarding</h1>
            <p className="text-gray-600 mt-1 text-sm">Complete your profile to join our vendor network</p>
          </div>
          
          {/* Logout Button */}
          <div className="absolute top-4 right-4">
            <button
              onClick={handleLogout}
              className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
        
        {/* Progress Steps */}
        <div className="mb-10">
          {/* Desktop Progress Bar */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Background Line */}
              <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-200"></div>
              
              {/* Progress Line */}
              <div 
                className="absolute top-6 left-0 h-0.5 bg-primary-600 transition-all duration-500 ease-in-out"
                style={{ 
                  width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` 
                }}
              ></div>
              
              {/* Steps */}
              <div className="relative flex justify-between">
                {steps.map((step, index) => {
                  const isCompleted = currentStep > step.number;
                  const isCurrent = currentStep === step.number;
                  const isUpcoming = currentStep < step.number;
                  
                  return (
                    <div key={step.number} className="flex flex-col items-center group">
                      {/* Step Circle */}
                      <div className={`
                        relative flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300
                        ${isCompleted 
                          ? 'bg-primary-600 border-primary-600 text-white shadow-lg scale-105' 
                          : isCurrent 
                            ? 'bg-primary-600 border-primary-600 text-white shadow-lg scale-110 ring-4 ring-primary-100' 
                            : 'bg-white border-gray-300 text-gray-400 group-hover:border-gray-400'
                        }
                      `}>
                        {isCompleted ? (
                          <CheckCircle className="w-6 h-6" />
                        ) : (
                          <span className="text-sm font-semibold">
                            {step.number}
                          </span>
                        )}
                      </div>
                      
                      {/* Step Label */}
                      <div className="mt-3 text-center max-w-24">
                        <div className={`
                          text-xs font-medium transition-colors duration-200
                          ${isCompleted || isCurrent 
                            ? 'text-gray-900' 
                            : 'text-gray-500'
                          }
                        `}>
                          {step.title}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          
          {/* Tablet Progress Bar */}
          <div className="hidden md:block lg:hidden">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Progress</h3>
                <span className="text-sm text-gray-500">
                  Step {currentStep} of {steps.length}
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div 
                  className="bg-primary-600 h-2 rounded-full transition-all duration-500 ease-in-out"
                  style={{ width: `${(currentStep / steps.length) * 100}%` }}
                ></div>
              </div>
              
              {/* Current Step Info */}
              <div className="flex items-center">
                <div className="flex-shrink-0 w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-sm font-semibold text-white">{currentStep}</span>
                </div>
                <div className="ml-3">
                  <div className="font-medium text-gray-900">
                    {steps.find(s => s.number === currentStep)?.title}
                  </div>
                  <div className="text-sm text-gray-500">
                    Complete this step to continue
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Mobile Progress Bar */}
          <div className="md:hidden">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-white">{currentStep}</span>
                  </div>
                  <div className="ml-3">
                    <div className="font-medium text-gray-900 text-sm">
                      {steps.find(s => s.number === currentStep)?.title}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-gray-500 font-medium">
                  {currentStep}/{steps.length}
                </div>
              </div>
              
              {/* Mobile Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary-600 h-2 rounded-full transition-all duration-500 ease-in-out"
                  style={{ width: `${(currentStep / steps.length) * 100}%` }}
                ></div>
              </div>
            </div>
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
                <ChevronRight className="w-4 h-4 ml-2" />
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
                    Complete Onboarding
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

export default VendorOnboarding;