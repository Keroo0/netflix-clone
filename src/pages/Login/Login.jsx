import React ,{useState}from 'react'
import './Login.css'
import logo from '../../assets/logo.png'
import { login,signup } from '../../firebase'
import spinner from '../../assets/netflix_spinner.gif'

const Login = () => {

  const[signIn,setSignIn] = useState("Sign In");
  const[name,setName]=useState('');
  const[email,setEmail]=useState('');
  const[password,setPassword]=useState('');
  const[loading,setLoading]=useState(false);


  const userAuth = async(e)=>{
    e.preventDefault();
    setLoading(true);
    if(signIn==="Sign In"){
      await login(email,password);
    }else{
      await signup(name,email,password);
    } 
    setLoading(false);
  }

  return (
    loading? <div className="login-loading">
      <img src={spinner} alt="" />
    </div>:
    <div className='login'>
      <img src={logo} alt="" className='logo' />
      <div className="login-form">
        <h1>{signIn}</h1>
        <form >
          {signIn ==="Sign Up"? 
          <input type="text" placeholder='Username' value={name} onChange={(e)=> setName(e.target.value) }/>:<></>}
          <input type="email" placeholder='Email' value={email} onChange={(e)=> setEmail(e.target.value) }/>
          <input type="password" placeholder='Password' value={password} onChange={(e)=> setPassword(e.target.value) }/>
          <button className='sign-in' onClick={userAuth} type='submit '>{signIn} </button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" name="" id="" />
              <label htmlFor="">Remember Me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>
        <div className="form-switch">
          {signIn ==="Sign In"?
          <p>New to Kerflix? <span onClick={()=> {setSignIn("Sign Up")}}>Sign Up Now</span></p>:
          <p>Already have an account? <span onClick={()=> {setSignIn("Sign In")}}>Sign In Now</span></p>
          }
        </div>
      </div>


      
    </div>
  )
}

export default Login
