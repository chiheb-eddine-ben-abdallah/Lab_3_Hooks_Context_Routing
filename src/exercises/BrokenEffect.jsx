import { useEffect, useState } from "react";

export default function BrokenEffect() {
    const [count, setCount] = useState(0);
    const [userId] = useState(1);

    useEffect(() => {
        console.log("Fetching user with ID:", userId);
    }, []);

    useEffect(() => {
        console.log("This runs after every render");
    });

    useEffect(() => {
        if (count < 1) {
            setCount(count + 1);
        }
    }, [count]);

    return (
        <div>
            <h2>Broken Effect Examples</h2>
            <p>Count: {count}</p>
            <p>User ID: {userId}</p>
        </div>
    );
}