import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:3000/api/users';

function App() {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        age: '',
        role: 'student'
    });

    const [users, setUsers] = useState([]);

    // Fetch all users
    const fetchUsers = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();

            if (!response.ok) {
                throw new Error('Unable to fetch users');
            }

            setUsers(data);
        } catch (error) {
            console.log(error);
        }
    };

    // Load users when page opens
    useEffect(() => {
        void fetchUsers();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Create user
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(`${API_URL}/add`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...formData,
                    age: Number(formData.age)
                })
            });

            if (!response.ok) {
                throw new Error('User creation failed');
            }

            alert('User created successfully!');

            setFormData({
                name: '',
                email: '',
                age: '',
                role: 'student'
            });

            void fetchUsers();

        } catch (error) {
            console.log(error);
            alert('Unable to create user');
        }
    };

    // Delete user
    const handleDelete = async (id) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Delete failed');
            }

            alert('User deleted successfully!');
            void fetchUsers();

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container">

            <h1>User Management</h1>

            <form onSubmit={handleSubmit}>

                <h2>Add New User</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="age"
                    placeholder="Enter age"
                    value={formData.age}
                    onChange={handleChange}
                    min="1"
                    required
                />

                <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                >
                    <option value="student">Student</option>
                </select>

                <button type="submit">
                    Create User
                </button>

            </form>

            <h2>All Users</h2>

            <div className="user-list">

                {users.length === 0 ? (
                    <p>No users found</p>
                ) : (

                    users.map((user) => (

                        <div className="user-card" key={user._id}>

                            <p><b>Name:</b> {user.name}</p>
                            <p><b>Email:</b> {user.email}</p>
                            <p><b>Age:</b> {user.age}</p>
                            <p><b>Role:</b> {user.role}</p>

                            <button
                                onClick={() => handleDelete(user._id)}
                            >
                                Delete
                            </button>

                        </div>

                    ))

                )}

            </div>

        </div>
    );
}

export default App;