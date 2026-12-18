import React ,{useContext}from 'react'
import UserContext from "../context/UserContext";
const UserPage = () => {
    const {userName,surName}=useContext(UserContext)
  return (
    <div>
      <h1>jello
        {userName}
        {surName}

      </h1>
    </div>
  )
}

export default UserPage
