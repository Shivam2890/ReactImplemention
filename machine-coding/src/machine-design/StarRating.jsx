import React, { useState } from 'react'
import './starRating.css'

const StarRating = () => {
    const [rating, setRating] = useState(0)
    const [hover, setHover] = useState(0)

    console.log(rating, 'ria')
    return (
        <div >
            <div className='star'>
                {[1, 2, 3, 4, 5].map((item, i) => (
                    <div key={i}
                        className={item <= hover || rating ? 'active' : 'inactive'}
                        onClick={() => setRating(prev => prev === item ? 0 : item)}
                        onMouseEnter={() => setHover(item)}
                        onMouseLeave={() => setHover(0)}>

                        ★
                    </div>
                ))}
            </div>
            <p>Star ragin : {rating} / 5</p>
        </div>
    )
}

export default StarRating