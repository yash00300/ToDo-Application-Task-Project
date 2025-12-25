import "../Style/Todo.css";
import AddTodo from "./AddTodo";
import Header from "./Header";
import { useLocation, useNavigate } from "react-router-dom";
import Search from "./Search";
import ShowTask from "./ShowTask";
import { useEffect, useState } from "react";

function Todo() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);

  const [search, setSearch] = useState("");

  const location = useLocation();
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, [location.pathname]);

  const deleteTask = (index) => {
    const deleted_task = [...tasks];
    deleted_task.splice(index, 1);
    setTasks(deleted_task);
    localStorage.setItem("tasks", JSON.stringify(deleted_task));
  };

    const searchedTasks = tasks.filter((task) => {
        return (
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.discription.toLowerCase().includes(search.toLowerCase())
          );
        });

  return (
    <div>
      <Header title="TO-DO APP" />
      <div className="TodoSection">
        <Search search={search} setSearch={setSearch} />


        

        <ShowTask
          title="In Progress"
          
          tasks={searchedTasks
            .map((task, index) => ({ task, index }))
            .filter((items) => items.task.status === "In Progress")}
          ondelete={deleteTask}
        />
        <ShowTask
          title="Completed"
          
          tasks={searchedTasks
            .map((task, index) => ({ task, index }))
            .filter((items) => items.task.status === "Completed")}
          ondelete={deleteTask}
        />
        <ShowTask
          title="Pending"
          tasks={searchedTasks
            .map((task, index) => ({ task, index }))
            .filter((items) => items.task.status === "Pending")}
          ondelete={deleteTask}
        />

        {/* Add todo button navigate to add todo page */}
      </div>
      <button className="Add-Task-Btn" onClick={() => navigate("/add")}>
       <span className="plus">+</span> 
      </button>
      <div></div>
    </div>
  );
}
export default Todo;
