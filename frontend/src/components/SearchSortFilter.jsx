import React from "react";

export default function SearchSortFilter({ search, setSearch, sortBy, setSortBy, filter, setFilter }) {
  return (
    <div className="controls" role="region" aria-label="Search and controls">
      <input
        className="input"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <select className="input small" value={sortBy.key} onChange={(e) => setSortBy(prev => ({ ...prev, key: e.target.value }))}>
          <option value="first_name">First Name</option>
          <option value="email">Email</option>
        </select>
        <select className="input small" value={sortBy.dir} onChange={(e) => setSortBy(prev => ({ ...prev, dir: e.target.value }))}>
          <option value="asc">Asc</option>
          <option value="desc">Desc</option>
        </select>
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <select className="input small" value={filter.type} onChange={(e) => setFilter({ type: e.target.value, value: "" })}>
          <option value="all">All</option>
          <option value="firstLetter">First Letter</option>
          <option value="domain">Email Domain</option>
        </select>

        {filter.type === "firstLetter" && (
          <input className="input" style={{ width: 60 }} value={filter.value} onChange={(e) => setFilter(prev => ({ ...prev, value: e.target.value.slice(0,1) }))} placeholder="A" />
        )}

        {filter.type === "domain" && (
          <input className="input" style={{ width: 160 }} value={filter.value} onChange={(e) => setFilter(prev => ({ ...prev, value: e.target.value }))} placeholder="reqres.in" />
        )}
      </div>
    </div>
  );
}
