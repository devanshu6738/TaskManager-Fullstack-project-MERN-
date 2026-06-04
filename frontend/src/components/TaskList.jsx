import TaskCard from "./TaskCard";

function TaskList({ tasks = [], onToggle ,onDelete}) {
  return (
    <div>
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TaskList;
