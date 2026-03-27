import { useState } from "react";
import { Link,useNavigate} from "react-router-dom"
import axios from 'axios'
import './Main.css'
import Register from "../Auth/Register";
function Main({items,setItems,setUser,user}) {
   const [itempost,setitempost] = useState(" ");
   const navigate = useNavigate();
  const handleItems = async() => {
    try{
      const token = await localStorage.getItem("token")
      const response = await axios.post("http://localhost:5001/api/items",
        {title:itempost},
        {
          headers:{
            Authorization:`Bearer ${token}`
          },
        }
    );
      setItems([...items,response.data.items]);
      setitempost("")
    }catch(err){
      console.error("something went wrong while add items",err);
    }
  } 
  const updatelist = async(id) => {
    try{
      const token = await localStorage.getItem("token");
      await axios.put(`http://localhost:5001/api/items/${id}`,{},{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })
      setItems((prev)=> prev.map((item) => item._id === id ? {...item,completed:!item.completed}:item))
    }catch(err){
      console.error("something went wrong while update the list",err)
    }
  }
  const deletetask = async(id) => {
    try{
      const token = await localStorage.getItem("token");
      await axios.delete(`http://localhost:5001/api/items/${id}`,{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })
      setItems((prev) => prev.filter((item) => item._id !== id))
      console.log('Task deleted successfully!');
    }catch(err){
      console.error("something went wrong while delete",err);
    }
  }
  const clearlist = async() => {
    try{
      const token = await localStorage.getItem("token");
      await axios.delete("http://localhost:5001/api/items",{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })
      setItems([]);
    }catch(err){
      console.error("something went wrong while clear the list");
    }
  }
  const handlelogout = async() => {
    await localStorage.removeItem("token");
    setUser(null);
    setItems([]);
    navigate('/register');
  }
  return (
    <div>
        <div className="Main">
          {user ?(
              <div className="tasks">
                <div className="header">
                  <h2>{user.user.username}</h2>
                  <button onClick={handlelogout} className="logout">Logout</button>
                </div>
                
                
                <div className="additems">
                    <input type="text" placeholder="enter the tasks" value={itempost} onChange={(e) => setitempost(e.target.value)}/>
                    <button onClick={handleItems}>add Task</button>
                </div>
                
                <div className="items">
                    {items.length > 0 ? (
                      <>
                      {items.map((item,index) => (
                      <div key={index}>
                        <input type="checkbox" checked={item.completed} onChange={() => updatelist(item._id)}/>
                       <span className={item.completed ? "completed" : ""}>{item.title}</span>
                      <button onClick={() => deletetask(item._id)}>remove</button>
                      </div>
                    ))}
                    <button onClick={clearlist}>clear</button>
                    </>
                    ) : (
                      <p>your list empty</p>
                    )}
                    
                </div>
                
            </div>
          ):
            <Register/>
          }
        </div>
    </div>
  )
}
export default Main


//  <div className="loginandsignup">
//           <Link to={'/signup'}>Signup</Link>
//           <p>already have an account </p>
//           <Link to={'/login'}>Login</Link>
//         </div>


   
