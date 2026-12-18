import { TrendingUp } from "lucide-react";
import { useTasks } from "../context/useTasks";

function ProductivityCard() {
    const { tasks } = useTasks();

    const completed = tasks.filter((task) => task.completed).length;
    const total = tasks.length;

    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    return(
        <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-[#252238]">
                        Productivity
                    </h2>

                    <p className="mt-1 text-sm text-[#8B8798]">
                        Your task completion progress
                    </p>
                </div>

                <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                    <TrendingUp size={22} />
                </div>
            </div>

            <div className="mt-6 flex items-end justify-between">
                <div>
                    <p className="text-3xl font-bold text-[#252238]">
                        {percentage}%
                    </p>

                    <p className="mt-1 text-sm text-[#8B8798]">
                        {completed} of {total} tasks completed
                    </p>
                </div>
            </div>
            
            <div
              className="mt-5 h-3 overflow-hidden rounded-full bg-purple-100"
              role="progressbar"
              aria-label="Task completion progress"
              aria-valuenow={percentage}
              aria-valuemin={0}
              aria-valuemax={100}
            >
                <div
                  className="h-full rounded-full bg-purple-600 transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
            </div>
        </section>
    );
}

export default ProductivityCard;
