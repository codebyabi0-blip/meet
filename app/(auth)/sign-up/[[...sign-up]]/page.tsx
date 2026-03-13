import {  SignUp } from '@clerk/nextjs'
import React from 'react'

const SignUpPage = () => {
  return (
    <div className='flex justify-center  items-center'><SignUp  appearance={{
      layout:{
        logoImageUrl:'/icons/logo.svg'
      },
      variables:{
        colorBackground:'#1C1F2E',
        colorInput:'#fff',
        colorInputText:'#161925',
        colorText:'#fff',
        colorTextSecondary:'#fffcf',
        colorPrimary:'#2e2eff',
      }
    }} /></div>
  )
}

export default SignUpPage