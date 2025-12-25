import Header from "../Components/Header";
import Todo from "../Components/Todo";
// import "../Style/Home.css"
import AddTodo from "../Components/AddTodo";
import EditTodo from "../Components/EditTodo";
import { BrowserRouter,Routes, Route } from "react-router-dom";

function Home(){

  return(
    <div className="main">
   <div className='Parent-div'>
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Todo />} />
          <Route path="/add" element={<AddTodo />} />
          <Route path="/edit-task" element={<EditTodo />} />
        </Routes>
    </BrowserRouter>
      </div>
      </div>
  );

}
export default Home;