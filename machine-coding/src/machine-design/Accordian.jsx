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

const Accordian = () => {
    const [open, setOpen] = useState([null])
    return (
        <div className='main'>
            {questions.map((item) => (
                <div
                    className='acc'
                    key={item.id}>
                    <h2
                        onClick={() => setOpen(prev => prev === item.id ? null : item.id)}

                    >{item.question}</h2>

                    {open === item.id && <p>{item.answer}</p>}
                </div>
            ))}
        </div>
    )
}

export default Accordian