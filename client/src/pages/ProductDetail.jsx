import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="text-center py-5">
      <div className="spinner-border" style={{ color: "#c8a951" }}></div>
    </div>
  );

  if (!product) return (
    <div className="container py-5 text-center">
      <h3>Product not found</h3>
      <Link to="/products" className="btn mt-3" style={{ backgroundColor: "#1a1a2e", color: "#c8a951" }}>
        ← Back to Products
      </Link>
    </div>
  );

  return (
    <div className="container py-5">
      <Link to="/products" className="btn btn-sm mb-4" style={{ backgroundColor: "#1a1a2e", color: "#c8a951" }}>
        ← Back to Products
      </Link>
      <div className="row g-5">
        <div className="col-md-5">
          <div
            className="rounded-3 d-flex align-items-center justify-content-center"
            style={{ height: "300px", backgroundColor: "#f5f5f5", fontSize: "5rem" }}
          >
            {product.image
              ? <img src={`/api/uploads/${product.image}`} alt={product.name} style={{ maxHeight: "280px", objectFit: "contain" }} />
              : "🔩"
            }
          </div>
        </div>
        <div className="col-md-7">
          <span className="badge mb-3 px-3 py-2" style={{ backgroundColor: "#1a1a2e", color: "#c8a951" }}>
            {product.category}
          </span>
          <h2 className="fw-bold" style={{ color: "#1a1a2e" }}>{product.name}</h2>
          <p className="text-muted">{product.description}</p>
          {product.specifications && (
            <div>
              <h5 className="fw-bold mt-4 mb-3">Specifications</h5>
              <table className="table table-bordered">
                <tbody>
                  {Object.entries(product.specifications).map(([k, v]) => (
                    <tr key={k}>
                      <td className="fw-semibold" style={{ width: "40%", backgroundColor: "#f8f9fa" }}>{k}</td>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <Link
            to="/contact"
            className="btn mt-3 fw-bold px-4"
            style={{ backgroundColor: "#c8a951", color: "#1a1a2e" }}
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
