import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import UserTable from "../components/UserTable";
import UserForm from "../components/UserForm";
import { getUsers } from "../services/UserService";

import "../styles/dashboard.css";

function Users() {

    const [users, setUsers] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {

        try {

            const data = await getUsers();

            setUsers(data);

        } catch (error) {

            console.log(error);

        }

    };

    const handleUserAdded = () => {

        fetchUsers();

        setShowForm(false);
        setSelectedUser(null);

    };

    return (

        <>

            <Navbar />

            <div className="dashboard">

                <h1>Users Management</h1>

                <div className="dashboard-header">

                    <button
                        className="add-btn"
                        onClick={() => {
                            setSelectedUser(null);
                            setShowForm(true);
                        }}
                    >
                        + Add User
                    </button>

                </div>

                <UserTable
                    users={users}
                    onEdit={(user) => {
                        setSelectedUser(user);
                        setShowForm(true);
                    }}
                    onUserDeleted={fetchUsers}
                />

                {showForm && (

                    <UserForm
                        onClose={() => {
                            setShowForm(false);
                            setSelectedUser(null);
                        }}
                        onUserAdded={handleUserAdded}
                        userToEdit={selectedUser}
                    />

                )}

            </div>

        </>

    );

}

export default Users;