import React, { useState } from 'react'
import './accordian.css'

const questions = [
    {
        id: 1,
        question: "What is React?",
        answer: "React is a JavaScript library."
    },
    {
        id: 2,
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language."
    }
]

const AccordianMulti = () => {

    const [open, setOpen] = useState([null])

    function handleOpen(id) {
        // setOpen(prev => prev.includes(id) ? prev.filter(item => item != id) : [...prev, id])

        if (open.includes(id)) {
            setOpen(prev => prev.filter(item => item != id))
            return
        }

        setOpen(prev => [...prev, id])
    }
    return (
        <div className='main'>
            {questions.map(item => (
                <div key={item.id}
                    className='acc'>
                    <h2 onClick={() => handleOpen(item.id)}>{item.question}</h2>
                    {open.includes(item.id) && <p>{item.answer}</p>}
                </div>
            ))}
        </div>
    )
}

export default AccordianMulti