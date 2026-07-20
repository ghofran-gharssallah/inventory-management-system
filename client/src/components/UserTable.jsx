import { deleteUser } from "../services/UserService";

function UserTable({
    users,
    onEdit,
    onUserDeleted
}) {

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) return;

        try {

            await deleteUser(id);

            onUserDeleted();

        } catch (error) {

            console.log(error);

            alert("Delete failed.");

        }

    };

    return (

        <table className="product-table">

            <thead>

                <tr>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Actions</th>
                </tr>

            </thead>

            <tbody>

                {users.map((user) => (

                    <tr key={user._id}>

                        <td>{user.fullName}</td>
                        <td>{user.email}</td>
                        <td>{user.role}</td>

                        <td>

                            <div className="action-buttons">

                                <button
                                    className="edit-btn"
                                    onClick={() => onEdit(user)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() => handleDelete(user._id)}
                                >
                                    Delete
                                </button>

                            </div>

                        </td>

                    </tr>

                ))}

            </tbody>

        </table>

    );

}

export default UserTable;