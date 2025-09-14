"use client"
import { createContext, useState, useContext } from 'react';

// 1. ایجاد کانتکست
const SearchContext = createContext();

// 2. ساخت Provider
export const SearchProvider = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <SearchContext.Provider value={{ searchTerm, setSearchTerm }}>
      {children}
    </SearchContext.Provider>
  );
};

// 3. ساخت Hook برای استفاده راحت‌تر
export const useSearch = () => useContext(SearchContext);
