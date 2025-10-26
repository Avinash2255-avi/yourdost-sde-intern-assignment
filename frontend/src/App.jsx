import React, { useEffect, useState } from "react";
import UserTable from "./components/UserTable";
import Pagination from "./components/Pagination";
import SearchSortFilter from "./components/SearchSortFilter";
import Spinner from "./components/Spinner";

const API_BASE = "http://localhost:4000/proxy/users";

export default function App() {
  const [users, setUsers] = useState([]); 
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);


  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState({ key: "first_name", dir: "asc" });
  const [filter, setFilter] = useState({ type: "all", value: "" });

  useEffect(() => {
    fetchPage(page);
  }, [page]);

  async function fetchPage(p = 1) {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}?page=${p}`);
      const data = await res.json();
      setUsers(data.data || []);
      setPage(data.page || p);
      setTotalPages(data.total_pages || 1);
    } catch (err) {
      console.error("Fetch error:", err);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }

  function handlePageChange(newPage) {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  }


  const processed = users
    .filter((u) => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      const fullName = `${u.first_name} ${u.last_name}`.toLowerCase();
      return fullName.includes(q) || (u.email || "").toLowerCase().includes(q);
    })
    .filter((u) => {
      if (filter.type === "all") return true;
      if (filter.type === "firstLetter") {
        return u.first_name && u.first_name.toLowerCase().startsWith((filter.value || "").toLowerCase());
      }
      if (filter.type === "domain") {
        return u.email && u.email.toLowerCase().endsWith("@" + (filter.value || "").toLowerCase());
      }
      return true;
    })
    .sort((a, b) => {
      const get = (o, k) => (o[k] || "").toString().toLowerCase();
      const A = get(a, sortBy.key);
      const B = get(b, sortBy.key);
      if (A < B) return sortBy.dir === "asc" ? -1 : 1;
      if (A > B) return sortBy.dir === "asc" ? 1 : -1;
      return 0;
    });

  return (
    <div className="app-container">
      <header className="header">
        <h1>User Directory</h1>
        <p className="sub">Fetches users from <code>reqres.in</code> • search • sort • filter • pagination</p>
      </header>

      <main>
        <SearchSortFilter
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
          filter={filter}
          setFilter={setFilter}
        />

        {loading ? <Spinner /> : <UserTable users={processed} />}

        <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
      </main>

      <footer className="footer">Tip: Use pagination buttons to load different server pages.</footer>
    </div>
  );
}
