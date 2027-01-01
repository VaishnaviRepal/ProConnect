// import { useState } from 'react' - uncomment when used  
import './App.css';
import "./index.css";
import {TopBar} from "./components/TopBar";
import { LeftSideBar } from './components/LeftSideBar';
import { Posts } from './components/Posts';
import { RightSideBar } from './components/RightSideBar';

function App() {
  

  return (
    <div>
        {/* Rendering Top bar component */}
        <TopBar />

        <div style = {{
          display : "flex",
          marginLeft : "30px",
          marginRight : "30px",
          marginTop : "20px",
          padding : "20px",
          gap :"20px",
          border : "1px solid #E0E0E0",
        }}>
          <div style = {{
            flex : "2", 
            margin : "20px" }}>
            <LeftSideBar />
          </div>

          
          <div style = {{
            flex : "5",
            margin : "20px" }}>
            <Posts />
          </div>

          
          <div style = {{
            flex : "3",
            margin : "20px" }}>
            <RightSideBar />
          </div>
        </div>
    </div>

  )
}

export default App
