import { Routes, Route } from 'react-router-dom'
import UserList from "./user-list/UserList";
import "./index.css";
export default function App() {
  return (
    <div  className='background'>
     
      <Routes>
        <Route path="/" element={<UserList/>}/>
        <Route path="/user-list" element={<UserList/>} />
       
      </Routes>
   </div>
  )
}