const mockData = {
  requisitions: [
    {
      id: 'REQ-2024-001',
      title: 'Office Supplies Q1 2024',
      department: 'Administration',
      requestor: 'Sarah Johnson',
      category: 'Office Supplies',
      totalAmount: 2500.00,
      status: 'approved',
      priority: 'medium',
      createdAt: '2024-01-15T10:30:00Z',
      approvedAt: '2024-01-16T14:20:00Z',
      items: [
        { name: 'Printer Paper', quantity: 20, unitPrice: 25.00, total: 500.00 },
        { name: 'Ink Cartridges', quantity: 10, unitPrice: 85.00, total: 850.00 },
        { name: 'Office Chairs', quantity: 5, unitPrice: 230.00, total: 1150.00 }
      ]
    },
    {
      id: 'REQ-2024-002',
      title: 'IT Equipment Upgrade',
      department: 'IT',
      requestor: 'Mike Chen',
      category: 'Technology',
      totalAmount: 15000.00,
      status: 'pending',
      priority: 'high',
      createdAt: '2024-01-20T09:15:00Z',
      items: [
        { name: 'Laptops', quantity: 3, unitPrice: 1200.00, total: 3600.00 },
        { name: 'Monitors', quantity: 6, unitPrice: 300.00, total: 1800.00 },
        { name: 'Server Hardware', quantity: 1, unitPrice: 9600.00, total: 9600.00 }
      ]
    },
    {
      id: 'REQ-2024-003',
      title: 'Marketing Materials',
      department: 'Marketing',
      requestor: 'Lisa Wang',
      category: 'Marketing',
      totalAmount: 5000.00,
      status: 'draft',
      priority: 'low',
      createdAt: '2024-01-22T16:45:00Z',
      items: [
        { name: 'Business Cards', quantity: 5000, unitPrice: 0.15, total: 750.00 },
        { name: 'Brochures', quantity: 2000, unitPrice: 0.85, total: 1700.00 },
        { name: 'Trade Show Booth', quantity: 1, unitPrice: 2550.00, total: 2550.00 }
      ]
    }
  ],

  purchaseOrders: [
    {
      id: 'PO-2024-001',
      vendor: 'TechSupply Inc.',
      vendorId: 'VEN-001',
      requisitionId: 'REQ-2024-001',
      total: 2500.00,
      status: 'approved',
      paymentTerms: 'Net 30',
      deliveryDate: '2024-02-15',
      createdAt: '2024-01-17T11:00:00Z',
      approvedAt: '2024-01-18T09:30:00Z',
      items: [
        { name: 'Printer Paper', quantity: 20, unitPrice: 25.00, total: 500.00 },
        { name: 'Ink Cartridges', quantity: 10, unitPrice: 85.00, total: 850.00 },
        { name: 'Office Chairs', quantity: 5, unitPrice: 230.00, total: 1150.00 }
      ]
    },
    {
      id: 'PO-2024-002',
      vendor: 'Global Electronics',
      vendorId: 'VEN-002',
      requisitionId: 'REQ-2024-002',
      total: 15000.00,
      status: 'pending',
      paymentTerms: 'Net 15',
      deliveryDate: '2024-02-28',
      createdAt: '2024-01-21T14:20:00Z',
      items: [
        { name: 'Laptops', quantity: 3, unitPrice: 1200.00, total: 3600.00 },
        { name: 'Monitors', quantity: 6, unitPrice: 300.00, total: 1800.00 },
        { name: 'Server Hardware', quantity: 1, unitPrice: 9600.00, total: 9600.00 }
      ]
    },
    {
      id: 'PO-2024-003',
      vendor: 'Office Plus',
      vendorId: 'VEN-003',
      total: 3200.00,
      status: 'received',
      paymentTerms: 'Net 30',
      deliveryDate: '2024-01-25',
      createdAt: '2024-01-10T08:15:00Z',
      approvedAt: '2024-01-11T10:45:00Z',
      receivedAt: '2024-01-25T13:20:00Z',
      items: [
        { name: 'Desk Lamps', quantity: 15, unitPrice: 45.00, total: 675.00 },
        { name: 'Filing Cabinets', quantity: 8, unitPrice: 315.00, total: 2520.00 }
      ]
    }
  ],

  vendors: [
    {
      id: 'VEN-001',
      name: 'TechSupply Inc.',
      email: 'orders@techsupply.com',
      phone: '+1 (555) 123-4567',
      address: '123 Technology Ave, San Francisco, CA 94105',
      category: 'Technology',
      status: 'active',
      rating: 4.5,
      totalOrders: 156,
      totalSpend: 485000.00,
      paymentTerms: 'Net 30',
      createdAt: '2022-06-15T10:00:00Z',
      lastOrderDate: '2024-01-17T11:00:00Z',
      performance: {
        onTimeDelivery: 95,
        qualityRating: 4.8,
        responsiveness: 4.3,
        invoiceAccuracy: 98,
        priceCompetitiveness: 85
      },
      yearlyData: {
        2024: {
          orders: 12,
          spend: 45000,
          onTimeDelivery: 95,
          qualityRating: 4.8,
          issues: 1,
          savings: 2250
        },
        2023: {
          orders: 48,
          spend: 185000,
          onTimeDelivery: 93,
          qualityRating: 4.6,
          issues: 3,
          savings: 9250
        },
        2022: {
          orders: 96,
          spend: 255000,
          onTimeDelivery: 91,
          qualityRating: 4.4,
          issues: 8,
          savings: 12750
        }
      },
      certifications: ['ISO 9001', 'ISO 14001', 'Minority-Owned Business'],
      businessInfo: {
        yearFounded: 2018,
        employees: '51-200',
        annualRevenue: '$10M-50M',
        website: 'https://techsupply.com',
        taxId: '12-3456789'
      },
      riskFactors: {
        financial: 'low',
        geographical: 'low',
        compliance: 'low',
        supplyChain: 'medium'
      }
    },
    {
      id: 'VEN-002',
      name: 'Global Electronics',
      email: 'sales@globalelectronics.com',
      phone: '+1 (555) 987-6543',
      address: '456 Commerce St, New York, NY 10001',
      category: 'Electronics',
      status: 'active',
      rating: 4.2,
      totalOrders: 89,
      totalSpend: 320000.00,
      paymentTerms: 'Net 15',
      createdAt: '2022-08-20T14:30:00Z',
      lastOrderDate: '2024-01-21T14:20:00Z',
      performance: {
        onTimeDelivery: 88,
        qualityRating: 4.5,
        responsiveness: 4.0,
        invoiceAccuracy: 95,
        priceCompetitiveness: 92
      },
      yearlyData: {
        2024: {
          orders: 8,
          spend: 32000,
          onTimeDelivery: 88,
          qualityRating: 4.5,
          issues: 2,
          savings: 1600
        },
        2023: {
          orders: 35,
          spend: 145000,
          onTimeDelivery: 85,
          qualityRating: 4.3,
          issues: 6,
          savings: 7250
        },
        2022: {
          orders: 46,
          spend: 143000,
          onTimeDelivery: 82,
          qualityRating: 4.1,
          issues: 12,
          savings: 7150
        }
      },
      certifications: ['ISO 9001', 'Fair Trade'],
      businessInfo: {
        yearFounded: 2015,
        employees: '201-500',
        annualRevenue: '$50M-100M',
        website: 'https://globalelectronics.com',
        taxId: '98-7654321'
      },
      riskFactors: {
        financial: 'low',
        geographical: 'medium',
        compliance: 'low',
        supplyChain: 'high'
      }
    },
    {
      id: 'VEN-003',
      name: 'Office Plus',
      email: 'contact@officeplus.com',
      phone: '+1 (555) 246-8135',
      address: '789 Business Blvd, Chicago, IL 60601',
      category: 'Office Supplies',
      status: 'active',
      rating: 4.7,
      totalOrders: 203,
      totalSpend: 125000.00,
      paymentTerms: 'Net 30',
      createdAt: '2021-05-10T09:45:00Z',
      lastOrderDate: '2024-01-10T08:15:00Z',
      performance: {
        onTimeDelivery: 98,
        qualityRating: 4.9,
        responsiveness: 4.6,
        invoiceAccuracy: 99,
        priceCompetitiveness: 78
      },
      yearlyData: {
        2024: {
          orders: 15,
          spend: 18000,
          onTimeDelivery: 98,
          qualityRating: 4.9,
          issues: 0,
          savings: 900
        },
        2023: {
          orders: 68,
          spend: 52000,
          onTimeDelivery: 97,
          qualityRating: 4.8,
          issues: 1,
          savings: 2600
        },
        2022: {
          orders: 72,
          spend: 38000,
          onTimeDelivery: 96,
          qualityRating: 4.7,
          issues: 2,
          savings: 1900
        },
        2021: {
          orders: 48,
          spend: 17000,
          onTimeDelivery: 94,
          qualityRating: 4.5,
          issues: 3,
          savings: 850
        }
      },
      certifications: ['ISO 9001', 'Women-Owned Business', 'Small Business'],
      businessInfo: {
        yearFounded: 2019,
        employees: '11-50',
        annualRevenue: '$1M-10M',
        website: 'https://officeplus.com',
        taxId: '55-1234567'
      },
      riskFactors: {
        financial: 'low',
        geographical: 'low',
        compliance: 'low',
        supplyChain: 'low'
      }
    },
    {
      id: 'VEN-004',
      name: 'Industrial Supply Co.',
      email: 'orders@industrialsupply.com',
      phone: '+1 (555) 369-2580',
      address: '321 Industrial Way, Houston, TX 77001',
      category: 'Industrial',
      status: 'inactive',
      rating: 3.8,
      totalOrders: 67,
      totalSpend: 195000.00,
      paymentTerms: 'Net 45',
      createdAt: '2021-04-05T16:20:00Z',
      lastOrderDate: '2023-12-15T11:30:00Z',
      performance: {
        onTimeDelivery: 75,
        qualityRating: 3.9,
        responsiveness: 3.5,
        invoiceAccuracy: 88,
        priceCompetitiveness: 95
      },
      yearlyData: {
        2023: {
          orders: 18,
          spend: 65000,
          onTimeDelivery: 75,
          qualityRating: 3.9,
          issues: 8,
          savings: 3250
        },
        2022: {
          orders: 25,
          spend: 85000,
          onTimeDelivery: 72,
          qualityRating: 3.7,
          issues: 12,
          savings: 4250
        },
        2021: {
          orders: 24,
          spend: 45000,
          onTimeDelivery: 78,
          qualityRating: 4.1,
          issues: 6,
          savings: 2250
        }
      },
      certifications: ['ISO 9001'],
      businessInfo: {
        yearFounded: 2016,
        employees: '101-200',
        annualRevenue: '$10M-50M',
        website: 'https://industrialsupply.com',
        taxId: '77-9876543'
      },
      riskFactors: {
        financial: 'medium',
        geographical: 'low',
        compliance: 'medium',
        supplyChain: 'medium'
      }
    },
    {
      id: 'VEN-005',
      name: 'Premium Furniture Solutions',
      email: 'sales@premiumfurniture.com',
      phone: '+1 (555) 741-8520',
      address: '654 Design Plaza, Los Angeles, CA 90210',
      category: 'Furniture',
      status: 'active',
      rating: 4.6,
      totalOrders: 42,
      totalSpend: 275000.00,
      paymentTerms: 'Net 30',
      createdAt: '2022-03-12T12:15:00Z',
      lastOrderDate: '2024-01-05T15:45:00Z',
      performance: {
        onTimeDelivery: 92,
        qualityRating: 4.8,
        responsiveness: 4.4,
        invoiceAccuracy: 96,
        priceCompetitiveness: 72
      },
      yearlyData: {
        2024: {
          orders: 3,
          spend: 25000,
          onTimeDelivery: 92,
          qualityRating: 4.8,
          issues: 0,
          savings: 1250
        },
        2023: {
          orders: 18,
          spend: 125000,
          onTimeDelivery: 89,
          qualityRating: 4.7,
          issues: 2,
          savings: 6250
        },
        2022: {
          orders: 21,
          spend: 125000,
          onTimeDelivery: 86,
          qualityRating: 4.6,
          issues: 3,
          savings: 6250
        }
      },
      certifications: ['LEED', 'Fair Trade', 'Veteran-Owned Business'],
      businessInfo: {
        yearFounded: 2020,
        employees: '51-200',
        annualRevenue: '$10M-50M',
        website: 'https://premiumfurniture.com',
        taxId: '33-4567890'
      },
      riskFactors: {
        financial: 'low',
        geographical: 'low',
        compliance: 'low',
        supplyChain: 'medium'
      }
    },
    {
      id: 'VEN-006',
      name: 'Swift Logistics Partners',
      email: 'operations@swiftlogistics.com',
      phone: '+1 (555) 852-9630',
      address: '987 Transport Hub, Atlanta, GA 30309',
      category: 'Logistics',
      status: 'active',
      rating: 4.3,
      totalOrders: 134,
      totalSpend: 89000.00,
      paymentTerms: 'Net 15',
      createdAt: '2021-09-08T08:30:00Z',
      lastOrderDate: '2024-01-12T10:20:00Z',
      performance: {
        onTimeDelivery: 94,
        qualityRating: 4.4,
        responsiveness: 4.2,
        invoiceAccuracy: 97,
        priceCompetitiveness: 88
      },
      yearlyData: {
        2024: {
          orders: 8,
          spend: 12000,
          onTimeDelivery: 94,
          qualityRating: 4.4,
          issues: 1,
          savings: 600
        },
        2023: {
          orders: 52,
          spend: 38000,
          onTimeDelivery: 92,
          qualityRating: 4.3,
          issues: 3,
          savings: 1900
        },
        2022: {
          orders: 48,
          spend: 28000,
          onTimeDelivery: 90,
          qualityRating: 4.2,
          issues: 4,
          savings: 1400
        },
        2021: {
          orders: 26,
          spend: 11000,
          onTimeDelivery: 88,
          qualityRating: 4.0,
          issues: 2,
          savings: 550
        }
      },
      certifications: ['ISO 9001', 'ISO 14001'],
      businessInfo: {
        yearFounded: 2017,
        employees: '201-500',
        annualRevenue: '$50M-100M',
        website: 'https://swiftlogistics.com',
        taxId: '44-7890123'
      },
      riskFactors: {
        financial: 'low',
        geographical: 'medium',
        compliance: 'low',
        supplyChain: 'low'
      }
    },
    {
      id: 'VEN-007',
      name: 'Green Energy Solutions',
      email: 'info@greenenergy.com',
      phone: '+1 (555) 963-7410',
      address: '159 Renewable Way, Portland, OR 97201',
      category: 'Energy',
      status: 'active',
      rating: 4.4,
      totalOrders: 28,
      totalSpend: 450000.00,
      paymentTerms: 'Net 30',
      createdAt: '2022-11-18T13:45:00Z',
      lastOrderDate: '2023-12-28T16:30:00Z',
      performance: {
        onTimeDelivery: 89,
        qualityRating: 4.6,
        responsiveness: 4.3,
        invoiceAccuracy: 94,
        priceCompetitiveness: 82
      },
      yearlyData: {
        2023: {
          orders: 15,
          spend: 285000,
          onTimeDelivery: 89,
          qualityRating: 4.6,
          issues: 2,
          savings: 14250
        },
        2022: {
          orders: 13,
          spend: 165000,
          onTimeDelivery: 85,
          qualityRating: 4.4,
          issues: 3,
          savings: 8250
        }
      },
      certifications: ['ISO 14001', 'LEED', 'Fair Trade'],
      businessInfo: {
        yearFounded: 2019,
        employees: '51-200',
        annualRevenue: '$10M-50M',
        website: 'https://greenenergy.com',
        taxId: '66-2345678'
      },
      riskFactors: {
        financial: 'low',
        geographical: 'low',
        compliance: 'low',
        supplyChain: 'medium'
      }
    },
    {
      id: 'VEN-008',
      name: 'Digital Marketing Pro',
      email: 'hello@digitalmarketingpro.com',
      phone: '+1 (555) 147-2580',
      address: '753 Creative District, Austin, TX 78701',
      category: 'Marketing',
      status: 'active',
      rating: 4.1,
      totalOrders: 76,
      totalSpend: 156000.00,
      paymentTerms: 'Net 15',
      createdAt: '2021-12-03T11:20:00Z',
      lastOrderDate: '2024-01-08T14:15:00Z',
      performance: {
        onTimeDelivery: 87,
        qualityRating: 4.3,
        responsiveness: 4.0,
        invoiceAccuracy: 93,
        priceCompetitiveness: 90
      },
      yearlyData: {
        2024: {
          orders: 5,
          spend: 18000,
          onTimeDelivery: 87,
          qualityRating: 4.3,
          issues: 1,
          savings: 900
        },
        2023: {
          orders: 28,
          spend: 68000,
          onTimeDelivery: 85,
          qualityRating: 4.2,
          issues: 4,
          savings: 3400
        },
        2022: {
          orders: 32,
          spend: 52000,
          onTimeDelivery: 83,
          qualityRating: 4.1,
          issues: 6,
          savings: 2600
        },
        2021: {
          orders: 11,
          spend: 18000,
          onTimeDelivery: 80,
          qualityRating: 3.9,
          issues: 3,
          savings: 900
        }
      },
      certifications: ['Minority-Owned Business', 'Small Business'],
      businessInfo: {
        yearFounded: 2020,
        employees: '11-50',
        annualRevenue: '$1M-10M',
        website: 'https://digitalmarketingpro.com',
        taxId: '88-3456789'
      },
      riskFactors: {
        financial: 'medium',
        geographical: 'low',
        compliance: 'low',
        supplyChain: 'low'
      }
    }
  ],

  invoices: [
    {
      id: 'INV-2024-001',
      invoiceNumber: 'TS-2024-0156',
      vendor: 'TechSupply Inc.',
      vendorId: 'VEN-001',
      purchaseOrderId: 'PO-2024-001',
      amount: 2500.00,
      taxAmount: 200.00,
      totalAmount: 2700.00,
      status: 'approved',
      dueDate: '2024-02-17',
      receivedDate: '2024-01-25',
      approvedDate: '2024-01-26',
      paymentDate: '2024-02-15',
      createdAt: '2024-01-25T14:30:00Z',
      items: [
        { name: 'Printer Paper', quantity: 20, unitPrice: 25.00, total: 500.00 },
        { name: 'Ink Cartridges', quantity: 10, unitPrice: 85.00, total: 850.00 },
        { name: 'Office Chairs', quantity: 5, unitPrice: 230.00, total: 1150.00 }
      ]
    },
    {
      id: 'INV-2024-002',
      invoiceNumber: 'GE-2024-0089',
      vendor: 'Global Electronics',
      vendorId: 'VEN-002',
      purchaseOrderId: 'PO-2024-002',
      amount: 15000.00,
      taxAmount: 1200.00,
      totalAmount: 16200.00,
      status: 'pending',
      dueDate: '2024-02-05',
      receivedDate: '2024-01-22',
      createdAt: '2024-01-22T16:45:00Z',
      items: [
        { name: 'Laptops', quantity: 3, unitPrice: 1200.00, total: 3600.00 },
        { name: 'Monitors', quantity: 6, unitPrice: 300.00, total: 1800.00 },
        { name: 'Server Hardware', quantity: 1, unitPrice: 9600.00, total: 9600.00 }
      ]
    },
    {
      id: 'INV-2024-003',
      invoiceNumber: 'OP-2024-0234',
      vendor: 'Office Plus',
      vendorId: 'VEN-003',
      purchaseOrderId: 'PO-2024-003',
      amount: 3200.00,
      taxAmount: 256.00,
      totalAmount: 3456.00,
      status: 'paid',
      dueDate: '2024-02-25',
      receivedDate: '2024-01-26',
      approvedDate: '2024-01-27',
      paymentDate: '2024-02-20',
      createdAt: '2024-01-26T11:20:00Z',
      items: [
        { name: 'Desk Lamps', quantity: 15, unitPrice: 45.00, total: 675.00 },
        { name: 'Filing Cabinets', quantity: 8, unitPrice: 315.00, total: 2520.00 }
      ]
    }
  ],

  approvals: [
    {
      id: 'APP-001',
      type: 'requisition',
      documentId: 'REQ-2024-002',
      title: 'IT Equipment Upgrade',
      amount: 15000.00,
      requestor: 'Mike Chen',
      approver: 'Sarah Wilson',
      status: 'pending',
      priority: 'high',
      submittedAt: '2024-01-20T09:15:00Z',
      dueDate: '2024-01-25T17:00:00Z'
    },
    {
      id: 'APP-002',
      type: 'invoice',
      documentId: 'INV-2024-002',
      title: 'Global Electronics Invoice',
      amount: 16200.00,
      requestor: 'System',
      approver: 'John Anderson',
      status: 'pending',
      priority: 'medium',
      submittedAt: '2024-01-22T16:45:00Z',
      dueDate: '2024-01-29T17:00:00Z'
    },
    {
      id: 'APP-003',
      type: 'purchase_order',
      documentId: 'PO-2024-004',
      title: 'Maintenance Services Contract',
      amount: 8500.00,
      requestor: 'Lisa Wang',
      approver: 'Sarah Wilson',
      status: 'pending',
      priority: 'low',
      submittedAt: '2024-01-23T13:30:00Z',
      dueDate: '2024-01-30T17:00:00Z'
    }
  ]
};

export { mockData };