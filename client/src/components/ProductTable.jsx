import { deleteProduct } from "../services/ProductService";
function ProductTable({products,onEdit,onDelete}) {

    return (

        <table className="product-table">

            <thead>

                <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>

            </thead>

            <tbody>

                {products.map((product) => (

                    <tr key={product._id}>

                        <td>{product.name}</td>

                        <td>{product.category}</td>

                        <td>${product.price}</td>

                        <td>{product.quantity}</td>

                        <td>{product.stockStatus}</td>
                        <td>
                        <button
                            className="edit-btn"
                            onClick={() => onEdit(product)}
                        >
                            Edit
                        </button>

                        <button
                                className="delete-btn"
                                onClick={async () => {

                                    const confirmDelete = window.confirm(
                                        "Are you sure you want to delete this product?"
                                    );

                                    if (!confirmDelete) return;

                                    try {

                                        await deleteProduct(product._id);

                                        onDelete();

                                    } catch (error) {

                                        console.error(error);

                                        alert("Failed to delete product.");

                                    }

                                }}
                            >
                                Delete
                        </button>
                        </td>
                    </tr>

                ))}

            </tbody>

        </table>

    );

}

export default ProductTable;