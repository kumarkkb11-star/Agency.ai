import React, { useEffect } from 'react'
import assets from '../assets/assets'

const ThemeToggleBtn = ({theme, setTheme}) => {

   useEffect(()=>{
    if(theme === 'dark'){
        document.documentElement.classList.add('dark')
    }else{
        document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('theme', theme)

   },[theme]) 

   useEffect(()=>{
    const preferDarkMode = window.matchMedia('(prefers-color-scheme:dark)').matches
    setTheme(theme || (preferDarkMode ? 'dark' : 'light'))

   }, [theme]) 

  return (
    <>
    <button>
        {theme === 'dark' ?  (<img onClick={()=>setTheme('light')} src={assets.sun_icon}
        className='size-8 p-1.5 border border-gray-500  rounded-full'/>) 
        : 
        (<img onClick={()=>setTheme('dark')} src={assets.moon_icon} className='size-8 p-1.5 border border-gray-500  rounded-full '/>)}
    </button>
    </>
  )
}

export default ThemeToggleBtn
