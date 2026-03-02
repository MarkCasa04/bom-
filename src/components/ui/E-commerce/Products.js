import React from "react";

const products = [
  { id: 1, name: "Hoodie", price: "$15" },
  { id: 2, name: "T-Shirt", price: "$17" },
  { id: 3, name: "Jacket", price: "$16" },
  { id: 4, name: "Grey T-Shirt", price: "$10" },
  { id: 5, name: "Cotton Shirt", price: "$13" },
  { id: 6, name: "Red Dress", price: "$11" },
  { id: 7, name: "Formal Shirt", price: "$22" },
  { id: 8, name: "Thermal", price: "$25" },
];

export default function Products() {
  return (
    <section className="products" style={{ 
      padding: "80px 40px", // Mas malaking space sa itaas at ibaba
      backgroundColor: "#fcfcfc" // Light background para kitang-kita ang pagitan
    }}>
      <h2 style={{ 
        textAlign: "center", 
        marginBottom: "60px", 
        fontSize: "2.8rem",
        letterSpacing: "1px"
      }}>
        Our Trendy Products
      </h2>
      
      <div className="product-grid" style={{
        display: "grid",
        // '1fr' means equal width, pero dahil sa 'gap', magkakahiwalay sila
        gridTemplateColumns: "repeat(4, 1fr)", 
        columnGap: "50px", // SOBRANG LAKING espasyo sa pagitan ng columns (horizontal)
        rowGap: "60px",    // SOBRANG LAKING espasyo sa pagitan ng rows (vertical)
        maxWidth: "1500px", // Ginawang mas wide ang kabuuan
        margin: "0 auto"    // Sentro sa screen
      }}>
        
        {products.map((item) => (
          <div className="product-card" key={item.id} style={{
            border: "1px solid #eee",
            borderRadius: "20px",
            padding: "35px", 
            textAlign: "center",
            boxShadow: "0 15px 35px rgba(0,0,0,0.05)", // Malambot na shadow para malinis tingnan
            backgroundColor: "#fff",
            // Nilagyan ng transition para sa smooth na hover effect mamaya
            transition: "all 0.3s ease"
          }}>
            <div className="product-image" style={{
              height: "280px", 
              backgroundColor: "#f0f2f5",
              borderRadius: "15px",
              marginBottom: "25px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <span style={{ color: "#999" }}>Image Placeholder</span>
            </div>

            <h4 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "#333" }}>
              {item.name}
            </h4>

            <p style={{ 
              color: "#e74c3c", 
              fontWeight: "800", 
              fontSize: "2rem", 
              marginBottom: "20px" 
            }}>
              {item.price}
            </p>

            <button style={{
              backgroundColor: "#222",
              color: "white",
              border: "none",
              padding: "18px",
              borderRadius: "12px",
              cursor: "pointer",
              width: "100%",
              fontSize: "1.1rem",
              fontWeight: "bold",
              textTransform: "uppercase"
            }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
