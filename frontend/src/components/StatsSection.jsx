import {
    ClipboardList,
    CheckCircle,
    Clock,
    AlertCircle,
} from "lucide-react";

import StatCard from "./StatCard";

const statistics = [
    {
        title: "Total Tasks",
        value: 24,
        icon: ClipboardList,
        color: "text-purple-600",
        background: "bg-purple-100",
    },
    {
        title: "Completed",
        value: 12,
        icon: CheckCircle,
        color: "text-green-600",
        background: "bg-green-100",
    },
    {
        title: "Pending",
        value: 9,
        icon: Clock,
        color: "text-yellow-600",
        background: "bg-yellow-100",
    },
    {
        title: "Overdue",
        value: 3,
        icon: AlertCircle,
        color: "text-red-500",
        background: "bg-red-100",
    },
];

function StatsSection() {
    return(
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {statistics.map((stat) => (
                <StatCard key={stat.title} {...stat} />
            ))}
        </section>
    );
}

export default StatsSection;
