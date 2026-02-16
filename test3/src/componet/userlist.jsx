function ProductList({ products, total }) {
  return (
    <div>
      <p>
        Showing {products.length} of {total} products
      </p>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {products.map((product) => (
          <li key={product.id} style={{ marginBottom: "8px" }}>
            {product.name} - ₹{product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
