import axios from 'axios'
import React, { useEffect, useState } from 'react'

const CrudThree = () => {
    const [data, setData] = useState([])
    const [name, setName] = useState("")
    const [isId, setIsId] = useState(null)
    const [search, setSearch] = useState(null)
    const fetchData = async () => {
        const fetch = await axios.get('https://dummyjson.com/user')
        setData(fetch.data.users)
    }
    const handleAdd = () => {
        const newUser = [...data, { id: data.length + 1, firstName: name }]
        setData(newUser)
        setName("")
    }
    const handleEdit = (id) => {
        setIsId(id)
        const editUser = data.find((item) => item.id === id)
        setName(editUser.firstName)
    }
    const handleUpdate = () => {

        const updatedUsers = data.map((item) => {
            if (item.id === isId) {
                return (
                    {
                        ...item,
                        firstName: name
                    }
                )
            }
            return item
        })
        setIsId(null)
        setName("")
        setData(updatedUsers)
    }
    const handleDelete = (id) => {
        const updateData = data.filter((item) => item.id !== id)
        setData(updateData)
    }
    useEffect(() => {
        fetchData()
    }, [])
    return (
        <div>
            <div>
                <input type="text" placeholder='Enter Name' value={name} onChange={(e) => setName(e.target.value)} />

                <button
                    onClick={isId ? handleUpdate : handleAdd}>{`${isId ? 'Update' : 'Add'}`}
                </button>
            </div>

            <div className='mt-4 mb-3'>
                <input type="text" placeholder='Search' />
                <button>Search</button>
            </div>

            {data.map((item) => {
                return (
                    <div key={item.id}>
                        <ol className='flex gap-2'>
                            <li>{item.id}</li>
                            <li>{item.firstName}</li>

                            <div className='flex gap-5'>
                                <button onClick={() => handleEdit(item.id)}>Edit</button>
                                <button onClick={() => handleDelete(item.id)}>Delete</button>
                            </div>
                        </ol>
                    </div>
                )
            })}
        </div>
    )
}

export default CrudThree