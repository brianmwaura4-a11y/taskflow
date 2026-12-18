import { useState } from "react";
import Sidebar from "../components/Sidebar";
import MobileHeader from "../components/MobileHeader";
import DashboardHeader from "../components/DashboardHeader";
import TaskList from "../components/TaskList";
import TaskFilters from "../components/TaskFilters";
import TaskPriorityFilter from "../components/TaskPriorityFilter";
import EditTaskModal from "../components/EditTaskModal";
import DeleteTaskModal from "../components/DeleteTaskModal";
import { useTasks } from "../context/useTasks";

function Tasks() {
    const { tasks, toggleTask, toggleImportant, deleteTask, updateTask } = useTasks();

    const [activeFilter, setActiveFilter] = useState("All");

    const [activePriority, setActivePriority] = useState("All");

    const [searchTerm, setSearchTerm] = useState("");

    const [editingTask, setEditingTask] = useState(null);

    const [deletingTask, setDeletingTask] = useState(null);

    function handleEdit(task) {
        setEditingTask(task);
    }

    function handleSave(updatedTask) {
        updateTask(updatedTask);
        setEditingTask(null);
    }

    function handleDelete(taskId) {
        const task = tasks.find((item) => item.id === taskId);
        setDeletingTask(task || null);
    }

    function confirmDelete() {
        if (!deletingTask) return;

        deleteTask(deletingTask.id);
        setDeletingTask(null);
    }

    const filteredTasks = tasks.filter((task) => {
        const matchesStatus = 
            activeFilter === "All" ||
            (activeFilter === "Pending" && !task.completed) ||
            (activeFilter === "Completed" && task.completed);

        const matchesPriority =
            activePriority === "All" ||
            task.priority === activePriority;

        const matchesSearch = 
            task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (task.description || "").toLowerCase().includes(searchTerm.toLowerCase());

        return matchesStatus && matchesPriority && matchesSearch;
    });

    return (
        <div className="flex min-h-screen flex-col bg-[#F8F7FC] lg:flex-row">
            <Sidebar />

            <MobileHeader />

            <main className="min-w-0 flex-1 space-y-6 p-5 sm:space-y-8 sm:p-8">
                <DashboardHeader
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                />

                <section>
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-[#252238]">
                            My Tasks
                        </h2>

                        <p className="mt-2 text-sm text-[#8B8798]">
                            Manage and organize all your tasks in one place.
                        </p>
                    </div>

                    <div className="mb-6">
                        <TaskFilters
                          activeFilter={activeFilter}
                          onFilterChange={setActiveFilter}
                        />
                    </div>

                    <div className="mb-6">
                        <TaskPriorityFilter
                          activePriority={activePriority}
                          onPriorityChange={setActivePriority}
                        />
                    </div>

                    <TaskList
                      tasks={filteredTasks}
                      onToggle={toggleTask}
                      onToggleImportant={toggleImportant}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                </section>
            </main>

            {editingTask && (
                <EditTaskModal
                  task={editingTask}
                  onSave={handleSave}
                  onClose={() => setEditingTask(null)}
                />
            )}

            {deletingTask && (
                <DeleteTaskModal
                  task={deletingTask}
                  onConfirm={confirmDelete}
                  onClose={() => setDeletingTask(null)}
                />
            )}
        </div>
    );
}

export default Tasks;
