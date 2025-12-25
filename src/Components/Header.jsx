import "../Style/Header.css";
import { useNavigate } from "react-router-dom";

function Header({ title }) {
  const navigate = useNavigate();
  return (
    <div className="header">
      {title !== "TO-DO APP" && (
        <i
          className="fa-solid fa-arrow-left fa-xl"
          onClick={() => {
            navigate("/");
          }}
        ></i>
      )}

      <h1 className="heading">{title}</h1>
    </div>
  );

}
export default Header;
