import Header from "./Header";
import { useState, useEffect } from "react";
import { useLocation } from 'react-router'
import { useNavigate } from "react-router-dom";
import DropDown from './DropDown';

function EditTodo(){
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState("Pending");
    const [title, setTitle] = useState("");
    const [discription, setDiscription] = useState("");
    const [taskIndex, setTaskIndex] = useState(null);

    const [update, setupdate] = useState([]);
    const navigate = useNavigate();

   const location = useLocation();

useEffect(()=>{
  if (location.state){
    setTitle(location.state.title || "");
    setDiscription(location.state.discription || "");
    setTaskIndex(location.state.index);
    setValue(location.state.status || "Pending");
  }
}, [location.state])



   const saveToDoList = (e) => {
    e.preventDefault();

    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    if (taskIndex===null) return;


      tasks[taskIndex] ={
        ...tasks[taskIndex],
        title,
        discription,
        status: value,
      };
      localStorage.setItem("tasks", JSON.stringify(tasks));
      navigate("/");


    }



  return (
    <div>
      <Header title="Edit Task" />
        <div className="add-todo-section">
        <form className="add-todo-form" onSubmit={saveToDoList}>
          <input
            className="title-input"
            type="text"
            name="title"
            value={title}
            placeholder="Enter the title"
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            className="description-input"
            name="discription"
            value={discription}
            placeholder="Enter the description"
            onChange={(e) => setDiscription(e.target.value)}
            required
          />

          {/*DropDown Menu */}
          <DropDown value={value} setValue={setValue}/>

          <div className="parent-Button">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>

            <button className="submit-btn" type="submit">
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
    
  );
}
export default EditTodo;


