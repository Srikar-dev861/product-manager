import React from "react";
import {
  FunnelIcon,
  MagnifyingGlassIcon,
  TagIcon,
  CubeIcon,
  PlusCircleIcon,
  CloudArrowUpIcon,
  BarsArrowDownIcon
} from "@heroicons/react/24/outline";

const FiltersAndActions = ({
  filters,
  onFilterChange,
  onCategoryChange,
  onSortChange,
  onFileUpload,
  onOpenAddForm,
  allCategories,
}) => {
  return (
    <div className="bg-[#F4EDE4] p-4 rounded-2xl shadow-lg border border-gray-300 mb-8"> 
      
      <div className="flex justify-between items-center mb-4"> 
        <h2 className="text-xl font-bold text-[#1A3D6B] flex items-center"> 
          <FunnelIcon className="h-5 w-5 mr-2" /> Filters
        </h2>
        <button
          onClick={onOpenAddForm}
          className="bg-[#1A3D6B] text-[#F4EDE4] px-4 py-1.5 rounded-xl font-semibold hover:scale-105 transition transform shadow-md flex items-center text-sm" // Smaller button
        >
          <PlusCircleIcon className="inline h-4 w-4 mr-1" /> Add Product
        </button>
      </div>

    
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4"> 
        
        <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm">
          <span className="flex items-center text-[#1A3D6B] font-semibold mb-2 text-sm"> 
            <MagnifyingGlassIcon className="h-4 w-4 mr-2" /> Price Range
          </span>
          <div className="flex space-x-2">
            <input
              type="number"
              name="minPrice"
              placeholder="Min"
              value={filters.minPrice}
              onChange={onFilterChange}
              className="w-1/2 p-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3D6B] focus:border-transparent text-sm"
            />
            <input
              type="number"
              name="maxPrice"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={onFilterChange}
              className="w-1/2 p-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3D6B] focus:border-transparent text-sm"
            />
          </div>
        </div>

       
        <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm"> 
          <span className="flex items-center text-[#1A3D6B] font-semibold mb-2 text-sm"> 
            <CubeIcon className="h-4 w-4 mr-2" /> Stock Range
          </span>
          <div className="flex space-x-2"> 
            <input
              type="number"
              name="minStock"
              placeholder="Min"
              value={filters.minStock}
              onChange={onFilterChange}
              className="w-1/2 p-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3D6B] focus:border-transparent text-sm"
            />
            <input
              type="number"
              name="maxStock"
              placeholder="Max"
              value={filters.maxStock}
              onChange={onFilterChange}
              className="w-1/2 p-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3D6B] focus:border-transparent text-sm"
            />
          </div>
        </div>

        
        <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm">
          <span className="flex items-center text-[#1A3D6B] font-semibold mb-2 text-sm"> 
            <TagIcon className="h-4 w-4 mr-2" /> Categories
          </span>
          <div className="flex flex-wrap gap-1.5"> 
            {allCategories.map((cat) => (
              <label
                key={cat}
                className="flex items-center bg-gray-50 px-2 py-0.5 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition text-xs" // Smaller category buttons
              >
                <input
                  type="checkbox"
                  checked={filters.categories.includes(cat)}
                  onChange={() => onCategoryChange(cat)}
                  className="mr-1 accent-[#1A3D6B] h-3 w-3" 
                />
                <span className="text-[#1A3D6B] font-medium">{cat}</span>
              </label>
            ))}
          </div>
        </div>

       
        <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm flex flex-col space-y-2 justify-center"> {/* Reduced padding and changed to flex-col */}
          <label className="flex items-center space-x-2 text-sm"> 
            <input
              type="checkbox"
              name="showLowStock"
              checked={filters.showLowStock}
              onChange={onFilterChange}
              className="accent-[#1A3D6B] h-4 w-4"
            />
            <span className="text-[#1A3D6B] font-medium">Low Stock</span>
          </label>
          <label className="flex items-center space-x-2 text-sm"> 
            <input
              type="checkbox"
              name="showOutOfStock"
              checked={filters.showOutOfStock}
              onChange={onFilterChange}
              className="accent-[#1A3D6B] h-4 w-4"
            />
            <span className="text-[#1A3D6B] font-medium">Out of Stock</span>
          </label>
        </div>

      
        <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm"> 
          <label className="block text-[#1A3D6B] font-semibold mb-2 text-sm">
            <BarsArrowDownIcon className="inline h-4 w-4 mr-2" /> Sort By
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full p-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3D6B] focus:border-transparent text-sm" // Adjusted padding and text size
          >
            <option value="name-asc">Name (A-Z)</option>
            <option value="price-low">Price (Low → High)</option>
            <option value="price-high">Price (High → Low)</option>
            <option value="stock-low">Stock (Low → High)</option>
            <option value="stock-high">Stock (High → Low)</option>
          </select>
        </div>

       
        <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm"> 
          <label className="block text-[#1A3D6B] font-semibold mb-2 text-sm"> 
            <CloudArrowUpIcon className="inline h-4 w-4 mr-2" /> Upload CSV
          </label>
          <input
            type="file"
            accept=".csv,text/csv"
            onChange={onFileUpload}
            className="w-full p-1.5 border border-gray-300 rounded-lg cursor-pointer text-xs text-gray-700
                       file:mr-3 file:py-1.5 file:px-3
                       file:rounded-lg file:border-0
                       file:text-xs file:font-semibold
                       file:bg-[#1A3D6B] file:text-white
                       hover:file:bg-[#133054] hover:file:cursor-pointer" 
          />
        </div>
      </div>
    </div>
  );
};

export default FiltersAndActions;