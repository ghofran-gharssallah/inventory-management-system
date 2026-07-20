import { useState } from "react";
import { createUser, updateUser } from "../services/UserService";

function UserForm({
    onClose,
    onUserAdded,
    userToEdit
}) {

    const [formData, setFormData] = useState({
        fullName: userToEdit?.fullName || "",
        email: userToEdit?.email || "",
        password: "",
        role: userToEdit?.role || "User"
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const userData = {
                fullName: formData.fullName,
                email: formData.email,
                role: formData.role
            };

            if (formData.password.trim() !== "") {
                userData.password = formData.password;
            }

            if (userToEdit) {

                await updateUser(
                    userToEdit._id,
                    userData
                );

            } else {

                await createUser({
                    ...userData,
                    password: formData.password
                });

            }

            onUserAdded();

        } catch (error) {

            console.log(error);

            alert("Operation failed.");

        }

    };

    return (

        <div className="modal-overlay">

            <div className="modal">

                <h2>
                    {userToEdit ? "Edit User" : "Add User"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="fullName"
                        placeholder="Full Name"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder={
                            userToEdit
                                ? "Leave blank to keep current password"
                                : "Password"
                        }
                        value={formData.password}
                        onChange={handleChange}
                        required={!userToEdit}
                    />

                    <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                    >
                        <option value="User">User</option>
                        <option value="Admin">Admin</option>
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
                            {userToEdit ? "Update" : "Save"}
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default UserForm;