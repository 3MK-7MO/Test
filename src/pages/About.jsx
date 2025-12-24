import {  useState } from "react";
import Props from "./Props";
import Cards from "../components/Cards";
import { useTest } from "../context/TestContext";
 
function About() {





  const [tasks, setTasks] = useState("fawzy");

  function Test() {
    console.log("test");
  }


 

 



  return (  
    <>
     
      <button onClick={() => setTasks(tasks == "ali" ? "fawzy" : "ali")}>
        click
      </button>
      {tasks}


 
      <Props tasks={tasks} Test={Test} />

      <Cards />
    </>
  );
}

export default About;
