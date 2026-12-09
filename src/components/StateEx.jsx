import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
const StateEx = () => {
    const [count, setCount] = useState(0)
    const [liked, setLiked] = useState(true)
    const [isCliked, setIsCLiked] = useState(true)

  
    const incr = () => {
        setCount(count + 1)
    }
    const decre = () => {
        setCount(count - 1)
    }

    console.log("hello state")
    return (
        <div>
            <h1>this is state example </h1>
            <h1>{count}</h1>
            <button onClick={incr}>+</button>
            <button>0</button>
            <button onClick={decre}>-</button>

            {
                liked ? <h1>hello liked</h1> : "not liked "
            }


            <button onClick={() => setLiked(!liked)}>like</button>



            <div style={{
                height: 100, width: 300,
                backgroundColor: isCliked ? "red" : "blue"
            }}
                onClick={() => setIsCLiked(!isCliked)}>

            </div>

        </div>
    )
}

export default StateEx
