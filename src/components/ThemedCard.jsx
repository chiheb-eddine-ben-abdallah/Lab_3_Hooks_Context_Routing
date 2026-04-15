import { useTheme } from "../contexts/ThemeContext";

export default function ThemedCard({ children }) {
    const { theme } = useTheme();

    const styles = {
        padding: "20px",
        borderRadius: "10px",
        marginTop: "20px",
        backgroundColor: theme === "light" ? "#ffffff" : "#333",
        color: theme === "light" ? "#111" : "#fff",
        border: "1px solid #999",
    };

    return <div style={styles}>{children}</div>;
}