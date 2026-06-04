
import Header from "../components/Header";
import FilterBar from "../components/FilterBar";
import TaskList from "../components/TaskList";
import { useEffect,useState } from "react";
import TaskForm from "../components/taskform.jsx";

function Dashboard() {
  const [tasks,setTasks]=useState([]);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  useEffect(()=>{
    fetchTasks()
  },[])
  async function fetchTasks(){
  try{
    const response=await fetch(
      "https://taskmanager-fullstack-wjt1.onrender.com/tasks"
    )
    const data=await response.json();
    setTasks(data.tasks)
  }catch(error){
    console.log(error);
  }
}
async function handleDelete(id) {
  try {
    await fetch(
      `https://taskmanager-fullstack-wjt1.onrender.com/tasks/${id}`,
      {
        method: "DELETE",
      }
    );

    fetchTasks();
  } catch (error) {
    console.log(error);
  }
}
async function handleToggle(task) {
  try {
    await fetch(
      `https://taskmanager-fullstack-wjt1.onrender.com/tasks/${task._id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          completed: !task.completed,
        }),
      }
    );

    fetchTasks();
  } catch (error) {
    console.log(error);
  }
}
function handleAddTask() {
  setAddtasks(true);
}
const [Addtasks,setAddtasks]=useState(false)
const filteredTasks = tasks.filter((task) => {
  const matchesSearch =
    task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

  if (filter === "active") {
    return matchesSearch && !task.completed;
  }

  if (filter === "completed") {
    return matchesSearch && task.completed;
  }

  return matchesSearch;
});
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#1f2937_0,#09090b_42%,#020617_100%)] text-zinc-100 flex">
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <Header Addtasks={handleAddTask}/>
        <FilterBar 
        filter={filter}
        setFilter={setFilter}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        />
        <TaskList tasks={filteredTasks} onToggle={handleToggle} onDelete={handleDelete}/>
        {Addtasks && (
  <TaskForm
    closeModal={() => {
      setAddtasks(false);
    }}
  fetchTasks={fetchTasks}
  />
)}
      </main>
    </div>
  );
}

export default Dashboard;
