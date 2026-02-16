import SearchBar from "./componet/searchbar";
import useProductSearch from "./hooks/SearchProduct";
import ProductList from "./componet/userlist";

function App() {
  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Tablet", price: 15000 },
    { id: 4, name: "Keyboard", price: 1000 },
    { id: 5, name: "Mouse", price: 500 },
    {id: 6, name: " EarPhone", price: 1500},
    {id: 7, name: "SmartPhone", price: 30000}
  ];

  const { searchTerm, setSearchTerm, filteredProducts } =
    useProductSearch(products);

  return (
    <div style={{ padding: "30px", fontFamily: "serif" }}>
      <h1>Product Search</h1>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <ProductList
        products={filteredProducts}
        total={products.length}
      />
    </div>
  );
}

export default App;
