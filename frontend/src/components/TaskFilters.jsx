const filters = ["All", "Pending", "Completed"];

function TaskFilters({ activeFilter, onFilterChange }) {
    return (
        <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => onFilterChange(filter)}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                    activeFilter === filter ? "bg-purple-600 text-white" : "bg-white text-gray-500 hover:bg-purple-50 hover:text-purple-700"
                  }`}
                >
                    {filter}
                </button>
            ))}
        </div>
    );
}

export default TaskFilters;
