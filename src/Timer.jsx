import React, { useEffect, useState } from 'react'

const Timer = ({duration ,onTimeup}) => {
    const [timeset ,setTimeset]=useState(duration)

    useEffect(()=>{
        if(timeset===0){
            onTimeup();
            return
        }
        const interval=setInterval(()=>{
            setTimeset(timeset-1)
        },1000);
        return ()=>clearInterval(interval)
    },[timeset,onTimeup])
  return (
    <p className='text-center h-10 w-30 border border-gray-300 text-xl'>
        Time left:{timeset}
    </p>
  )
}

export default Timer