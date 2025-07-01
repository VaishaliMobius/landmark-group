import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import Select from 'react-select';
import { 
  Truck, 
  Package, 
  Building, 
  MapPin, 
  Calendar, 
  FileText, 
  Plus, 
  Trash2, 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  Info, 
  Loader2, 
  Save,
  ArrowRight,
  X,
  Zap,
  Globe,
  DollarSign,
  Scale,
  Box
} from 'lucide-react';
import useShipmentStore from '../../stores/shipmentStore';

function ShipmentCreation() {
  const navigate = useNavigate();
  const { 
    suppliers, 
    countries, 
    shippingModes, 
    incoterms, 
    documentTypes,
    createShipment, 
    addDocumentToShipment,
    isLoading 
  } = useShipmentStore();
  
  const { register, handleSubmit, control, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      supplier: null,
      origin: {
        country: null,
        city: '',
        port: '',
        address: ''
      },
      destination: {
        country: null,
        city: '',
        port: '',
        address: ''
      },
      shipmentDetails: {
        mode: null,
        carrier: '',
        estimatedDeparture: '',
        estimatedArrival: '',
        incoterm: null,
        totalWeight: '',
        weightUnit: 'kg',
        totalVolume: '',
        volumeUnit: 'cbm',
        containerType: '',
        containerCount: 0,
        palletCount: 0
      },
      items: [
        {
          description: '',
          quantity: 1,
          unitOfMeasure: 'units',
          unitValue: 0,
          totalValue: 0,
          hsCode: '',
          countryOfOrigin: null,
          weight: 0,
          weightUnit: 'kg',
          dimensions: ''
        }
      ]
    }
  });
  
  const [step, setStep] = useState(1);
  const [uploadedDocuments, setUploadedDocuments] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [showAIInsights, setShowAIInsights] = useState(false);
  const [aiInsights, setAiInsights] = useState(null);
  
  // Watch form values for calculations
  const watchedItems = watch('items');
  
  // Calculate total values when items change
  const calculateItemTotal = (index) => {
    const item = watchedItems[index];
    if (item && item.quantity && item.unitValue) {
      const total = parseFloat(item.quantity) * parseFloat(item.unitValue);
      setValue(`items.${index}.totalValue`, total);
    }
  };
  
  // Dropzone setup for document uploads
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    onDrop: acceptedFiles => {
      setIsUploading(true);
      
      // Process each file
      const newDocuments = acceptedFiles.map(file => ({
        file,
        type: '',
        number: '',
        issueDate: new Date().toISOString().split('T')[0],
        status: 'Uploading',
        progress: 0
      }));
      
      setUploadedDocuments([...uploadedDocuments, ...newDocuments]);
      
      // Simulate upload progress
      const simulateProgress = () => {
        setUploadedDocuments(prevDocs => 
          prevDocs.map(doc => {
            if (doc.status === 'Uploading' && doc.progress < 100) {
              return {
                ...doc,
                progress: Math.min(doc.progress + 20, 100),
                status: doc.progress + 20 >= 100 ? 'Uploaded' : 'Uploading'
              };
            }
            return doc;
          })
        );
      };
      
      // Update progress every 500ms
      const progressInterval = setInterval(simulateProgress, 500);
      
      // Clear interval after all uploads complete
      setTimeout(() => {
        clearInterval(progressInterval);
        setIsUploading(false);
      }, 2500);
    }
  });
  
  // Add a new item row
  const addItem = () => {
    const currentItems = watch('items');
    setValue('items', [
      ...currentItems,
      {
        description: '',
        quantity: 1,
        unitOfMeasure: 'units',
        unitValue: 0,
        totalValue: 0,
        hsCode: '',
        countryOfOrigin: null,
        weight: 0,
        weightUnit: 'kg',
        dimensions: ''
      }
    ]);
  };
  
  // Remove an item row
  const removeItem = (index) => {
    const currentItems = watch('items');
    if (currentItems.length > 1) {
      setValue('items', currentItems.filter((_, i) => i !== index));
    }
  };
  
  // Handle document type change
  const handleDocumentTypeChange = (index, type) => {
    const updatedDocs = [...uploadedDocuments];
    updatedDocs[index].type = type;
    setUploadedDocuments(updatedDocs);
  };
  
  // Handle document number change
  const handleDocumentNumberChange = (index, number) => {
    const updatedDocs = [...uploadedDocuments];
    updatedDocs[index].number = number;
    setUploadedDocuments(updatedDocs);
  };
  
  // Handle document date change
  const handleDocumentDateChange = (index, date) => {
    const updatedDocs = [...uploadedDocuments];
    updatedDocs[index].issueDate = date;
    setUploadedDocuments(updatedDocs);
  };
  
  // Remove a document
  const removeDocument = (index) => {
    setUploadedDocuments(uploadedDocuments.filter((_, i) => i !== index));
  };
  
  // Get AI insights
  const getAIInsights = () => {
    setShowAIInsights(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const formData = watch();
      
      // Generate insights based on form data
      const insights = {
        hsCodeSuggestions: formData.items.map(item => ({
          description: item.description,
          suggestedHsCode: item.hsCode || generateRandomHSCode(),
          confidence: Math.floor(Math.random() * 30) + 70, // 70-99%
          notes: 'Based on product description and historical data'
        })),
        complianceAlerts: [],
        shippingRecommendations: [],
        documentRequirements: []
      };
      
      // Add compliance alerts based on countries
      if (formData.origin.country?.value === 'CN') {
        insights.complianceAlerts.push({
          type: 'Country of Origin',
          severity: 'Medium',
          message: 'Shipments from China may require additional documentation and scrutiny'
        });
      }
      
      // Add document requirements based on shipping mode and countries
      const requiredDocs = ['Commercial Invoice', 'Packing List'];
      
      if (formData.shipmentDetails.mode?.value === 'ocean') {
        requiredDocs.push('Bill of Lading');
      } else if (formData.shipmentDetails.mode?.value === 'air') {
        requiredDocs.push('Air Waybill');
      }
      
      if (formData.origin.country?.value !== formData.destination.country?.value) {
        requiredDocs.push('Certificate of Origin');
        
        if (formData.destination.country?.value === 'US') {
          requiredDocs.push('Importer Security Filing');
          
          insights.complianceAlerts.push({
            type: 'ISF Filing',
            severity: 'High',
            message: 'ISF filing must be completed 24 hours before vessel departure'
          });
        }
      }
      
      insights.documentRequirements = requiredDocs.map(doc => ({
        document: doc,
        required: true,
        notes: `Required for ${formData.shipmentDetails.mode?.label || 'all'} shipments`
      }));
      
      // Add shipping recommendations
      if (formData.items.reduce((acc, item) => acc + (item.totalValue || 0), 0) > 100000) {
        insights.shippingRecommendations.push({
          type: 'Insurance',
          recommendation: 'Consider cargo insurance for high-value shipment',
          impact: 'Reduces financial risk in case of damage or loss'
        });
      }
      
      if (formData.shipmentDetails.mode?.value === 'ocean' && 
          formData.origin.country?.value !== formData.destination.country?.value) {
        insights.shippingRecommendations.push({
          type: 'Customs Broker',
          recommendation: 'Engage customs broker early in the process',
          impact: 'Ensures smooth customs clearance and reduces delays'
        });
      }
      
      setAiInsights(insights);
    }, 1500);
  };
  
  // Generate a random HS code for demo purposes
  const generateRandomHSCode = () => {
    const sections = [
      Math.floor(Math.random() * 99).toString().padStart(2, '0'),
      Math.floor(Math.random() * 99).toString().padStart(2, '0'),
      Math.floor(Math.random() * 99).toString().padStart(2, '0'),
      Math.floor(Math.random() * 99).toString().padStart(2, '0')
    ];
    return sections.join('.');
  };
  
  // Handle form submission
  const onSubmit = async (data) => {
    try {
      // Transform the data to match the expected format
      const transformedData = {
        supplier: {
          id: data.supplier.value,
          name: data.supplier.label,
          location: suppliers.find(s => s.id === data.supplier.value)?.location || '',
          contactEmail: suppliers.find(s => s.id === data.supplier.value)?.contactEmail || '',
          contactPhone: suppliers.find(s => s.id === data.supplier.value)?.contactPhone || ''
        },
        origin: {
          country: data.origin.country.label,
          city: data.origin.city,
          port: data.origin.port,
          address: data.origin.address
        },
        destination: {
          country: data.destination.country.label,
          city: data.destination.city,
          port: data.destination.port,
          address: data.destination.address
        },
        shipmentDetails: {
          mode: data.shipmentDetails.mode.label,
          carrier: data.shipmentDetails.carrier,
          estimatedDeparture: new Date(data.shipmentDetails.estimatedDeparture).toISOString(),
          estimatedArrival: new Date(data.shipmentDetails.estimatedArrival).toISOString(),
          status: 'Created',
          incoterm: data.shipmentDetails.incoterm.value,
          totalWeight: parseFloat(data.shipmentDetails.totalWeight),
          weightUnit: data.shipmentDetails.weightUnit,
          totalVolume: parseFloat(data.shipmentDetails.totalVolume),
          volumeUnit: data.shipmentDetails.volumeUnit,
          containerType: data.shipmentDetails.containerType,
          containerCount: parseInt(data.shipmentDetails.containerCount),
          palletCount: parseInt(data.shipmentDetails.palletCount)
        },
        items: data.items.map(item => ({
          description: item.description,
          quantity: parseInt(item.quantity),
          unitOfMeasure: item.unitOfMeasure,
          unitValue: parseFloat(item.unitValue),
          totalValue: parseFloat(item.totalValue),
          hsCode: item.hsCode,
          countryOfOrigin: item.countryOfOrigin?.label || '',
          weight: parseFloat(item.weight),
          weightUnit: item.weightUnit,
          dimensions: item.dimensions
        })),
        customs: {
          brokerName: '',
          brokerReference: '',
          entryType: 'Formal',
          entryNumber: '',
          filingStatus: 'Not Filed',
          dutyAmount: 0,
          taxAmount: 0,
          otherFees: 0,
          totalCustomsAmount: 0
        },
        compliance: {
          status: 'Documents Missing',
          requiredDocuments: aiInsights?.documentRequirements?.filter(d => d.required).map(d => d.document) || 
                            ['Commercial Invoice', 'Packing List'],
          missingDocuments: aiInsights?.documentRequirements?.filter(d => d.required).map(d => d.document) || 
                           ['Commercial Invoice', 'Packing List'],
          restrictedItems: false,
          licensesRequired: false,
          aiRiskScore: Math.floor(Math.random() * 50) + 10, // 10-60
          aiRiskLevel: 'Medium',
          aiRiskNotes: 'Initial risk assessment based on shipment details.'
        }
      };
      
      // Create the shipment
      const newShipment = await createShipment(transformedData);
      
      // Upload documents if any
      for (const doc of uploadedDocuments) {
        if (doc.status === 'Uploaded' && doc.type && doc.number) {
          await addDocumentToShipment(newShipment.id, {
            type: doc.type,
            number: doc.number,
            issueDate: new Date(doc.issueDate).toISOString(),
            url: URL.createObjectURL(doc.file)
          });
        }
      }
      
      // Navigate to the shipment details page
      navigate(`/shipment/details/${newShipment.id}`);
    } catch (error) {
      console.error('Error creating shipment:', error);
    }
  };
  
  // Render step content
  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Info className="h-5 w-5 text-blue-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">Shipment Information</h3>
                  <div className="mt-2 text-sm text-blue-700">
                    <p>Enter basic information about the supplier and shipment locations.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Supplier Selection */}
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <Building className="w-5 h-5 mr-2 text-primary-600" />
                Supplier Information
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Select Supplier
                  </label>
                  <Controller
                    name="supplier"
                    control={control}
                    rules={{ required: 'Supplier is required' }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={suppliers.map(supplier => ({
                          value: supplier.id,
                          label: supplier.name
                        }))}
                        className="react-select-container"
                        classNamePrefix="react-select"
                        placeholder="Select a supplier..."
                        isClearable
                      />
                    )}
                  />
                  {errors.supplier && (
                    <p className="mt-1 text-sm text-red-600">{errors.supplier.message}</p>
                  )}
                </div>
                
                {watch('supplier') && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-sm font-medium text-gray-500">Location:</span>
                        <p className="text-sm text-gray-900">
                          {suppliers.find(s => s.id === watch('supplier')?.value)?.location || 'N/A'}
                        </p>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-500">Contact Email:</span>
                        <p className="text-sm text-gray-900">
                          {suppliers.find(s => s.id === watch('supplier')?.value)?.contactEmail || 'N/A'}
                        </p>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-500">Contact Phone:</span>
                        <p className="text-sm text-gray-900">
                          {suppliers.find(s => s.id === watch('supplier')?.value)?.contactPhone || 'N/A'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Origin Information */}
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-primary-600" />
                Origin Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country
                  </label>
                  <Controller
                    name="origin.country"
                    control={control}
                    rules={{ required: 'Country is required' }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={countries.map(country => ({
                          value: country.code,
                          label: country.name
                        }))}
                        className="react-select-container"
                        classNamePrefix="react-select"
                        placeholder="Select country..."
                        isClearable
                      />
                    )}
                  />
                  {errors.origin?.country && (
                    <p className="mt-1 text-sm text-red-600">{errors.origin.country.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Enter city"
                    {...register('origin.city', { required: 'City is required' })}
                  />
                  {errors.origin?.city && (
                    <p className="mt-1 text-sm text-red-600">{errors.origin.city.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Port / Airport / Facility
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Enter port or facility name"
                    {...register('origin.port')}
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Enter complete address"
                    {...register('origin.address', { required: 'Address is required' })}
                  />
                  {errors.origin?.address && (
                    <p className="mt-1 text-sm text-red-600">{errors.origin.address.message}</p>
                  )}
                </div>
              </div>
            </div>
            
            {/* Destination Information */}
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-primary-600" />
                Destination Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country
                  </label>
                  <Controller
                    name="destination.country"
                    control={control}
                    rules={{ required: 'Country is required' }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={countries.map(country => ({
                          value: country.code,
                          label: country.name
                        }))}
                        className="react-select-container"
                        classNamePrefix="react-select"
                        placeholder="Select country..."
                        isClearable
                      />
                    )}
                  />
                  {errors.destination?.country && (
                    <p className="mt-1 text-sm text-red-600">{errors.destination.country.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Enter city"
                    {...register('destination.city', { required: 'City is required' })}
                  />
                  {errors.destination?.city && (
                    <p className="mt-1 text-sm text-red-600">{errors.destination.city.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Port / Airport / Facility
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Enter port or facility name"
                    {...register('destination.port')}
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Enter complete address"
                    {...register('destination.address', { required: 'Address is required' })}
                  />
                  {errors.destination?.address && (
                    <p className="mt-1 text-sm text-red-600">{errors.destination.address.message}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Info className="h-5 w-5 text-blue-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">Shipment Details</h3>
                  <div className="mt-2 text-sm text-blue-700">
                    <p>Enter transportation details, dates, and shipping terms.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Shipment Details */}
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <Truck className="w-5 h-5 mr-2 text-primary-600" />
                Transportation Details
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Shipping Mode
                  </label>
                  <Controller
                    name="shipmentDetails.mode"
                    control={control}
                    rules={{ required: 'Shipping mode is required' }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={shippingModes.map(mode => ({
                          value: mode.id,
                          label: mode.name
                        }))}
                        className="react-select-container"
                        classNamePrefix="react-select"
                        placeholder="Select mode..."
                        isClearable
                      />
                    )}
                  />
                  {errors.shipmentDetails?.mode && (
                    <p className="mt-1 text-sm text-red-600">{errors.shipmentDetails.mode.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Carrier / Freight Forwarder
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Enter carrier name"
                    {...register('shipmentDetails.carrier', { required: 'Carrier is required' })}
                  />
                  {errors.shipmentDetails?.carrier && (
                    <p className="mt-1 text-sm text-red-600">{errors.shipmentDetails.carrier.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Incoterm
                  </label>
                  <Controller
                    name="shipmentDetails.incoterm"
                    control={control}
                    rules={{ required: 'Incoterm is required' }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={incoterms.map(incoterm => ({
                          value: incoterm.code,
                          label: `${incoterm.code} - ${incoterm.name}`
                        }))}
                        className="react-select-container"
                        classNamePrefix="react-select"
                        placeholder="Select incoterm..."
                        isClearable
                      />
                    )}
                  />
                  {errors.shipmentDetails?.incoterm && (
                    <p className="mt-1 text-sm text-red-600">{errors.shipmentDetails.incoterm.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estimated Departure Date
                  </label>
                  <input
                    type="date"
                    className="input"
                    {...register('shipmentDetails.estimatedDeparture', { required: 'Departure date is required' })}
                  />
                  {errors.shipmentDetails?.estimatedDeparture && (
                    <p className="mt-1 text-sm text-red-600">{errors.shipmentDetails.estimatedDeparture.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estimated Arrival Date
                  </label>
                  <input
                    type="date"
                    className="input"
                    {...register('shipmentDetails.estimatedArrival', { required: 'Arrival date is required' })}
                  />
                  {errors.shipmentDetails?.estimatedArrival && (
                    <p className="mt-1 text-sm text-red-600">{errors.shipmentDetails.estimatedArrival.message}</p>
                  )}
                </div>
              </div>
            </div>
            
            {/* Weight and Volume */}
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <Scale className="w-5 h-5 mr-2 text-primary-600" />
                Weight and Volume
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Total Weight
                  </label>
                  <div className="flex">
                    <input
                      type="number"
                      className="input rounded-r-none"
                      placeholder="Enter weight"
                      step="0.01"
                      min="0"
                      {...register('shipmentDetails.totalWeight', { 
                        required: 'Weight is required',
                        min: { value: 0, message: 'Weight must be positive' }
                      })}
                    />
                    <select
                      className="input rounded-l-none border-l-0 bg-gray-50"
                      {...register('shipmentDetails.weightUnit')}
                    >
                      <option value="kg">kg</option>
                      <option value="lb">lb</option>
                    </select>
                  </div>
                  {errors.shipmentDetails?.totalWeight && (
                    <p className="mt-1 text-sm text-red-600">{errors.shipmentDetails.totalWeight.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Total Volume
                  </label>
                  <div className="flex">
                    <input
                      type="number"
                      className="input rounded-r-none"
                      placeholder="Enter volume"
                      step="0.01"
                      min="0"
                      {...register('shipmentDetails.totalVolume', { 
                        required: 'Volume is required',
                        min: { value: 0, message: 'Volume must be positive' }
                      })}
                    />
                    <select
                      className="input rounded-l-none border-l-0 bg-gray-50"
                      {...register('shipmentDetails.volumeUnit')}
                    >
                      <option value="cbm">CBM</option>
                      <option value="cft">CFT</option>
                    </select>
                  </div>
                  {errors.shipmentDetails?.totalVolume && (
                    <p className="mt-1 text-sm text-red-600">{errors.shipmentDetails.totalVolume.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Container Type
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="e.g., 40ft High Cube"
                    {...register('shipmentDetails.containerType')}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Container Count
                  </label>
                  <input
                    type="number"
                    className="input"
                    placeholder="Number of containers"
                    min="0"
                    {...register('shipmentDetails.containerCount', { 
                      min: { value: 0, message: 'Count must be positive' }
                    })}
                  />
                  {errors.shipmentDetails?.containerCount && (
                    <p className="mt-1 text-sm text-red-600">{errors.shipmentDetails.containerCount.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Pallet Count
                  </label>
                  <input
                    type="number"
                    className="input"
                    placeholder="Number of pallets"
                    min="0"
                    {...register('shipmentDetails.palletCount', { 
                      min: { value: 0, message: 'Count must be positive' }
                    })}
                  />
                  {errors.shipmentDetails?.palletCount && (
                    <p className="mt-1 text-sm text-red-600">{errors.shipmentDetails.palletCount.message}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
        
      case 3:
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Info className="h-5 w-5 text-blue-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">Shipment Items</h3>
                  <div className="mt-2 text-sm text-blue-700">
                    <p>Add all items included in this shipment with their details.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Items */}
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900 flex items-center">
                  <Box className="w-5 h-5 mr-2 text-primary-600" />
                  Shipment Items
                </h3>
                
                <button
                  type="button"
                  onClick={getAIInsights}
                  className="btn-secondary text-sm"
                  disabled={showAIInsights}
                >
                  {showAIInsights ? (
                    aiInsights ? (
                      <>
                        <Zap className="w-4 h-4 mr-2 text-primary-600" />
                        AI Insights Available
                      </>
                    ) : (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    )
                  ) : (
                    <>
                      <Zap className="w-4 h-4 mr-2" />
                      Get AI Insights
                    </>
                  )}
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Description
                      </th>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Quantity
                      </th>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Unit Value
                      </th>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Total Value
                      </th>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        HS Code
                      </th>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Origin
                      </th>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Weight
                      </th>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Dimensions
                      </th>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {watchedItems.map((item, index) => (
                      <tr key={index}>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            className="input py-1 px-2 text-sm"
                            placeholder="Item description"
                            {...register(`items.${index}.description`, { required: 'Required' })}
                          />
                          {errors.items?.[index]?.description && (
                            <p className="mt-1 text-xs text-red-600">{errors.items[index].description.message}</p>
                          )}
                        </td>
                        <td className="px-3 py-2">
                          <div className="flex items-center">
                            <input
                              type="number"
                              className="input py-1 px-2 text-sm w-20"
                              placeholder="Qty"
                              min="1"
                              {...register(`items.${index}.quantity`, { 
                                required: 'Required',
                                min: { value: 1, message: 'Min 1' },
                                onChange: () => calculateItemTotal(index)
                              })}
                            />
                            <select
                              className="input py-1 px-2 text-sm ml-1 w-20"
                              {...register(`items.${index}.unitOfMeasure`)}
                            >
                              <option value="units">Units</option>
                              <option value="kg">kg</option>
                              <option value="boxes">Boxes</option>
                              <option value="pallets">Pallets</option>
                            </select>
                          </div>
                          {errors.items?.[index]?.quantity && (
                            <p className="mt-1 text-xs text-red-600">{errors.items[index].quantity.message}</p>
                          )}
                        </td>
                        <td className="px-3 py-2">
                          <div className="flex items-center">
                            <span className="text-gray-500 mr-1">$</span>
                            <input
                              type="number"
                              className="input py-1 px-2 text-sm w-24"
                              placeholder="Unit value"
                              step="0.01"
                              min="0"
                              {...register(`items.${index}.unitValue`, { 
                                required: 'Required',
                                min: { value: 0, message: 'Min 0' },
                                onChange: () => calculateItemTotal(index)
                              })}
                            />
                          </div>
                          {errors.items?.[index]?.unitValue && (
                            <p className="mt-1 text-xs text-red-600">{errors.items[index].unitValue.message}</p>
                          )}
                        </td>
                        <td className="px-3 py-2">
                          <div className="flex items-center">
                            <span className="text-gray-500 mr-1">$</span>
                            <input
                              type="number"
                              className="input py-1 px-2 text-sm w-24 bg-gray-50"
                              placeholder="Total value"
                              readOnly
                              {...register(`items.${index}.totalValue`)}
                            />
                          </div>
                        </td>
                        <td className="px-3 py-2">
                          <div className="relative">
                            <input
                              type="text"
                              className="input py-1 px-2 text-sm w-32"
                              placeholder="HS code"
                              {...register(`items.${index}.hsCode`)}
                            />
                            {aiInsights?.hsCodeSuggestions?.[index] && (
                              <div className="absolute top-0 right-0 -mt-1 -mr-1">
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                  <Zap className="w-3 h-3 mr-0.5" />
                                  AI
                                </span>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-3 py-2">
                          <Controller
                            name={`items.${index}.countryOfOrigin`}
                            control={control}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={countries.map(country => ({
                                  value: country.code,
                                  label: country.name
                                }))}
                                className="react-select-container"
                                classNamePrefix="react-select"
                                placeholder="Origin..."
                                isClearable
                                styles={{
                                  control: (base) => ({
                                    ...base,
                                    minHeight: '30px',
                                    height: '30px'
                                  }),
                                  valueContainer: (base) => ({
                                    ...base,
                                    padding: '0 8px'
                                  }),
                                  input: (base) => ({
                                    ...base,
                                    margin: '0',
                                    padding: '0'
                                  })
                                }}
                              />
                            )}
                          />
                        </td>
                        <td className="px-3 py-2">
                          <div className="flex items-center">
                            <input
                              type="number"
                              className="input py-1 px-2 text-sm w-16"
                              placeholder="Weight"
                              step="0.01"
                              min="0"
                              {...register(`items.${index}.weight`, { 
                                min: { value: 0, message: 'Min 0' }
                              })}
                            />
                            <select
                              className="input py-1 px-2 text-sm ml-1 w-14"
                              {...register(`items.${index}.weightUnit`)}
                            >
                              <option value="kg">kg</option>
                              <option value="lb">lb</option>
                            </select>
                          </div>
                          {errors.items?.[index]?.weight && (
                            <p className="mt-1 text-xs text-red-600">{errors.items[index].weight.message}</p>
                          )}
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            className="input py-1 px-2 text-sm w-28"
                            placeholder="LxWxH cm"
                            {...register(`items.${index}.dimensions`)}
                          />
                        </td>
                        <td className="px-3 py-2">
                          <button
                            type="button"
                            onClick={() => removeItem(index)}
                            className="text-red-600 hover:text-red-800"
                            disabled={watchedItems.length === 1}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-4 flex justify-between items-center">
                <button
                  type="button"
                  onClick={addItem}
                  className="btn-secondary text-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Item
                </button>
                
                <div className="text-right">
                  <div className="text-sm text-gray-500">Total Items: {watchedItems.length}</div>
                  <div className="text-lg font-semibold text-gray-900">
                    Total Value: ${watchedItems.reduce((sum, item) => sum + (parseFloat(item.totalValue) || 0), 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </div>
              </div>
            </div>
            
            {/* AI Insights Panel */}
            {showAIInsights && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card border-l-4 border-primary-500"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-medium text-gray-900 flex items-center">
                    <Zap className="w-5 h-5 mr-2 text-primary-600" />
                    AI Insights and Recommendations
                  </h3>
                  
                  <button
                    type="button"
                    onClick={() => setShowAIInsights(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                {!aiInsights ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-8 h-8 text-primary-600 animate-spin mr-3" />
                    <p className="text-gray-600">Analyzing shipment data...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* HS Code Suggestions */}
                    {aiInsights.hsCodeSuggestions?.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">HS Code Suggestions</h4>
                        <div className="overflow-x-auto">
                          <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                              <tr>
                                <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Item Description
                                </th>
                                <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Suggested HS Code
                                </th>
                                <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Confidence
                                </th>
                                <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Action
                                </th>
                              </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                              {aiInsights.hsCodeSuggestions.map((suggestion, index) => (
                                <tr key={index}>
                                  <td className="px-3 py-2 text-sm text-gray-900">
                                    {suggestion.description || watchedItems[index]?.description || `Item ${index + 1}`}
                                  </td>
                                  <td className="px-3 py-2 text-sm text-gray-900 font-mono">
                                    {suggestion.suggestedHsCode}
                                  </td>
                                  <td className="px-3 py-2">
                                    <div className="flex items-center">
                                      <div className="w-full bg-gray-200 rounded-full h-1.5 mr-2">
                                        <div 
                                          className={`h-1.5 rounded-full ${
                                            suggestion.confidence >= 90 ? 'bg-green-500' : 
                                            suggestion.confidence >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                                          }`} 
                                          style={{ width: `${suggestion.confidence}%` }}
                                        ></div>
                                      </div>
                                      <span className="text-xs text-gray-500">{suggestion.confidence}%</span>
                                    </div>
                                  </td>
                                  <td className="px-3 py-2">
                                    <button
                                      type="button"
                                      onClick={() => setValue(`items.${index}.hsCode`, suggestion.suggestedHsCode)}
                                      className="text-primary-600 hover:text-primary-800 text-sm font-medium"
                                    >
                                      Apply
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                    
                    {/* Compliance Alerts */}
                    {aiInsights.complianceAlerts?.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Compliance Alerts</h4>
                        <div className="space-y-2">
                          {aiInsights.complianceAlerts.map((alert, index) => (
                            <div 
                              key={index} 
                              className={`p-3 rounded-lg ${
                                alert.severity === 'High' ? 'bg-red-50 border-l-4 border-red-500' :
                                alert.severity === 'Medium' ? 'bg-yellow-50 border-l-4 border-yellow-500' :
                                'bg-blue-50 border-l-4 border-blue-500'
                              }`}
                            >
                              <div className="flex">
                                <div className="flex-shrink-0">
                                  {alert.severity === 'High' ? (
                                    <AlertCircle className="h-5 w-5 text-red-400" />
                                  ) : alert.severity === 'Medium' ? (
                                    <AlertCircle className="h-5 w-5 text-yellow-400" />
                                  ) : (
                                    <Info className="h-5 w-5 text-blue-400" />
                                  )}
                                </div>
                                <div className="ml-3">
                                  <h3 className={`text-sm font-medium ${
                                    alert.severity === 'High' ? 'text-red-800' :
                                    alert.severity === 'Medium' ? 'text-yellow-800' :
                                    'text-blue-800'
                                  }`}>
                                    {alert.type}
                                  </h3>
                                  <div className={`mt-1 text-sm ${
                                    alert.severity === 'High' ? 'text-red-700' :
                                    alert.severity === 'Medium' ? 'text-yellow-700' :
                                    'text-blue-700'
                                  }`}>
                                    <p>{alert.message}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Document Requirements */}
                    {aiInsights.documentRequirements?.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Required Documents</h4>
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <ul className="space-y-2">
                            {aiInsights.documentRequirements.map((doc, index) => (
                              <li key={index} className="flex items-start">
                                {doc.required ? (
                                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                                ) : (
                                  <Info className="w-5 h-5 text-gray-400 mr-2 flex-shrink-0 mt-0.5" />
                                )}
                                <div>
                                  <span className={`font-medium ${doc.required ? 'text-gray-900' : 'text-gray-600'}`}>
                                    {doc.document}
                                  </span>
                                  {doc.notes && (
                                    <p className="text-xs text-gray-500 mt-0.5">{doc.notes}</p>
                                  )}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                    
                    {/* Shipping Recommendations */}
                    {aiInsights.shippingRecommendations?.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Recommendations</h4>
                        <div className="space-y-2">
                          {aiInsights.shippingRecommendations.map((rec, index) => (
                            <div key={index} className="bg-green-50 p-3 rounded-lg">
                              <div className="flex">
                                <div className="flex-shrink-0">
                                  <Zap className="h-5 w-5 text-green-400" />
                                </div>
                                <div className="ml-3">
                                  <h3 className="text-sm font-medium text-green-800">{rec.type}</h3>
                                  <div className="mt-1 text-sm text-green-700">
                                    <p>{rec.recommendation}</p>
                                    {rec.impact && (
                                      <p className="mt-1 text-xs italic">{rec.impact}</p>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        );
        
      case 4:
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Info className="h-5 w-5 text-blue-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">Document Upload</h3>
                  <div className="mt-2 text-sm text-blue-700">
                    <p>Upload shipping documents for this shipment. AI will automatically verify document contents.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Document Upload */}
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-primary-600" />
                Upload Documents
              </h3>
              
              <div 
                {...getRootProps()} 
                className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                  isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400'
                }`}
              >
                <input {...getInputProps()} />
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm font-medium text-gray-900">
                  Drag & drop files here, or click to select files
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Support for PDF, JPG, PNG up to 10MB
                </p>
              </div>
              
              {/* Uploaded Documents */}
              {uploadedDocuments.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Uploaded Documents</h4>
                  <div className="space-y-3">
                    {uploadedDocuments.map((doc, index) => (
                      <div key={index} className="bg-gray-50 p-3 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center">
                            <FileText className="w-5 h-5 text-gray-400 mr-2" />
                            <span className="text-sm font-medium text-gray-900 truncate max-w-xs">
                              {doc.file.name}
                            </span>
                          </div>
                          <div className="flex items-center">
                            {doc.status === 'Uploading' ? (
                              <span className="text-xs text-blue-600 mr-2">Uploading... {doc.progress}%</span>
                            ) : doc.status === 'Uploaded' ? (
                              <span className="text-xs text-green-600 mr-2">Uploaded</span>
                            ) : (
                              <span className="text-xs text-gray-500 mr-2">{doc.status}</span>
                            )}
                            <button
                              type="button"
                              onClick={() => removeDocument(index)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        
                        {doc.status === 'Uploading' ? (
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div 
                              className="bg-blue-600 h-1.5 rounded-full" 
                              style={{ width: `${doc.progress}%` }}
                            ></div>
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">
                                Document Type
                              </label>
                              <select
                                className="input py-1 text-sm"
                                value={doc.type}
                                onChange={(e) => handleDocumentTypeChange(index, e.target.value)}
                              >
                                <option value="">Select document type...</option>
                                {documentTypes.map(type => (
                                  <option key={type.id} value={type.name}>
                                    {type.name} {type.required ? '*' : ''}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">
                                Document Number
                              </label>
                              <input
                                type="text"
                                className="input py-1 text-sm"
                                placeholder="e.g., INV-2024-1234"
                                value={doc.number}
                                onChange={(e) => handleDocumentNumberChange(index, e.target.value)}
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">
                                Issue Date
                              </label>
                              <input
                                type="date"
                                className="input py-1 text-sm"
                                value={doc.issueDate}
                                onChange={(e) => handleDocumentDateChange(index, e.target.value)}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Required Documents Notice */}
              {aiInsights?.documentRequirements && (
                <div className="mt-6 bg-yellow-50 p-4 rounded-lg">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <AlertCircle className="h-5 w-5 text-yellow-400" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-yellow-800">Required Documents</h3>
                      <div className="mt-2 text-sm text-yellow-700">
                        <p>The following documents are required for this shipment:</p>
                        <ul className="mt-1 list-disc list-inside">
                          {aiInsights.documentRequirements
                            .filter(doc => doc.required)
                            .map((doc, index) => (
                              <li key={index}>{doc.document}</li>
                            ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Review and Submit */}
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-primary-600" />
                Review and Submit
              </h3>
              
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Shipment Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Supplier:</span>
                      <p className="font-medium text-gray-900">{watch('supplier')?.label || 'Not selected'}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Origin:</span>
                      <p className="font-medium text-gray-900">
                        {watch('origin.city')}, {watch('origin.country')?.label || 'Not selected'}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-500">Destination:</span>
                      <p className="font-medium text-gray-900">
                        {watch('destination.city')}, {watch('destination.country')?.label || 'Not selected'}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-500">Shipping Mode:</span>
                      <p className="font-medium text-gray-900">{watch('shipmentDetails.mode')?.label || 'Not selected'}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Carrier:</span>
                      <p className="font-medium text-gray-900">{watch('shipmentDetails.carrier') || 'Not specified'}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Incoterm:</span>
                      <p className="font-medium text-gray-900">{watch('shipmentDetails.incoterm')?.value || 'Not selected'}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Estimated Departure:</span>
                      <p className="font-medium text-gray-900">{watch('shipmentDetails.estimatedDeparture') || 'Not specified'}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Estimated Arrival:</span>
                      <p className="font-medium text-gray-900">{watch('shipmentDetails.estimatedArrival') || 'Not specified'}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Total Items:</span>
                      <p className="font-medium text-gray-900">{watchedItems.length}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <h4 className="text-sm font-medium text-gray-900">Total Shipment Value</h4>
                    <p className="text-xl font-bold text-gray-900">
                      ${watchedItems.reduce((sum, item) => sum + (parseFloat(item.totalValue) || 0), 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
                
                {/* Compliance Warnings */}
                {aiInsights?.complianceAlerts?.length > 0 && (
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <AlertCircle className="h-5 w-5 text-yellow-400" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-yellow-800">Compliance Alerts</h3>
                        <div className="mt-2 text-sm text-yellow-700">
                          <ul className="list-disc list-inside">
                            {aiInsights.complianceAlerts.map((alert, index) => (
                              <li key={index}>{alert.message}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Document Status */}
                <div className={`p-4 rounded-lg ${
                  uploadedDocuments.length === 0 ? 'bg-yellow-50' : 
                  (aiInsights?.documentRequirements?.filter(d => d.required).length || 0) <= uploadedDocuments.length ? 
                  'bg-green-50' : 'bg-yellow-50'
                }`}>
                  <div className="flex">
                    <div className="flex-shrink-0">
                      {uploadedDocuments.length === 0 ? (
                        <AlertCircle className="h-5 w-5 text-yellow-400" />
                      ) : (aiInsights?.documentRequirements?.filter(d => d.required).length || 0) <= uploadedDocuments.length ? (
                        <CheckCircle className="h-5 w-5 text-green-400" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-yellow-400" />
                      )}
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-gray-800">Document Status</h3>
                      <div className="mt-2 text-sm">
                        {uploadedDocuments.length === 0 ? (
                          <p className="text-yellow-700">No documents uploaded yet. You can still create the shipment and upload documents later.</p>
                        ) : (aiInsights?.documentRequirements?.filter(d => d.required).length || 0) <= uploadedDocuments.length ? (
                          <p className="text-green-700">All required documents have been uploaded.</p>
                        ) : (
                          <p className="text-yellow-700">
                            {aiInsights?.documentRequirements?.filter(d => d.required).length - uploadedDocuments.length} required documents still need to be uploaded.
                          </p>
                        )}
                      </div>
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Create New Shipment</h1>
        <p className="mt-2 text-gray-600">Create a new shipment and upload required documents</p>
      </div>
      
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {[
            { number: 1, title: 'Shipment Information' },
            { number: 2, title: 'Shipment Details' },
            { number: 3, title: 'Items' },
            { number: 4, title: 'Documents & Review' }
          ].map((s) => (
            <div key={s.number} className="flex-1 relative">
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => setStep(s.number)}
                  className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                    step > s.number ? 'bg-primary-600' : 
                    step === s.number ? 'bg-primary-600' : 'bg-gray-200'
                  }`}
                >
                  {step > s.number ? (
                    <CheckCircle className="w-6 h-6 text-white" />
                  ) : (
                    <span className={`text-sm font-medium ${step === s.number ? 'text-white' : 'text-gray-500'}`}>
                      {s.number}
                    </span>
                  )}
                </button>
                <div className={`ml-3 hidden md:block ${step === s.number ? 'font-medium' : 'font-normal'} ${
                  step >= s.number ? 'text-gray-900' : 'text-gray-500'
                }`}>
                  {s.title}
                </div>
              </div>
              
              {s.number < 4 && (
                <div className={`absolute top-5 left-10 w-full h-0.5 ${
                  step > s.number ? 'bg-primary-600' : 'bg-gray-200'
                }`}></div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Step Content */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderStepContent()}
        </motion.div>
        
        {/* Navigation Buttons */}
        <div className="mt-8 pt-5 border-t border-gray-200 flex justify-between">
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            disabled={step === 1}
            className={`btn-secondary ${step === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Previous
          </button>
          
          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="btn-primary"
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating Shipment...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Create Shipment
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default ShipmentCreation;