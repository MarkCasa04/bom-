"use client";

import DataTable from "./data-table";
import productsData from "./data.json";

export default function Page() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1 style={{ marginBottom: "1.5rem" }}>Inventory Management</h1>
      
      
      <DataTable items={productsData} />

      <style jsx global>{`
        .table-container { max-width: 900px; margin: 0 auto; }
        .search-input { 
          width: 100%; padding: 10px; margin-bottom: 20px; 
          border: 1px solid #ccc; border-radius: 4px;
        }
        .product-table { 
          width: 100%; border-collapse: collapse; margin-bottom: 20px; 
        }
        .product-table th, .product-table td { 
          border: 1px solid #ddd; padding: 12px; text-align: left; 
        }
        .product-table th { background-color: #f4f4f4; user-select: none; }
        .selected { background-color: #e3f2fd; }
        .pagination { display: flex; gap: 5px; justify-content: center; }
        .pagination button { 
          padding: 5px 10px; cursor: pointer; border: 1px solid #ccc; background: white;
        }
        .pagination button.active { background: #007bff; color: white; border-color: #007bff; }
        .pagination button:disabled { opacity: 0.5; cursor: not-allowed; }
      `}</style>
    </main>
  );
}
