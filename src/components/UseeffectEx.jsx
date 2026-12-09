// import React, { useState } from 'react'
// import { useEffect } from 'react'

// const UseeffectEx = () => {
// const [count,setCount]=useState(0)

//     // useEffect(()=>{
//         // code to be excuted    // excutes the every time that you renderchange the state :
//     // })


// //     useEffect(()=>{
// // code to be excited    // only for one time : 
// //     },[])



// // useEffect(()=>{
// // code to be excuted    ///conditionally 
// // },[dependecnies ])

//     // console.log("hello")




//     useEffect(()=>{
//         console.log("hello every time ")
//     })


    
//   return (
//     <div>
//         <h1>hello useEffect</h1>
//       <h1>{count}</h1>
//       <button onClick={()=>setCount(count+1)}>clikc</button>
//     </div>
//   )
// }

// export default UseeffectEx







// 


// import React, { useEffect } from 'react'
// import { useState } from 'react'
// const UseeffectEx = () => {
// const [count,setCount]=useState(0)


// // console.log("hello")


// // useEffect(()=>{
// //     console.log("hello2")
// // })

// useEffect(()=>{
//     console.log("this is one time ")
// },[])



//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={()=>setCount(count+1)}>click</button>
//     </div>
//   )
// }

// export default UseeffectEx




import { useEffect } from 'react'
import { useState } from 'react'
const UseeffectEx = () => {
const [count,setCount]=useState(0)


// console.log("hello")


useEffect(()=>{
    console.log("hello2")
})

useEffect(()=>{
    console.log("this is one time ")
},[])


useEffect(()=>{
    console.log("this is dependent ")
},[count])

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>setCount(count+1)}>click</button>
    </div>
  )
}

export default UseeffectEx
