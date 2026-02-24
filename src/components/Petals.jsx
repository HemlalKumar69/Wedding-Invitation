import { useEffect, useState } from "react";

const Petals = () => {
    const [petals, setPetals] = useState([]);

    useEffect(() => {
        const interval = setInterval(() => {
            const id = Math.random();
            const duration = Math.random() * 5 + 6;

            setPetals((prev) => [
                ...prev,
                {
                    id,
                    left: Math.random() * 100,
                    size: Math.random() * 18 + 14,
                    duration,
                },
            ]);

            // 🔥 Remove petal after animation ends
            setTimeout(() => {
                setPetals((prev) => prev.filter((p) => p.id !== id));
            }, duration * 1000);
        }, 700);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-40">
            {petals.map((petal) => (
                <span
                    key={petal.id}
                    className="absolute animate-fall"
                    style={{
                        left: `${petal.left}%`,
                        fontSize: `${petal.size}px`,
                        animationDuration: `${petal.duration}s`,
                    }}
                >
                    🌸
                </span>
            ))}
        </div>
    );
};

export default Petals;