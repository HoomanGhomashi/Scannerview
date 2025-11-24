import { useState } from "react";

export const Home = () => {
    const [active, setActive] = useState<"active" | "inactive">("active");
    const [color, setColor] = useState<"blue" | "red">("blue");

    const handleClick = () => {
        setActive(prev => (prev === "active" ? "inactive" : "active"));
        setColor(prev => (prev === "blue" ? "red" : "blue"));
    };

    return (
        <button
            onClick={handleClick}
            style={{
                backgroundColor: color,
                color: "white",
                padding: "12px 20px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
            }}
        >
            {active === "active" ? "Active Tab" : "Inactive Tab"} -{" "}
            {color === "blue" ? "Blue Color" : "Red Color"}
        </button>
    );
};
    
