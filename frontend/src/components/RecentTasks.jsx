import { CalendarDays, Circle, CircleCheck, Star } from "lucide-react";
import { useTasks } from "../context/useTasks";
import { Link } from "react-router-dom";

const priorityStyles = {
  High: "bg-red-100 text-red-600",
  Medium: "bg-yellow-100 text-yellow-700",
  Low: "bg-green-100 text-green-600",
};

function RecentTasks({ searchTerm = "" }) {
  const { tasks, toggleTask } = useTasks();

  const filteredTasks = tasks
    .filter((task) =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .slice(-3)
    .reverse();

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#252238]">
            Recent Tasks
          </h2>

          <p className="mt-1 text-sm text-[#8B8798]">
            Keep track of your latest activities
          </p>
        </div>

        <Link
          to="/tasks"
          className="text-sm font-semibold text-purple-600 hover:text-purple-700"
        >
          View all
        </Link>
      </div>

      <div className="mt-6 divide-y divide-gray-100">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  aria-label={
                    task.completed
                      ? `Mark ${task.title} as incomplete`
                      : `Mark ${task.title} as complete`
                  }
                  onClick={() => toggleTask(task.id)}
                  className="mt-1 text-purple-600"
                >
                  {task.completed ? (
                    <CircleCheck size={20} />
                  ) : (
                    <Circle size={20} />
                  )}
                </button>

                <div>
                  <h3
                    className={`text-sm font-semibold ${
                      task.completed
                        ? "text-gray-400 line-through"
                        : "text-[#252238]"
                    }`}
                  >
                    {task.title}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#8B8798]">
                    <span>{task.category}</span>

                    {task.dueDate && (
                      <span className="flex items-center gap-1">
                        <CalendarDays size={14} />
                        {task.dueDate}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pl-8 sm:pl-0">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    priorityStyles[task.priority] || priorityStyles.Medium
                  }`}
                >
                  {task.priority}
                </span>

                {task.priority === "High" && (
                  <Star
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                )}
              </div>
            </div>
          ))
        ) : (
          <p className="py-8 text-center text-sm text-[#8B8798]">
            No tasks found.
          </p>
        )}
      </div>
    </section>
  );
}

export default RecentTasks;
