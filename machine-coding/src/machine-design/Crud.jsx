import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Crud = () => {
    const [data, setData] = useState([])
    const [email, setEmail] = useState("")
    const [userName, setUserName] = useState("")
    const [editId, setEditId] = useState(null)
    async function fetchData() {
        try {
            const getData = await axios.get('https://dummyjson.com/users')
            setData(getData.data.users)
        } catch (err) {
            console.log(err, 'err while fetching')
        }

    }

    const handleAdd = () => {
        setData((prev) => [...prev,
        {
            id: data.length + 1,
            username: userName,
            email: email,
        }
        ])
        setEmail("")
        setUserName("")
    }

    const handleUpdate = () => {
        
        const userData = data.map((item) => {
            if (item.id === editId) {
                return {
                    ...item,
                    email: email,
                    username: userName
                }
            }
            return item
        })

        setData(userData)
        setEmail("")
        setUserName("")
        setEditId(null)
    }
    const handleEdit = (id) => {
        setEditId(id)
        const userData = data.find((item) => item.id === id)
        setEmail(userData.email)
        setUserName(userData.username)
    }



    useEffect(() => {
        fetchData()
    }, [])
    return (
        <div className=''>
            <div className='flex justify-center items-center flex-col gap-3.5'>
                <h2 className='mt-7'>Add New User</h2>
                <input type="text" placeholder='Enter Username' value={userName} onChange={(e) => setUserName(e.target.value)} />
                <input type="email" placeholder='Enter Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                <button onClick={() => { editId ? handleUpdate() : handleAdd() }}>{`${editId ? "Update User" : "Add User"}`}</button>
            </div>

            <div>
                {data.map((item) => (
                    <div key={item.id} className='gap-2 mt-4 flex flex-col justify-center items-center'>
                        <>userId : {item.id}</>
                        <h3>User Name: {item.username}</h3>
                        <h3>User Email: {item.email}</h3>
                        <div className='flex gap-3'>
                            <button onClick={() => handleEdit(item.id)}>Edit</button>
                            <button onClick={handleDelete(item.id)}>Delete</button>
                        </div>

                    </div>
                ))}
            </div>

        </div >
    )
}

export default Crud