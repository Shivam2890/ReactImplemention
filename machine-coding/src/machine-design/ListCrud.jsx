import axios from 'axios'
import React, { use, useEffect, useState } from 'react'

const ListCrud = () => {
    const [data, setData] = useState([])
    const [deleteItem, setDeleteItem] = useState([])
    const [name, setName] = useState("")
    const [edit, setEdit] = useState(null)

    async function getData() {
        try {
            const data = await axios.get('https://dummyjson.com/users')
            setData(data.data.users)
        } catch (err) {
            console.log(err, 'while call api')
        }
    }

    const handleDelete = (id) => {
        const deleted = data.find((item) => item.id === id)
        setDeleteItem((prev) => [...prev, deleted])
        const userData = data.filter((item) => item.id !== id)
        setData(userData)
    }

    const handleRestore = () => {

    }

    const handleEdit = (id) => {
        setEdit(id)
        const userData = data.find((item) => item.id === id)
        setName(userData.firstName)
    }

    const handleUpdate = () => {

        const userDAta = data.map((item) => {
            if (item.id === edit) {
                return {
                    ...item,
                    username: name
                }
            }
        })
        setData(userDAta)
    }

    useEffect(() => {
        getData()
    }, [])
    return (
        <div className='flex justify-evenly'>

            <div className={`${edit ? 'block' : "hidden"}`}>
                <input type="text" placeholder='Enter you Name' value={name} onChange={(e) => setName(e.target.value)} />
                <button onClick={handleUpdate}>Update User</button>
            </div>

            <div>
                {data.map((item) => (
                    <div key={item.id}>
                        <ol><li>{item.id}</li>
                            <li>{item.firstName}</li>
                            <div className='gap-4 flex'>
                                <button onClick={() => handleEdit(item.id)}>Edit</button>
                                <button onClick={() => handleDelete(item.id)}>Delete</button>
                            </div>

                        </ol>
                    </div>
                ))}
            </div>

            <div>
                <button className='mt-4 gap-9 flex' onClick={handleRestore}>Re-Store</button><br />
                {deleteItem.map((item) => (
                    <div key={item.id}>
                        <ol>
                            <li>{item.firstName}</li>
                        </ol>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ListCrud