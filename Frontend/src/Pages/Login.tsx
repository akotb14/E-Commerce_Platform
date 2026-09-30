import {  FormEvent, useState } from 'react'
import InputSignComponent from '../Components/InputSignComponent';
import axios from 'axios';
import {  signupApi } from '../utils/RouteApi';
import { useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { login } from '../Redux/Slices/authSlice';
import { AppDispatch } from '../Redux/store';
interface InputSignData{
  email: string;
  password: string;
  fullName: string;
  userName: string;
  phone: string;
  confirmPassword: string;
  address:string;
}
const Login = () => {
  const navigate = useNavigate();
  const [isLogin ,setIsLogin] = useState(true);
  const [userData,setUserData] 
    = useState<InputSignData>({ email:"",password:"" ,fullName:"",userName:"",phone:"",confirmPassword:"" ,address:""});

  const dispatch: AppDispatch = useDispatch();

   
  
  const SubmitHandler = async(e:FormEvent)=>{
    e.preventDefault();
    
      if(isLogin){

        const resultActionLogin = await dispatch(login(userData));
        if(login.fulfilled.match(resultActionLogin)){
          setUserData({
            email:"",
            password:"" ,
            fullName:"",
            userName:"",
            phone:"",
            confirmPassword:"",
            address:""
          })
          localStorage.setItem('token', resultActionLogin.payload.data.accessToken);
          localStorage.setItem('refresh-token', resultActionLogin.payload.data.refreshToken.tokenString);
          navigate('/')
        } else if (login.rejected.match(resultActionLogin)) {
              console.log('Login error payload:', resultActionLogin.payload);
              toast.error(resultActionLogin.payload as string);   
           } 

      }else{
        const response = await axios.post(signupApi,userData,{
          headers: {
            "Content-Type": "application/json", 
          },
        })
        if(response.status==201){
          setUserData({
            email:"",
            password:"" ,
            fullName:"",
            userName:"",
            phone:"",
            confirmPassword:"",
            address:"",
          })
          setIsLogin(true)
        } 
      }
    
  }
  
  return (
   
  <>
    <ToastContainer />
    <div className=' flex md:w-1/3  m-auto flex-col items-center gap-7 justify-center  my-16'>
    
      <div className='flex gap-2 items-center'>
        <p className='prata-regular text-3xl '>{isLogin ? "Login":"Sign Up"} </p>
        <p className='border h-0 w-8 border-black'></p>
      </div>
     <form className='w-full text-center' onSubmit={SubmitHandler} method='post'>
      <InputSignComponent SignupInput={!isLogin} placholder='FullName' name='fullName' value={userData.fullName} onChange={(e) => setUserData({ ...userData, fullName: e.target.value })}/>
      <InputSignComponent SignupInput={!isLogin} placholder='UserName' name='userName' value={userData.userName} onChange={(e) => setUserData({ ...userData, userName: e.target.value })}/>
      <InputSignComponent SignupInput={true} placholder='Email' name='email' value={userData.email} onChange={(e) => setUserData({ ...userData, email: e.target.value })} type='email'/>
      <InputSignComponent SignupInput={!isLogin} placholder='Phone' name='phone' value={userData.phone} onChange={(e) => setUserData({ ...userData, phone: e.target.value })}/>
      <InputSignComponent SignupInput={!isLogin} placholder='address' name='address' value={userData.address} onChange={(e) => setUserData({ ...userData, address: e.target.value })}/>
      <InputSignComponent SignupInput={true} placholder='Password' type="password" name='password' value={userData.password} onChange={(e) => setUserData({ ...userData, password: e.target.value })}/>
      <InputSignComponent SignupInput={!isLogin} placholder='Confirm Password' type="password" name='confirmPassword' value={userData.confirmPassword} onChange={(e) => setUserData({ ...userData, confirmPassword: e.target.value })}/>

      <div className='flex justify-between text-sm'>
        <p>Forgot Your password?</p>
        {(isLogin) ? 
        <p onClick={()=>setIsLogin(false)} className="cursor-pointer">Create account</p> :
        <p onClick={()=>setIsLogin(true)} className="cursor-pointer">Login Here</p>
        }
        
      </div>    
      <button type='submit' className='bg-black text-white px-7 py-2 mt-5' >{(isLogin) ? "Login":"Sign Up"}</button>
     
    </form>
   
    </div>
  </>
  )
}

export default Login