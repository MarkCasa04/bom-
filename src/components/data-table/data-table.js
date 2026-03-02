"use client";

import React, { useState, useMemo, useEffect } from "react";

export default function DataTable({ items = [] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIds, setSelectedIds] = useState([]); // Select All state
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [list, setList] = useState([]);
  const [draggedItemId, setDraggedItemId] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    setList(items);
  }, [items]);

 
  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

 
  const filteredItems = useMemo(() => {
    return (list || []).filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [list, searchTerm]);

  const sortedItems = useMemo(() => {
    let sortableItems = [...filteredItems];
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === "asc" ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    return sortableItems;
  }, [filteredItems, sortConfig]);

  const totalPages = Math.ceil(sortedItems.length / itemsPerPage);
  const currentData = sortedItems.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );


  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(currentData.map((item) => item.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectItem = (e, id) => {
    e.stopPropagation();
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

 
  const handleDragStart = (id) => setDraggedItemId(id);
  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (targetId) => {
    if (!draggedItemId || draggedItemId === targetId) return;
    const newList = [...list];
    const draggedIndex = newList.findIndex(item => item.id === draggedItemId);
    const targetIndex = newList.findIndex(item => item.id === targetId);
    const temp = newList[draggedIndex];
    newList[draggedIndex] = newList[targetIndex];
    newList[targetIndex] = temp;
    setList(newList);
    setDraggedItemId(null);
  };

  return (
    <div style={{ display: "flex", gap: "20px", fontFamily: "sans-serif", overflowX: "hidden" }}>
      
      {/* TABLE SECTION */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ marginBottom: '15px' }}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            style={{ width: "100%", padding: "10px", borderRadius: "5px", border: "1px solid #ddd" }}
          />
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", background: "white" }}>
          <thead>
            <tr style={{ background: "#f4f4f4", textAlign: "left" }}>
              <th style={{ padding: "12px", border: "1px solid #ddd", width: "40px" }}>
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={currentData.length > 0 && selectedIds.length === currentData.length}
                />
              </th>
              <th onClick={() => requestSort("id")} style={{ padding: "12px", border: "1px solid #ddd", cursor: "pointer" }}>ID</th>
              <th onClick={() => requestSort("name")} style={{ padding: "12px", border: "1px solid #ddd", cursor: "pointer" }}>Product Name</th>
              <th onClick={() => requestSort("price")} style={{ padding: "12px", border: "1px solid #ddd", cursor: "pointer" }}>Price</th>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>Category</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((item) => (
              <tr 
                key={item.id}
                draggable
                onDragStart={() => handleDragStart(item.id)}
                onDragOver={handleDragOver}
                onDrop={() => handleDrop(item.id)}
                onClick={() => setSelectedProduct(item)}
                style={{ 
                  cursor: "pointer", 
                  background: selectedProduct?.id === item.id ? "#e3f2fd" : (selectedIds.includes(item.id) ? "#f1faff" : "white")
                }}
              >
                <td style={{ padding: "12px", border: "1px solid #ddd" }} onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(item.id)}
                    onChange={(e) => handleSelectItem(e, item.id)}
                  />
                </td>
                <td style={{ padding: "12px", border: "1px solid #ddd" }}>⣿ {item.id}</td>
                <td style={{ padding: "12px", border: "1px solid #ddd" }}>{item.name}</td>
                <td style={{ padding: "12px", border: "1px solid #ddd" }}>₱{item.price.toLocaleString()}</td>
                <td style={{ padding: "12px", border: "1px solid #ddd" }}>{item.category}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div style={{ marginTop: "15px", display: "flex", justifyContent: "center", gap: "10px", alignItems: "center" }}>
          <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Prev</button>
          <span style={{ fontSize: '14px' }}>{currentPage} / {totalPages}</span>
          <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Next</button>
        </div>
      </div>

      {/* SIDE PANEL */}
      <div style={{ 
        width: selectedProduct ? "350px" : "0px", 
        transition: "0.3s ease", 
        background: "#fff", 
        boxShadow: "-5px 0 15px rgba(0,0,0,0.1)",
        height: "100vh",
        position: "sticky",
        top: "0",
        overflow: "hidden",
        borderLeft: selectedProduct ? "1px solid #ddd" : "none"
      }}>
        {selectedProduct && (
          <div style={{ padding: "25px", minWidth: "350px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>Product Details</h2>
              <button onClick={() => setSelectedProduct(null)} style={{ cursor: "pointer", border: 'none', background: '#eee', borderRadius: '50%', width: '30px', height: '30px' }}>✕</button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ borderBottom: '1px solid #d88787', paddingBottom: '10px' }}>
                    <small style={{ color: '#040a0af3' }}>NAME</small>
                    <div style={{ fontWeight: 'bold', fontSize: '18px' }}>{selectedProduct.name}</div>
                </div>
                <div style={{ borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                    <small style={{ color: '#070707e8' }}>PRICE</small>
                    <div style={{ fontWeight: 'bold', fontSize: '18px', color: '#28a745' }}>₱{selectedProduct.price.toLocaleString()}</div>
                </div>
                <div style={{ borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                    <small style={{ color: '#888' }}>CATEGORY</small>
                    <div style={{ fontWeight: 'bold' }}>{selectedProduct.category}</div>
                </div>
                <div>
                    <small style={{ color: '#888' }}>ID</small>
                    <div style={{ fontWeight: 'bold' }}>#{selectedProduct.id}</div>
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
