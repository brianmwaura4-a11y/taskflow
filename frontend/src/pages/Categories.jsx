import { useState } from "react";
import { BriefcaseBusiness, UserRound, BookOpen, Folder } from "lucide-react";
import Sidebar from "../components/Sidebar";
import MobileHeader from "../components/MobileHeader";
import DashboardHeader from "../components/DashboardHeader";
import TaskList from "../components/TaskList";
import EditTaskModal from "../components/EditTaskModal";
import DeleteTaskModal from "../components/DeleteTaskModal";
import { useTasks } from "../context/useTasks";

const categories = [
    { name: "Work", icon: BriefcaseBusiness, color: "bg-blue-100 text-blue-600"},
    { name: "Personal", icon: UserRound, color: "bg-purple-100 text-purple-600"},
    { name: "Study", icon: BookOpen, color: "bg-yellow-100 text-yellow-600"},
    { name: "Other", icon: Folder, color: "bg-green-100 text-green-600"},
];

function Categories() {
    const {
        tasks,
        toggleTask,
        toggleImportant,
        updateTask,
        deleteTask,
    } = useTasks();

    const [searchTerm, setSearchTerm] = useState("");
    const [activeCategory, setActiveCategory] = useState("Work");
    const [editingTask, setEditingTask] = useState(null);
    const [deletingTask, setDeletingTask] = useState(null);

    const filteredTasks = tasks.filter((task) =>
        task.category === activeCategory && (
            task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (task.description || "").toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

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
                            Categories
                        </h2>
                        <p className="mt-1 text-sm text-[#8B8798]">
                            Organize your tasks by category.
                        </p>
                    </div>

                    <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {categories.map((category) => {
                            const Icon = category.icon;
                            const count = tasks.filter(
                                (task) => task.category === category.name
                            ).length;

                            return (
                                <button
                                  key={category.name}
                                  type="button"
                                  onClick={() => setActiveCategory(category.name)}
                                  className={`rounded-2xl border bg-white p-4 text-left transition sm:p-5 ${
                                    activeCategory === category.name
                                      ? "border-purple-400 shadow-md"
                                      : "border-gray-100 hover:border-purple-200"
                                  }`}
                                >
                                    <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${category.color}`}>
                                        <Icon size={20} />
                                    </div>

                                    <h3 className="font-semibold text-[#252238]">
                                        {category.name}
                                    </h3>

                                    <p className="mt-1 text-sm text-[#8B8798]">
                                        {count} {count === 1 ? "task" : "tasks"}
                                    </p>
                                </button>
                            );
                        })}
                    </div>

                    <div className="mb-4">
                        <h3 className="text-lg font-semibold text-[#252238]">
                            {activeCategory} Tasks
                        </h3>
                        <p className="mt-1 text-sm text-[#8B8798]">
                            Tasks in your {activeCategory.toLowerCase()} category.
                        </p>
                    </div>

                    <TaskList
                      tasks={filteredTasks}
                      onToggle={toggleTask}
                      onToggleImportant={toggleImportant}
                      onEdit={setEditingTask}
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

export default Categories;
