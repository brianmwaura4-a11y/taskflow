import { useState } from "react";
import { X, Save } from "lucide-react";

function EditTaskModal({ task, onSave, onClose }) {
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description || "");
    const [category, setCategory] = useState(task.category);
    const [priority, setPriority] = useState(task.priority);
    const [dueDate, setDueDate] = useState(
        /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate || "") ? task.dueDate : ""
    );

    function handleSubmit(event) {
        event.preventDefault();

        if (!title.trim()) return;

        onSave({
            ...task,
            title: title.trim(),
            description: description.trim(),
            category,
            priority,
            dueDate,
        });

        onClose();
    }

    return (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={onClose}
        >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="edit-task-title"
              className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
              onClick={(event) => event.stopPropagation()}
            >
                <div className="mb-6 flex items-center justify-between">
                    <h2
                      id="edit-task-title"
                      className="text-xl font-bold text-[#252238]"
                    >
                        Edit Task
                    </h2>

                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close edit form"
                      className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="edit-title" className="mb-2 block text-sm font-medium text-[#252238]">
                            Task Title
                        </label>
                        <input
                          id="edit-title"
                          type="text"
                          value={title}
                          onChange={(event) => setTitle(event.target.value)}
                          required
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
                        />
                    </div>

                    <div>
                        <label htmlFor="edit-description" className="mb-2 block text-sm font-medium text-[#252238]">
                            Description
                        </label>
                        <textarea
                          id="edit-description"
                          value={description}
                          onChange={(event) => setDescription(event.target.value)}
                          rows={3}
                          className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="edit-category" className="mb-2 block text-sm font-medium text-[#252238]">
                                Category
                            </label>
                            <select
                              id="edit-category"
                              value={category}
                              onChange={(event) => setCategory(event.target.value)}
                              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500"
                            >
                                <option value="Work">Work</option>
                                <option value="Personal">Personal</option>
                                <option value="Study">Study</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="edit-priority" className="mb-2 block text-sm font-medium text-[#252238]">
                                Priority
                            </label>
                            <select
                              id="edit-priority"
                              value={priority}
                              onChange={(event) => setPriority(event.target.value)}
                              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500"
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="edit-due-date" className="mb-2 block text-sm font-medium text-[#252238]">
                            Due Date
                        </label>
                        <input
                          id="edit-due-date"
                          type="date"
                          value={dueDate}
                          onChange={(event) => setDueDate(event.target.value)}
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <button
                          type="button"
                          onClick={onClose}
                          className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                        >
                            Cancel
                        </button>

                        <button
                          type="submit"
                          className="flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
                        >
                            <Save size={17} />
                            Save Changes
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
}

export default EditTaskModal;
