import React, {   useEffect, useState } from "react";
import { FaEdit, FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function Home() { 


  const [tasks, setTasks] = useState( ()=> { 
    
   const savedTasks = localStorage.getItem("tasks");
   return savedTasks ? JSON.parse(savedTasks) : [];

   
 }


  );


  const [text, setText] = useState("");
  const [editId, setEditId] = useState();

  const addTask = () => {
    setTasks([...tasks, { id: Date.now(), text }]);
    setText("");
  };

  function deleteTask(id) {    
    // const delite =tasks.filter((task) => task.id !== id)
    // setTasks(delite)
    setTasks(tasks.filter((task) => task.id !== id));
  }


function editTask(id) {

  setEditId(id);
  const task = tasks.find(i => i.id === id);
  setText(task.text);
}



function updateTask() {
  setTasks( tasks.map(item =>item.id === editId ? { ...item, text} : item ) );  
  setEditId(null)
  setText("");
}


 


 
  
  useEffect(() => {

    localStorage.setItem("tasks", JSON.stringify(tasks));

  }, [tasks]);




  return (
    <>
      <div className="container mt-5">
        <div className="card shadow-lg rounded-4">
          <div className="card-body">
            <h4 className="mb-4 text-center">📝 Todo List</h4>

 
            {/* Add Task */}
            <div className="input-group mb-3">
              <input
                className="form-control"
                placeholder="Add new task..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <button className="btn btn-primary" onClick={editId ? updateTask  :  addTask   }>
              {editId  ? "update" : "Add" }  
              </button>
 
       
            </div>

            {/* Table */}
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Task</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {tasks.map((task, index) => (
                    <tr key={task.id}>
                      <td>{index + 1}</td>
                      <td>{task.text}</td>
                      <td className="text-center">
                        <button onClick={()=>editTask(task.id) } className="btn btn-sm btn-warning me-2">
                          Edit <FaEdit size={16} />
                        </button>

                     
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="btn btn-sm btn-danger"
                        >
                          Delete <MdDelete size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
