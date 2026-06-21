import React, { useEffect, useState } from 'react'
import axios from 'axios';
const State = () => {
    const [user, setUser] = useState([])
    const [isLoading, setIsLoading] = useState(false)

    const getData = async () => {
        setIsLoading(true)
        try {
            setTimeout(async () => {
                const users = await axios(`https://dummyjson.com/users`)
                setUser(users.data.users)
                setIsLoading(false)
            }, 3000)

        } catch (error) {
            setIsLoading(false)
        }
    }
    useEffect(() => {
        getData()
    }, [])

    return (
        < div className='h-screen flex flex-col justify-center gap-2' >
            {isLoading && <p>...loading</p>}
            <ol>
                {user.map((item) => {
                    return (
                        <li key={item.id} >
                            {item.firstName}
                        </li>
                    )
                })}
            </ol>
        </ div>
    )
}

export default State