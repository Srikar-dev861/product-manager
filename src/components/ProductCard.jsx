import React, { useState, useEffect } from 'react';

const ProductCard = ({ product = {}, isEditing, onEditSave, onEditCancel, onEditClick, onDelete }) => {
  const [editedProduct, setEditedProduct] = useState(product);
  const [editError, setEditError] = useState('');

  useEffect(() => { setEditedProduct(product || {}); }, [product]);

  const handleEditChange = e => {
    const { name, value } = e.target;
    setEditedProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    const price = parseFloat(editedProduct.price);
    const stock = parseInt(editedProduct.stock);
    if (isNaN(price) || isNaN(stock) || price < 0 || stock < 0) {
      setEditError('⚠️ Price and stock must be non-negative numbers.');
      return;
    }
    onEditSave({ ...editedProduct, price, stock });
    setEditError('');
  };

  if (isEditing) return (
    <div className="bg-[#F4EDE4] text-[#1A3D6B] p-6 rounded-2xl shadow-lg border border-[#E0E6ED] transition-transform duration-300">
      <h2 className="text-lg font-bold mb-4">Editing: {product.name || ''}</h2>
      {editError && <div className="text-red-500 mb-4">{editError}</div>}
      {['name','price','stock','category'].map(field => (
        <div key={field} className="mb-3">
          <label className="block text-sm font-semibold text-gray-700 mb-1">{field}</label>
          <input
            type={field==='price'||field==='stock'?'number':'text'}
            name={field}
            value={editedProduct[field] || ''}
            onChange={handleEditChange}
            className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3D6B] focus:border-transparent"
          />
        </div>
      ))}
      <div className="flex space-x-3 mt-4">
        <button onClick={handleSave} className="bg-[#1A3D6B] text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">Save</button>
        <button onClick={onEditCancel} className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition">Cancel</button>
      </div>
    </div>
  );

  const stockBadge = product.stock === 0 ? 'bg-red-500 text-white'
    : product.stock <= 10 ? 'bg-yellow-300 text-black'
    : 'bg-green-500 text-white';

  return (
    <div className="bg-[#F4EDE4] text-[#1A3D6B] p-6 rounded-2xl shadow-lg border border-[#E0E6ED] transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xl font-bold">{product.name || ''}</h2>
         
          <p className="text-gray-600 font-semibold">₹{Number(product.price || 0).toFixed(2)}</p>
        </div>
        <span className={`text-xs font-bold px-3 py-1 rounded-full ${stockBadge}`}>
          {product.stock===0?'Out of Stock':product.stock<=10?'Low Stock':'High Stock'}
        </span>
      </div>
      <div className="text-sm text-gray-700 mb-5">
        <p>📦 Stock: {product.stock || 0}</p>
        <p>🏷️ Category: {product.category || '-'}</p>
      </div>
      <div className="flex space-x-3">
        <button onClick={() => onEditClick(product)} className="bg-[#1A3D6B] text-white px-4 py-2 rounded-lg hover:scale-105 transition">Edit</button>
        <button onClick={() => onDelete(product.id)} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:scale-105 transition">Delete</button>
      </div>
    </div>
  );
};

export default ProductCard;