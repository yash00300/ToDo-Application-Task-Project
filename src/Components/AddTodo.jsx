import Header from "./Header";
import Todo from "./Todo";
import "../Style/AddTodo.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import ShowTask from "./ShowTask";
function AddTodo() {
  const navigate = useNavigate();

  const [addtask, updateaddtask] = useState("");
  const [discription, updatediscription] = useState("");
  /*this is for field error */
  const [titleError,setTitleError] = useState(false);

  const saveToDoList = (e) => {
    e.preventDefault();

    if (!addtask.trim() || !discription.trim()) {
      alert("Title aur Description required hai");
      return;
    }

    const newTask = {
      title: addtask.trim(),
      discription: discription.trim(),
      status: "Pending",
      date: new Date(Date.now()).toLocaleDateString("en-IN", {
        weekday: "short",
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
    };

    const oldTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    console.log(oldTasks);
    

    // Duplicate check
    const isDuplicate = oldTasks.some(
      (task) =>
        task.title.toLowerCase() === newTask.title.toLowerCase() &&
        task.discription.toLowerCase() === newTask.discription.toLowerCase()
    );

    if (isDuplicate) {
      alert("Already Entered!!! ");
      return;
    }

    // Add new task (all data)
    const updatedTasks = [...oldTasks, newTask];
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    console.log(updatedTasks);

    navigate("/");
  };

  return (
    <div>
      <Header title="Add Task" />
      <div className="add-todo-section">
        <form className="add-todo-form" onSubmit={saveToDoList}>
          <input
            className={`title-input ${titleError ? 'error' :""}`}
            type="text"
            name="title"
            value={addtask}
            onChange={(e) => {updateaddtask(e.target.value);
              if (e.target.value.trim().length>0){
                setTitleError(false);
              }
            }}
            placeholder="Enter the title"
            required
          />

          <textarea
            className="description-input"
            name="discription"
            value={discription}
            onChange={(e) => updatediscription(e.target.value)}
             onFocus={() =>{
             if (addtask.trim().length===0){
                setTitleError(true);
              }
            }}
            placeholder="Enter the description"
            required
          />

          <div className="parent-Button">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>

            <button className="submit-btn" type="submit">
              ADD
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default AddTodo;
