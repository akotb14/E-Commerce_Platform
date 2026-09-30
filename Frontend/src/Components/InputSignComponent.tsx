import React, { ChangeEventHandler } from 'react'

interface IInputSign{
    SignupInput:boolean;
    placholder:string;
    type?:string;
    name:string;
    value:string;
    onChange:ChangeEventHandler<HTMLInputElement>
}
const InputSignComponent = ({SignupInput,placholder ,type,name,onChange ,value} :  IInputSign ) => {
  return (
    <>
    {
        SignupInput &&
        <input className=' border w-full px-3 py-2 text-lg mb-3 border-black rounded-sm' placeholder={placholder} type={type||"text"} 
        value={value}
        name={name}
        onChange={onChange}/>
    }
    </>
  )
}

export default InputSignComponent