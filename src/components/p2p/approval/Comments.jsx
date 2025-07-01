function Comments({ comments, poId }) {
  if (!comments || comments.length === 0) return null;
  
  const poComments = comments.filter(c => c.poId === poId);
  
  if (poComments.length === 0) return null;
  
  return (
    <div className="mt-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Comments</h3>
      <div className="space-y-4">
        {poComments.map(comment => (
          <div key={comment.id} className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between">
              <span className="font-medium text-gray-900">{comment.author}</span>
              <span className="text-sm text-gray-500">{new Date(comment.timestamp).toLocaleString()}</span>
            </div>
            <p className="mt-2 text-gray-700">{comment.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Comments;