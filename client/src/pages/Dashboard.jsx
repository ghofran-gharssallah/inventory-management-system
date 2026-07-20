import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ProductTable from "../components/ProductTable";
import ProductForm from "../components/ProductForm";
import SearchBar from "../components/SearchBar";

import { getProducts } from "../services/ProductService";

import "../styles/dashboard.css";

function Dashboard() {

    const [products, setProducts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [stockStatus, setStockStatus] = useState("All");

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {

        try {

            const data = await getProducts();

            setProducts(data);

        } catch (error) {

            console.log(error);

        }

    };

    const handleProductAdded = () => {

        fetchProducts();

        setShowForm(false);

        setSelectedProduct(null);

    };

   
    const categories = [
        "All",
        ...new Set(products.map((product) => product.category))
    ];

    const filteredProducts = products.filter((product) => {

        const matchSearch =
            product.name.toLowerCase().includes(search.toLowerCase()) ||
            product.category.toLowerCase().includes(search.toLowerCase());

        const matchCategory =
            category === "All" || product.category === category;

        const matchStatus =
            stockStatus === "All" || product.stockStatus === stockStatus;

        return matchSearch && matchCategory && matchStatus;

    });

    return (

        <>

            <Navbar />

            <div className="dashboard">

                <div className="dashboard-header">

                    <div
                        className="search-container"
                        style={{
                            display: "flex",
                            gap: "12px",
                            alignItems: "center"
                        }}
                    >

                        <SearchBar
                            search={search}
                            setSearch={setSearch}
                        />

                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="search-input"
                            style={{ maxWidth: "180px" }}
                        >

                            {categories.map((cat) => (

                                <option key={cat} value={cat}>
                                    {cat}
                                </option>

                            ))}

                        </select>

                        <select
                            value={stockStatus}
                            onChange={(e) => setStockStatus(e.target.value)}
                            className="search-input"
                            style={{ maxWidth: "180px" }}
                        >

                            <option value="All">All Status</option>
                            <option value="In Stock">In Stock</option>
                            <option value="Low Stock">Low Stock</option>
                            <option value="Out of Stock">Out of Stock</option>

                        </select>

                    </div>

                    <button
                        className="add-btn"
                        onClick={() => {

                            setSelectedProduct(null);

                            setShowForm(true);

                        }}
                    >
                        + Add Product
                    </button>

                </div>

                <ProductTable
                    products={filteredProducts}
                    onEdit={(product) => {

                        setSelectedProduct(product);

                        setShowForm(true);

                    }}
                    onDelete={fetchProducts}
                />

            </div>

            {showForm && (

                <ProductForm
                    onClose={() => {

                        setShowForm(false);

                        setSelectedProduct(null);

                    }}
                    onProductAdded={handleProductAdded}
                    productToEdit={selectedProduct}
                />

            )}

        </>

    );

}

export default Dashboard;