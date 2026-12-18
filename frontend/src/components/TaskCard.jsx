import {
    CalendarDays,
    Circle,
    CircleCheck,
    Pencil,
    Star,
    Trash2,
} from "lucide-react";

const priorityStyles = {
    High: "bg-red-100 text-red-600",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-600",
};

function TaskCard({ task, onToggle, onToggleImportant, onEdit, onDelete }) {
    return (
        <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-start gap-3">
                    <button
                      type="button"
                      aria-label={
                        task.completed ? `Mark ${task.title} as incomplete` : `Mark ${task.title} as complete`
                      }
                      onClick={() => onToggle(task.id)}
                      className="mt-1 shrink-0 text-purple-600"
                    >
                        {task.completed ? (
                            <CircleCheck size={21} />
                        ) : (
                            <Circle size={21} />
                        )}
                    </button>

                    <div className="min-w-0">
                        <h3
                          className={`break-words text-sm font-semibold ${
                            task.completed ? "text-gray-400 line-through" : "text-[#252238]"
                          }`}
                        >
                            {task.title}
                        </h3>

                        {task.description && (
                            <p className="mt-2 text-sm text-[#8B8798]">
                                {task.description}
                            </p>
                        )}

                        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#8B8798]">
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

                <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      aria-label={
                        task.important
                            ? `Remove ${task.title} from important tasks`
                            : `Mark ${task.title} as important`
                      }
                      aria-pressed={Boolean(task.important)}
                      onClick={() => onToggleImportant(task.id)}
                      className={`rounded-lg p-2 transition hover:bg-yellow-50 ${
                        task.important
                            ? "text-yellow-500"
                            : "text-gray-400 hover:text-yellow-500"
                      }`}
                    >
                        <Star
                          size={17}
                          className={task.important ? "fill-yellow-400" : ""}
                        />
                    </button>

                    <button
                      type="button"
                      aria-label={`Edit ${task.title}`}
                      onClick={() => onEdit(task)}
                      className="rounded-lg p-2 text-gray-400 transition hover:bg-purple-50 hover:text-purple-700"
                    >
                        <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      aria-label={`Delete ${task.title}`}
                      onClick={() => onDelete(task.id)}
                      className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                    >
                        <Trash2 size={17} />
                    </button>
                </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                <span className="text-xs text-[#8B8798]">
                    {task.completed ? "Completed" : "In progress"}
                </span>

                <div className="flex items-center gap-2">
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
        </article>
    );
}

export default TaskCard;
