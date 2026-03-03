import React, { useState, useEffect } from 'react';
import api from '../Services/api';
import Navbar from '../Components/Navbar';
import './PerformanceTest.css';

function fetchNormal() {
  console.log('Normal Function Called');
}

function PerformanceTest() {
  const [data, setData] = useState([]);
  const [count, setCount] = useState(0);

 fetchNormal();
// useEffect(() => {
//  setCount(count + 1);
// }, [count]);
  
  useEffect(() => {
    console.log('useEffect Called'); 
   
      api.get('/users')
    .then(res => setData(res.data.slice(0, 3)));
  }, []);

  return (
    <div>
      <Navbar />
      <div className="perf">
        <h2>Performance Test</h2>
        <p>Difference!</p>
        <button onClick={() => setCount(c => c + 1)}>
          Re-render ({count}) — watch console
        </button>
        <div className="box bad"> Normal function: prints every re-render</div>
        <div className="box good"> useEffect []: prints only once</div>
        <h3>API result (fetched once):</h3>
        {data.map(p => <p key={p.id}>👤 {p.name}</p>)}
      </div>
    </div>
  );
}

export default PerformanceTest;