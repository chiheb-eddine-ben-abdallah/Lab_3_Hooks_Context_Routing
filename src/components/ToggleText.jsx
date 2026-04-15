import useToggle from "../hooks/useToggle";
import { Eye, EyeOff } from "lucide-react";

export default function ToggleText() {
    const [showText, toggleText] = useToggle(false);

    return (
        <div>
            <button onClick={toggleText} className="cyber-btn" style={{ marginBottom: "16px" }}>
                {showText ? <><EyeOff size={18} /> Hide Confidential Data</> : <><Eye size={18} /> Reveal Confidential Data</>}
            </button>

            {showText && (
                <div className="glass-panel animate-fade-in" style={{ padding: '16px', borderLeft: '4px solid var(--primary)' }}>
                    <p style={{ color: 'var(--text-main)', fontFamily: 'var(--font-mono)' }}>
                        <span className="neon-text-blue">SYS_MSG:</span> Decryption successful. Interactive module is fully operational.
                    </p>
                </div>
            )}
        </div>
    );
}