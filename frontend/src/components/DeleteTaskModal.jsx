import { AlertTriangle, X, Trash2 } from "lucide-react";

function DeleteTaskModal({ task, onConfirm, onClose }) {
    return (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={onClose}
        >
            <section
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-task-title"
              aria-describedby="delete-task-description"
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
              onClick={(event) => event.stopPropagation()}
            >
                <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-red-100 p-3 text-red-600">
                        <AlertTriangle size={24} />
                    </div>
                    
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close confirmation"
                      className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <h2
                  id="delete-task-title"
                  className="mt-5 text-xl font-bold text-[#252238]"
                >
                    Delete Task?
                </h2>

                <p
                  id="delete-task-description"
                  className="mt-3 text-sm leading-6 text-[#8B8798]"
                >
                    Are you sure you want to delete{" "}
                    <span className="font-semibold text-[#252238]">
                        "{task.title}"
                    </span>
                    ? This action cannot be undone.
                </p>

                <div className="mt-6 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                    >
                        Cancel
                    </button>

                    <button
                      type="button"
                      onClick={onConfirm}
                      className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700"
                    >
                        <Trash2 size={17} />
                        Delete Task
                    </button>
                </div>
            </section>
        </div>
    );
}

export default DeleteTaskModal;
