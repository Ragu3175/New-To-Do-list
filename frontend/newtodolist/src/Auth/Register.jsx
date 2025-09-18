import { Link } from "react-router-dom"
function Register() {
  return (
    <div>
        <div className="loginandsignup">
                <Link to={'/signup'}>Signup</Link>
                <p>already have an account </p>
                <Link to={'/login'}>Login</Link>
         </div>
    </div>
  )
}
export default Register