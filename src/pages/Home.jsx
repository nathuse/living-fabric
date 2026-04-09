import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import { Link } from "react-router-dom";

export default function Home() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        getProducts().then(data => {
            console.log("API DATA:", data);
            setProducts(data);
        });
    }, []);

    return (
        <div style={{ padding: "20px"}}>
            <h1>the Living fabric</h1>
            
            <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "20px"
            }}
        >
            {products.map(({ node }) => (
  <Link to={`/product/${encodeURIComponent(node.id)}`} key={node.id}>
    <div style={{
      border: "1px solid #e0e0d1",
      borderRadius: "12px",
      padding: "10px",
      background: "#ffffff",
      transition: "0.3s",
      cursor: "pointer"
    }}>
      <img
        src={node.images.edges[0]?.node.url}
        alt={node.title}
        style={{
          width: "100%",
          borderRadius: "10px"
        }}
      />
      <h3 style={{ fontSize: "16px", marginTop: "10px" }}>
        {node.title}
      </h3>
      <p style={{ color: "#588157", fontWeight: "bold" }}>
        ${node.variants.edges[0]?.node.price.amount}
      </p>
    </div>
  </Link>
))}
            
            </div>
        </div>
    );
}