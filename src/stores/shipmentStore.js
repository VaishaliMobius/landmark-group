import { create } from 'zustand';
import { format, addDays } from 'date-fns';

// Mock data for shipments
const mockShipments = [
  {
    id: 'SHP-2024-001',
    referenceNumber: 'REF-001-2024',
    supplier: {
      id: 'SUP-001',
      name: 'TechSupply Inc.',
      location: 'San Francisco, CA',
      contactEmail: 'contact@techsupply.com',
      contactPhone: '+1 (555) 123-4567'
    },
    origin: {
      country: 'United States',
      city: 'San Francisco',
      port: 'Port of Oakland',
      address: '123 Tech Blvd, San Francisco, CA 94105'
    },
    destination: {
      country: 'United States',
      city: 'Chicago',
      port: 'Chicago O\'Hare International Airport',
      address: '456 Distribution Way, Chicago, IL 60666'
    },
    shipmentDetails: {
      mode: 'Air',
      carrier: 'Global Air Express',
      estimatedDeparture: '2024-06-15T08:00:00Z',
      estimatedArrival: '2024-06-16T14:00:00Z',
      status: 'Scheduled',
      incoterm: 'FCA',
      totalWeight: 450,
      weightUnit: 'kg',
      totalVolume: 3.2,
      volumeUnit: 'cbm',
      containerType: 'N/A',
      containerCount: 0,
      palletCount: 5
    },
    items: [
      {
        id: 'ITEM-001',
        description: 'Laptop Workstations',
        quantity: 50,
        unitOfMeasure: 'units',
        unitValue: 1899.99,
        totalValue: 94999.50,
        hsCode: '8471.30.0100',
        countryOfOrigin: 'China',
        weight: 350,
        weightUnit: 'kg',
        dimensions: '60x40x40 cm'
      },
      {
        id: 'ITEM-002',
        description: 'Monitors - 27" 4K',
        quantity: 100,
        unitOfMeasure: 'units',
        unitValue: 299.99,
        totalValue: 29999.00,
        hsCode: '8528.52.0000',
        countryOfOrigin: 'Vietnam',
        weight: 100,
        weightUnit: 'kg',
        dimensions: '70x50x20 cm'
      }
    ],
    documents: [
      {
        id: 'DOC-001',
        type: 'Commercial Invoice',
        number: 'INV-2024-1234',
        issueDate: '2024-06-10T10:00:00Z',
        status: 'Verified',
        url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        aiVerified: true,
        aiNotes: 'All items and values match purchase order. HS codes validated.'
      },
      {
        id: 'DOC-002',
        type: 'Packing List',
        number: 'PL-2024-1234',
        issueDate: '2024-06-10T10:30:00Z',
        status: 'Pending Review',
        url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        aiVerified: false,
        aiNotes: 'Item count discrepancy detected. Please verify quantities.'
      }
    ],
    customs: {
      brokerName: 'Landmark Customs Brokers',
      brokerReference: 'LCB-2024-5678',
      entryType: 'Formal',
      entryNumber: '',
      filingStatus: 'Not Filed',
      dutyAmount: 0,
      taxAmount: 0,
      otherFees: 0,
      totalCustomsAmount: 0
    },
    compliance: {
      status: 'Pending Review',
      requiredDocuments: ['Commercial Invoice', 'Packing List', 'Certificate of Origin'],
      missingDocuments: ['Certificate of Origin'],
      restrictedItems: false,
      licensesRequired: false,
      aiRiskScore: 15,
      aiRiskLevel: 'Low',
      aiRiskNotes: 'Standard electronics shipment with established supplier. Low compliance risk.'
    },
    exceptions: [],
    timeline: [
      {
        id: 'EVENT-001',
        timestamp: '2024-06-10T10:00:00Z',
        event: 'Shipment Created',
        location: 'San Francisco, CA',
        notes: 'Shipment record created in system',
        status: 'Completed'
      },
      {
        id: 'EVENT-002',
        timestamp: '2024-06-10T14:30:00Z',
        event: 'Documents Uploaded',
        location: 'San Francisco, CA',
        notes: 'Commercial Invoice and Packing List uploaded',
        status: 'Completed'
      }
    ],
    createdAt: '2024-06-10T10:00:00Z',
    createdBy: 'Sarah Wilson',
    updatedAt: '2024-06-10T14:30:00Z',
    updatedBy: 'Sarah Wilson'
  },
  {
    id: 'SHP-2024-002',
    referenceNumber: 'REF-002-2024',
    supplier: {
      id: 'SUP-002',
      name: 'Global Electronics',
      location: 'Shenzhen, China',
      contactEmail: 'logistics@globalelectronics.com',
      contactPhone: '+86 755 1234 5678'
    },
    origin: {
      country: 'China',
      city: 'Shenzhen',
      port: 'Port of Shenzhen',
      address: '789 Manufacturing Zone, Shenzhen, Guangdong, China'
    },
    destination: {
      country: 'United States',
      city: 'Los Angeles',
      port: 'Port of Los Angeles',
      address: '987 Distribution Center Rd, Los Angeles, CA 90012'
    },
    shipmentDetails: {
      mode: 'Ocean',
      carrier: 'Pacific Shipping Lines',
      estimatedDeparture: '2024-06-20T00:00:00Z',
      estimatedArrival: '2024-07-15T00:00:00Z',
      status: 'Documents Pending',
      incoterm: 'FOB',
      totalWeight: 5200,
      weightUnit: 'kg',
      totalVolume: 28,
      volumeUnit: 'cbm',
      containerType: '40ft High Cube',
      containerCount: 1,
      palletCount: 24
    },
    items: [
      {
        id: 'ITEM-003',
        description: 'Smartphone Model X',
        quantity: 2000,
        unitOfMeasure: 'units',
        unitValue: 399.99,
        totalValue: 799980.00,
        hsCode: '8517.12.0000',
        countryOfOrigin: 'China',
        weight: 1000,
        weightUnit: 'kg',
        dimensions: '15x8x5 cm'
      },
      {
        id: 'ITEM-004',
        description: 'Wireless Earbuds',
        quantity: 5000,
        unitOfMeasure: 'units',
        unitValue: 59.99,
        totalValue: 299950.00,
        hsCode: '8518.30.2000',
        countryOfOrigin: 'China',
        weight: 500,
        weightUnit: 'kg',
        dimensions: '5x5x3 cm'
      },
      {
        id: 'ITEM-005',
        description: 'Tablet Computers',
        quantity: 1000,
        unitOfMeasure: 'units',
        unitValue: 249.99,
        totalValue: 249990.00,
        hsCode: '8471.30.0100',
        countryOfOrigin: 'China',
        weight: 1200,
        weightUnit: 'kg',
        dimensions: '25x18x5 cm'
      },
      {
        id: 'ITEM-006',
        description: 'Smart Watches',
        quantity: 3000,
        unitOfMeasure: 'units',
        unitValue: 129.99,
        totalValue: 389970.00,
        hsCode: '9102.12.8000',
        countryOfOrigin: 'China',
        weight: 600,
        weightUnit: 'kg',
        dimensions: '10x8x5 cm'
      }
    ],
    documents: [],
    customs: {
      brokerName: 'West Coast Customs Brokers',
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
      requiredDocuments: ['Commercial Invoice', 'Packing List', 'Bill of Lading', 'Certificate of Origin', 'Importer Security Filing'],
      missingDocuments: ['Commercial Invoice', 'Packing List', 'Bill of Lading', 'Certificate of Origin', 'Importer Security Filing'],
      restrictedItems: false,
      licensesRequired: false,
      aiRiskScore: 35,
      aiRiskLevel: 'Medium',
      aiRiskNotes: 'High-value electronics shipment from China. Ensure all documentation is complete and accurate to avoid customs delays.'
    },
    exceptions: [],
    timeline: [
      {
        id: 'EVENT-003',
        timestamp: '2024-06-12T09:00:00Z',
        event: 'Shipment Created',
        location: 'Los Angeles, CA',
        notes: 'Shipment record created in system',
        status: 'Completed'
      }
    ],
    createdAt: '2024-06-12T09:00:00Z',
    createdBy: 'Mike Chen',
    updatedAt: '2024-06-12T09:00:00Z',
    updatedBy: 'Mike Chen'
  },
  {
    id: 'SHP-2024-003',
    referenceNumber: 'REF-003-2024',
    supplier: {
      id: 'SUP-003',
      name: 'Office Plus',
      location: 'Chicago, IL',
      contactEmail: 'orders@officeplus.com',
      contactPhone: '+1 (555) 987-6543'
    },
    origin: {
      country: 'United States',
      city: 'Chicago',
      port: 'Chicago Distribution Center',
      address: '456 Warehouse Ave, Chicago, IL 60607'
    },
    destination: {
      country: 'United States',
      city: 'New York',
      port: 'New York Distribution Center',
      address: '789 Business Blvd, New York, NY 10001'
    },
    shipmentDetails: {
      mode: 'Ground',
      carrier: 'National Trucking Co.',
      estimatedDeparture: '2024-06-18T08:00:00Z',
      estimatedArrival: '2024-06-20T16:00:00Z',
      status: 'Ready for Pickup',
      incoterm: 'DAP',
      totalWeight: 1200,
      weightUnit: 'kg',
      totalVolume: 8,
      volumeUnit: 'cbm',
      containerType: 'N/A',
      containerCount: 0,
      palletCount: 12
    },
    items: [
      {
        id: 'ITEM-007',
        description: 'Office Desks',
        quantity: 20,
        unitOfMeasure: 'units',
        unitValue: 349.99,
        totalValue: 6999.80,
        hsCode: '9403.30.8000',
        countryOfOrigin: 'United States',
        weight: 600,
        weightUnit: 'kg',
        dimensions: '160x80x75 cm'
      },
      {
        id: 'ITEM-008',
        description: 'Office Chairs',
        quantity: 40,
        unitOfMeasure: 'units',
        unitValue: 199.99,
        totalValue: 7999.60,
        hsCode: '9401.30.8000',
        countryOfOrigin: 'United States',
        weight: 400,
        weightUnit: 'kg',
        dimensions: '60x60x100 cm'
      },
      {
        id: 'ITEM-009',
        description: 'Filing Cabinets',
        quantity: 15,
        unitOfMeasure: 'units',
        unitValue: 129.99,
        totalValue: 1949.85,
        hsCode: '9403.10.0040',
        countryOfOrigin: 'United States',
        weight: 200,
        weightUnit: 'kg',
        dimensions: '50x60x130 cm'
      }
    ],
    documents: [
      {
        id: 'DOC-003',
        type: 'Commercial Invoice',
        number: 'INV-2024-5678',
        issueDate: '2024-06-15T14:00:00Z',
        status: 'Verified',
        url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        aiVerified: true,
        aiNotes: 'All items and values verified. Domestic shipment with correct tax information.'
      },
      {
        id: 'DOC-004',
        type: 'Packing List',
        number: 'PL-2024-5678',
        issueDate: '2024-06-15T14:30:00Z',
        status: 'Verified',
        url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        aiVerified: true,
        aiNotes: 'Packing list matches commercial invoice. All items accounted for.'
      },
      {
        id: 'DOC-005',
        type: 'Bill of Lading',
        number: 'BOL-2024-9012',
        issueDate: '2024-06-15T15:00:00Z',
        status: 'Verified',
        url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        aiVerified: true,
        aiNotes: 'Bill of lading information matches shipment details.'
      }
    ],
    customs: {
      brokerName: 'N/A',
      brokerReference: 'N/A',
      entryType: 'N/A',
      entryNumber: 'N/A',
      filingStatus: 'N/A',
      dutyAmount: 0,
      taxAmount: 0,
      otherFees: 0,
      totalCustomsAmount: 0
    },
    compliance: {
      status: 'Compliant',
      requiredDocuments: ['Commercial Invoice', 'Packing List', 'Bill of Lading'],
      missingDocuments: [],
      restrictedItems: false,
      licensesRequired: false,
      aiRiskScore: 5,
      aiRiskLevel: 'Very Low',
      aiRiskNotes: 'Domestic shipment with all required documentation. No compliance concerns.'
    },
    exceptions: [],
    timeline: [
      {
        id: 'EVENT-004',
        timestamp: '2024-06-15T10:00:00Z',
        event: 'Shipment Created',
        location: 'Chicago, IL',
        notes: 'Shipment record created in system',
        status: 'Completed'
      },
      {
        id: 'EVENT-005',
        timestamp: '2024-06-15T15:30:00Z',
        event: 'Documents Uploaded',
        location: 'Chicago, IL',
        notes: 'All required documents uploaded and verified',
        status: 'Completed'
      },
      {
        id: 'EVENT-006',
        timestamp: '2024-06-16T09:00:00Z',
        event: 'Ready for Pickup',
        location: 'Chicago, IL',
        notes: 'Shipment prepared and ready for carrier pickup',
        status: 'Completed'
      }
    ],
    createdAt: '2024-06-15T10:00:00Z',
    createdBy: 'Lisa Wang',
    updatedAt: '2024-06-16T09:00:00Z',
    updatedBy: 'Lisa Wang'
  }
];

// Mock data for document types
const documentTypes = [
  { id: 'commercial-invoice', name: 'Commercial Invoice', required: true },
  { id: 'packing-list', name: 'Packing List', required: true },
  { id: 'bill-of-lading', name: 'Bill of Lading', required: true },
  { id: 'certificate-of-origin', name: 'Certificate of Origin', required: false },
  { id: 'dangerous-goods-declaration', name: 'Dangerous Goods Declaration', required: false },
  { id: 'inspection-certificate', name: 'Inspection Certificate', required: false },
  { id: 'insurance-certificate', name: 'Insurance Certificate', required: false },
  { id: 'phytosanitary-certificate', name: 'Phytosanitary Certificate', required: false },
  { id: 'fumigation-certificate', name: 'Fumigation Certificate', required: false },
  { id: 'importer-security-filing', name: 'Importer Security Filing', required: false }
];

// Mock data for countries
const countries = [
  { code: 'US', name: 'United States' },
  { code: 'CN', name: 'China' },
  { code: 'VN', name: 'Vietnam' },
  { code: 'MX', name: 'Mexico' },
  { code: 'CA', name: 'Canada' },
  { code: 'DE', name: 'Germany' },
  { code: 'JP', name: 'Japan' },
  { code: 'KR', name: 'South Korea' },
  { code: 'IN', name: 'India' },
  { code: 'GB', name: 'United Kingdom' }
];

// Mock data for suppliers
const suppliers = [
  { id: 'SUP-001', name: 'TechSupply Inc.', location: 'San Francisco, CA', contactEmail: 'contact@techsupply.com', contactPhone: '+1 (555) 123-4567' },
  { id: 'SUP-002', name: 'Global Electronics', location: 'Shenzhen, China', contactEmail: 'logistics@globalelectronics.com', contactPhone: '+86 755 1234 5678' },
  { id: 'SUP-003', name: 'Office Plus', location: 'Chicago, IL', contactEmail: 'orders@officeplus.com', contactPhone: '+1 (555) 987-6543' },
  { id: 'SUP-004', name: 'Industrial Supply Co.', location: 'Houston, TX', contactEmail: 'orders@industrialsupply.com', contactPhone: '+1 (555) 369-2580' },
  { id: 'SUP-005', name: 'Premium Furniture Solutions', location: 'Los Angeles, CA', contactEmail: 'sales@premiumfurniture.com', contactPhone: '+1 (555) 741-8520' }
];

// Mock data for shipping modes
const shippingModes = [
  { id: 'air', name: 'Air' },
  { id: 'ocean', name: 'Ocean' },
  { id: 'ground', name: 'Ground' },
  { id: 'rail', name: 'Rail' },
  { id: 'multimodal', name: 'Multimodal' }
];

// Mock data for incoterms
const incoterms = [
  { code: 'EXW', name: 'Ex Works' },
  { code: 'FCA', name: 'Free Carrier' },
  { code: 'FAS', name: 'Free Alongside Ship' },
  { code: 'FOB', name: 'Free On Board' },
  { code: 'CFR', name: 'Cost and Freight' },
  { code: 'CIF', name: 'Cost, Insurance and Freight' },
  { code: 'CPT', name: 'Carriage Paid To' },
  { code: 'CIP', name: 'Carriage and Insurance Paid To' },
  { code: 'DAP', name: 'Delivered at Place' },
  { code: 'DPU', name: 'Delivered at Place Unloaded' },
  { code: 'DDP', name: 'Delivered Duty Paid' }
];

// Create the shipment store
const useShipmentStore = create((set, get) => ({
  // State
  shipments: mockShipments,
  documentTypes: documentTypes,
  countries: countries,
  suppliers: suppliers,
  shippingModes: shippingModes,
  incoterms: incoterms,
  currentShipment: null,
  isLoading: false,
  error: null,
  
  // Getters
  getShipmentById: (id) => {
    return get().shipments.find(shipment => shipment.id === id) || null;
  },
  
  getDocumentsByShipmentId: (id) => {
    const shipment = get().getShipmentById(id);
    return shipment ? shipment.documents : [];
  },
  
  getExceptionsByShipmentId: (id) => {
    const shipment = get().getShipmentById(id);
    return shipment ? shipment.exceptions : [];
  },
  
  getTimelineByShipmentId: (id) => {
    const shipment = get().getShipmentById(id);
    return shipment ? shipment.timeline : [];
  },
  
  // Actions
  setCurrentShipment: (shipmentId) => {
    const shipment = get().getShipmentById(shipmentId);
    set({ currentShipment: shipment });
    return shipment;
  },
  
  createShipment: (shipmentData) => {
    set({ isLoading: true, error: null });
    
    try {
      // Generate a new shipment ID
      const newId = `SHP-2024-${String(get().shipments.length + 1).padStart(3, '0')}`;
      
      // Generate a reference number
      const newRefNumber = `REF-${String(get().shipments.length + 1).padStart(3, '0')}-2024`;
      
      // Create the new shipment object
      const newShipment = {
        id: newId,
        referenceNumber: newRefNumber,
        ...shipmentData,
        documents: [],
        exceptions: [],
        timeline: [
          {
            id: `EVENT-${Date.now()}`,
            timestamp: new Date().toISOString(),
            event: 'Shipment Created',
            location: shipmentData.origin?.city || 'N/A',
            notes: 'Shipment record created in system',
            status: 'Completed'
          }
        ],
        createdAt: new Date().toISOString(),
        createdBy: 'Current User', // This would come from auth context in a real app
        updatedAt: new Date().toISOString(),
        updatedBy: 'Current User'
      };
      
      // Add the new shipment to the state
      set(state => ({
        shipments: [newShipment, ...state.shipments],
        currentShipment: newShipment,
        isLoading: false
      }));
      
      return newShipment;
    } catch (error) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },
  
  updateShipment: (id, updates) => {
    set({ isLoading: true, error: null });
    
    try {
      // Update the shipment
      const updatedShipments = get().shipments.map(shipment => 
        shipment.id === id ? { 
          ...shipment, 
          ...updates, 
          updatedAt: new Date().toISOString(),
          updatedBy: 'Current User' // This would come from auth context in a real app
        } : shipment
      );
      
      // Update the current shipment if it's the one being updated
      const currentShipment = get().currentShipment;
      const updatedCurrentShipment = currentShipment && currentShipment.id === id ? 
        { ...currentShipment, ...updates, updatedAt: new Date().toISOString(), updatedBy: 'Current User' } : 
        currentShipment;
      
      set({ 
        shipments: updatedShipments, 
        currentShipment: updatedCurrentShipment,
        isLoading: false 
      });
      
      return updatedShipments.find(shipment => shipment.id === id);
    } catch (error) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },
  
  addDocumentToShipment: (shipmentId, documentData) => {
    set({ isLoading: true, error: null });
    
    try {
      // Generate a new document ID
      const newDocId = `DOC-${Date.now()}`;
      
      // Create the new document object
      const newDocument = {
        id: newDocId,
        ...documentData,
        status: 'Pending Review',
        aiVerified: false,
        aiNotes: 'Document uploaded and pending AI verification.'
      };
      
      // Add the document to the shipment
      const updatedShipments = get().shipments.map(shipment => {
        if (shipment.id === shipmentId) {
          // Add the document
          const updatedDocuments = [...shipment.documents, newDocument];
          
          // Add a timeline event
          const newEvent = {
            id: `EVENT-${Date.now()}`,
            timestamp: new Date().toISOString(),
            event: 'Document Uploaded',
            location: shipment.origin?.city || 'N/A',
            notes: `${documentData.type} uploaded`,
            status: 'Completed'
          };
          
          const updatedTimeline = [...shipment.timeline, newEvent];
          
          return { 
            ...shipment, 
            documents: updatedDocuments,
            timeline: updatedTimeline,
            updatedAt: new Date().toISOString(),
            updatedBy: 'Current User' // This would come from auth context in a real app
          };
        }
        return shipment;
      });
      
      // Update the current shipment if it's the one being updated
      const currentShipment = get().currentShipment;
      let updatedCurrentShipment = currentShipment;
      
      if (currentShipment && currentShipment.id === shipmentId) {
        const newEvent = {
          id: `EVENT-${Date.now()}`,
          timestamp: new Date().toISOString(),
          event: 'Document Uploaded',
          location: currentShipment.origin?.city || 'N/A',
          notes: `${documentData.type} uploaded`,
          status: 'Completed'
        };
        
        updatedCurrentShipment = { 
          ...currentShipment, 
          documents: [...currentShipment.documents, newDocument],
          timeline: [...currentShipment.timeline, newEvent],
          updatedAt: new Date().toISOString(),
          updatedBy: 'Current User'
        };
      }
      
      set({ 
        shipments: updatedShipments, 
        currentShipment: updatedCurrentShipment,
        isLoading: false 
      });
      
      // Simulate AI verification process
      setTimeout(() => {
        get().verifyDocumentWithAI(shipmentId, newDocId);
      }, 2000);
      
      return newDocument;
    } catch (error) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },
  
  verifyDocumentWithAI: (shipmentId, documentId) => {
    try {
      // Simulate AI verification
      const aiVerified = Math.random() > 0.2; // 80% chance of success
      
      // Generate AI notes based on verification result
      const aiNotes = aiVerified ? 
        'Document verified successfully. All information matches shipment details.' : 
        'Potential discrepancies detected. Please review document manually.';
      
      // Update the document
      const updatedShipments = get().shipments.map(shipment => {
        if (shipment.id === shipmentId) {
          const updatedDocuments = shipment.documents.map(doc => {
            if (doc.id === documentId) {
              return { 
                ...doc, 
                status: aiVerified ? 'Verified' : 'Needs Review',
                aiVerified,
                aiNotes
              };
            }
            return doc;
          });
          
          // Add a timeline event
          const newEvent = {
            id: `EVENT-${Date.now()}`,
            timestamp: new Date().toISOString(),
            event: aiVerified ? 'Document Verified' : 'Document Needs Review',
            location: 'System',
            notes: aiNotes,
            status: 'Completed'
          };
          
          const updatedTimeline = [...shipment.timeline, newEvent];
          
          // Check if this creates an exception
          let updatedExceptions = [...shipment.exceptions];
          
          if (!aiVerified) {
            const docType = shipment.documents.find(d => d.id === documentId)?.type || 'Document';
            
            // Add an exception
            const newException = {
              id: `EXC-${Date.now()}`,
              type: 'Document Discrepancy',
              status: 'Open',
              priority: 'Medium',
              description: `AI detected potential issues with ${docType}`,
              details: aiNotes,
              createdAt: new Date().toISOString(),
              assignedTo: null,
              resolution: null,
              resolvedAt: null
            };
            
            updatedExceptions.push(newException);
          }
          
          return { 
            ...shipment, 
            documents: updatedDocuments,
            timeline: updatedTimeline,
            exceptions: updatedExceptions,
            updatedAt: new Date().toISOString(),
            updatedBy: 'AI System'
          };
        }
        return shipment;
      });
      
      // Update the current shipment if it's the one being updated
      const currentShipment = get().currentShipment;
      let updatedCurrentShipment = currentShipment;
      
      if (currentShipment && currentShipment.id === shipmentId) {
        const updatedDocuments = currentShipment.documents.map(doc => {
          if (doc.id === documentId) {
            return { 
              ...doc, 
              status: aiVerified ? 'Verified' : 'Needs Review',
              aiVerified,
              aiNotes
            };
          }
          return doc;
        });
        
        // Add a timeline event
        const newEvent = {
          id: `EVENT-${Date.now()}`,
          timestamp: new Date().toISOString(),
          event: aiVerified ? 'Document Verified' : 'Document Needs Review',
          location: 'System',
          notes: aiNotes,
          status: 'Completed'
        };
        
        // Check if this creates an exception
        let updatedExceptions = [...currentShipment.exceptions];
        
        if (!aiVerified) {
          const docType = currentShipment.documents.find(d => d.id === documentId)?.type || 'Document';
          
          // Add an exception
          const newException = {
            id: `EXC-${Date.now()}`,
            type: 'Document Discrepancy',
            status: 'Open',
            priority: 'Medium',
            description: `AI detected potential issues with ${docType}`,
            details: aiNotes,
            createdAt: new Date().toISOString(),
            assignedTo: null,
            resolution: null,
            resolvedAt: null
          };
          
          updatedExceptions.push(newException);
        }
        
        updatedCurrentShipment = { 
          ...currentShipment, 
          documents: updatedDocuments,
          timeline: [...currentShipment.timeline, newEvent],
          exceptions: updatedExceptions,
          updatedAt: new Date().toISOString(),
          updatedBy: 'AI System'
        };
      }
      
      set({ 
        shipments: updatedShipments, 
        currentShipment: updatedCurrentShipment
      });
      
      // Update compliance status based on documents
      get().updateShipmentComplianceStatus(shipmentId);
      
      return aiVerified;
    } catch (error) {
      console.error('Error verifying document with AI:', error);
      return false;
    }
  },
  
  updateShipmentComplianceStatus: (shipmentId) => {
    try {
      const shipment = get().getShipmentById(shipmentId);
      if (!shipment) return;
      
      // Check if all required documents are present and verified
      const requiredDocs = shipment.compliance.requiredDocuments;
      const uploadedDocs = shipment.documents.map(doc => doc.type);
      const verifiedDocs = shipment.documents.filter(doc => doc.status === 'Verified').map(doc => doc.type);
      
      // Find missing documents
      const missingDocs = requiredDocs.filter(doc => !uploadedDocs.includes(doc));
      
      // Determine compliance status
      let complianceStatus = 'Compliant';
      
      if (missingDocs.length > 0) {
        complianceStatus = 'Documents Missing';
      } else if (requiredDocs.some(doc => !verifiedDocs.includes(doc))) {
        complianceStatus = 'Pending Verification';
      }
      
      // Update the shipment
      get().updateShipment(shipmentId, {
        compliance: {
          ...shipment.compliance,
          status: complianceStatus,
          missingDocuments: missingDocs
        }
      });
      
      return complianceStatus;
    } catch (error) {
      console.error('Error updating compliance status:', error);
      return null;
    }
  },
  
  addExceptionToShipment: (shipmentId, exceptionData) => {
    set({ isLoading: true, error: null });
    
    try {
      // Generate a new exception ID
      const newExcId = `EXC-${Date.now()}`;
      
      // Create the new exception object
      const newException = {
        id: newExcId,
        status: 'Open',
        createdAt: new Date().toISOString(),
        ...exceptionData
      };
      
      // Add the exception to the shipment
      const updatedShipments = get().shipments.map(shipment => {
        if (shipment.id === shipmentId) {
          // Add the exception
          const updatedExceptions = [...shipment.exceptions, newException];
          
          // Add a timeline event
          const newEvent = {
            id: `EVENT-${Date.now()}`,
            timestamp: new Date().toISOString(),
            event: 'Exception Created',
            location: 'System',
            notes: `New exception: ${exceptionData.description}`,
            status: 'Completed'
          };
          
          const updatedTimeline = [...shipment.timeline, newEvent];
          
          return { 
            ...shipment, 
            exceptions: updatedExceptions,
            timeline: updatedTimeline,
            updatedAt: new Date().toISOString(),
            updatedBy: 'Current User' // This would come from auth context in a real app
          };
        }
        return shipment;
      });
      
      // Update the current shipment if it's the one being updated
      const currentShipment = get().currentShipment;
      let updatedCurrentShipment = currentShipment;
      
      if (currentShipment && currentShipment.id === shipmentId) {
        const newEvent = {
          id: `EVENT-${Date.now()}`,
          timestamp: new Date().toISOString(),
          event: 'Exception Created',
          location: 'System',
          notes: `New exception: ${exceptionData.description}`,
          status: 'Completed'
        };
        
        updatedCurrentShipment = { 
          ...currentShipment, 
          exceptions: [...currentShipment.exceptions, newException],
          timeline: [...currentShipment.timeline, newEvent],
          updatedAt: new Date().toISOString(),
          updatedBy: 'Current User'
        };
      }
      
      set({ 
        shipments: updatedShipments, 
        currentShipment: updatedCurrentShipment,
        isLoading: false 
      });
      
      return newException;
    } catch (error) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },
  
  resolveException: (shipmentId, exceptionId, resolution) => {
    set({ isLoading: true, error: null });
    
    try {
      // Update the exception
      const updatedShipments = get().shipments.map(shipment => {
        if (shipment.id === shipmentId) {
          const updatedExceptions = shipment.exceptions.map(exception => {
            if (exception.id === exceptionId) {
              return { 
                ...exception, 
                status: 'Resolved',
                resolution,
                resolvedAt: new Date().toISOString()
              };
            }
            return exception;
          });
          
          // Add a timeline event
          const newEvent = {
            id: `EVENT-${Date.now()}`,
            timestamp: new Date().toISOString(),
            event: 'Exception Resolved',
            location: 'System',
            notes: `Exception resolved: ${resolution}`,
            status: 'Completed'
          };
          
          const updatedTimeline = [...shipment.timeline, newEvent];
          
          return { 
            ...shipment, 
            exceptions: updatedExceptions,
            timeline: updatedTimeline,
            updatedAt: new Date().toISOString(),
            updatedBy: 'Current User' // This would come from auth context in a real app
          };
        }
        return shipment;
      });
      
      // Update the current shipment if it's the one being updated
      const currentShipment = get().currentShipment;
      let updatedCurrentShipment = currentShipment;
      
      if (currentShipment && currentShipment.id === shipmentId) {
        const updatedExceptions = currentShipment.exceptions.map(exception => {
          if (exception.id === exceptionId) {
            return { 
              ...exception, 
              status: 'Resolved',
              resolution,
              resolvedAt: new Date().toISOString()
            };
          }
          return exception;
        });
        
        const newEvent = {
          id: `EVENT-${Date.now()}`,
          timestamp: new Date().toISOString(),
          event: 'Exception Resolved',
          location: 'System',
          notes: `Exception resolved: ${resolution}`,
          status: 'Completed'
        };
        
        updatedCurrentShipment = { 
          ...currentShipment, 
          exceptions: updatedExceptions,
          timeline: [...currentShipment.timeline, newEvent],
          updatedAt: new Date().toISOString(),
          updatedBy: 'Current User'
        };
      }
      
      set({ 
        shipments: updatedShipments, 
        currentShipment: updatedCurrentShipment,
        isLoading: false 
      });
      
      return true;
    } catch (error) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },
  
  addTimelineEvent: (shipmentId, eventData) => {
    set({ isLoading: true, error: null });
    
    try {
      // Generate a new event ID
      const newEventId = `EVENT-${Date.now()}`;
      
      // Create the new event object
      const newEvent = {
        id: newEventId,
        timestamp: new Date().toISOString(),
        status: 'Completed',
        ...eventData
      };
      
      // Add the event to the shipment
      const updatedShipments = get().shipments.map(shipment => {
        if (shipment.id === shipmentId) {
          const updatedTimeline = [...shipment.timeline, newEvent];
          
          return { 
            ...shipment, 
            timeline: updatedTimeline,
            updatedAt: new Date().toISOString(),
            updatedBy: 'Current User' // This would come from auth context in a real app
          };
        }
        return shipment;
      });
      
      // Update the current shipment if it's the one being updated
      const currentShipment = get().currentShipment;
      let updatedCurrentShipment = currentShipment;
      
      if (currentShipment && currentShipment.id === shipmentId) {
        updatedCurrentShipment = { 
          ...currentShipment, 
          timeline: [...currentShipment.timeline, newEvent],
          updatedAt: new Date().toISOString(),
          updatedBy: 'Current User'
        };
      }
      
      set({ 
        shipments: updatedShipments, 
        currentShipment: updatedCurrentShipment,
        isLoading: false 
      });
      
      return newEvent;
    } catch (error) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },
  
  // Analytics and Dashboard Data
  getShipmentAnalytics: () => {
    const shipments = get().shipments;
    
    // Calculate total shipments
    const totalShipments = shipments.length;
    
    // Calculate shipments by status
    const shipmentsByStatus = shipments.reduce((acc, shipment) => {
      const status = shipment.shipmentDetails.status;
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});
    
    // Calculate shipments by mode
    const shipmentsByMode = shipments.reduce((acc, shipment) => {
      const mode = shipment.shipmentDetails.mode;
      acc[mode] = (acc[mode] || 0) + 1;
      return acc;
    }, {});
    
    // Calculate total value
    const totalValue = shipments.reduce((acc, shipment) => {
      return acc + shipment.items.reduce((itemAcc, item) => itemAcc + item.totalValue, 0);
    }, 0);
    
    // Calculate exceptions
    const totalExceptions = shipments.reduce((acc, shipment) => {
      return acc + shipment.exceptions.length;
    }, 0);
    
    const openExceptions = shipments.reduce((acc, shipment) => {
      return acc + shipment.exceptions.filter(exception => exception.status === 'Open').length;
    }, 0);
    
    // Calculate document compliance
    const compliantShipments = shipments.filter(shipment => 
      shipment.compliance.status === 'Compliant'
    ).length;
    
    const complianceRate = totalShipments > 0 ? (compliantShipments / totalShipments) * 100 : 0;
    
    return {
      totalShipments,
      shipmentsByStatus,
      shipmentsByMode,
      totalValue,
      totalExceptions,
      openExceptions,
      complianceRate
    };
  },
  
  getShipmentPerformanceData: () => {
    const shipments = get().shipments;
    
    // Generate data for the last 6 months
    const today = new Date();
    const data = [];
    
    for (let i = 5; i >= 0; i--) {
      const month = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const monthName = format(month, 'MMM');
      
      // Simulate shipment counts
      const totalShipments = 10 + Math.floor(Math.random() * 20); // 10-30 shipments
      const delayedShipments = Math.floor(totalShipments * (Math.random() * 0.2)); // 0-20% delayed
      const documentIssues = Math.floor(totalShipments * (Math.random() * 0.15)); // 0-15% with doc issues
      const customsHolds = Math.floor(totalShipments * (Math.random() * 0.1)); // 0-10% with customs holds
      
      data.push({
        month: monthName,
        totalShipments,
        delayedShipments,
        documentIssues,
        customsHolds,
        onTimePercentage: ((totalShipments - delayedShipments) / totalShipments) * 100
      });
    }
    
    return data;
  },
  
  getExceptionHeatmapData: () => {
    // Generate exception data by supplier and category
    const suppliers = ['TechSupply Inc.', 'Global Electronics', 'Office Plus', 'Industrial Supply Co.', 'Premium Furniture Solutions'];
    const categories = ['Document Discrepancy', 'Customs Hold', 'Shipping Delay', 'Quantity Variance', 'Quality Issue'];
    
    const data = [];
    
    suppliers.forEach(supplier => {
      categories.forEach(category => {
        // Random count between 0 and 10
        const count = Math.floor(Math.random() * 11);
        
        data.push({
          supplier,
          category,
          count
        });
      });
    });
    
    return data;
  },
  
  getPredictiveAnalyticsData: () => {
    // Generate predictive data for the next 6 months
    const today = new Date();
    const data = [];
    
    for (let i = 0; i < 6; i++) {
      const month = new Date(today.getFullYear(), today.getMonth() + i, 1);
      const monthName = format(month, 'MMM');
      
      // Simulate predicted values with some randomness
      const predictedShipments = 15 + Math.floor(Math.random() * 10); // 15-25 shipments
      const predictedDelays = Math.floor(predictedShipments * (0.05 + Math.random() * 0.1)); // 5-15% delayed
      const predictedCosts = 50000 + Math.floor(Math.random() * 20000); // $50k-$70k
      
      data.push({
        month: monthName,
        predictedShipments,
        predictedDelays,
        predictedCosts,
        confidenceScore: 70 + Math.floor(Math.random() * 25) // 70-95% confidence
      });
    }
    
    return data;
  }
}));

export default useShipmentStore;