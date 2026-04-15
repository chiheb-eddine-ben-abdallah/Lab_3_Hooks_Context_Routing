import { Link } from "react-router-dom";
import { FileText, ArrowRight } from "lucide-react";

export default function ItemList({ items }) {
    if (!items || items.length === 0) return <p>No logs found.</p>;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {items.map((item) => (
                <Link to={`/dashboard/items/${item.id}`} key={item.id} style={{ textDecoration: 'none' }}>
                    <div className="item-row">
                        <div className="item-info">
                            <div className="item-icon">
                                <FileText size={20} />
                            </div>
                            <div>
                                <div className="item-title">{item.title.substring(0, 30)}...</div>
                                <div className="item-subtitle">Log ID: {item.id} • System Event</div>
                            </div>
                        </div>
                        <ArrowRight size={20} className="neon-text-blue" />
                    </div>
                </Link>
            ))}
        </div>
    );
}