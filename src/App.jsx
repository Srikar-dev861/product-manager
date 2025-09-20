import React, { useState, useEffect, useMemo } from 'react';
import { initialProducts } from './data';
import Header from './components/Header';
import FiltersAndActions from './components/Filters'; 
import ProductCard from './components/ProductCard';
import Papa from 'papaparse'; 
import { PlusCircleIcon, XCircleIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const maxPagesToShow = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
  let endPage = startPage + maxPagesToShow - 1;

  if (endPage > totalPages) {
    endPage = totalPages;
    startPage = Math.max(1, endPage - maxPagesToShow + 1);
  }

  const pages = [];
  for (let i = startPage; i <= endPage; i++) pages.push(i);

  return (
    <div className="flex flex-wrap justify-center mt-6 gap-2">
      <button onClick={() => onPageChange(1)} disabled={currentPage === 1} className="px-4 py-2 bg-gray-200 rounded-lg text-gray-700 hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold">First</button>
      <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} className="px-4 py-2 bg-gray-200 rounded-lg text-gray-700 hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold">Prev</button>
      {pages.map(p => (
        <button key={p} onClick={() => onPageChange(p)} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${p === currentPage ? 'bg-[#1A3D6B] text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>{p}</button>
      ))}
      <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} className="px-4 py-2 bg-gray-200 rounded-lg text-gray-700 hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold">Next</button>
      <button onClick={() => onPageChange(totalPages)} disabled={currentPage === totalPages} className="px-4 py-2 bg-gray-200 rounded-lg text-gray-700 hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold">Last</button>
    </div>
  );
};

const App = () => {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  const [filters, setFilters] = useState({
    minPrice: '', maxPrice: '', minStock: '', maxStock: '',
    categories: [], showLowStock: false, showOutOfStock: false,
    sortBy: 'name-asc',
  });

  const [editingProduct, setEditingProduct] = useState(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', stock: '', category: '', imageUrl: '' });
  const [addProductError, setAddProductError] = useState('');

 
  const allCategories = useMemo(() => {
    return [...new Set(products.map(p => p.category))].sort();
  }, [products]);

  
  const productsPerPage = 8;
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];
    if (filters.minPrice) filtered = filtered.filter(p => p.price >= parseFloat(filters.minPrice));
    if (filters.maxPrice) filtered = filtered.filter(p => p.price <= parseFloat(filters.maxPrice));
    if (filters.minStock) filtered = filtered.filter(p => p.stock >= parseInt(filters.minStock));
    if (filters.maxStock) filtered = filtered.filter(p => p.stock <= parseInt(filters.maxStock));
    if (filters.categories.length > 0) filtered = filtered.filter(p => filters.categories.includes(p.category));
    if (filters.showLowStock) filtered = filtered.filter(p => p.stock > 0 && p.stock <= 10);
    if (filters.showOutOfStock) filtered = filtered.filter(p => p.stock === 0);

    filtered.sort((a, b) => {
      if (filters.sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (filters.sortBy === 'price-low') return a.price - b.price;
      if (filters.sortBy === 'price-high') return b.price - a.price;
      if (filters.sortBy === 'stock-low') return a.stock - b.stock;
      if (filters.sortBy === 'stock-high') return b.stock - a.stock;
      return 0;
    });
    return filtered;
  }, [products, filters]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * productsPerPage;
    return filteredProducts.slice(startIndex, startIndex + productsPerPage);
  }, [filteredProducts, currentPage, productsPerPage]);

  const handlePageChange = (page) => setCurrentPage(page);

  const handleFilterChange = (e) => {
    if (e.target) {
      const { name, value, type, checked } = e.target;
      setFilters(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    } else setFilters(prev => ({ ...prev, ...e })); 
    setCurrentPage(1); 
  };

  const handleCategoryChange = (category) => {
    setFilters(prev => {
      const newCats = prev.categories.includes(category) 
        ? prev.categories.filter(c => c !== category) 
        : [...prev.categories, category];
      return { ...prev, categories: newCats };
    });
    setCurrentPage(1);
  };

  const handleSortChange = (sortByValue) => { setFilters(prev => ({ ...prev, sortBy: sortByValue })); setCurrentPage(1); };
  const handleEditClick = (product) => { setEditingProduct(product); setIsAddingProduct(false); };
  const handleEditSave = (updatedProduct) => { 
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    setEditingProduct(null);
  };
  const handleEditCancel = () => setEditingProduct(null);
  const handleDeleteProduct = (id) => setProducts(products.filter(p => p.id !== id));

  
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const newProductsData = results.data.map((item, index) => ({
            id: products.length + index + 1, 
            name: item.name,
            price: parseFloat(item.price),
            stock: parseInt(item.stock),
            category: item.category,
            imageUrl: item.imageUrl || `https://via.placeholder.com/150/cccccc/000000?text=${item.name.slice(0, 1)}`,
          }));
          setProducts(prevProducts => [...prevProducts, ...newProductsData]);
          alert(`Successfully uploaded and added ${newProductsData.length} products!`);
        },
        error: (error) => {
          alert(`Failed to parse file: ${error.message}`);
        }
      });
    }
  };
 

  const handleOpenAddForm = () => {
    setIsAddingProduct(true);
    setEditingProduct(null);
    setNewProduct({ name: '', price: '', stock: '', category: '', imageUrl: '' });
    setAddProductError('');
  };

  const handleAddProductChange = (e) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleAddProductSubmit = (e) => {
    e.preventDefault();
    const { name, price, stock, category, imageUrl } = newProduct;
    if (!name || !price || !stock || !category) { setAddProductError('All fields (Name, Price, Stock, Category) are required.'); return; }

    const priceNum = parseFloat(price);
    const stockNum = parseInt(stock);

    if (isNaN(priceNum) || isNaN(stockNum) || priceNum < 0 || stockNum < 0) {
      setAddProductError('Price and Stock must be non-negative numbers.');
      return;
    }

    
    const existing = products.find(p => p.name.toLowerCase() === name.toLowerCase() && p.category.toLowerCase() === category.toLowerCase());
    if (existing) {
     
      setProducts(prev => prev.map(p => p.id === existing.id ? { ...p, stock: p.stock + stockNum } : p));
    } else {
      const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
      const added = { id: newId, name, price: priceNum, stock: stockNum, category, imageUrl: imageUrl || `https://via.placeholder.com/150/cccccc/000000?text=${name.slice(0, 1)}` };
      setProducts(prev => [...prev, added]);
    }

    setNewProduct({ name: '', price: '', stock: '', category: '', imageUrl: '' });
    setIsAddingProduct(false);
    setAddProductError('');
  };

  const handleAddProductCancel = () => {
    setIsAddingProduct(false);
    setNewProduct({ name: '', price: '', stock: '', category: '', imageUrl: '' });
    setAddProductError('');
  };

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EDEBE8] to-[#FFF8F2] text-[#1A3D6B] font-sans p-6 md:p-10">
      <div className="container mx-auto max-w-7xl">
        <Header />
        <FiltersAndActions
          filters={filters}
          onFilterChange={handleFilterChange}
          onCategoryChange={handleCategoryChange}
          onSortChange={handleSortChange}
          onFileUpload={handleFileUpload} 
          onOpenAddForm={handleOpenAddForm}
          allCategories={allCategories} 
        />

        {isAddingProduct && (
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200 mb-8 max-w-2xl mx-auto animate-fade-in">
            <div className="bg-[#F4EDE4] p-6 rounded-xl border border-gray-300"> 
              <h2 className="text-2xl font-extrabold text-[#1A3D6B] mb-4 flex items-center">
                <PlusCircleIcon className="h-7 w-7 text-[#1A3D6B] mr-3" /> Add New Product
              </h2>
              {addProductError && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 font-medium">{addProductError}</div>}
              <form onSubmit={handleAddProductSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="add-product-name" className="block text-sm font-semibold text-[#1A3D6B] mb-1">Product Name</label>
                    <input type="text" id="add-product-name" name="name" value={newProduct.name} onChange={handleAddProductChange} placeholder="e.g., Ergonomic Keyboard"
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3D6B] shadow-sm bg-white placeholder-gray-400" />
                  </div>
                  <div>
                    <label htmlFor="add-product-price" className="block text-sm font-semibold text-[#1A3D6B] mb-1">Price</label>
                    <input type="number" id="add-product-price" name="price" value={newProduct.price} onChange={handleAddProductChange} placeholder="e.g., 75.00"
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3D6B] shadow-sm bg-white placeholder-gray-400" />
                  </div>
                  <div>
                    <label htmlFor="add-product-stock" className="block text-sm font-semibold text-[#1A3D6B] mb-1">Stock</label>
                    <input type="number" id="add-product-stock" name="stock" value={newProduct.stock} onChange={handleAddProductChange} placeholder="e.g., 20"
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3D6B] shadow-sm bg-white placeholder-gray-400" />
                  </div>
                  <div>
                    <label htmlFor="add-product-category" className="block text-sm font-semibold text-[#1A3D6B] mb-1">Category</label>
                    <input type="text" id="add-product-category" name="category" value={newProduct.category} onChange={handleAddProductChange} placeholder="e.g., Electronics"
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3D6B] shadow-sm bg-white placeholder-gray-400" />
                  </div>
                  <div className="lg:col-span-2">
                    <label htmlFor="add-product-image" className="block text-sm font-semibold text-[#1A3D6B] mb-1">Image URL (optional)</label>
                    <input type="text" id="add-product-image" name="imageUrl" value={newProduct.imageUrl} onChange={handleAddProductChange} placeholder="e.g., https://via.placeholder.com/150"
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3D6B] shadow-sm bg-white placeholder-gray-400" />
                  </div>
                </div>
                <div className="flex space-x-3 mt-6">
                  <button type="submit" className="flex items-center bg-[#1A3D6B] text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-[#133054] transform hover:scale-105 transition shadow-md">
                    <PlusCircleIcon className="h-4 w-4 mr-1" /> Add Product
                  </button>
                  <button type="button" onClick={handleAddProductCancel} className="flex items-center bg-gray-500 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-gray-600 transform hover:scale-105 transition shadow-md">
                    <XCircleIcon className="h-4 w-4 mr-1" /> Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <h2 className="text-3xl font-extrabold text-[#1A3D6B] mb-6 mt-10 pb-3 border-b-2 border-gray-200 flex items-center">
          <MagnifyingGlassIcon className="h-8 w-8 text-[#1A3D6B] mr-3" />
          Product Listings ({filteredProducts.length})
        </h2>
        
        {paginatedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {paginatedProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                isEditing={editingProduct && editingProduct.id === product.id}
                onEditSave={handleEditSave}
                onEditCancel={handleEditCancel}
                onEditClick={handleEditClick}
                onDelete={handleDeleteProduct}
              />
            ))}
          </div>
        ) : (
          <div className="col-span-full text-center py-16 bg-white rounded-2xl shadow-lg border border-gray-200 text-gray-500 text-lg flex flex-col items-center justify-center">
            <MagnifyingGlassIcon className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <p className="font-semibold">No products match your current filters.</p>
            <p className="text-sm text-gray-400 mt-2">Try adjusting your filter settings or adding new products.</p>
          </div>
        )}

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
};

export default App;