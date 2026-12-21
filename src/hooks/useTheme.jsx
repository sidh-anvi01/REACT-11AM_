import React, { useState } from 'react'

const useTheme = () => {
    const[isClicked,setIsClicked]=useState(true)
    const toggelTheme=()=>{
        setIsClicked(!isClicked)
    }
  return{
isClicked,
toggelTheme
  }
}

export default useTheme
