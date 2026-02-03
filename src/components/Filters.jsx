import React from 'react'

export default function Filters({ search, setSearch, setStatus, setGender }) {
  return (
   <div className="filters">
      <input
        type="text"
        placeholder="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setStatus(e.target.value)}>
        <option value="">Status</option>
         <option value="">All</option>
        <option value="Alive">Alive</option>
        <option value="Dead">Dead</option>
        <option value="unknown">Unknown</option>
      </select>

      <select 
      onChange={(e) => setGender(e.target.value)}>
         <option value="">Gender</option>
        <option value="">All</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="unknown">Unknown</option>
      </select>
    </div>
  )
}
