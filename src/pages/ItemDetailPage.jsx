import { useParams, Link } from "react-router-dom";
import ItemDetail from "../components/ItemDetail";
import useFetch from "../hooks/useFetch";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { ArrowLeft } from "lucide-react";

export default function ItemDetailPage() {
    const { id } = useParams();
    const { data, loading, error } = useFetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
    );

    useDocumentTitle(`Log ${id} | Vantage`);

    return (
        <div className="animate-fade-in">
            <Link to="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: 'var(--text-muted)' }}>
                <ArrowLeft size={16} /> Back to Command Center
            </Link>

            {loading && <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>Decrypting log payload...</div>}
            {error && <div style={{ color: 'var(--error)', padding: '20px' }}>Decryption Failed: {error}</div>}
            
            {data && <ItemDetail item={data} />}
        </div>
    );
}