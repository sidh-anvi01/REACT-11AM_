import React from 'react'
import useCounter from '../hooks/useCounter'
import useTheme from '../hooks/useTheme'
const CounterPage = () => {
    const {count,incre,decre,reset}=useCounter()
    const{isClicked,toggelTheme}=useTheme()
  return (
    <div>
        <h1>this isi counter page</h1>

      <h1>{count}</h1>
<button onClick={incre}>incre</button>
<button onClick={decre}>decre</button>
<button onClick={reset}>reset</button>

 <div 
style={{
    height:100,width:100,
    backgroundColor:isClicked?"red":"blue"
}}
onClick={toggelTheme}

></div>


    </div>
  )
}

export default CounterPage
