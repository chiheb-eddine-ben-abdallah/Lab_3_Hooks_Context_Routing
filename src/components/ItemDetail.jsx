import { FileText, Calendar, Hash } from "lucide-react";

export default function ItemDetail({ item }) {
    return (
        <div className="glass-panel" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '24px' }}>
                <div style={{ padding: '16px', background: 'var(--primary-bg)', borderRadius: '12px', color: 'var(--primary)', border: '1px solid var(--primary-border)' }}>
                    <FileText size={32} />
                </div>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        <span style={{ fontSize: '12px', background: 'var(--accent-bg)', color: 'var(--accent)', padding: '4px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Hash size={12} /> Log ID: {item.id}
                        </span>
                        <span style={{ fontSize: '12px', background: 'var(--card-hover)', color: 'var(--text-muted)', padding: '4px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Calendar size={12} /> Date: 2026.04.15
                        </span>
                    </div>
                    <h2 style={{ fontSize: '24px', margin: 0, textTransform: 'capitalize' }}>{item.title}</h2>
                </div>
            </div>
            
            <div style={{ background: 'var(--bg-color)', padding: '24px', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontFamily: 'var(--font-mono)' }}>
                    {item.body}
                </p>
            </div>
        </div>
    );
}