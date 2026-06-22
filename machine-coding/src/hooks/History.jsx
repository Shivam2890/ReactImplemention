import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { customAdd, decrement, increment, reset } from './features/counterSlice'
import { fetchUsers } from './features/users/userSlice'

const History = () => {
    const count = useSelector((state) => state.counter.count)

    const dispatch = useDispatch()


    //form the users store
    const { isLoading, users, err } = useSelector((state) => {
        console.log(state, 'state from the store use in useSelector')
        return state.users // comming form the store
    })

    useEffect(() => {
        dispatch(fetchUsers())
    },[])
    return (
        <div className='h-screen flex flex-col items-center gap-7 mt-6'>
            <div>RTK</div>

            <button onClick={() => dispatch(increment())} className='h-8 w-8 border cursor-pointer'>+</button>
            <p>{count}</p>
            <button onClick={() => dispatch(decrement())} className='h-8 w-8 border cursor-pointer'>-</button>

            <button onClick={() => dispatch(customAdd(20))} className='h-12 w-12 border cursor-pointer'>Add 20</button>

            <button onClick={() => dispatch(reset())} className='h-12 w-12 border cursor-pointer'>Reset</button>


        </div >
    )
}

export default History

//cart item create , implement rtk