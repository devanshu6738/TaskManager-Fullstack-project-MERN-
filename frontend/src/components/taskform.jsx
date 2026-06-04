import { useState } from "react";

function TaskForm({ closeModal,
  fetchTasks}) {
 const [formData, setFormData] = useState({
  title: "",
  description: "",
  dueDate: "",
});

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  
async function handleSubmit(e) {
  e.preventDefault();

  try {

    await fetch(
      "https://taskmanager-fullstack-wjt1.onrender.com/tasks",
      {
        method: "POST",
        headers: {
          "Content-Type":"application/json"
        },
        body: JSON.stringify(formData)
      }
    );

    fetchTasks();

    closeModal();

  } catch(error) {
    console.log(error);
  }
}

  return (
    <div className="fixed inset-0 bg-black/75 flex justify-center items-center px-4 backdrop-blur-md">
      <div className="w-full max-w-[520px] rounded-xl border border-cyan-400/20 bg-zinc-950 p-5 shadow-2xl shadow-cyan-950/40 sm:p-6">
        <div className="mb-5 border-b border-white/10 pb-4">
          <h2 className="text-2xl font-bold text-zinc-50">
            Add Task
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Keep it clear, focused, and easy to finish.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            name="title"
            placeholder="Task Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border border-white/10 bg-zinc-900/90 text-zinc-100 placeholder:text-zinc-500 p-3 rounded-lg outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="min-h-28 w-full resize-none border border-white/10 bg-zinc-900/90 text-zinc-100 placeholder:text-zinc-500 p-3 rounded-lg outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
          />

          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className="w-full border border-white/10 bg-zinc-900/90 text-zinc-100 p-3 rounded-lg outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 [color-scheme:dark]"
          />

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={closeModal}
              className="w-full px-4 py-2.5 border border-white/10 rounded-lg text-zinc-300 hover:bg-white/10 sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-full px-5 py-2.5 bg-cyan-400 text-zinc-950 rounded-lg font-semibold shadow-lg shadow-cyan-500/20 hover:bg-cyan-300 sm:w-auto"
            >
              Save Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
