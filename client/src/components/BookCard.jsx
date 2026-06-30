import { ShoppingCart } from 'lucide-react';

export default function BookCard({ book, onOrder, showActions = false, onEdit, onDelete, isEditing, editData, setEditData, onSave, onCancel }) {
  const conditionColors = {
    'Like New': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Good': 'bg-amber-100 text-amber-700 border-amber-200',
    'Fair': 'bg-orange-100 text-orange-700 border-orange-200',
  };

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative">
        <img
          src={book.imageUrl}
          alt={book.title}
          className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${conditionColors[book.condition] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>
            {book.condition}
          </span>
        </div>
        {book.isSold && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-gray-800 text-white px-4 py-2 rounded-xl text-sm font-semibold tracking-wide">SOLD</span>
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-bold text-base text-gray-900 leading-tight line-clamp-2">{book.title}</h3>
          </div>
          <p className="text-gray-500 text-sm mb-3">by {book.author}</p>

          <div className="flex items-center justify-between mb-3">
            <span className="text-indigo-600 font-bold text-xl">₹{book.price}</span>
            <span className="text-xs text-gray-400 font-medium">{book.genre}</span>
          </div>

          <p className="text-gray-600 text-sm line-clamp-2 mb-4 leading-relaxed">{book.description}</p>
        </div>

        {isEditing ? (
          <div className="space-y-2 mt-auto">
            <input
              type="number"
              value={editData.price}
              onChange={(e) => setEditData({ ...editData, price: e.target.value })}
              className="w-full px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <select
              value={editData.condition}
              onChange={(e) => setEditData({ ...editData, condition: e.target.value })}
              className="w-full px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Like New">Like New</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
            </select>
            <textarea
              value={editData.description}
              onChange={(e) => setEditData({ ...editData, description: e.target.value })}
              className="w-full px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              rows="2"
            />
            <div className="flex gap-2">
              <button onClick={onSave} className="flex-1 bg-emerald-600 text-white py-1.5 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">Save</button>
              <button onClick={onCancel} className="flex-1 bg-gray-100 text-gray-700 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">Cancel</button>
            </div>
          </div>
        ) : (
          <div className="mt-auto">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400 font-medium">Seller: {book.sellerName}</span>
            </div>
            <div className="flex gap-2 mt-3">
              {showActions && (
                <>
                  <button onClick={onEdit} className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg text-sm font-semibold hover:bg-blue-100 transition-colors flex items-center justify-center gap-1">
                    Edit
                  </button>
                  <button onClick={onDelete} className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg text-sm font-semibold hover:bg-red-100 transition-colors flex items-center justify-center gap-1">
                    Delete
                  </button>
                </>
              )}
              {!showActions && onOrder && !book.isSold && (
                <button
                  onClick={onOrder}
                  className="w-full bg-indigo-600 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" /> Order Now
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
