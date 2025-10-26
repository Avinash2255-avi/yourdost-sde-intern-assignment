import React from "react";

export default function Pagination({ page, totalPages, onPageChange }) {
  if (!totalPages || totalPages <= 1) return null;
  const prev = () => onPageChange(Math.max(1, page - 1));
  const next = () => onPageChange(Math.min(totalPages, page + 1));
  return (
    <div className="pager" aria-hidden={totalPages <= 1}>
      <button className="btn" onClick={prev} disabled={page === 1}>Prev</button>
      <div className="center">Page {page} of {totalPages}</div>
      <button className="btn" onClick={next} disabled={page === totalPages}>Next</button>
    </div>
  );
}
