import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    onClick?: () => void;
    className?: string; // Allow custom styling if needed
}

export const DashboardCard = ({
    title,
    description,
    icon: Icon,
    onClick,
    className,
}: DashboardCardProps) => {
    return (
        <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={cn(
                "group relative flex cursor-pointer items-start space-x-4 rounded-xl border border-border/50 bg-white p-6 shadow-sm shadow-emerald-900/5 transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:shadow-emerald-900/10",
                className
            )}
        >
            {/* Icon Container */}
            <div className="flex-shrink-0 rounded-full bg-emerald-50 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Icon className="h-8 w-8" strokeWidth={1.5} />
            </div>

            {/* Content */}
            <div className="flex-1">
                <h3 className="text-lg font-bold font-heading text-neutral-900 group-hover:text-primary transition-colors">
                    {title}
                </h3>
                <p className="mt-1 text-sm text-neutral-500 leading-relaxed font-sans">
                    {description}
                </p>
            </div>
        </motion.div>
    );
};
