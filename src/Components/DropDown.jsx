import { useEffect, useState } from "react";
import { useLocation } from 'react-router-dom';  
import'../Style/DropDown.css';

function DropDown ({ value, setValue }){
    const [open, setOpen] = useState(false);
    // const [value, setValue] = useState("Pending");

const options = [
    { label : 'Pending', color: '#C4C4C4'},
    { label : 'In Progress', color: '#F5A623'},
    { label : 'Completed', color: '#4CAF50'},
]

 const selected =options.find(o=>o.label===value);
  return(
          <div className="dropdown-wrapper">
                    {/* Selected Field */}
                    <div className="dropdown-field" onClick={() => setOpen(!open)}>
                        <div className="left">
                            <span
                                className="dot"
                                style={{
                                    backgroundColor: selected.color
                                }}
                            />
                            {value}
                        </div>
                        <span className={`arrow ${open ? "up" : ""}`}>⌄</span>
                    {open && (
                        <div className="dropdown-list" >
                            {options.map((opt) => (
                                <div
                                    key={opt.label}
                                    className="dropdown-item"
                                    onClick={() => {
                                        setValue(opt.label);
                                        setOpen(false);
                                    }}
                                >
                                    <span className="dot" style={{ backgroundColor: opt.color }} />
                                    {opt.label}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
              </div>

  );

}
export default DropDown;