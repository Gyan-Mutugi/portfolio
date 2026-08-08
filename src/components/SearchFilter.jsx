import React from 'react';

const SearchFilter = ({ searchTerm, setSearchTerm }) => {
  return (
   <div className="mb-6">
      <input 
        type="text" 
        placeholder="Search Projects" 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  ); 
};

export default SearchFilter;