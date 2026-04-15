import useFetch from "../hooks/useFetch";
import { MessageSquare } from "lucide-react";

export default function PostList() {
    const { data: posts, loading, error } = useFetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=4"
    );

    if (loading) return <div style={{ color: 'var(--text-muted)' }}>Fetching latest broadcasts...</div>;
    if (error) return <div style={{ color: 'var(--error)' }}>Signal lost: {error}</div>;

    return (
        <div className="item-list">
            {posts.map((post) => (
                <div className="item-row" key={post.id}>
                    <div className="item-info">
                        <div className="item-icon" style={{ background: 'var(--accent-bg)', color: 'var(--accent)', borderColor: 'var(--accent-border)' }}>
                            <MessageSquare size={18} />
                        </div>
                        <div>
                            <div className="item-title" style={{ fontSize: '15px' }}>{post.title.substring(0, 40)}...</div>
                            <div className="item-subtitle">Broadcast ID: {post.id}</div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}