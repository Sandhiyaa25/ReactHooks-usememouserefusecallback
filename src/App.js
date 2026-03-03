// import React, { useState } from 'react'
// import Employee from './Components/Employee'
// import ThemeContext from './Task2/ThemeContext';
// import Home from './Task2/Home';
// import './App.css'; 

import Task4 from './Task4/Task4';

function App() {
  return (
    <div>
      <Task4 />
    </div>
  );
}

export default App;
// import Task3 from './Task3/Task3';
// function App() {
//   // const [task, setTask] = useState(1);
//   // // const [theme, setTheme] = useState("Light");

//   return (
//     <div>
//       {/* <h2>Select Task to Display</h2>
//       <button className={`btn ${task === 1 ? "active" : ""}`} onClick={() => setTask(1)}>
//         Show Task 1 (Employee)
//       </button>
//       <button className={`btn ${task === 2 ? "active" : ""}`} onClick={() => setTask(2)}>
//         Show Task 2 (Theme)
//       </button>
//       <button className={`btn ${task === 3 ? "active" : ""}`} onClick={() => setTask(3)}>
//         Show Task 3 (Healthcare)</button>
//       <hr />
//       {task === 1 && <Employee />}
//       {task === 2 && (
//         <ThemeContext.Provider value={{ theme, setTheme }}>
//           <Home />
//         </ThemeContext.Provider>
//       )}
//       {task === 3 && <Task3 />} */}
//       {/* <Task3 /> */}
//     </div>
//   );
// }

// export default App;