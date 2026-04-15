import { useAuth } from "../contexts/AuthContext";

export default function UserProfile() {
    const { user } = useAuth();

    return (
        <div style={{ marginTop: "20px" }}>
            <h2>User Profile</h2>
            {user ? <p>Welcome, {user.name}</p> : <p>Please log in</p>}
        </div>
    );
}