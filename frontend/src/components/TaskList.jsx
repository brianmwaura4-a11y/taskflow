import TaskCard from "./TaskCard";

function TaskList({ tasks, onToggle, onToggleImportant, onEdit, onDelete }) {
    if (tasks.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-12 text-center">
                <h3 className="text-base font-semibold text-[#252238]">
                    No tasks found
                </h3>

                <p className="mt-2 text-sm text-[#8B8798]">
                    Add a new task or adjust your filters to see tour tasks here.
                </p>
            </div>
        );
    }

    return (
        <section className="space-y-4">
            {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={onToggle}
                  onToggleImportant={onToggleImportant}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
            ))}
        </section>
    );
}

export default TaskList;
