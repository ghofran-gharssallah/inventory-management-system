import { useState } from "react";
import { createProduct ,updateProduct} from "../services/ProductService";
import "../styles/dashboard.css";

function ProductForm({onClose,onProductAdded,productToEdit}) {

const [formData, setFormData] = useState({
    name: productToEdit?.name || "",
    category: productToEdit?.category || "",
    price: productToEdit?.price || "",
    quantity: productToEdit?.quantity || "",
    stockStatus: productToEdit?.stockStatus || "In Stock",
});

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Handle form submit
    const handleSubmit = async (e) => {

    e.preventDefault();

    try {

        if (productToEdit) {

            await updateProduct(
                productToEdit._id,
                formData
            );

        } else {

            await createProduct(formData);

        }

        onProductAdded();

        onClose();

    } catch (error) {

        console.error(error);

        alert("Operation failed.");

    }

};

    return (
        <div className="modal-overlay">

            <div className="modal">

                <h2>
                    {productToEdit ? "Edit Product" : "Add Product"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Product Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="category"
                        placeholder="Category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="quantity"
                        placeholder="Quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="stockStatus"
                        value={formData.stockStatus}
                        onChange={handleChange}
                    >
                        <option value="In Stock">In Stock</option>
                        <option value="Low Stock">Low Stock</option>
                        <option value="Out of Stock">Out of Stock</option>
                    </select>

                    <div className="modal-buttons">

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="save-btn"
                        >
                            {productToEdit ? "Update Product" : "Save Product"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default ProductForm;