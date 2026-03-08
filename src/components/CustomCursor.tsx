"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [isPointer, setIsPointer] = useState(false);

    const cursorX = useSpring(0, { damping: 20, stiffness: 200, restDelta: 0.001 });
    const cursorY = useSpring(0, { damping: 20, stiffness: 200, restDelta: 0.001 });

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);

            const target = e.target as HTMLElement;
            setIsPointer(window.getComputedStyle(target).cursor === "pointer");
        };

        window.addEventListener("mousemove", moveCursor);
        return () => window.removeEventListener("mousemove", moveCursor);
    }, [cursorX, cursorY]);

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden hidden md:block">
            {/* Main Dot */}
            <motion.div
                style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-50%" }}
                animate={{
                    scale: isPointer ? 1.5 : 1,
                    backgroundColor: isPointer ? "rgba(0, 0, 0, 1)" : "rgba(0, 0, 0, 1)",
                }}
                className="w-2 h-2 rounded-full bg-black fixed top-0 left-0"
            />

            {/* Outer Ring */}
            <motion.div
                style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-50%" }}
                animate={{
                    scale: isPointer ? 3 : 1,
                    opacity: isPointer ? 0.2 : 0.4,
                    borderColor: "#000",
                }}
                className="w-10 h-10 rounded-full border border-black fixed top-0 left-0"
            />
        </div>
    );
}
