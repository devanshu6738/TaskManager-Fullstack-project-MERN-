import { FaTrash } from "react-icons/fa";

function TaskCard({ task, onToggle,onDelete,}) {
  const date = task?.dueDate
    ? task.dueDate.split("T")[0]
    : "No Due Date";

  return (
    <div
      className={`bg-zinc-950/75 p-5 rounded-lg shadow-xl shadow-black/15 border border-white/10 mb-3 backdrop-blur transition-all hover:border-cyan-400/40 hover:shadow-cyan-950/30 ${
        task.completed
          ? "border-l-4 border-l-emerald-400"
          : "border-l-4 border-l-cyan-400"
      }`}
    >
      <div className="flex justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-3">

            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task)}
              className="h-4 w-4 rounded border-zinc-700 accent-cyan-400"
            />

            <h2
              className={`font-semibold text-lg text-zinc-50 break-words ${
                task.completed
                  ? "line-through text-zinc-500"
                  : ""
              }`}
            >
              {task.title}
            </h2>

          </div>

          <p className="text-zinc-400 mt-2 break-words">
            {task.description}
          </p>

          <p className="text-sm mt-3 text-cyan-300 font-medium">
            {date}
          </p>
        </div>

        <div className="flex gap-4 pt-1">
          <FaTrash onClick={() => onDelete(task._id)} className="cursor-pointer text-rose-400 hover:text-rose-300"/>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
