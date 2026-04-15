import UserProfile from "../components/UserProfile";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function ProfilePage() {
    useDocumentTitle("Profile Page");

    return (
        <div>
            <h2>Profile Page</h2>
            <UserProfile />
        </div>
    );
}