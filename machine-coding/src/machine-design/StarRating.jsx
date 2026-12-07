import React, { useState } from 'react'
import './starRating.css'

const StarRating = () => {
    const [rating, setRating] = useState(0)
    const [hover, setHover] = useState(0)
    return (
        <div className='main'>
            {[1, 2, 3, 4, 5].map((item, i) => (
                <div key={i}
                    className={(rating || hover) >= item ? 'active' : 'inactive'}
                    onClick={() => setRating(prev => prev === item ? 0 : item)}
                    onMouseEnter={() => setHover(item)}
                    onMouseLeave={() => setHover(0)}>
                    &#10023;
                </div>
            ))}
        </div>
    )
}

export default StarRating