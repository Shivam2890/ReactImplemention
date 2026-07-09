import axios from 'axios'
import React, { useEffect, useState } from 'react'

const ListCrud = () => {
    const [data, setData] = useState([])
    const [deleteItem, setDeleteItem] = useState([])
    const [name, setName] = useState("")
    const [edit, setEdit] = useState(null)
    const [search, setSearch] = useState("")
    const [searchData, setSearchData] = useState([])

    async function getData() {
        try {
            const data = await axios.get('https://dummyjson.com/users')
            setData(data.data.users)
        } catch (err) {
            console.log(err, 'while call api')
        }
    }

    const handleDelete = (id) => {
        //storing the deleted data
        const deleted = data.find((item) => item.id === id)
        setDeleteItem((prev) => [...prev, deleted])
        //deleting form the data
        const userData = data.filter((item) => item.id !== id)
        setData(userData)
    }

    const handleRestore = () => {
        const restoreData = [...data, ...deleteItem]
        restoreData.sort((a, b) => a.id - b.id)
        setData(restoreData)
        setDeleteItem([])
    }

    const handleSingleRestore = (id) => {
        const singleData = deleteItem.find((item) => item.id === id)
        const restoreData = [...data, singleData].sort((a, b) => a.id - b.id)
        setData(restoreData)

        const newDeletedData = deleteItem.filter((item) => item.id !== id)
        setDeleteItem(newDeletedData)

    }

    const handleEdit = (id) => {
        setEdit(id)
        const userData = data.find((item) => item.id === id)
        if (!userData.firstName) {
            return
        }
        setName(userData.firstName)
    }

    const handleUpdate = () => {
        if (!name) {
            return
        }
        const userDAta = data.map((item) => {
            if (item.id === edit) {
                return {
                    ...item,
                    firstName: name
                }
            }
            return item
        })
        // console.log(userDAta)
        setName("")
        setEdit(null)
        setData(userDAta)
    }
    const handleSearch = () => {
        const userSearch = data.filter((item) => item.firstName.toLowerCase() == search.toLowerCase())
        console.log(userSearch,'userserahc')
        setSearchData(userSearch)
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <div className='flex justify-evenly '>
            {/* Update */}
            <div className={`${edit ? 'block' : "hidden"}`}>
                <input type="text" placeholder='Enter you Name' value={name} onChange={(e) => setName(e.target.value)} />
                <button onClick={handleUpdate}>Update User</button>
            </div>

            {/* render */}
            <div>
                {data.map((item) => (
                    <div key={item.id}>
                        <ol>
                            <li>{item.id}</li>
                            <li>{item.firstName}</li>
                            <div className='gap-4 flex'>
                                <button onClick={() => handleEdit(item.id)}>Edit</button>
                                <button onClick={() => handleDelete(item.id)}>Delete</button>
                            </div>

                        </ol>
                    </div>
                ))}
            </div>
            {/* Search */}
            <div>
                <input type="text" placeholder='Search Name' value={search} onChange={(e) => setSearch(e.target.value)} />
                <button onClick={handleSearch}>Search</button>
                {/* rendering the search data */}
                <div>
                    {searchData.map((item) => (
                        <div key={item.id}>
                            <ol className='flex gap-5 mt-2'>
                                <li>{item.id}</li>
                                <li>{item.firstName}</li>
                            </ol>
                        </div>
                    ))}
                </div>
            </div>

            {/* Restoring */}
            <div>
                <button className='mt-4 gap-9 flex' onClick={handleRestore}>Re-Store All Data</button><br />
                {deleteItem.map((item) => (
                    <div key={item.id}>
                        <ol className='flex gap-6 justify-items-normal'>
                            <li>{item.id}</li>
                            <li>{item.firstName}</li>
                            <button onClick={() => handleSingleRestore(item.id)}>restore</button>
                        </ol>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default ListCrud

