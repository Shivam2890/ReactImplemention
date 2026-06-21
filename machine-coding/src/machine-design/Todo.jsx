import React, { useState } from 'react'

const Todo = () => {
    const [todo, setTodo] = useState([
        // {
        //     id: Number,
        //     input: String,
        //     complete: false
        // }
    ])
    const [text, setText] = useState("")
    const [show, setShow] = useState(false)
    const [editId, setEditId] = useState(null)

    const total = todo.length
    const taskCompleted = todo.filter((item) => item.complete === false).length
    const taskUncompleted = todo.filter((item) => item.complete !== false).length
    const handleAddButton = (e) => {
        if (!text) {
            // alert("type task")
            return
        }
        setTodo((prev) => [
            ...prev, {
                id: todo.length + 1,
                input: text,
                complete: true
            }
        ])
        // const arr = [...todo, { id: todo.length, input: text }]
        // setTodo(arr)
        setText("")
    }
    //delete
    const handleDeleteButton = (e, id) => {
        const data = todo.filter((item) => item.id !== id)
        setTodo(data)
    }
    //complete
    const handleCompletedButton = (e, id) => {
        const data = todo.map((item) => {
            if (item.id === id) {
                return {
                    ...item,
                    complete: !item.complete
                }
            }
            return item
        })
        setTodo(data)
    }

    //edit
    const handleEditButton = (e, id) => {
        setEditId(id)
        setShow(true)
        const data = todo.find((item) => item.id === id)
        setText(data.input)
    }
    const handleUpdateButton = (e, id) => {
        if (!text) {
            return
        }
        //here i get whole data and i updating mathcing id arr with text
        const data = todo.map((item) => {
            if (item.id === editId) {
                return {
                    ...item,
                    input: text,
                    complete: true
                }
            }
            return item
        })
        setTodo(data)
        setEditId(null)
        setShow(false)
        setText("")
    }
    // console.log(todo, 'text')

    return (
        <div className='h-screen flex flex-col justify-center items-center gap-6 bg-gray-900'>
            <h1 className='font-semibold text-3xl p-7 text-gray-800'>Todo</h1>


            <input
                className='w-80 px-4 py-2 border border-gray-300 rounded-md outline-none focus:border-cyan-700'
                type="text"
                name="input"
                placeholder='Enter Today plan'
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button onClick={show ? handleUpdateButton : handleAddButton}>{`${show ? 'Update' : 'Add'}`}</button>

            <ol className='w-80 list-decimal pl-6'>
                {todo.map((item) => (
                    <div key={item.id}>
                        <li className={`'py-2 border-b-2 text-white text ${item.complete ? 'no-underline' : 'line-through'} '`} >{item.input}</li>

                        <div className='flex gap-2 mt-2'>
                            <button
                                className='px-4 py-1 text-white rounded border-2 border-b-blue-900-900'
                                onClick={(e) => handleCompletedButton(e, item.id)}>
                                Completed
                            </button>

                            <button
                                className='px-4 py-1 text-white rounded border-2 border-b-blue-900-900'
                                onClick={(e) => handleEditButton(e, item.id)}
                            >Edit</button>

                            <button
                                className='px-4 py-1 text-white rounded border-2 border-b-blue-900-900'
                                onClick={(e) => handleDeleteButton(e, item.id)}>
                                Delete
                            </button>
                        </div>
                    </div>
                ))
                }

            </ol >

            <div className='flex gap-5'>
                <h2>Total Task - {total}</h2>
                <h2>Completed Task - {taskCompleted} </h2>
                <h2>Uncompleted Task - {taskUncompleted}</h2>
            </div>
        </div >
    )
}

export default Todo