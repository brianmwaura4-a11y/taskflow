import { PlusCircle } from "lucide-react";

function QuickAddTask() {
    return (
        <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                    <PlusCircle size={22} />
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-[#252238]">
                        Quick Add Task
                    </h2>

                    <p className="text-sm text-[#8B8798]">
                        Add a new task to your list
                    </p>
                </div>
            </div>

            <form className="mt-6 space-y-4">
                <div>
                    <label
                      htmlFor="task-title"
                      className="mb-2 block text-sm font-medium text-[#252238]"
                    >
                        Task Title
                    </label>

                    <input
                      id="task-title"
                      type="text"
                      placeholder="What needs to be done?"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                    />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label
                          htmlFor="task-category"
                          className="mb-2 block text-sm font-medium text-[#252238]"
                        >
                            Category
                        </label>

                        <select
                          id="task-category"
                          defaultValue="Work"
                          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500"
                        >
                            <option value="work">Work</option>
                            <option value="Personal">Personal</option>
                            <option value="Study">Study</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div>
                        <label
                          htmlFor="task-priority"
                          className="mb-2 block text-sm font-medium text-[#252238]"
                        >
                            Priority
                        </label>

                        <select
                          id="task-priority"
                          defaultValue="Medium"
                          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500"
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label
                      htmlFor="task-due-date"
                      className="mb-2 block text-sm font-medium text-[#252238]"
                    >
                        Due Date
                    </label>

                    <input
                      id="task-due-date"
                      type="date"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
                    />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
                >
                    <PlusCircle size={18} />
                    Add Task
                </button>
            </form>
        </section>
    );
}

export default QuickAddTask;
