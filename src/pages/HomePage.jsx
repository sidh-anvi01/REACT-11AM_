// import React from 'react'

// const HomePage = ({name}) => {
//   return (
//     <div>
//       <h1>this is home page </h1>
//       <h1>{name}</h1>
//     </div>
//   )
// }

// export default HomePage



import React from 'react'

const HomePage = (props) => {

 const isClicked=true


  return (
    <div>
      {/* <h1>{props.name}</h1> */}
      <h1 style={{color:!isClicked?"red":"aqua"}}>home oage</h1>
 {isClicked ? "this is clikcked " :"this is not clicked "}

    </div>
  )
}

export default HomePage
