import {
    ClipboardList,
    CheckCircle,
    Clock,
    AlertCircle,
} from "lucide-react";

import StatCard from "./StatCard";
import { useTasks } from "../context/useTasks";

function StatsSection() {
    const { tasks } = useTasks();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const completedTasks = tasks.filter((task) => task.completed);

    const pendingTasks = tasks.filter((task) => !task.completed);

    const overdueTasks = pendingTasks.filter((task) => {
        if (!task.dueDate) return false;

        const dueDate = new Date(`${task.dueDate}T00:00:00`);

        return !Number.isNaN(dueDate.getTime()) && dueDate < today;
    });

    const statistics = [
        {
            title: "Total Tasks",
            value: tasks.length,
            icon: ClipboardList,
            color: "text-purple-600",
            background: "bg-purple-100",
        },
        {
            title: "Completed",
            value: completedTasks.length,
            icon: CheckCircle,
            color: "text-green-600",
            background: "bg-green-100",
        },
        {
            title: "Pending",
            value: pendingTasks.length,
            icon: Clock,
            color: "text-yellow-600",
            background: "bg-yellow-100",
        },
        {
            title: "Overdue",
            value: overdueTasks.length,
            icon: AlertCircle,
            color: "text-red-500",
            background: "bg-red-100",
        },
    ];
    return(
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {statistics.map((stat) => (
                <StatCard key={stat.title} {...stat} />
            ))}
        </section>
    );
}

export default StatsSection;
