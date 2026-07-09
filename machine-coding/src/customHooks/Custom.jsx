import React from 'react'
import useWindowWidth from './useWindowWidth'
import { betterFunction } from './jsDebounce'

const Custom = () => {
    const width = useWindowWidth()
    return (
        <div>
            <h1>{width}</h1>
            <input type="text" onKeyUp={betterFunction} />
        </div>
    )
}

export default Custom
