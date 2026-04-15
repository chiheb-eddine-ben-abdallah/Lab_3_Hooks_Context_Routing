import { useTheme } from "../contexts/ThemeContext";

export default function ThemedHeader({ children }) {
    const { theme } = useTheme();

    const styles = {
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "20px",
        backgroundColor: theme === "light" ? "#f1f1f1" : "#222",
        color: theme === "light" ? "#111" : "#fff",
    };

    return <div style={styles}>{children}</div>;
}