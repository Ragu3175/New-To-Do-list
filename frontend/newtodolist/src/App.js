import './App.css';
import Main from './Components/Main';
import { useState,useEffect} from 'react';
import axios from 'axios';
import { Routes,Route } from 'react-router-dom';
import Signup from './Auth/Signup';
import Login from './Auth/Login';
import { jwtDecode } from 'jwt-decode';
import Register from './Auth/Register';

function App() {
    const [items,setItems] = useState([]);
    const [user,setUser] = useState(null);
    useEffect(() => {
      const token = localStorage.getItem("token");
      if(token){
        try{
          const decoded = jwtDecode(token);
          setUser(decoded)
        }catch(err){
          console.error("invalid token",err);
          localStorage.removeItem("token");
        }
      }
    },[])
    useEffect(() => {
      const fetchdata = async() => {
        try{
          if(!user){
            setItems([]);
            return;
          }
          const token = localStorage.getItem("token");
          const res = await axios.get("http://localhost:5001/api/items",{
            headers:{
              Authorization: `Bearer ${token}`
            }
          });
          console.log(res);          
          setItems(res.data.items);
        }catch(err){
            console.error("Errro while fetching data",err);
            setItems([]);
        }
      }
      fetchdata();
    },[user])
  return (
    <div className="App">
      <Routes>
        <Route path='/' element={<Main items={items} setItems={setItems} user={user} setUser={setUser}/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<Login setUser={setUser}/>}/>
        <Route path='/register' element={<Register/>}/>
      </Routes>
    </div>
  );
}

export default App;
