import { useState } from "react"
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {jwtDecode} from "jwt-decode";
import './Login.css'
function Login({setUser}) {
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const navigate = useNavigate();
    const handleLogin = async() => {
        try{
            const res = await axios.post("http://localhost:5001/api/signup/login",{
                email,
                password
            })
            if(res.status === 200){
                const token = res.data.accesstoken;
                localStorage.setItem("token",token)
                alert("login Succesfull")
                const decode = jwtDecode(token);
                navigate('/');
                setUser(decode)
                console.log(decode)
            }
        }catch(err){
            alert("something went wrong while login");
            console.error("something went wrong while login",err)
        }
    }
  return (
    <div>
        <div className="login">
            <input type="text" placeholder="enter your email" value={email} onChange={(e) => setEmail(e.target.value)}/>
            <input type="password" placeholder="enter yor password" value={password} onChange={(e) => setPassword(e.target.value)}/>
            <button onClick={handleLogin}>Submit</button>
        </div>
    </div>
  )
}
export default Login