import { useEffect, useState } from "react";

const PRODUCTS_URL = "/api/products";

const imagePlaceholderStyle = {
  width: "100%",
  height: "160px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#f0f0f0",
  color: "#888",
  fontSize: "14px",
};

function ProductImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <div style={imagePlaceholderStyle}>No image</div>;
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      style={{
        width: "100%",
        height: "160px",
        objectFit: "cover",
        display: "block",
      }}
    />
  );
}

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(PRODUCTS_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load products (${res.status})`);
        return res.json();
      })
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter((p) => {
    const q = search.toLowerCase().trim();
  
    if (!q) return true;
  
    return (
      (p.title || "").toLowerCase().includes(q) ||
      (p.brand || "").toLowerCase().includes(q) ||
      (p.category || "").toLowerCase().includes(q) ||
      (p.tags || []).some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Search</h1>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
        style={{ padding: "10px", width: "300px" }}
      />

      {loading && <p>Loading products...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {!loading && !error && (
        <>
          {search.trim() === "" ? (
            <p style={{ opacity: 0.6 }}>Start typing to search products...</p>
          ) : (
            <>
              <p>Showing {Math.min(filtered.length, 30)} of {filtered.length} results</p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "16px",
                  marginTop: "16px",
                }}
              >
                {filtered.slice(0, 30).map((p) => (
                  <div
                    key={p.id}
                    style={{
                      border: "1px solid #e0e0e0",
                      borderRadius: "8px",
                      overflow: "hidden",
                    }}
                  >
                    <ProductImage src={p.image} alt={p.title} />

                    <div style={{ padding: "12px" }}>
                      <div style={{ fontWeight: "bold", marginBottom: "4px" }}>
                        {p.title}
                      </div>
                      <div style={{ fontSize: "12px", opacity: 0.7, marginBottom: "8px" }}>
                        {p.brand} • {p.category}
                      </div>
                      <div>
                        {Number.isFinite(Number(p.price)) && Number(p.price) > 0
                        ? `$${Number(p.price).toFixed(2)}`
                        : "Price unavailable"}
                        </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

export default App;
