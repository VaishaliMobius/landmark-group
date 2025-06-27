import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useVendorOnboardingStore = create(
  persist(
    (set, get) => ({
      // Onboarding requests and applications
      onboardingRequests: [
        {
          id: 'VOR-2024-001',
          type: 'buyer_initiated',
          vendorName: 'TechSupply Inc.',
          vendorId: 'VEN-001',
          requestedBy: 'Sarah Wilson',
          department: 'Procurement',
          category: 'Technology',
          businessJustification: 'Existing vendor requiring formal onboarding process for compliance',
          status: 'completed',
          priority: 'medium',
          createdAt: '2024-01-10T10:30:00Z',
          estimatedValue: 485000,
          timeline: 'Q1 2024',
          contactInfo: {
            email: 'orders@techsupply.com',
            phone: '+1 (555) 123-4567',
            website: 'https://techsupply.com'
          },
          submissionProgress: 100
        },
        {
          id: 'VOR-2024-002',
          type: 'buyer_initiated',
          vendorName: 'Global Electronics',
          vendorId: 'VEN-002',
          requestedBy: 'Mike Chen',
          department: 'IT',
          category: 'Electronics',
          businessJustification: 'Strategic vendor for electronics procurement',
          status: 'completed',
          priority: 'high',
          createdAt: '2024-01-12T14:20:00Z',
          estimatedValue: 320000,
          timeline: 'Q1 2024',
          contactInfo: {
            email: 'sales@globalelectronics.com',
            phone: '+1 (555) 987-6543',
            website: 'https://globalelectronics.com'
          },
          submissionProgress: 100
        },
        {
          id: 'VOR-2024-003',
          type: 'buyer_initiated',
          vendorName: 'Office Plus',
          vendorId: 'VEN-003',
          requestedBy: 'Lisa Wang',
          department: 'Administration',
          category: 'Office Supplies',
          businessJustification: 'Preferred vendor for office supplies with excellent performance',
          status: 'completed',
          priority: 'low',
          createdAt: '2024-01-08T09:15:00Z',
          estimatedValue: 125000,
          timeline: 'Q1 2024',
          contactInfo: {
            email: 'contact@officeplus.com',
            phone: '+1 (555) 246-8135',
            website: 'https://officeplus.com'
          },
          submissionProgress: 100
        },
        {
          id: 'VOR-2024-004',
          type: 'self_service',
          vendorName: 'EcoTech Solutions',
          contactPerson: 'Michael Green',
          email: 'michael@ecotech.com',
          phone: '+1 (555) 234-5678',
          category: 'Environmental Services',
          status: 'document_review',
          priority: 'medium',
          createdAt: '2024-01-18T14:20:00Z',
          estimatedValue: 75000,
          submissionProgress: 85,
          currentStep: 'compliance_review'
        },
        {
          id: 'VOR-2024-005',
          type: 'buyer_initiated',
          vendorName: 'Advanced Manufacturing Solutions',
          requestedBy: 'John Anderson',
          department: 'Operations',
          category: 'Manufacturing',
          businessJustification: 'Need specialized manufacturing partner for Q2 production requirements',
          status: 'pending_vendor_response',
          priority: 'high',
          createdAt: '2024-01-20T10:30:00Z',
          estimatedValue: 250000,
          timeline: 'Q2 2024',
          contactInfo: {
            email: 'contact@advancedmfg.com',
            phone: '+1 (555) 987-6543',
            website: 'https://advancedmfg.com'
          },
          submissionProgress: 25
        }
      ],

      // Document processing with OCR simulation
      documentProcessing: [
        {
          id: 'DOC-2024-001',
          vendorId: 'VOR-2024-001',
          documentType: 'tax_certificate',
          fileName: 'techsupply-tax-cert-2024.pdf',
          status: 'verified',
          ocrResults: {
            taxId: '12-3456789',
            issuedDate: '2024-01-01',
            expiryDate: '2024-12-31',
            confidence: 0.98,
            extractedData: {
              companyName: 'TechSupply Inc.',
              address: '123 Technology Ave, San Francisco, CA 94105',
              status: 'Active'
            }
          },
          verificationStatus: 'verified',
          processedAt: '2024-01-10T15:30:00Z'
        },
        {
          id: 'DOC-2024-002',
          vendorId: 'VOR-2024-001',
          documentType: 'insurance_certificate',
          fileName: 'techsupply-insurance-2024.pdf',
          status: 'verified',
          ocrResults: {
            policyNumber: 'INS-TS789456',
            coverage: '$5,000,000',
            expiryDate: '2024-12-31',
            confidence: 0.95
          },
          verificationStatus: 'verified',
          processedAt: '2024-01-10T16:45:00Z'
        },
        {
          id: 'DOC-2024-003',
          vendorId: 'VOR-2024-002',
          documentType: 'tax_certificate',
          fileName: 'global-electronics-tax-cert.pdf',
          status: 'verified',
          ocrResults: {
            taxId: '98-7654321',
            issuedDate: '2024-01-01',
            expiryDate: '2024-12-31',
            confidence: 0.97,
            extractedData: {
              companyName: 'Global Electronics Corp.',
              address: '456 Commerce St, New York, NY 10001',
              status: 'Active'
            }
          },
          verificationStatus: 'verified',
          processedAt: '2024-01-12T15:30:00Z'
        },
        {
          id: 'DOC-2024-004',
          vendorId: 'VOR-2024-003',
          documentType: 'business_license',
          fileName: 'office-plus-license.pdf',
          status: 'verified',
          ocrResults: {
            licenseNumber: 'BL-OP456789',
            issuedDate: '2023-01-01',
            expiryDate: '2025-01-01',
            confidence: 0.93,
            extractedData: {
              companyName: 'Office Plus LLC',
              address: '789 Business Blvd, Chicago, IL 60601',
              status: 'Active'
            }
          },
          verificationStatus: 'verified',
          processedAt: '2024-01-08T14:20:00Z'
        },
        {
          id: 'DOC-2024-005',
          vendorId: 'VOR-2024-004',
          documentType: 'tax_certificate',
          fileName: 'ecotech-tax-certificate.pdf',
          status: 'processing',
          ocrResults: {
            taxId: '55-9876543',
            issuedDate: '2024-01-01',
            expiryDate: '2024-12-31',
            confidence: 0.89,
            extractedData: {
              companyName: 'EcoTech Solutions Inc.',
              address: '321 Green Way, Portland, OR 97201',
              status: 'Active'
            }
          },
          verificationStatus: 'pending',
          processedAt: '2024-01-18T15:30:00Z'
        }
      ],

      // ESG and AML compliance questionnaires
      complianceQuestionnaires: [
        {
          id: 'ESG-2024-001',
          vendorId: 'VOR-2024-001',
          type: 'esg',
          status: 'completed',
          score: 92,
          completedAt: '2024-01-11T10:00:00Z',
          responses: {
            environmentalPolicy: 'yes',
            carbonFootprintReporting: 'yes',
            wasteManagement: 'comprehensive',
            socialResponsibility: 'yes',
            diversityInclusion: 'formal_program',
            governanceStructure: 'board_oversight',
            ethicsPolicy: 'yes',
            whistleblowerPolicy: 'yes'
          },
          riskLevel: 'low'
        },
        {
          id: 'AML-2024-001',
          vendorId: 'VOR-2024-001',
          type: 'aml',
          status: 'completed',
          score: 95,
          completedAt: '2024-01-11T11:30:00Z',
          responses: {
            sanctionsScreening: 'passed',
            pepScreening: 'passed',
            ownershipStructure: 'transparent',
            sourceOfFunds: 'legitimate_business',
            geographicalRisk: 'low',
            businessModel: 'standard'
          },
          riskLevel: 'low'
        },
        {
          id: 'ESG-2024-002',
          vendorId: 'VOR-2024-002',
          type: 'esg',
          status: 'completed',
          score: 78,
          completedAt: '2024-01-13T10:00:00Z',
          responses: {
            environmentalPolicy: 'yes',
            carbonFootprintReporting: 'no',
            wasteManagement: 'basic',
            socialResponsibility: 'yes',
            diversityInclusion: 'informal',
            governanceStructure: 'owner_managed',
            ethicsPolicy: 'yes',
            whistleblowerPolicy: 'no'
          },
          riskLevel: 'medium'
        },
        {
          id: 'AML-2024-002',
          vendorId: 'VOR-2024-002',
          type: 'aml',
          status: 'completed',
          score: 88,
          completedAt: '2024-01-13T11:30:00Z',
          responses: {
            sanctionsScreening: 'passed',
            pepScreening: 'passed',
            ownershipStructure: 'transparent',
            sourceOfFunds: 'legitimate_business',
            geographicalRisk: 'medium',
            businessModel: 'standard'
          },
          riskLevel: 'low'
        },
        {
          id: 'ESG-2024-003',
          vendorId: 'VOR-2024-003',
          type: 'esg',
          status: 'completed',
          score: 96,
          completedAt: '2024-01-09T10:00:00Z',
          responses: {
            environmentalPolicy: 'yes',
            carbonFootprintReporting: 'yes',
            wasteManagement: 'comprehensive',
            socialResponsibility: 'yes',
            diversityInclusion: 'formal_program',
            governanceStructure: 'board_oversight',
            ethicsPolicy: 'yes',
            whistleblowerPolicy: 'yes'
          },
          riskLevel: 'low'
        }
      ],

      // Real-time risk scoring
      riskScoring: [
        {
          vendorId: 'VOR-2024-001',
          overallScore: 94,
          lastUpdated: '2024-01-11T12:00:00Z',
          factors: {
            financial: { score: 92, weight: 0.3, status: 'excellent' },
            compliance: { score: 95, weight: 0.25, status: 'excellent' },
            operational: { score: 94, weight: 0.2, status: 'excellent' },
            esg: { score: 92, weight: 0.15, status: 'excellent' },
            geographical: { score: 98, weight: 0.1, status: 'excellent' }
          },
          watchListStatus: 'clear',
          alerts: []
        },
        {
          vendorId: 'VOR-2024-002',
          overallScore: 83,
          lastUpdated: '2024-01-13T12:00:00Z',
          factors: {
            financial: { score: 85, weight: 0.3, status: 'good' },
            compliance: { score: 88, weight: 0.25, status: 'good' },
            operational: { score: 82, weight: 0.2, status: 'good' },
            esg: { score: 78, weight: 0.15, status: 'fair' },
            geographical: { score: 80, weight: 0.1, status: 'good' }
          },
          watchListStatus: 'clear',
          alerts: []
        },
        {
          vendorId: 'VOR-2024-003',
          overallScore: 96,
          lastUpdated: '2024-01-09T12:00:00Z',
          factors: {
            financial: { score: 95, weight: 0.3, status: 'excellent' },
            compliance: { score: 98, weight: 0.25, status: 'excellent' },
            operational: { score: 96, weight: 0.2, status: 'excellent' },
            esg: { score: 96, weight: 0.15, status: 'excellent' },
            geographical: { score: 95, weight: 0.1, status: 'excellent' }
          },
          watchListStatus: 'clear',
          alerts: []
        }
      ],

      // Watch-list checks
      watchListChecks: [
        {
          id: 'WL-2024-001',
          vendorId: 'VOR-2024-001',
          checkType: 'sanctions',
          status: 'clear',
          checkedAt: '2024-01-11T09:00:00Z',
          sources: ['OFAC', 'UN', 'EU', 'UK'],
          results: {
            matches: 0,
            falsePositives: 0,
            confidence: 0.99
          }
        },
        {
          id: 'WL-2024-002',
          vendorId: 'VOR-2024-001',
          checkType: 'pep',
          status: 'clear',
          checkedAt: '2024-01-11T09:15:00Z',
          results: {
            matches: 0,
            confidence: 0.97
          }
        },
        {
          id: 'WL-2024-003',
          vendorId: 'VOR-2024-002',
          checkType: 'sanctions',
          status: 'clear',
          checkedAt: '2024-01-13T09:00:00Z',
          sources: ['OFAC', 'UN', 'EU', 'UK'],
          results: {
            matches: 0,
            falsePositives: 0,
            confidence: 0.98
          }
        },
        {
          id: 'WL-2024-004',
          vendorId: 'VOR-2024-003',
          checkType: 'sanctions',
          status: 'clear',
          checkedAt: '2024-01-09T09:00:00Z',
          sources: ['OFAC', 'UN', 'EU', 'UK'],
          results: {
            matches: 0,
            falsePositives: 0,
            confidence: 0.99
          }
        }
      ],

      // Approval workflows
      approvalWorkflows: [
        {
          id: 'AWF-2024-001',
          vendorId: 'VOR-2024-001',
          currentStep: 'completed',
          status: 'approved',
          steps: [
            {
              step: 'document_verification',
              assignee: 'System',
              status: 'completed',
              completedAt: '2024-01-10T17:00:00Z',
              notes: 'All documents verified successfully'
            },
            {
              step: 'compliance_analyst',
              assignee: 'Jennifer Martinez',
              status: 'completed',
              completedAt: '2024-01-11T14:30:00Z',
              notes: 'ESG and AML compliance verified'
            },
            {
              step: 'procurement_manager',
              assignee: 'Sarah Wilson',
              status: 'completed',
              completedAt: '2024-01-12T10:15:00Z',
              notes: 'Approved for strategic technology partnership'
            },
            {
              step: 'final_approval',
              assignee: 'John Anderson',
              status: 'completed',
              completedAt: '2024-01-12T16:45:00Z',
              notes: 'Final approval granted'
            }
          ]
        },
        {
          id: 'AWF-2024-002',
          vendorId: 'VOR-2024-002',
          currentStep: 'completed',
          status: 'approved',
          steps: [
            {
              step: 'document_verification',
              assignee: 'System',
              status: 'completed',
              completedAt: '2024-01-12T17:00:00Z',
              notes: 'Documents verified with minor discrepancies resolved'
            },
            {
              step: 'compliance_analyst',
              assignee: 'Jennifer Martinez',
              status: 'completed',
              completedAt: '2024-01-13T15:00:00Z',
              notes: 'Medium risk profile acceptable for electronics category'
            },
            {
              step: 'procurement_manager',
              assignee: 'Sarah Wilson',
              status: 'completed',
              completedAt: '2024-01-14T11:30:00Z',
              notes: 'Approved with quarterly performance reviews'
            },
            {
              step: 'final_approval',
              assignee: 'John Anderson',
              status: 'completed',
              completedAt: '2024-01-14T14:20:00Z',
              notes: 'Approved for electronics procurement'
            }
          ]
        },
        {
          id: 'AWF-2024-003',
          vendorId: 'VOR-2024-003',
          currentStep: 'completed',
          status: 'approved',
          steps: [
            {
              step: 'document_verification',
              assignee: 'System',
              status: 'completed',
              completedAt: '2024-01-08T17:00:00Z',
              notes: 'All documents verified successfully'
            },
            {
              step: 'compliance_analyst',
              assignee: 'Jennifer Martinez',
              status: 'completed',
              completedAt: '2024-01-09T12:00:00Z',
              notes: 'Excellent ESG compliance profile'
            },
            {
              step: 'procurement_manager',
              assignee: 'Sarah Wilson',
              status: 'completed',
              completedAt: '2024-01-09T15:30:00Z',
              notes: 'Preferred vendor status recommended'
            },
            {
              step: 'final_approval',
              assignee: 'John Anderson',
              status: 'completed',
              completedAt: '2024-01-10T09:00:00Z',
              notes: 'Approved with preferred vendor status'
            }
          ]
        },
        {
          id: 'AWF-2024-004',
          vendorId: 'VOR-2024-004',
          currentStep: 'compliance_analyst',
          status: 'pending',
          steps: [
            {
              step: 'document_verification',
              assignee: 'System',
              status: 'completed',
              completedAt: '2024-01-18T17:00:00Z',
              notes: 'Documents under review'
            },
            {
              step: 'compliance_analyst',
              assignee: 'Jennifer Martinez',
              status: 'pending',
              assignedAt: '2024-01-19T08:00:00Z',
              dueDate: '2024-01-22T17:00:00Z'
            },
            {
              step: 'procurement_manager',
              assignee: 'Sarah Wilson',
              status: 'waiting'
            },
            {
              step: 'final_approval',
              assignee: 'John Anderson',
              status: 'waiting'
            }
          ]
        }
      ],

      // Contract generation and e-signatures
      contracts: [
        {
          id: 'CTR-2024-001',
          vendorId: 'VOR-2024-001',
          templateType: 'technology_services',
          status: 'executed',
          generatedAt: '2024-01-12T18:00:00Z',
          contractTerms: {
            duration: '3 years',
            paymentTerms: 'Net 30',
            deliveryTerms: 'FOB Destination',
            warrantyPeriod: '2 years',
            terminationClause: '60 days notice'
          },
          eSignature: {
            vendorSigned: true,
            companySigned: true,
            vendorSignedAt: '2024-01-13T10:30:00Z',
            companySignedAt: '2024-01-13T14:45:00Z'
          }
        },
        {
          id: 'CTR-2024-002',
          vendorId: 'VOR-2024-002',
          templateType: 'electronics_supply',
          status: 'executed',
          generatedAt: '2024-01-14T16:00:00Z',
          contractTerms: {
            duration: '2 years',
            paymentTerms: 'Net 15',
            deliveryTerms: 'FOB Origin',
            warrantyPeriod: '1 year',
            terminationClause: '30 days notice'
          },
          eSignature: {
            vendorSigned: true,
            companySigned: true,
            vendorSignedAt: '2024-01-15T09:20:00Z',
            companySignedAt: '2024-01-15T11:15:00Z'
          }
        },
        {
          id: 'CTR-2024-003',
          vendorId: 'VOR-2024-003',
          templateType: 'office_supplies',
          status: 'executed',
          generatedAt: '2024-01-10T10:00:00Z',
          contractTerms: {
            duration: '2 years',
            paymentTerms: 'Net 30',
            deliveryTerms: 'FOB Destination',
            warrantyPeriod: '6 months',
            terminationClause: '30 days notice'
          },
          eSignature: {
            vendorSigned: true,
            companySigned: true,
            vendorSignedAt: '2024-01-10T14:30:00Z',
            companySignedAt: '2024-01-10T16:20:00Z'
          }
        }
      ],

      // Banking and payment setup
      bankingSetup: [
        {
          vendorId: 'VOR-2024-001',
          status: 'verified',
          bankDetails: {
            bankName: 'Wells Fargo Bank',
            accountType: 'Business Checking',
            routingNumber: '121000248',
            accountNumber: '****4567',
            swiftCode: 'WFBIUS6S',
            verificationMethod: 'micro_deposits',
            verifiedAt: '2024-01-13T14:30:00Z'
          },
          paymentMethods: ['ACH', 'Wire Transfer', 'Check'],
          preferredMethod: 'ACH'
        },
        {
          vendorId: 'VOR-2024-002',
          status: 'verified',
          bankDetails: {
            bankName: 'Chase Bank',
            accountType: 'Business Checking',
            routingNumber: '021000021',
            accountNumber: '****8901',
            swiftCode: 'CHASUS33',
            verificationMethod: 'micro_deposits',
            verifiedAt: '2024-01-15T10:15:00Z'
          },
          paymentMethods: ['ACH', 'Wire Transfer'],
          preferredMethod: 'ACH'
        },
        {
          vendorId: 'VOR-2024-003',
          status: 'verified',
          bankDetails: {
            bankName: 'Bank of America',
            accountType: 'Business Checking',
            routingNumber: '026009593',
            accountNumber: '****2345',
            swiftCode: 'BOFAUS3N',
            verificationMethod: 'micro_deposits',
            verifiedAt: '2024-01-10T17:45:00Z'
          },
          paymentMethods: ['ACH', 'Wire Transfer', 'Check'],
          preferredMethod: 'ACH'
        }
      ],

      // ERP integration status
      erpIntegration: [
        {
          vendorId: 'VOR-2024-001',
          status: 'completed',
          systemType: 'SAP',
          vendorCode: 'V001-TECH',
          integrationSteps: [
            {
              step: 'vendor_master_creation',
              status: 'completed',
              description: 'Vendor master record created in SAP'
            },
            {
              step: 'payment_terms_setup',
              status: 'completed',
              description: 'Payment terms and methods configured'
            },
            {
              step: 'approval_workflow_config',
              status: 'completed',
              description: 'Approval workflows set up for vendor'
            },
            {
              step: 'go_live_confirmation',
              status: 'completed',
              description: 'Vendor is live and ready for transactions'
            }
          ]
        },
        {
          vendorId: 'VOR-2024-002',
          status: 'completed',
          systemType: 'SAP',
          vendorCode: 'V002-ELEC',
          integrationSteps: [
            {
              step: 'vendor_master_creation',
              status: 'completed',
              description: 'Vendor master record created in SAP'
            },
            {
              step: 'payment_terms_setup',
              status: 'completed',
              description: 'Payment terms and methods configured'
            },
            {
              step: 'approval_workflow_config',
              status: 'completed',
              description: 'Approval workflows set up for vendor'
            },
            {
              step: 'go_live_confirmation',
              status: 'completed',
              description: 'Vendor is live and ready for transactions'
            }
          ]
        },
        {
          vendorId: 'VOR-2024-003',
          status: 'completed',
          systemType: 'SAP',
          vendorCode: 'V003-OFFICE',
          integrationSteps: [
            {
              step: 'vendor_master_creation',
              status: 'completed',
              description: 'Vendor master record created in SAP'
            },
            {
              step: 'payment_terms_setup',
              status: 'completed',
              description: 'Payment terms and methods configured'
            },
            {
              step: 'approval_workflow_config',
              status: 'completed',
              description: 'Approval workflows set up for vendor'
            },
            {
              step: 'go_live_confirmation',
              status: 'completed',
              description: 'Vendor is live and ready for transactions'
            }
          ]
        }
      ],

      // Performance baselines
      performanceBaselines: [
        {
          vendorId: 'VOR-2024-001',
          establishedAt: '2024-01-13T18:00:00Z',
          metrics: {
            onTimeDelivery: { target: 95, baseline: 95 },
            qualityRating: { target: 4.5, baseline: 4.8 },
            responsiveness: { target: 24, baseline: 18 },
            invoiceAccuracy: { target: 98, baseline: 98 },
            costCompetitiveness: { target: 85, baseline: 85 }
          },
          reviewPeriod: 'quarterly',
          nextReview: '2024-04-13T18:00:00Z'
        },
        {
          vendorId: 'VOR-2024-002',
          establishedAt: '2024-01-15T12:00:00Z',
          metrics: {
            onTimeDelivery: { target: 95, baseline: 88 },
            qualityRating: { target: 4.5, baseline: 4.5 },
            responsiveness: { target: 24, baseline: 20 },
            invoiceAccuracy: { target: 98, baseline: 95 },
            costCompetitiveness: { target: 85, baseline: 92 }
          },
          reviewPeriod: 'quarterly',
          nextReview: '2024-04-15T12:00:00Z'
        },
        {
          vendorId: 'VOR-2024-003',
          establishedAt: '2024-01-10T18:30:00Z',
          metrics: {
            onTimeDelivery: { target: 95, baseline: 98 },
            qualityRating: { target: 4.5, baseline: 4.9 },
            responsiveness: { target: 24, baseline: 16 },
            invoiceAccuracy: { target: 98, baseline: 99 },
            costCompetitiveness: { target: 85, baseline: 78 }
          },
          reviewPeriod: 'quarterly',
          nextReview: '2024-04-10T18:30:00Z'
        }
      ],

      // Continuous monitoring alerts
      monitoringAlerts: [
        {
          id: 'ALT-2024-001',
          vendorId: 'VOR-2024-002',
          type: 'performance_decline',
          severity: 'medium',
          message: 'On-time delivery rate dropped below 90% threshold',
          createdAt: '2024-01-20T08:00:00Z',
          status: 'active',
          actionRequired: true,
          assignedTo: 'Sarah Wilson'
        },
        {
          id: 'ALT-2024-002',
          vendorId: 'VOR-2024-004',
          type: 'compliance_update',
          severity: 'low',
          message: 'ESG policy update available for review',
          createdAt: '2024-01-19T16:00:00Z',
          status: 'acknowledged',
          actionRequired: false,
          assignedTo: 'Jennifer Martinez'
        },
        {
          id: 'ALT-2024-003',
          vendorId: 'VOR-2024-001',
          type: 'contract_renewal',
          severity: 'medium',
          message: 'Contract renewal due in 90 days',
          createdAt: '2024-01-18T10:00:00Z',
          status: 'active',
          actionRequired: true,
          assignedTo: 'Legal Team'
        }
      ],

      // Analytics and SLA tracking
      analytics: {
        slaMetrics: {
          averageOnboardingTime: 12,
          documentProcessingTime: 1.5,
          approvalCycleTime: 4,
          complianceReviewTime: 2,
          overallSatisfactionScore: 4.6,
          onboardingSuccessRate: 95
        },
        monthlyStats: {
          newApplications: 15,
          completedOnboarding: 12,
          rejectedApplications: 1,
          pendingReview: 2,
          averageRiskScore: 88
        },
        trendData: [
          { month: 'Jan', applications: 15, completed: 12, avgTime: 12 },
          { month: 'Feb', applications: 18, completed: 15, avgTime: 11 },
          { month: 'Mar', applications: 22, completed: 18, avgTime: 10 },
          { month: 'Apr', applications: 25, completed: 21, avgTime: 9 },
          { month: 'May', applications: 28, completed: 24, avgTime: 8 },
          { month: 'Jun', applications: 30, completed: 26, avgTime: 8 }
        ]
      },

      // Actions
      createBuyerInitiatedRequest: (requestData) => {
        const newRequest = {
          id: `VOR-${Date.now()}`,
          type: 'buyer_initiated',
          ...requestData,
          status: 'pending_vendor_response',
          createdAt: new Date().toISOString(),
          submissionProgress: 25
        };
        
        set((state) => ({
          onboardingRequests: [newRequest, ...state.onboardingRequests]
        }));
        
        return newRequest;
      },

      submitSelfServiceApplication: (applicationData) => {
        const newApplication = {
          id: `VOR-${Date.now()}`,
          type: 'self_service',
          ...applicationData,
          status: 'document_upload',
          submissionProgress: 25,
          currentStep: 'document_upload',
          createdAt: new Date().toISOString()
        };
        
        set((state) => ({
          onboardingRequests: [newApplication, ...state.onboardingRequests]
        }));
        
        return newApplication;
      },

      processDocumentWithOCR: (vendorId, documentData) => {
        const processedDoc = {
          id: `DOC-${Date.now()}`,
          vendorId,
          ...documentData,
          status: 'processing',
          processedAt: new Date().toISOString(),
          ocrResults: get().simulateOCRProcessing(documentData.documentType),
          verificationStatus: 'pending'
        };
        
        set((state) => ({
          documentProcessing: [processedDoc, ...state.documentProcessing]
        }));
        
        setTimeout(() => {
          get().completeDocumentVerification(processedDoc.id);
        }, 2000);
        
        return processedDoc;
      },

      simulateOCRProcessing: (documentType) => {
        const ocrResults = {
          tax_certificate: {
            taxId: '12-3456789',
            issuedDate: '2024-01-01',
            expiryDate: '2024-12-31',
            confidence: 0.95,
            extractedData: {
              companyName: 'Sample Company Inc.',
              address: '123 Business St, City, State 12345',
              status: 'Active'
            }
          },
          insurance_certificate: {
            policyNumber: 'INS-789456123',
            coverage: '$2,000,000',
            expiryDate: '2024-12-31',
            confidence: 0.92
          },
          business_license: {
            licenseNumber: 'BL-456789',
            issuedDate: '2023-01-01',
            expiryDate: '2025-01-01',
            confidence: 0.88
          }
        };
        
        return ocrResults[documentType] || { confidence: 0.85 };
      },

      completeDocumentVerification: (docId) => {
        set((state) => ({
          documentProcessing: state.documentProcessing.map(doc =>
            doc.id === docId ? { ...doc, status: 'verified', verificationStatus: 'verified' } : doc
          )
        }));
      },

      submitComplianceQuestionnaire: (vendorId, questionnaireType, responses) => {
        const questionnaire = {
          id: `${questionnaireType.toUpperCase()}-${Date.now()}`,
          vendorId,
          type: questionnaireType,
          status: 'completed',
          score: get().calculateComplianceScore(responses),
          completedAt: new Date().toISOString(),
          responses,
          riskLevel: get().assessRiskLevel(responses)
        };
        
        set((state) => ({
          complianceQuestionnaires: [questionnaire, ...state.complianceQuestionnaires]
        }));
        
        get().updateRiskScoring(vendorId);
        
        return questionnaire;
      },

      calculateComplianceScore: (responses) => {
        const positiveResponses = Object.values(responses).filter(response => 
          response === 'yes' || response === 'comprehensive' || response === 'formal_program' || response === 'passed'
        ).length;
        
        return Math.min(100, (positiveResponses / Object.keys(responses).length) * 100);
      },

      assessRiskLevel: (responses) => {
        const score = get().calculateComplianceScore(responses);
        if (score >= 90) return 'low';
        if (score >= 70) return 'medium';
        return 'high';
      },

      performWatchListCheck: (vendorId, checkType) => {
        const check = {
          id: `WL-${Date.now()}`,
          vendorId,
          checkType,
          status: 'clear',
          checkedAt: new Date().toISOString(),
          sources: checkType === 'sanctions' ? ['OFAC', 'UN', 'EU', 'UK'] : ['Global PEP Database'],
          results: {
            matches: 0,
            falsePositives: 0,
            confidence: 0.95 + Math.random() * 0.04
          }
        };
        
        set((state) => ({
          watchListChecks: [check, ...state.watchListChecks]
        }));
        
        return check;
      },

      updateRiskScoring: (vendorId) => {
        const newScore = {
          vendorId,
          overallScore: 85 + Math.random() * 10,
          lastUpdated: new Date().toISOString(),
          factors: {
            financial: { score: 85, weight: 0.3, status: 'good' },
            compliance: { score: 92, weight: 0.25, status: 'excellent' },
            operational: { score: 88, weight: 0.2, status: 'good' },
            esg: { score: 85, weight: 0.15, status: 'good' },
            geographical: { score: 90, weight: 0.1, status: 'excellent' }
          },
          watchListStatus: 'clear',
          alerts: []
        };
        
        set((state) => ({
          riskScoring: state.riskScoring.filter(rs => rs.vendorId !== vendorId).concat(newScore)
        }));
      },

      setupBankingDetails: (vendorId, bankingData) => {
        const bankingSetup = {
          vendorId,
          status: 'pending_verification',
          bankDetails: {
            ...bankingData,
            verificationMethod: 'micro_deposits',
            verifiedAt: null
          },
          paymentMethods: ['ACH', 'Wire Transfer', 'Check'],
          preferredMethod: 'ACH'
        };
        
        set((state) => ({
          bankingSetup: state.bankingSetup.filter(bs => bs.vendorId !== vendorId).concat(bankingSetup)
        }));
        
        setTimeout(() => {
          get().verifyBankingDetails(vendorId);
        }, 3000);
        
        return bankingSetup;
      },

      verifyBankingDetails: (vendorId) => {
        set((state) => ({
          bankingSetup: state.bankingSetup.map(bs => 
            bs.vendorId === vendorId ? {
              ...bs,
              status: 'verified',
              bankDetails: {
                ...bs.bankDetails,
                verifiedAt: new Date().toISOString()
              }
            } : bs
          )
        }));
      },

      updateAnalytics: () => {
        const state = get();
        const completedOnboarding = state.onboardingRequests.filter(req => req.status === 'completed').length;
        const totalApplications = state.onboardingRequests.length;
        
        set((prevState) => ({
          analytics: {
            ...prevState.analytics,
            slaMetrics: {
              ...prevState.analytics.slaMetrics,
              onboardingSuccessRate: totalApplications > 0 ? (completedOnboarding / totalApplications) * 100 : 0
            },
            monthlyStats: {
              ...prevState.analytics.monthlyStats,
              newApplications: totalApplications,
              completedOnboarding,
              pendingReview: state.onboardingRequests.filter(req => req.status.includes('pending')).length
            }
          }
        }));
      }
    }),
    {
      name: 'vendor-onboarding-storage',
    }
  )
);

export { useVendorOnboardingStore };