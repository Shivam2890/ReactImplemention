import axios from 'axios'
import React, { useEffect, useState } from 'react'

const CrudTwo = () => {
    const [data, setData] = useState([])
    const [addUser, setAddUser] = useState('')
    const [isId, setIsId] = useState(null)
    const fetchData = async () => {
        try {
            const fetch = await axios.get('https://dummyjson.com/users')
            setData(fetch.data.users)
        } catch (err) {
            console.log(err, 'while call api')
        }
    }

    const handleAdd = () => {
        setData((prev) => {
            return (
                [...prev,
                {
                    id: data.length + 1,
                    firstName: addUser
                }
                ]
            )
        })
        setAddUser('')
    }
    const handleEdit = (id) => {
        setIsId(id)
        const user = data.find((item) => item.id === id)
        setAddUser(user.firstName)
    }
    const handleUpdate = () => {
        const updatedUser = data.map((item) => {
            if (item.id === isId) {
                return {
                    ...item,
                    firstName: addUser
                }
            }
            return item
        })
        setData(updatedUser)
        setAddUser("")
        setIsId(null)
    }
    const handleDelete = (id) => {
        const deletedUser = data.filter((item) => item.id !== id)
        setData(deletedUser)
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <div>
            <div>
                <input type="text" placeholder='add input' value={addUser} onChange={(e) => setAddUser(e.target.value)} />
                <button
                    onClick={isId ? handleUpdate : handleAdd}>
                    {`${isId ? 'Edit' : 'Add'}`}
                </button>
            </div>
            {data.map((item) => (
                <ol className='flex gap-11' key={item.id}>
                    <li>
                        {item.firstName}
                    </li>
                    <button onClick={() => handleEdit(item.id)}>Edit</button>
                    <button onClick={() => handleDelete(item.id)}>Delete</button>
                </ol>
            ))}
        </div>
    )
}

export default CrudTwo