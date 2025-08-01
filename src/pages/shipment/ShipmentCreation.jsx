import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { 
  Package, 
  Truck, 
  Building, 
  MapPin, 
  Calendar, 
  DollarSign, 
  Plus, 
  Trash2, 
  Save, 
  ArrowLeft, 
  Loader2, 
  Globe, 
  Ship, 
  Plane, 
  Zap,
  AlertCircle,
  CheckCircle,
  Info
} from 'lucide-react';
import useShipmentStore from '../../stores/shipmentStore';

function ShipmentCreation() {
  const navigate = useNavigate();
  const { 
    createShipment, 
    suppliers, 
    countries, 
    shippingModes, 
    incoterms,
    isLoading 
  } = useShipmentStore();
  
  const { register, handleSubmit, control, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      supplier: '',
      origin: {
        country: '',
        city: '',
        port: '',
        address: ''
      },
      destination: {
        country: '',
        city: '',
        port: '',
        address: ''
      },
      shipmentDetails: {
        mode: '',
        carrier: '',
        estimatedDeparture: '',
        estimatedArrival: '',
        incoterm: '',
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
          countryOfOrigin: '',
          weight: 0,
          weightUnit: 'kg',
          dimensions: ''
        }
      ]
    }
  });
  
  const [currentStep, setCurrentStep] = useState(1);
  const [aiSuggestions, setAiSuggestions] = useState(null);
  const [isGeneratingSuggestions, setIsGeneratingSuggestions] = useState(false);
  const [showAiSuggestions, setShowAiSuggestions] = useState(false);
  
  const selectedMode = watch('shipmentDetails.mode');
  const items = watch('items');
  
  // Calculate total value for each item
  const calculateItemTotal = (index) => {
    const quantity = parseFloat(items[index].quantity) || 0;
    const unitValue = parseFloat(items[index].unitValue) || 0;
    return quantity * unitValue;
  };
  
  // Handle item value changes
  const handleItemValueChange = (index, field, value) => {
    const currentItems = [...items];
    currentItems[index][field] = value;
    
    // Calculate total value
    const quantity = parseFloat(currentItems[index].quantity) || 0;
    const unitValue = parseFloat(currentItems[index].unitValue) || 0;
    currentItems[index].totalValue = quantity * unitValue;
    
    setValue('items', currentItems);
  };
  
  // Add new item
  const addItem = () => {
    const newItem = {
      description: '',
      quantity: 1,
      unitOfMeasure: 'units',
      unitValue: 0,
      totalValue: 0,
      hsCode: '',
      countryOfOrigin: '',
      weight: 0,
      weightUnit: 'kg',
      dimensions: ''
    };
    
    setValue('items', [...items, newItem]);
  };
  
  // Remove item
  const removeItem = (index) => {
    if (items.length > 1) {
      const updatedItems = [...items];
      updatedItems.splice(index, 1);
      setValue('items', updatedItems);
    }
  };
  
  // Get AI suggestions for HS codes
  const getAiSuggestions = () => {
    setIsGeneratingSuggestions(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const suggestions = items.map(item => {
        // Generate mock HS code suggestions based on item description
        let suggestedHsCode = '';
        let confidence = 0;
        
        if (item.description.toLowerCase().includes('laptop')) {
          suggestedHsCode = '8471.30.0100';
          confidence = 95;
        } else if (item.description.toLowerCase().includes('monitor')) {
          suggestedHsCode = '8528.52.0000';
          confidence = 92;
        } else if (item.description.toLowerCase().includes('phone') || item.description.toLowerCase().includes('smartphone')) {
          suggestedHsCode = '8517.12.0000';
          confidence = 97;
        } else if (item.description.toLowerCase().includes('tablet')) {
          suggestedHsCode = '8471.30.0100';
          confidence = 90;
        } else if (item.description.toLowerCase().includes('desk') || item.description.toLowerCase().includes('table')) {
          suggestedHsCode = '9403.30.8000';
          confidence = 88;
        } else if (item.description.toLowerCase().includes('chair')) {
          suggestedHsCode = '9401.30.8000';
          confidence = 89;
        } else {
          // Generate a random HS code for other items
          suggestedHsCode = `${Math.floor(Math.random() * 9000) + 1000}.${Math.floor(Math.random() * 90) + 10}.${Math.floor(Math.random() * 9000) + 1000}`;
          confidence = Math.floor(Math.random() * 30) + 60; // 60-90% confidence
        }
        
        return {
          description: item.description,
          suggestedHsCode,
          confidence,
          alternativeCodes: [
            { code: `${Math.floor(Math.random() * 9000) + 1000}.${Math.floor(Math.random() * 90) + 10}.${Math.floor(Math.random() * 9000) + 1000}`, confidence: Math.floor(Math.random() * 20) + 70 },
            { code: `${Math.floor(Math.random() * 9000) + 1000}.${Math.floor(Math.random() * 90) + 10}.${Math.floor(Math.random() * 9000) + 1000}`, confidence: Math.floor(Math.random() * 20) + 60 }
          ]
        };
      });
      
      setAiSuggestions(suggestions);
      setShowAiSuggestions(true);
      setIsGeneratingSuggestions(false);
    }, 2000);
  };
  
  // Apply HS code suggestion
  const applyHsCodeSuggestion = (index, hsCode) => {
    setValue(`items.${index}.hsCode`, hsCode);
  };
  
  // Handle form submission
  const onSubmit = async (data) => {
    try {
      // Find the selected supplier object
      const selectedSupplier = suppliers.find(s => s.id === data.supplier);
      
      // Prepare shipment data
      const shipmentData = {
        supplier: selectedSupplier,
        origin: data.origin,
        destination: data.destination,
        shipmentDetails: {
          ...data.shipmentDetails,
          status: 'Scheduled'
        },
        items: data.items,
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
          requiredDocuments: ['Commercial Invoice', 'Packing List', 'Bill of Lading'],
          missingDocuments: ['Commercial Invoice', 'Packing List', 'Bill of Lading'],
          restrictedItems: false,
          licensesRequired: false,
          aiRiskScore: Math.floor(Math.random() * 50) + 10, // 10-60
          aiRiskLevel: 'Low',
          aiRiskNotes: 'Initial risk assessment based on shipment details.'
        }
      };
      
      // Create the shipment
      const newShipment = await createShipment(shipmentData);
      
      // Navigate to the shipment details page
      navigate(`/shipment/details/${newShipment.id}`);
    } catch (error) {
      console.error('Error creating shipment:', error);
    }
  };
  
  // Next step
  const goToNextStep = () => {
    setCurrentStep(currentStep + 1);
    window.scrollTo(0, 0);
  };
  
  // Previous step
  const goToPreviousStep = () => {
    setCurrentStep(currentStep - 1);
    window.scrollTo(0, 0);
  };
  
  // Render step content
  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Supplier Information</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Supplier
                  </label>
                  <select
                    {...register('supplier', { required: 'Supplier is required' })}
                    className={`input ${errors.supplier ? 'border-red-300' : ''}`}
                  >
                    <option value="">Select a supplier...</option>
                    {suppliers.map(supplier => (
                      <option key={supplier.id} value={supplier.id}>
                        {supplier.name} - {supplier.location}
                      </option>
                    ))}
                  </select>
                  {errors.supplier && (
                    <p className="mt-1 text-sm text-red-600">{errors.supplier.message}</p>
                  )}
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Origin Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country
                  </label>
                  <select
                    {...register('origin.country', { required: 'Origin country is required' })}
                    className={`input ${errors.origin?.country ? 'border-red-300' : ''}`}
                  >
                    <option value="">Select a country...</option>
                    {countries.map(country => (
                      <option key={country.code} value={country.name}>
                        {country.name}
                      </option>
                    ))}
                  </select>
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
                    {...register('origin.city', { required: 'Origin city is required' })}
                    className={`input ${errors.origin?.city ? 'border-red-300' : ''}`}
                    placeholder="City"
                  />
                  {errors.origin?.city && (
                    <p className="mt-1 text-sm text-red-600">{errors.origin.city.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Port / Airport
                  </label>
                  <input
                    type="text"
                    {...register('origin.port', { required: 'Origin port is required' })}
                    className={`input ${errors.origin?.port ? 'border-red-300' : ''}`}
                    placeholder="Port or airport name"
                  />
                  {errors.origin?.port && (
                    <p className="mt-1 text-sm text-red-600">{errors.origin.port.message}</p>
                  )}
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    {...register('origin.address', { required: 'Origin address is required' })}
                    className={`input ${errors.origin?.address ? 'border-red-300' : ''}`}
                    placeholder="Full address"
                  />
                  {errors.origin?.address && (
                    <p className="mt-1 text-sm text-red-600">{errors.origin.address.message}</p>
                  )}
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Destination Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country
                  </label>
                  <select
                    {...register('destination.country', { required: 'Destination country is required' })}
                    className={`input ${errors.destination?.country ? 'border-red-300' : ''}`}
                  >
                    <option value="">Select a country...</option>
                    {countries.map(country => (
                      <option key={country.code} value={country.name}>
                        {country.name}
                      </option>
                    ))}
                  </select>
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
                    {...register('destination.city', { required: 'Destination city is required' })}
                    className={`input ${errors.destination?.city ? 'border-red-300' : ''}`}
                    placeholder="City"
                  />
                  {errors.destination?.city && (
                    <p className="mt-1 text-sm text-red-600">{errors.destination.city.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Port / Airport
                  </label>
                  <input
                    type="text"
                    {...register('destination.port', { required: 'Destination port is required' })}
                    className={`input ${errors.destination?.port ? 'border-red-300' : ''}`}
                    placeholder="Port or airport name"
                  />
                  {errors.destination?.port && (
                    <p className="mt-1 text-sm text-red-600">{errors.destination.port.message}</p>
                  )}
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    {...register('destination.address', { required: 'Destination address is required' })}
                    className={`input ${errors.destination?.address ? 'border-red-300' : ''}`}
                    placeholder="Full address"
                  />
                  {errors.destination?.address && (
                    <p className="mt-1 text-sm text-red-600">{errors.destination.address.message}</p>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex justify-end">
              <button
                type="button"
                onClick={goToNextStep}
                className="btn-primary"
              >
                Next Step
              </button>
            </div>
          </div>
        );
      
      case 2:
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Shipment Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Shipping Mode
                  </label>
                  <select
                    {...register('shipmentDetails.mode', { required: 'Shipping mode is required' })}
                    className={`input ${errors.shipmentDetails?.mode ? 'border-red-300' : ''}`}
                  >
                    <option value="">Select a mode...</option>
                    {shippingModes.map(mode => (
                      <option key={mode.id} value={mode.name}>
                        {mode.name}
                      </option>
                    ))}
                  </select>
                  {errors.shipmentDetails?.mode && (
                    <p className="mt-1 text-sm text-red-600">{errors.shipmentDetails.mode.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Carrier
                  </label>
                  <input
                    type="text"
                    {...register('shipmentDetails.carrier', { required: 'Carrier is required' })}
                    className={`input ${errors.shipmentDetails?.carrier ? 'border-red-300' : ''}`}
                    placeholder="Carrier name"
                  />
                  {errors.shipmentDetails?.carrier && (
                    <p className="mt-1 text-sm text-red-600">{errors.shipmentDetails.carrier.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Incoterm
                  </label>
                  <select
                    {...register('shipmentDetails.incoterm', { required: 'Incoterm is required' })}
                    className={`input ${errors.shipmentDetails?.incoterm ? 'border-red-300' : ''}`}
                  >
                    <option value="">Select an incoterm...</option>
                    {incoterms.map(incoterm => (
                      <option key={incoterm.code} value={incoterm.code}>
                        {incoterm.code} - {incoterm.name}
                      </option>
                    ))}
                  </select>
                  {errors.shipmentDetails?.incoterm && (
                    <p className="mt-1 text-sm text-red-600">{errors.shipmentDetails.incoterm.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estimated Departure
                  </label>
                  <input
                    type="datetime-local"
                    {...register('shipmentDetails.estimatedDeparture', { required: 'Departure date is required' })}
                    className={`input ${errors.shipmentDetails?.estimatedDeparture ? 'border-red-300' : ''}`}
                  />
                  {errors.shipmentDetails?.estimatedDeparture && (
                    <p className="mt-1 text-sm text-red-600">{errors.shipmentDetails.estimatedDeparture.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estimated Arrival
                  </label>
                  <input
                    type="datetime-local"
                    {...register('shipmentDetails.estimatedArrival', { required: 'Arrival date is required' })}
                    className={`input ${errors.shipmentDetails?.estimatedArrival ? 'border-red-300' : ''}`}
                  />
                  {errors.shipmentDetails?.estimatedArrival && (
                    <p className="mt-1 text-sm text-red-600">{errors.shipmentDetails.estimatedArrival.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Total Weight
                  </label>
                  <div className="flex">
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      {...register('shipmentDetails.totalWeight', { required: 'Weight is required' })}
                      className={`input rounded-r-none ${errors.shipmentDetails?.totalWeight ? 'border-red-300' : ''}`}
                      placeholder="0.00"
                    />
                    <select
                      {...register('shipmentDetails.weightUnit')}
                      className="input rounded-l-none border-l-0 bg-gray-50"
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
                      step="0.01"
                      min="0"
                      {...register('shipmentDetails.totalVolume')}
                      className="input rounded-r-none"
                      placeholder="0.00"
                    />
                    <select
                      {...register('shipmentDetails.volumeUnit')}
                      className="input rounded-l-none border-l-0 bg-gray-50"
                    >
                      <option value="cbm">CBM</option>
                      <option value="cft">CFT</option>
                    </select>
                  </div>
                </div>
              </div>
              
              {/* Container/Pallet Information (conditional based on mode) */}
              {selectedMode === 'Ocean' && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="text-md font-medium text-gray-900 mb-4">Container Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Container Type
                      </label>
                      <select
                        {...register('shipmentDetails.containerType')}
                        className="input"
                      >
                        <option value="">Select container type...</option>
                        <option value="20ft Standard">20ft Standard</option>
                        <option value="40ft Standard">40ft Standard</option>
                        <option value="40ft High Cube">40ft High Cube</option>
                        <option value="45ft High Cube">45ft High Cube</option>
                        <option value="Reefer">Reefer</option>
                        <option value="Open Top">Open Top</option>
                        <option value="Flat Rack">Flat Rack</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Container Count
                      </label>
                      <input
                        type="number"
                        min="0"
                        {...register('shipmentDetails.containerCount', { valueAsNumber: true })}
                        className="input"
                        placeholder="0"
                      />
                    </div>
                  </div>
                </div>
              )}
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-md font-medium text-gray-900 mb-4">Pallet Information</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Pallet Count
                  </label>
                  <input
                    type="number"
                    min="0"
                    {...register('shipmentDetails.palletCount', { valueAsNumber: true })}
                    className="input max-w-xs"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-between">
              <button
                type="button"
                onClick={goToPreviousStep}
                className="btn-secondary"
              >
                Previous Step
              </button>
              <button
                type="button"
                onClick={goToNextStep}
                className="btn-primary"
              >
                Next Step
              </button>
            </div>
          </div>
        );
      
      case 3:
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium text-gray-900">Shipment Items</h2>
                
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={getAiSuggestions}
                    disabled={isGeneratingSuggestions || !items.some(item => item.description)}
                    className="btn-secondary text-sm"
                  >
                    {isGeneratingSuggestions ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 mr-1" />
                        Get HS Code Suggestions
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={addItem}
                    className="btn-primary text-sm"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Item
                  </button>
                </div>
              </div>
              
              {/* AI Suggestions */}
              {showAiSuggestions && aiSuggestions && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mb-6 bg-blue-50 p-4 rounded-lg border-l-4 border-primary-500"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-md font-medium text-gray-900 flex items-center">
                      <Zap className="w-5 h-5 mr-2 text-primary-600" />
                      AI HS Code Suggestions
                    </h3>
                  </div>
                  
                  <div className="space-y-4">
                    {aiSuggestions.map((suggestion, index) => (
                      <div key={index} className="bg-white p-3 rounded-lg border border-blue-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-900">{suggestion.description}</span>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            suggestion.confidence >= 90 ? 'bg-green-100 text-green-800' :
                            suggestion.confidence >= 70 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {suggestion.confidence}% confidence
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-600">Suggested HS Code:</p>
                            <p className="text-sm font-medium text-gray-900">{suggestion.suggestedHsCode}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => applyHsCodeSuggestion(index, suggestion.suggestedHsCode)}
                            className="btn-primary text-xs py-1"
                          >
                            Apply
                          </button>
                        </div>
                        
                        {suggestion.alternativeCodes.length > 0 && (
                          <div className="mt-2 pt-2 border-t border-gray-200">
                            <p className="text-xs text-gray-600 mb-1">Alternative codes:</p>
                            <div className="flex flex-wrap gap-2">
                              {suggestion.alternativeCodes.map((alt, altIndex) => (
                                <button
                                  key={altIndex}
                                  type="button"
                                  onClick={() => applyHsCodeSuggestion(index, alt.code)}
                                  className="inline-flex items-center px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded text-xs"
                                >
                                  {alt.code} ({alt.confidence}%)
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-3 text-sm text-blue-700">
                    <Info className="w-4 h-4 inline mr-1" />
                    HS codes are used by customs authorities to classify and track traded products.
                  </div>
                </motion.div>
              )}
              
              {/* Items List */}
              <div className="space-y-6">
                {items.map((item, index) => (
                  <div 
                    key={index}
                    className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-md font-medium text-gray-900">Item {index + 1}</h3>
                      
                      {items.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeItem(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Description
                        </label>
                        <input
                          type="text"
                          {...register(`items.${index}.description`, { required: 'Description is required' })}
                          className={`input ${errors.items?.[index]?.description ? 'border-red-300' : ''}`}
                          placeholder="Item description"
                        />
                        {errors.items?.[index]?.description && (
                          <p className="mt-1 text-sm text-red-600">{errors.items[index].description.message}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Quantity
                        </label>
                        <div className="flex">
                          <input
                            type="number"
                            min="1"
                            {...register(`items.${index}.quantity`, { 
                              required: 'Quantity is required',
                              min: { value: 1, message: 'Quantity must be at least 1' },
                              valueAsNumber: true,
                              onChange: (e) => handleItemValueChange(index, 'quantity', e.target.value)
                            })}
                            className={`input rounded-r-none ${errors.items?.[index]?.quantity ? 'border-red-300' : ''}`}
                            placeholder="0"
                          />
                          <select
                            {...register(`items.${index}.unitOfMeasure`)}
                            className="input rounded-l-none border-l-0 bg-gray-50"
                          >
                            <option value="units">Units</option>
                            <option value="kg">kg</option>
                            <option value="boxes">Boxes</option>
                            <option value="pallets">Pallets</option>
                          </select>
                        </div>
                        {errors.items?.[index]?.quantity && (
                          <p className="mt-1 text-sm text-red-600">{errors.items[index].quantity.message}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Unit Value (USD)
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500 sm:text-sm">$</span>
                          </span>
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            {...register(`items.${index}.unitValue`, { 
                              required: 'Unit value is required',
                              min: { value: 0, message: 'Unit value must be at least 0' },
                              valueAsNumber: true,
                              onChange: (e) => handleItemValueChange(index, 'unitValue', e.target.value)
                            })}
                            className={`input pl-7 ${errors.items?.[index]?.unitValue ? 'border-red-300' : ''}`}
                            placeholder="0.00"
                          />
                        </div>
                        {errors.items?.[index]?.unitValue && (
                          <p className="mt-1 text-sm text-red-600">{errors.items[index].unitValue.message}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Total Value (USD)
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500 sm:text-sm">$</span>
                          </span>
                          <input
                            type="number"
                            step="0.01"
                            readOnly
                            value={item.totalValue || 0}
                            className="input pl-7 bg-gray-50"
                            placeholder="0.00"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          HS Code
                        </label>
                        <input
                          type="text"
                          {...register(`items.${index}.hsCode`)}
                          className="input"
                          placeholder="e.g., 8471.30.0100"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Country of Origin
                        </label>
                        <select
                          {...register(`items.${index}.countryOfOrigin`, { required: 'Country of origin is required' })}
                          className={`input ${errors.items?.[index]?.countryOfOrigin ? 'border-red-300' : ''}`}
                        >
                          <option value="">Select a country...</option>
                          {countries.map(country => (
                            <option key={country.code} value={country.name}>
                              {country.name}
                            </option>
                          ))}
                        </select>
                        {errors.items?.[index]?.countryOfOrigin && (
                          <p className="mt-1 text-sm text-red-600">{errors.items[index].countryOfOrigin.message}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Weight
                        </label>
                        <div className="flex">
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            {...register(`items.${index}.weight`, { 
                              required: 'Weight is required',
                              min: { value: 0, message: 'Weight must be at least 0' },
                              valueAsNumber: true
                            })}
                            className={`input rounded-r-none ${errors.items?.[index]?.weight ? 'border-red-300' : ''}`}
                            placeholder="0.00"
                          />
                          <select
                            {...register(`items.${index}.weightUnit`)}
                            className="input rounded-l-none border-l-0 bg-gray-50"
                          >
                            <option value="kg">kg</option>
                            <option value="lb">lb</option>
                          </select>
                        </div>
                        {errors.items?.[index]?.weight && (
                          <p className="mt-1 text-sm text-red-600">{errors.items[index].weight.message}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Dimensions
                        </label>
                        <input
                          type="text"
                          {...register(`items.${index}.dimensions`)}
                          className="input"
                          placeholder="e.g., 100x50x30 cm"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={addItem}
                  className="btn-secondary"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Another Item
                </button>
              </div>
            </div>
            
            <div className="flex justify-between">
              <button
                type="button"
                onClick={goToPreviousStep}
                className="btn-secondary"
              >
                Previous Step
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Create Shipment
                  </>
                )}
              </button>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center text-primary-600 hover:text-primary-800"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            <span>Back</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mt-2">Create New Shipment</h1>
          <p className="mt-1 text-gray-600">
            Enter shipment details to create a new shipment record
          </p>
        </div>
      </div>
      
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {/* Step 1 */}
          <div className="flex items-center flex-1">
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-2 ${
              currentStep >= 1 
                ? 'bg-primary-600 border-primary-600' 
                : 'bg-white border-gray-300'
            }`}>
              {currentStep > 1 ? (
                <CheckCircle className="w-6 h-6 text-white" />
              ) : (
                <Building className={`w-5 h-5 ${currentStep >= 1 ? 'text-white' : 'text-gray-400'}`} />
              )}
            </div>
            <div className="ml-3 min-w-0 flex-1">
              <p className={`text-sm font-medium ${
                currentStep >= 1 ? 'text-gray-900' : 'text-gray-500'
              }`}>
                Supplier & Locations
              </p>
            </div>
          </div>

          {/* Connector Line 1 */}
          <div className="flex-1 px-4">
            <div className="h-0.5 bg-gray-200 relative">
              <div 
                className={`h-0.5 bg-primary-600 transition-all duration-500 ${
                  currentStep > 1 ? 'w-full' : 'w-0'
                }`}
              ></div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-center flex-1">
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-2 ${
              currentStep >= 2 
                ? 'bg-primary-600 border-primary-600' 
                : 'bg-white border-gray-300'
            }`}>
              {currentStep > 2 ? (
                <CheckCircle className="w-6 h-6 text-white" />
              ) : (
                <Truck className={`w-5 h-5 ${currentStep >= 2 ? 'text-white' : 'text-gray-400'}`} />
              )}
            </div>
            <div className="ml-3 min-w-0 flex-1">
              <p className={`text-sm font-medium ${
                currentStep >= 2 ? 'text-gray-900' : 'text-gray-500'
              }`}>
                Shipment Details
              </p>
            </div>
          </div>

          {/* Connector Line 2 */}
          <div className="flex-1 px-4">
            <div className="h-0.5 bg-gray-200 relative">
              <div 
                className={`h-0.5 bg-primary-600 transition-all duration-500 ${
                  currentStep > 2 ? 'w-full' : 'w-0'
                }`}
              ></div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-center flex-1">
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-2 ${
              currentStep >= 3 
                ? 'bg-primary-600 border-primary-600' 
                : 'bg-white border-gray-300'
            }`}>
              <Package className={`w-5 h-5 ${currentStep >= 3 ? 'text-white' : 'text-gray-400'}`} />
            </div>
            <div className="ml-3 min-w-0 flex-1">
              <p className={`text-sm font-medium ${
                currentStep >= 3 ? 'text-gray-900' : 'text-gray-500'
              }`}>
                Items & Completion
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)}>
        {renderStepContent()}
      </form>
    </div>
  );
}

export default ShipmentCreation;