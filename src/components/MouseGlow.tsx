"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function MouseGlow() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 50, stiffness: 300 };
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <motion.div
            className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden"
            style={{
                background: useSpring(
                    useMotionValue("radial-gradient(600px circle at 0px 0px, rgba(235, 192, 109, 0.08), transparent 80%)"),
                    springConfig
                ),
            }}
        >
            <motion.div
                className="absolute inset-0"
                style={{
                    background: "radial-gradient(1000px circle at var(--x) var(--y), rgba(235, 192, 109, 0.05), transparent 70%)",
                    "--x": x.get() + "px",
                    "--y": y.get() + "px",
                } as any}
            />
        </motion.div>
    );
}
