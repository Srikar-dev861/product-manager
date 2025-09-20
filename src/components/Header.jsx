import React from 'react';
import { CubeTransparentIcon, UserCircleIcon, Bars3Icon } from '@heroicons/react/24/outline';

const Header = () => {
  return (
    <header className="flex justify-between items-center bg-[#F4EDE4] text-[#1A3D6B] p-5 shadow-lg rounded-2xl mb-8">
     
      <div className="flex items-center space-x-3">
        <CubeTransparentIcon className="h-8 w-8 text-[#4A90E2] transform hover:rotate-12 transition-transform duration-300" />
        <h1 className="text-3xl font-extrabold tracking-wide">PRODUCT FLOW</h1>
      </div>

      
      <div className="flex items-center space-x-6">
        <div className="flex space-x-2 items-center text-gray-500 hover:text-[#1A3D6B] cursor-pointer transition-colors duration-300">
          <UserCircleIcon className="h-6 w-6" />
          <span className="text-md font-semibold">Guest</span>
        </div>
        <Bars3Icon className="h-6 w-6 text-gray-500 hover:text-[#1A3D6B] cursor-pointer transition-colors duration-300" />
      </div>
    </header>
  );
};

export default Header;
