import { FileText, Eye, Download, X } from 'lucide-react';

function AttachmentList({ attachments, onRemove }) {
  if (!attachments || attachments.length === 0) return null;
  
  return (
    <div className="mt-6">
      <h4 className="text-sm font-medium text-gray-700 mb-2">Attachments</h4>
      <div className="space-y-2">
        {attachments.map(attachment => (
          <div key={attachment.id} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
            <div className="flex items-center">
              <FileText className="w-5 h-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-900">{attachment.name}</p>
                <p className="text-xs text-gray-500">
                  {(attachment.size / 1024).toFixed(2)} KB • Uploaded by {attachment.uploadedBy}
                </p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button 
                className="text-gray-400 hover:text-gray-600"
                aria-label="View attachment"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button 
                className="text-gray-400 hover:text-gray-600"
                aria-label="Download attachment"
              >
                <Download className="w-4 h-4" />
              </button>
              <button 
                onClick={() => onRemove(attachment.id)}
                className="text-gray-400 hover:text-red-600"
                aria-label="Remove attachment"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AttachmentList;