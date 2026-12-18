const priorities = ["All", "High", "Medium", "Low"];

function TaskPriorityFilter({ activePriority, onPriorityChange }) {
    return (
        <div className="flex flex-wrap gap-2">
            {priorities.map((priority) => (
                <button
                  key={priority}
                  type="button"
                  onClick={() => onPriorityChange(priority)}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                    activePriority === priority ? "bg-purple-600 text-white" : "bg-white text-gray-500 hover:bg-purple-50 hover:text-purple-700"
                  }`}
                >
                    {priority}
                </button>
            ))}
        </div>
    );
}

export default TaskPriorityFilter;
