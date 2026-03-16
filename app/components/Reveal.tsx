"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface RevealProps {
    children: ReactNode;
    width?: "fit-content" | "100%";
    delay?: number;
    fullHeight?: boolean;
        className?: string;

}

export const Reveal = ({ children, width = "100%", delay = 0.2, fullHeight = false }: RevealProps) => {

    return (
        <div style={{ position: "relative", width, ...(fullHeight ? { height: "100%" } : {}) }}>
            <motion.div
                style={fullHeight ? { height: "100%" } : undefined}
                variants={{
                    hidden: { opacity: 0, y: 50, scale: 0.98 },
                    visible: { opacity: 1, y: 0, scale: 1 },
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.3, delay, ease: "easeOut" }}
            >
                {children}
            </motion.div>
        </div>
    );
};
