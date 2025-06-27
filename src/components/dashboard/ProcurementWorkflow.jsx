import { motion } from 'framer-motion';

function ProcurementWorkflow() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">Procure-to-Pay Process Flow</h2>
      
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="relative">
          {/* Desktop Workflow */}
          <div className="hidden md:block">
            <div className="grid grid-cols-7 gap-4">
              {/* Step 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="col-span-1"
              >
                <div className="bg-blue-600 text-white rounded-lg p-4 h-full flex flex-col items-center justify-center text-center">
                  <div className="bg-white text-blue-600 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl mb-2">1</div>
                  <h3 className="font-semibold">Identify Needs</h3>
                </div>
              </motion.div>
              
              {/* Arrow */}
              <div className="flex items-center justify-center">
                <motion.div 
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.15 }}
                  className="w-full h-1 bg-blue-600"
                ></motion.div>
              </div>
              
              {/* Step 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="col-span-1"
              >
                <div className="bg-pink-500 text-white rounded-lg p-4 h-full flex flex-col items-center justify-center text-center">
                  <div className="bg-white text-pink-500 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl mb-2">2</div>
                  <h3 className="font-semibold">Create Requisitions</h3>
                </div>
              </motion.div>
              
              {/* Arrow */}
              <div className="flex items-center justify-center">
                <motion.div 
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.25 }}
                  className="w-full h-1 bg-pink-500"
                ></motion.div>
              </div>
              
              {/* Step 3 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="col-span-1"
              >
                <div className="bg-orange-500 text-white rounded-lg p-4 h-full flex flex-col items-center justify-center text-center">
                  <div className="bg-white text-orange-500 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl mb-2">3</div>
                  <h3 className="font-semibold">Requisition Approval</h3>
                </div>
              </motion.div>
              
              {/* Arrow */}
              <div className="flex items-center justify-center">
                <motion.div 
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.35 }}
                  className="w-full h-1 bg-orange-500"
                ></motion.div>
              </div>
              
              {/* Step 4 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="col-span-1"
              >
                <div className="bg-green-600 text-white rounded-lg p-4 h-full flex flex-col items-center justify-center text-center">
                  <div className="bg-white text-green-600 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl mb-2">4</div>
                  <h3 className="font-semibold">Create a PO</h3>
                </div>
              </motion.div>
            </div>
            
            <div className="h-16 relative">
              <motion.div 
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ delay: 0.45 }}
                className="absolute left-[calc(50%-0.125rem)] top-0 bottom-0 w-1 bg-purple-500"
              ></motion.div>
            </div>
            
            <div className="grid grid-cols-7 gap-4">
              {/* Step 8 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="col-span-1"
              >
                <div className="bg-red-500 text-white rounded-lg p-4 h-full flex flex-col items-center justify-center text-center">
                  <div className="bg-white text-red-500 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl mb-2">8</div>
                  <h3 className="font-semibold">Supplier Performance</h3>
                </div>
              </motion.div>
              
              {/* Arrow */}
              <div className="flex items-center justify-center">
                <motion.div 
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.75, transformOrigin: 'right' }}
                  className="w-full h-1 bg-red-500"
                ></motion.div>
              </div>
              
              {/* Step 7 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="col-span-1"
              >
                <div className="bg-blue-500 text-white rounded-lg p-4 h-full flex flex-col items-center justify-center text-center">
                  <div className="bg-white text-blue-500 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl mb-2">7</div>
                  <h3 className="font-semibold">Vendor Payment</h3>
                </div>
              </motion.div>
              
              {/* Arrow */}
              <div className="flex items-center justify-center">
                <motion.div 
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.65, transformOrigin: 'right' }}
                  className="w-full h-1 bg-blue-500"
                ></motion.div>
              </div>
              
              {/* Step 6 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="col-span-1"
              >
                <div className="bg-indigo-600 text-white rounded-lg p-4 h-full flex flex-col items-center justify-center text-center">
                  <div className="bg-white text-indigo-600 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl mb-2">6</div>
                  <h3 className="font-semibold">Invoice Approval</h3>
                </div>
              </motion.div>
              
              {/* Arrow */}
              <div className="flex items-center justify-center">
                <motion.div 
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.55, transformOrigin: 'right' }}
                  className="w-full h-1 bg-indigo-600"
                ></motion.div>
              </div>
              
              {/* Step 5 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="col-span-1"
              >
                <div className="bg-purple-500 text-white rounded-lg p-4 h-full flex flex-col items-center justify-center text-center">
                  <div className="bg-white text-purple-500 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl mb-2">5</div>
                  <h3 className="font-semibold">Goods Receipt</h3>
                </div>
              </motion.div>
            </div>
          </div>
          
          {/* Mobile Workflow */}
          <div className="md:hidden">
            <div className="space-y-4">
              {/* Step 1 */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="bg-blue-600 text-white rounded-lg p-4 flex items-center">
                  <div className="bg-white text-blue-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg mr-3">1</div>
                  <h3 className="font-semibold">Identify Needs</h3>
                </div>
              </motion.div>
              
              {/* Step 2 */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="bg-pink-500 text-white rounded-lg p-4 flex items-center">
                  <div className="bg-white text-pink-500 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg mr-3">2</div>
                  <h3 className="font-semibold">Create Requisitions</h3>
                </div>
              </motion.div>
              
              {/* Step 3 */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="bg-orange-500 text-white rounded-lg p-4 flex items-center">
                  <div className="bg-white text-orange-500 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg mr-3">3</div>
                  <h3 className="font-semibold">Requisition Approval</h3>
                </div>
              </motion.div>
              
              {/* Step 4 */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="bg-green-600 text-white rounded-lg p-4 flex items-center">
                  <div className="bg-white text-green-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg mr-3">4</div>
                  <h3 className="font-semibold">Create a PO</h3>
                </div>
              </motion.div>
              
              {/* Step 5 */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="bg-purple-500 text-white rounded-lg p-4 flex items-center">
                  <div className="bg-white text-purple-500 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg mr-3">5</div>
                  <h3 className="font-semibold">Goods Receipt</h3>
                </div>
              </motion.div>
              
              {/* Step 6 */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="bg-indigo-600 text-white rounded-lg p-4 flex items-center">
                  <div className="bg-white text-indigo-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg mr-3">6</div>
                  <h3 className="font-semibold">Invoice Approval</h3>
                </div>
              </motion.div>
              
              {/* Step 7 */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                <div className="bg-blue-500 text-white rounded-lg p-4 flex items-center">
                  <div className="bg-white text-blue-500 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg mr-3">7</div>
                  <h3 className="font-semibold">Vendor Payment</h3>
                </div>
              </motion.div>
              
              {/* Step 8 */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
              >
                <div className="bg-red-500 text-white rounded-lg p-4 flex items-center">
                  <div className="bg-white text-red-500 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg mr-3">8</div>
                  <h3 className="font-semibold">Supplier Performance</h3>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="bg-white p-6 rounded-xl shadow-sm"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Process Benefits</h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center mt-0.5">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <span className="ml-2">75% reduction in processing time (20 days → 5 days)</span>
            </li>
            <li className="flex items-start">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center mt-0.5">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <span className="ml-2">90%+ automation rate (reducing manual work from 70% to 15%)</span>
            </li>
            <li className="flex items-start">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center mt-0.5">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <span className="ml-2">95%+ early payment discount capture</span>
            </li>
            <li className="flex items-start">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center mt-0.5">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <span className="ml-2">Sub-48 hour exception resolution</span>
            </li>
            <li className="flex items-start">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center mt-0.5">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <span className="ml-2">Improved spend visibility and control</span>
            </li>
          </ul>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="bg-white p-6 rounded-xl shadow-sm"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Implementation Roadmap</h3>
          <div className="space-y-4">
            <div className="flex">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">1</div>
              <div className="ml-3">
                <h4 className="font-medium text-gray-900">Discovery & Planning (Weeks 1-2)</h4>
                <p className="text-sm text-gray-600">Process mapping, requirements gathering, and stakeholder alignment</p>
              </div>
            </div>
            
            <div className="flex">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">2</div>
              <div className="ml-3">
                <h4 className="font-medium text-gray-900">System Configuration (Weeks 3-6)</h4>
                <p className="text-sm text-gray-600">Technical setup, integration, and customization</p>
              </div>
            </div>
            
            <div className="flex">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">3</div>
              <div className="ml-3">
                <h4 className="font-medium text-gray-900">Testing & Training (Weeks 7-10)</h4>
                <p className="text-sm text-gray-600">User acceptance testing, training, and documentation</p>
              </div>
            </div>
            
            <div className="flex">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">4</div>
              <div className="ml-3">
                <h4 className="font-medium text-gray-900">Go-Live & Support (Weeks 11-12)</h4>
                <p className="text-sm text-gray-600">Deployment, hypercare support, and optimization</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ProcurementWorkflow;