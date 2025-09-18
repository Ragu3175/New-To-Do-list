import {  useState } from "react"
import axios from "axios";
import {useNavigate} from "react-router-dom"
import './Signup.css'

function Signup() {
    const [username,setUsername] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const navigate = useNavigate()

    const handleSignup = async() => {
        try{
            const res = await axios.post("http://localhost:5001/api/signup",{
                username,
                email,
                password
            });
            if(res.status === 201){
                navigate('/login');
            }

        }catch(err){
            alert("something went wrong")
            console.error("something went wrong while sign up ",err);
        }
    }
  return (
    <div>
        <div className="signup">
            <input type="text" placeholder="enter your username" value ={username} onChange={(e) => setUsername(e.target.value)}/>
            <input type="email" placeholder="enter your email"value={email} onChange={(e) => setEmail(e.target.value)}/>
            <input type="password" placeholder="enter password" value={password} onChange={(e) => setPassword(e.target.value)}/>
            <button onClick={handleSignup}>Submit</button>
        </div>
    </div>
  )
}
export default Signup