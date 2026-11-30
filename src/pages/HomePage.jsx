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
  return (
    <div>
      <h1>{props.name}</h1>
    </div>
  )
}

export default HomePage
