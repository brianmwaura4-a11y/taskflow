import { useState } from "react";
import { CheckCircle } from "lucide-react";
import Sidebar from "../components/Sidebar";
import MobileHeader from "../components/MobileHeader";
import DashboardHeader from "../components/DashboardHeader";
import TaskList from "../components/TaskList";
import EditTaskModal from "../components/EditTaskModal";
import DeleteTaskModal from "../components/DeleteTaskModal";
import { useTasks } from "../context/useTasks";

function Completed() {
    const {
        tasks,
        toggleTask,
        toggleImportant,
        updateTask,
        deleteTask,
    } = useTasks();

    const [searchTerm, setSearchTerm] = useState("");
    const [editingTask, setEditingTask] = useState(null);
    const [deletingTask, setDeletingTask] = useState(null);

    const completedTasks = tasks.filter(
        (task) => task.completed && (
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

            <main className="min-w-0 flex-1 space-y-6 p-5 sm:p-8">
                <DashboardHeader
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                />

                <section>
                    <div className="mb-6">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-green-100 p-3 text-green-600">
                                <CheckCircle size={24} />
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-[#252238]">
                                    Completed Tasks
                                </h2>
                                <p className="mt-1 text-sm text-[#8B8798]">
                                    Look back at everything you've accomplished.
                                </p>
                            </div>
                        </div>
                    </div>

                    <TaskList
                      tasks={completedTasks}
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

export default Completed;
