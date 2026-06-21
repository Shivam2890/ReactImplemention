import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { customAdd, decrement, increment } from './features/counterSlice'

const History = () => {
    const count = useSelector((state) => state.counter.count)

    const dispatch = useDispatch()
    console.log(count, 'count')
    return (
        <div className='h-screen flex flex-col items-center gap-7 mt-6'>
            <div>RTK</div>

            <button onClick={() => dispatch(increment())} className='h-8 w-8 border cursor-pointer'>+</button>
            <p>{count}</p>
            <button onClick={() => dispatch(decrement())} className='h-8 w-8 border cursor-pointer'>-</button>

            <button onClick={() => dispatch(customAdd(20))} className='h-12 w-12 border cursor-pointer'>Add 20</button>

        </div>
    )
}

export default History

//cart item create , implement rtk