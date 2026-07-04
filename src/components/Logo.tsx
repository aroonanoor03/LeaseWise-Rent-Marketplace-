import { motion } from "framer-motion";

const Logo = ({ className = "", showTagline = false, variant = "default" }: { className?: string, showTagline?: boolean, variant?: "default" | "minimal" }) => {

    if (variant === "minimal") {
        return (
            <div className={`flex items-center gap-3 ${className}`}>
                <div className="relative w-10 h-10 flex-shrink-0">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                        {/* Outer Ring - Steel Blue */}
                        <circle cx="50" cy="50" r="46" stroke="#2F578A" strokeWidth="3" fill="#FFFFFF" />

                        {/* Inner Ring - Teal Accent */}
                        <circle cx="50" cy="50" r="42" stroke="#36ADA3" strokeWidth="1" fill="none" opacity="0.2" />

                        {/* Monogram LW - Navy */}
                        <text x="50" y="66" fontSize="42" fontFamily="serif" fontWeight="bold" fill="#121358" textAnchor="middle" letterSpacing="-1">
                            LW
                        </text>

                        {/* Leaf Element - Teal */}
                        <path d="M54 36 Q 62 26 74 30 Q 70 43 54 36 Z" fill="#36ADA3" />

                        {/* Swoosh - Teal */}
                        <path d="M38 74 Q 50 82 72 68" stroke="#36ADA3" strokeWidth="2" strokeLinecap="round" fill="none" />
                    </svg>
                </div>
            </div>
        );
    }

    return (
        <motion.div
            className={`flex items-center gap-3 ${className}`}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
        >
            {/* SVG Icon */}
            <div className="relative w-12 h-12 flex-shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                    <defs>
                        <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#121358" />
                            <stop offset="100%" stopColor="#2F578A" />
                        </linearGradient>

                        <linearGradient id="leafGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#36ADA3" />
                            <stop offset="100%" stopColor="#2F578A" />
                        </linearGradient>
                    </defs>

                    {/* Outer Ring with brand gradient */}
                    <circle
                        cx="50"
                        cy="50"
                        r="46"
                        stroke="url(#ringGradient)"
                        strokeWidth="3.5"
                        fill="#FFF"
                    />
                    <circle
                        cx="50"
                        cy="50"
                        r="43"
                        stroke="#2F578A"
                        strokeWidth="0.5"
                        fill="none"
                        opacity="0.3"
                    />

                    {/* Monogram L & W */}
                    <text
                        x="50"
                        y="68"
                        fontSize="48"
                        fontFamily="Times New Roman, serif"
                        fontWeight="bold"
                        fill="#121358"
                        textAnchor="middle"
                        letterSpacing="-2"
                    >
                        LW
                    </text>

                    {/* Leaf Element (Sprouting from center/W) */}
                    <path
                        d="M52 38 Q 60 28 72 32 Q 68 45 52 38 Z"
                        fill="url(#leafGradient)"
                    />
                    <path
                        d="M52 38 Q 62 34 72 32"
                        stroke="#232F72"
                        strokeWidth="0.5"
                        fill="none"
                    />

                    {/* Swoosh under letters */}
                    <path
                        d="M35 72 Q 50 82 75 65"
                        stroke="url(#ringGradient)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        fill="none"
                    />
                </svg>
            </div>

            {/* Text Branding */}
            <div className="flex flex-col justify-center">
                <span className="font-serif text-2xl font-bold tracking-tight text-[#121358] leading-none">
                    LeaseWise
                </span>
                {showTagline && (
                    <span className="text-[0.65rem] text-[#2F578A]/80 tracking-wider font-sans uppercase mt-1">
                        Smart. Sustainable. Secured.
                    </span>
                )}
            </div>
        </motion.div>
    );
};

export default Logo;
