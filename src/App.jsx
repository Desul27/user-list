import { Routes, Route } from 'react-router-dom'
import UserList from "./user-list/UserList";
export default function App() {
  return (
    <div  className='background'>
      {/* <nav className="nav">
        <Link to="/user-list">Users List</Link>|{' '}
      </nav> */}
      <Routes>
        <Route path="/" element={<UserList/>}/>
        <Route path="/user-list" element={<UserList/>} />
       
      </Routes>
   </div>
  )
}