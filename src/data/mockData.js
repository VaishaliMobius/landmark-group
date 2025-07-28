const mockData = 
{
  "requisitions": [
    {
      "id": "REQ-2025-001",
      "title": "Furniture Purchase Request #1",
      "department": "IT",
      "requestor": "User 1",
      "category": "Furniture",
      "totalAmount": 88608,
      "status": "pending",
      "priority": "high",
      "createdAt": "2025-06-01T00:00:00Z",
      "approvedAt": "2025-06-02T00:00:00Z",
      "items": [
        {
          "name": "Item 1",
          "quantity": 11,
          "unitPrice": 3750,
          "total": 41250
        },
        {
          "name": "Item 2",
          "quantity": 1,
          "unitPrice": 1893,
          "total": 1893
        },
        {
          "name": "Item 3",
          "quantity": 15,
          "unitPrice": 3031,
          "total": 45465
        }
      ]
    },
    {
      "id": "REQ-2025-002",
      "title": "Fixtures Purchase Request #2",
      "department": "HR",
      "requestor": "User 2",
      "category": "Fixtures",
      "totalAmount": 206925,
      "status": "approved",
      "priority": "medium",
      "createdAt": "2025-06-03T00:00:00Z",
      "approvedAt": "2025-06-04T00:00:00Z",
      "items": [
        {
          "name": "Item 1",
          "quantity": 12,
          "unitPrice": 1804,
          "total": 21648
        },
        {
          "name": "Item 2",
          "quantity": 15,
          "unitPrice": 3451,
          "total": 51765
        },
        {
          "name": "Item 3",
          "quantity": 19,
          "unitPrice": 4974,
          "total": 94506
        },
        {
          "name": "Item 4",
          "quantity": 18,
          "unitPrice": 2167,
          "total": 39006
        }
      ]
    },
    {
      "id": "REQ-2025-003",
      "title": "Furniture Purchase Request #3",
      "department": "HR",
      "requestor": "User 3",
      "category": "Furniture",
      "totalAmount": 125125,
      "status": "approved",
      "priority": "high",
      "createdAt": "2025-06-05T00:00:00Z",
      "approvedAt": "2025-06-06T00:00:00Z",
      "items": [
        {
          "name": "Item 1",
          "quantity": 20,
          "unitPrice": 2564,
          "total": 51280
        },
        {
          "name": "Item 2",
          "quantity": 9,
          "unitPrice": 4825,
          "total": 43425
        },
        {
          "name": "Item 3",
          "quantity": 10,
          "unitPrice": 3042,
          "total": 30420
        }
      ]
    },
    {
      "id": "REQ-2025-004",
      "title": "Apparel Purchase Request #4",
      "department": "Marketing",
      "requestor": "User 4",
      "category": "Apparel",
      "totalAmount": 19063,
      "status": "approved",
      "priority": "medium",
      "createdAt": "2025-06-07T00:00:00Z",
      "approvedAt": "2025-06-08T00:00:00Z",
      "items": [
        {
          "name": "Item 1",
          "quantity": 5,
          "unitPrice": 2536,
          "total": 12680
        },
        {
          "name": "Item 2",
          "quantity": 13,
          "unitPrice": 491,
          "total": 6383
        }
      ]
    },
    {
      "id": "REQ-2025-005",
      "title": "Logistics Purchase Request #5",
      "department": "Logistics",
      "requestor": "User 5",
      "category": "Logistics",
      "totalAmount": 44826,
      "status": "approved",
      "priority": "high",
      "createdAt": "2025-06-09T00:00:00Z",
      "approvedAt": "2025-06-10T00:00:00Z",
      "items": [
        {
          "name": "Item 1",
          "quantity": 8,
          "unitPrice": 1720,
          "total": 13760
        },
        {
          "name": "Item 2",
          "quantity": 7,
          "unitPrice": 4438,
          "total": 31066
        }
      ]
    }
  ],
  "vendors": [
    {
      "id": "VEN-100",
      "name": "Landmark Partner 1",
      "email": "vendor1@landmark.com",
      "phone": "+971 50 123 4500",
      "address": "Business Center 1, Dubai, UAE",
      "category": "Technology",
      "status": "active",
      "rating": 4.5,
      "totalOrders": 26,
      "totalSpend": 391742.0,
      "paymentTerms": "Net 15",
      "createdAt": "2023-06-02T00:00:00Z",
      "lastOrderDate": "2025-05-25T00:00:00Z",
      "performance": {
        "onTimeDelivery": 85,
        "qualityRating": 5.0,
        "responsiveness": 4.7,
        "invoiceAccuracy": 98,
        "priceCompetitiveness": 93
      },
      "yearlyData": {
        "2025": {
          "orders": 4,
          "spend": 52620,
          "onTimeDelivery": 97,
          "qualityRating": 4.6,
          "issues": 3,
          "savings": 1709
        },
        "2024": {
          "orders": 23,
          "spend": 127553,
          "onTimeDelivery": 94,
          "qualityRating": 4.8,
          "issues": 4,
          "savings": 4473
        }
      },
      "certifications": [
        "LEED",
        "ISO 14001"
      ],
      "businessInfo": {
        "yearFounded": 2020,
        "employees": "201-500",
        "annualRevenue": "$10M-$50M",
        "website": "https://vendor1.landmark.com",
        "taxId": "AE000000001"
      },
      "riskFactors": {
        "financial": "low",
        "geographical": "low",
        "compliance": "low",
        "supplyChain": "high"
      }
    },
    {
      "id": "VEN-101",
      "name": "Landmark Partner 2",
      "email": "vendor2@landmark.com",
      "phone": "+971 50 123 4501",
      "address": "Business Center 2, Dubai, UAE",
      "category": "Apparel",
      "status": "active",
      "rating": 4.9,
      "totalOrders": 54,
      "totalSpend": 484501.0,
      "paymentTerms": "Net 45",
      "createdAt": "2024-06-01T00:00:00Z",
      "lastOrderDate": "2025-05-06T00:00:00Z",
      "performance": {
        "onTimeDelivery": 89,
        "qualityRating": 4.8,
        "responsiveness": 3.8,
        "invoiceAccuracy": 99,
        "priceCompetitiveness": 80
      },
      "yearlyData": {
        "2025": {
          "orders": 2,
          "spend": 27011,
          "onTimeDelivery": 96,
          "qualityRating": 4.0,
          "issues": 1,
          "savings": 4110
        },
        "2024": {
          "orders": 11,
          "spend": 58250,
          "onTimeDelivery": 86,
          "qualityRating": 4.8,
          "issues": 2,
          "savings": 4357
        }
      },
      "certifications": [
        "LEED",
        "ISO 14001"
      ],
      "businessInfo": {
        "yearFounded": 2020,
        "employees": "201-500",
        "annualRevenue": "$50M-$100M",
        "website": "https://vendor2.landmark.com",
        "taxId": "AE000000002"
      },
      "riskFactors": {
        "financial": "low",
        "geographical": "low",
        "compliance": "low",
        "supplyChain": "high"
      }
    },
    {
      "id": "VEN-102",
      "name": "Landmark Partner 3",
      "email": "vendor3@landmark.com",
      "phone": "+971 50 123 4502",
      "address": "Business Center 3, Dubai, UAE",
      "category": "Logistics",
      "status": "active",
      "rating": 4.4,
      "totalOrders": 51,
      "totalSpend": 394300.0,
      "paymentTerms": "Net 30",
      "createdAt": "2021-06-02T00:00:00Z",
      "lastOrderDate": "2025-05-23T00:00:00Z",
      "performance": {
        "onTimeDelivery": 91,
        "qualityRating": 3.7,
        "responsiveness": 5.0,
        "invoiceAccuracy": 90,
        "priceCompetitiveness": 88
      },
      "yearlyData": {
        "2025": {
          "orders": 9,
          "spend": 54470,
          "onTimeDelivery": 91,
          "qualityRating": 4.3,
          "issues": 0,
          "savings": 2074
        },
        "2024": {
          "orders": 10,
          "spend": 168475,
          "onTimeDelivery": 89,
          "qualityRating": 4.0,
          "issues": 4,
          "savings": 6880
        }
      },
      "certifications": [
        "ISO 9001",
        "LEED"
      ],
      "businessInfo": {
        "yearFounded": 2019,
        "employees": "201-500",
        "annualRevenue": "$10M-$50M",
        "website": "https://vendor3.landmark.com",
        "taxId": "AE000000003"
      },
      "riskFactors": {
        "financial": "low",
        "geographical": "low",
        "compliance": "low",
        "supplyChain": "low"
      }
    },
    {
      "id": "VEN-103",
      "name": "Landmark Partner 4",
      "email": "vendor4@landmark.com",
      "phone": "+971 50 123 4503",
      "address": "Business Center 4, Dubai, UAE",
      "category": "Fixtures",
      "status": "active",
      "rating": 4.2,
      "totalOrders": 72,
      "totalSpend": 963485.0,
      "paymentTerms": "Net 15",
      "createdAt": "2022-06-02T00:00:00Z",
      "lastOrderDate": "2025-05-25T00:00:00Z",
      "performance": {
        "onTimeDelivery": 93,
        "qualityRating": 4.9,
        "responsiveness": 3.6,
        "invoiceAccuracy": 91,
        "priceCompetitiveness": 90
      },
      "yearlyData": {
        "2025": {
          "orders": 9,
          "spend": 47738,
          "onTimeDelivery": 92,
          "qualityRating": 4.6,
          "issues": 0,
          "savings": 4638
        },
        "2024": {
          "orders": 18,
          "spend": 87644,
          "onTimeDelivery": 85,
          "qualityRating": 4.3,
          "issues": 1,
          "savings": 7764
        }
      },
      "certifications": [
        "LEED",
        "GCC Supplier Certified"
      ],
      "businessInfo": {
        "yearFounded": 2017,
        "employees": "11-50",
        "annualRevenue": "$10M-$50M",
        "website": "https://vendor4.landmark.com",
        "taxId": "AE000000004"
      },
      "riskFactors": {
        "financial": "medium",
        "geographical": "low",
        "compliance": "low",
        "supplyChain": "high"
      }
    },
    {
      "id": "VEN-104",
      "name": "Landmark Partner 5",
      "email": "vendor5@landmark.com",
      "phone": "+971 50 123 4504",
      "address": "Business Center 5, Dubai, UAE",
      "category": "Office Supplies",
      "status": "active",
      "rating": 4.5,
      "totalOrders": 20,
      "totalSpend": 711682.0,
      "paymentTerms": "Net 45",
      "createdAt": "2023-06-02T00:00:00Z",
      "lastOrderDate": "2025-05-09T00:00:00Z",
      "performance": {
        "onTimeDelivery": 97,
        "qualityRating": 4.7,
        "responsiveness": 3.9,
        "invoiceAccuracy": 97,
        "priceCompetitiveness": 87
      },
      "yearlyData": {
        "2025": {
          "orders": 7,
          "spend": 29278,
          "onTimeDelivery": 98,
          "qualityRating": 4.3,
          "issues": 3,
          "savings": 2861
        },
        "2024": {
          "orders": 21,
          "spend": 127517,
          "onTimeDelivery": 93,
          "qualityRating": 4.2,
          "issues": 2,
          "savings": 6633
        }
      },
      "certifications": [
        "ISO 14001",
        "Minority-Owned Business"
      ],
      "businessInfo": {
        "yearFounded": 2014,
        "employees": "201-500",
        "annualRevenue": "$10M-$50M",
        "website": "https://vendor5.landmark.com",
        "taxId": "AE000000005"
      },
      "riskFactors": {
        "financial": "low",
        "geographical": "low",
        "compliance": "low",
        "supplyChain": "low"
      }
    },
    {
      "id": "VEN-105",
      "name": "Landmark Partner 6",
      "email": "vendor6@landmark.com",
      "phone": "+971 50 123 4505",
      "address": "Business Center 6, Dubai, UAE",
      "category": "Apparel",
      "status": "active",
      "rating": 3.8,
      "totalOrders": 67,
      "totalSpend": 829224.0,
      "paymentTerms": "Net 45",
      "createdAt": "2021-06-02T00:00:00Z",
      "lastOrderDate": "2025-05-22T00:00:00Z",
      "performance": {
        "onTimeDelivery": 96,
        "qualityRating": 5.0,
        "responsiveness": 5.0,
        "invoiceAccuracy": 90,
        "priceCompetitiveness": 77
      },
      "yearlyData": {
        "2025": {
          "orders": 4,
          "spend": 59811,
          "onTimeDelivery": 97,
          "qualityRating": 4.5,
          "issues": 3,
          "savings": 3442
        },
        "2024": {
          "orders": 10,
          "spend": 144655,
          "onTimeDelivery": 95,
          "qualityRating": 3.9,
          "issues": 3,
          "savings": 4854
        }
      },
      "certifications": [
        "ISO 14001",
        "ISO 9001"
      ],
      "businessInfo": {
        "yearFounded": 2018,
        "employees": "11-50",
        "annualRevenue": "$10M-$50M",
        "website": "https://vendor6.landmark.com",
        "taxId": "AE000000006"
      },
      "riskFactors": {
        "financial": "medium",
        "geographical": "low",
        "compliance": "low",
        "supplyChain": "medium"
      }
    },
    {
      "id": "VEN-106",
      "name": "Landmark Partner 7",
      "email": "vendor7@landmark.com",
      "phone": "+971 50 123 4506",
      "address": "Business Center 7, Dubai, UAE",
      "category": "Fixtures",
      "status": "active",
      "rating": 4.2,
      "totalOrders": 75,
      "totalSpend": 451070.0,
      "paymentTerms": "Net 30",
      "createdAt": "2023-06-02T00:00:00Z",
      "lastOrderDate": "2025-05-02T00:00:00Z",
      "performance": {
        "onTimeDelivery": 91,
        "qualityRating": 4.5,
        "responsiveness": 3.0,
        "invoiceAccuracy": 90,
        "priceCompetitiveness": 83
      },
      "yearlyData": {
        "2025": {
          "orders": 9,
          "spend": 38414,
          "onTimeDelivery": 93,
          "qualityRating": 4.4,
          "issues": 0,
          "savings": 4893
        },
        "2024": {
          "orders": 20,
          "spend": 61827,
          "onTimeDelivery": 86,
          "qualityRating": 4.2,
          "issues": 4,
          "savings": 6525
        }
      },
      "certifications": [
        "GCC Supplier Certified",
        "Minority-Owned Business"
      ],
      "businessInfo": {
        "yearFounded": 2020,
        "employees": "11-50",
        "annualRevenue": "$10M-$50M",
        "website": "https://vendor7.landmark.com",
        "taxId": "AE000000007"
      },
      "riskFactors": {
        "financial": "medium",
        "geographical": "low",
        "compliance": "low",
        "supplyChain": "medium"
      }
    },
    {
      "id": "VEN-107",
      "name": "Landmark Partner 8",
      "email": "vendor8@landmark.com",
      "phone": "+971 50 123 4507",
      "address": "Business Center 8, Dubai, UAE",
      "category": "Furniture",
      "status": "active",
      "rating": 3.8,
      "totalOrders": 92,
      "totalSpend": 235510.0,
      "paymentTerms": "Net 15",
      "createdAt": "2024-06-01T00:00:00Z",
      "lastOrderDate": "2025-05-07T00:00:00Z",
      "performance": {
        "onTimeDelivery": 94,
        "qualityRating": 4.4,
        "responsiveness": 3.5,
        "invoiceAccuracy": 100,
        "priceCompetitiveness": 76
      },
      "yearlyData": {
        "2025": {
          "orders": 2,
          "spend": 42693,
          "onTimeDelivery": 91,
          "qualityRating": 4.3,
          "issues": 3,
          "savings": 2240
        },
        "2024": {
          "orders": 11,
          "spend": 141781,
          "onTimeDelivery": 93,
          "qualityRating": 4.6,
          "issues": 2,
          "savings": 4817
        }
      },
      "certifications": [
        "ISO 9001",
        "Minority-Owned Business"
      ],
      "businessInfo": {
        "yearFounded": 2005,
        "employees": "11-50",
        "annualRevenue": "$50M-$100M",
        "website": "https://vendor8.landmark.com",
        "taxId": "AE000000008"
      },
      "riskFactors": {
        "financial": "low",
        "geographical": "low",
        "compliance": "low",
        "supplyChain": "low"
      }
    },
    {
      "id": "VEN-108",
      "name": "Landmark Partner 9",
      "email": "vendor9@landmark.com",
      "phone": "+971 50 123 4508",
      "address": "Business Center 9, Dubai, UAE",
      "category": "Logistics",
      "status": "active",
      "rating": 4.1,
      "totalOrders": 104,
      "totalSpend": 604881.0,
      "paymentTerms": "Net 45",
      "createdAt": "2024-06-01T00:00:00Z",
      "lastOrderDate": "2025-05-03T00:00:00Z",
      "performance": {
        "onTimeDelivery": 96,
        "qualityRating": 4.9,
        "responsiveness": 4.4,
        "invoiceAccuracy": 95,
        "priceCompetitiveness": 84
      },
      "yearlyData": {
        "2025": {
          "orders": 3,
          "spend": 62328,
          "onTimeDelivery": 90,
          "qualityRating": 4.2,
          "issues": 0,
          "savings": 2900
        },
        "2024": {
          "orders": 18,
          "spend": 185772,
          "onTimeDelivery": 93,
          "qualityRating": 4.1,
          "issues": 1,
          "savings": 7863
        }
      },
      "certifications": [
        "ISO 14001",
        "GCC Supplier Certified"
      ],
      "businessInfo": {
        "yearFounded": 2009,
        "employees": "51-200",
        "annualRevenue": "$10M-$50M",
        "website": "https://vendor9.landmark.com",
        "taxId": "AE000000009"
      },
      "riskFactors": {
        "financial": "medium",
        "geographical": "low",
        "compliance": "low",
        "supplyChain": "low"
      }
    },
    {
      "id": "VEN-109",
      "name": "Landmark Partner 10",
      "email": "vendor10@landmark.com",
      "phone": "+971 50 123 4509",
      "address": "Business Center 10, Dubai, UAE",
      "category": "Apparel",
      "status": "active",
      "rating": 3.7,
      "totalOrders": 115,
      "totalSpend": 606856.0,
      "paymentTerms": "Net 45",
      "createdAt": "2024-06-01T00:00:00Z",
      "lastOrderDate": "2025-05-05T00:00:00Z",
      "performance": {
        "onTimeDelivery": 90,
        "qualityRating": 4.1,
        "responsiveness": 4.5,
        "invoiceAccuracy": 93,
        "priceCompetitiveness": 72
      },
      "yearlyData": {
        "2025": {
          "orders": 10,
          "spend": 30057,
          "onTimeDelivery": 90,
          "qualityRating": 4.8,
          "issues": 2,
          "savings": 2088
        },
        "2024": {
          "orders": 19,
          "spend": 152504,
          "onTimeDelivery": 90,
          "qualityRating": 4.4,
          "issues": 1,
          "savings": 7884
        }
      },
      "certifications": [
        "ISO 9001",
        "GCC Supplier Certified"
      ],
      "businessInfo": {
        "yearFounded": 2012,
        "employees": "11-50",
        "annualRevenue": "$10M-$50M",
        "website": "https://vendor10.landmark.com",
        "taxId": "AE000000010"
      },
      "riskFactors": {
        "financial": "low",
        "geographical": "low",
        "compliance": "low",
        "supplyChain": "low"
      }
    }
  ],
  "purchaseOrders": [
    {
      "id": "PO-2025-001",
      "vendor": "Landmark Partner 8",
      "vendorId": "VEN-107",
      "requisitionId": "REQ-2025-001",
      "total": 88608,
      "status": "approved",
      "paymentTerms": "Net 15",
      "deliveryDate": "2025-06-11T00:00:00Z",
      "createdAt": "2025-06-02T00:00:00Z",
      "approvedAt": "2025-06-03T00:00:00Z",
      "items": [
        {
          "name": "Item 1",
          "quantity": 11,
          "unitPrice": 3750,
          "total": 41250
        },
        {
          "name": "Item 2",
          "quantity": 1,
          "unitPrice": 1893,
          "total": 1893
        },
        {
          "name": "Item 3",
          "quantity": 15,
          "unitPrice": 3031,
          "total": 45465
        }
      ]
    },
    {
      "id": "PO-2025-002",
      "vendor": "Landmark Partner 4",
      "vendorId": "VEN-103",
      "requisitionId": "REQ-2025-002",
      "total": 206925,
      "status": "approved",
      "paymentTerms": "Net 15",
      "deliveryDate": "2025-06-13T00:00:00Z",
      "createdAt": "2025-06-04T00:00:00Z",
      "approvedAt": "2025-06-05T00:00:00Z",
      "items": [
        {
          "name": "Item 1",
          "quantity": 12,
          "unitPrice": 1804,
          "total": 21648
        },
        {
          "name": "Item 2",
          "quantity": 15,
          "unitPrice": 3451,
          "total": 51765
        },
        {
          "name": "Item 3",
          "quantity": 19,
          "unitPrice": 4974,
          "total": 94506
        },
        {
          "name": "Item 4",
          "quantity": 18,
          "unitPrice": 2167,
          "total": 39006
        }
      ]
    },
    {
      "id": "PO-2025-003",
      "vendor": "Landmark Partner 8",
      "vendorId": "VEN-107",
      "requisitionId": "REQ-2025-003",
      "total": 125125,
      "status": "approved",
      "paymentTerms": "Net 15",
      "deliveryDate": "2025-06-15T00:00:00Z",
      "createdAt": "2025-06-06T00:00:00Z",
      "approvedAt": "2025-06-07T00:00:00Z",
      "items": [
        {
          "name": "Item 1",
          "quantity": 20,
          "unitPrice": 2564,
          "total": 51280
        },
        {
          "name": "Item 2",
          "quantity": 9,
          "unitPrice": 4825,
          "total": 43425
        },
        {
          "name": "Item 3",
          "quantity": 10,
          "unitPrice": 3042,
          "total": 30420
        }
      ]
    },
    {
      "id": "PO-2025-004",
      "vendor": "Landmark Partner 6",
      "vendorId": "VEN-105",
      "requisitionId": "REQ-2025-004",
      "total": 19063,
      "status": "approved",
      "paymentTerms": "Net 45",
      "deliveryDate": "2025-06-17T00:00:00Z",
      "createdAt": "2025-06-08T00:00:00Z",
      "approvedAt": "2025-06-09T00:00:00Z",
      "items": [
        {
          "name": "Item 1",
          "quantity": 5,
          "unitPrice": 2536,
          "total": 12680
        },
        {
          "name": "Item 2",
          "quantity": 13,
          "unitPrice": 491,
          "total": 6383
        }
      ]
    },
    {
      "id": "PO-2025-005",
      "vendor": "Landmark Partner 9",
      "vendorId": "VEN-108",
      "requisitionId": "REQ-2025-005",
      "total": 44826,
      "status": "approved",
      "paymentTerms": "Net 45",
      "deliveryDate": "2025-06-19T00:00:00Z",
      "createdAt": "2025-06-10T00:00:00Z",
      "approvedAt": "2025-06-11T00:00:00Z",
      "items": [
        {
          "name": "Item 1",
          "quantity": 8,
          "unitPrice": 1720,
          "total": 13760
        },
        {
          "name": "Item 2",
          "quantity": 7,
          "unitPrice": 4438,
          "total": 31066
        }
      ]
    }
  ],
  "invoices": [
    {
      "id": "INV-2025-001",
      "invoiceNumber": "LANDMARKPARTNER8-INV-001",
      "vendor": "Landmark Partner 8",
      "vendorId": "VEN-107",
      "purchaseOrderId": "PO-2025-001",
      "amount": 88608,
      "taxAmount": 4430.4,
      "totalAmount": 93038.4,
      "status": "approved",
      "dueDate": "2025-06-21T00:00:00Z",
      "receivedDate": "2025-06-06T00:00:00Z",
      "approvedDate": "2025-06-07T00:00:00Z",
      "paymentDate": "2025-06-20T00:00:00Z",
      "createdAt": "2025-06-06T00:00:00Z",
      "items": [
        {
          "name": "Item 1",
          "quantity": 11,
          "unitPrice": 3750,
          "total": 41250
        },
        {
          "name": "Item 2",
          "quantity": 1,
          "unitPrice": 1893,
          "total": 1893
        },
        {
          "name": "Item 3",
          "quantity": 15,
          "unitPrice": 3031,
          "total": 45465
        }
      ]
    },
    {
      "id": "INV-2025-002",
      "invoiceNumber": "LANDMARKPARTNER4-INV-002",
      "vendor": "Landmark Partner 4",
      "vendorId": "VEN-103",
      "purchaseOrderId": "PO-2025-002",
      "amount": 206925,
      "taxAmount": 10346.25,
      "totalAmount": 217271.25,
      "status": "approved",
      "dueDate": "2025-06-23T00:00:00Z",
      "receivedDate": "2025-06-08T00:00:00Z",
      "approvedDate": "2025-06-09T00:00:00Z",
      "paymentDate": "2025-06-22T00:00:00Z",
      "createdAt": "2025-06-08T00:00:00Z",
      "items": [
        {
          "name": "Item 1",
          "quantity": 12,
          "unitPrice": 1804,
          "total": 21648
        },
        {
          "name": "Item 2",
          "quantity": 15,
          "unitPrice": 3451,
          "total": 51765
        },
        {
          "name": "Item 3",
          "quantity": 19,
          "unitPrice": 4974,
          "total": 94506
        },
        {
          "name": "Item 4",
          "quantity": 18,
          "unitPrice": 2167,
          "total": 39006
        }
      ]
    },
    {
      "id": "INV-2025-003",
      "invoiceNumber": "LANDMARKPARTNER8-INV-003",
      "vendor": "Landmark Partner 8",
      "vendorId": "VEN-107",
      "purchaseOrderId": "PO-2025-003",
      "amount": 125125,
      "taxAmount": 6256.25,
      "totalAmount": 131381.25,
      "status": "approved",
      "dueDate": "2025-06-25T00:00:00Z",
      "receivedDate": "2025-06-10T00:00:00Z",
      "approvedDate": "2025-06-11T00:00:00Z",
      "paymentDate": "2025-06-24T00:00:00Z",
      "createdAt": "2025-06-10T00:00:00Z",
      "items": [
        {
          "name": "Item 1",
          "quantity": 20,
          "unitPrice": 2564,
          "total": 51280
        },
        {
          "name": "Item 2",
          "quantity": 9,
          "unitPrice": 4825,
          "total": 43425
        },
        {
          "name": "Item 3",
          "quantity": 10,
          "unitPrice": 3042,
          "total": 30420
        }
      ]
    },
    {
      "id": "INV-2025-004",
      "invoiceNumber": "LANDMARKPARTNER6-INV-004",
      "vendor": "Landmark Partner 6",
      "vendorId": "VEN-105",
      "purchaseOrderId": "PO-2025-004",
      "amount": 19063,
      "taxAmount": 953.15,
      "totalAmount": 20016.15,
      "status": "approved",
      "dueDate": "2025-06-27T00:00:00Z",
      "receivedDate": "2025-06-12T00:00:00Z",
      "approvedDate": "2025-06-13T00:00:00Z",
      "paymentDate": "2025-06-26T00:00:00Z",
      "createdAt": "2025-06-12T00:00:00Z",
      "items": [
        {
          "name": "Item 1",
          "quantity": 5,
          "unitPrice": 2536,
          "total": 12680
        },
        {
          "name": "Item 2",
          "quantity": 13,
          "unitPrice": 491,
          "total": 6383
        }
      ]
    },
    {
      "id": "INV-2025-005",
      "invoiceNumber": "LANDMARKPARTNER9-INV-005",
      "vendor": "Landmark Partner 9",
      "vendorId": "VEN-108",
      "purchaseOrderId": "PO-2025-005",
      "amount": 44826,
      "taxAmount": 2241.3,
      "totalAmount": 47067.3,
      "status": "approved",
      "dueDate": "2025-06-29T00:00:00Z",
      "receivedDate": "2025-06-14T00:00:00Z",
      "approvedDate": "2025-06-15T00:00:00Z",
      "paymentDate": "2025-06-28T00:00:00Z",
      "createdAt": "2025-06-14T00:00:00Z",
      "items": [
        {
          "name": "Item 1",
          "quantity": 8,
          "unitPrice": 1720,
          "total": 13760
        },
        {
          "name": "Item 2",
          "quantity": 7,
          "unitPrice": 4438,
          "total": 31066
        }
      ]
    }
  ],
  "approvals": [
    {
      "id": "APP-2025-001",
      "type": "requisition",
      "documentId": "REQ-2025-001",
      "title": "Furniture Purchase Request #1",
      "amount": 88608,
      "requestor": "User 1",
      "approver": "Approver 1",
      "status": "approved",
      "priority": "medium",
      "submittedAt": "2025-06-01T00:00:00Z",
      "dueDate": "2025-06-04T00:00:00Z"
    },
    {
      "id": "APP-2025-002",
      "type": "requisition",
      "documentId": "REQ-2025-002",
      "title": "Fixtures Purchase Request #2",
      "amount": 206925,
      "requestor": "User 2",
      "approver": "Approver 2",
      "status": "approved",
      "priority": "medium",
      "submittedAt": "2025-06-03T00:00:00Z",
      "dueDate": "2025-06-06T00:00:00Z"
    },
    {
      "id": "APP-2025-003",
      "type": "requisition",
      "documentId": "REQ-2025-003",
      "title": "Furniture Purchase Request #3",
      "amount": 125125,
      "requestor": "User 3",
      "approver": "Approver 3",
      "status": "approved",
      "priority": "medium",
      "submittedAt": "2025-06-05T00:00:00Z",
      "dueDate": "2025-06-08T00:00:00Z"
    },
    {
      "id": "APP-2025-004",
      "type": "requisition",
      "documentId": "REQ-2025-004",
      "title": "Apparel Purchase Request #4",
      "amount": 19063,
      "requestor": "User 4",
      "approver": "Approver 4",
      "status": "approved",
      "priority": "medium",
      "submittedAt": "2025-06-07T00:00:00Z",
      "dueDate": "2025-06-10T00:00:00Z"
    },
    {
      "id": "APP-2025-005",
      "type": "requisition",
      "documentId": "REQ-2025-005",
      "title": "Logistics Purchase Request #5",
      "amount": 44826,
      "requestor": "User 5",
      "approver": "Approver 5",
      "status": "approved",
      "priority": "medium",
      "submittedAt": "2025-06-09T00:00:00Z",
      "dueDate": "2025-06-12T00:00:00Z"
    }
  ]
};

export { mockData };