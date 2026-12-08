import React, { useState } from 'react'
import './pagination.css'

const users = Array.from({ length: 22 }, (_, i) => ({
    id: i + 1,
    name: `user ${i + 1}`
}))

const Pagination = () => {
    const [currentPage, setCurrentPage] = useState(1)
    const itemPerPage = 5;

    const indexOfLastItem = currentPage * itemPerPage
    const indexOfFirstItem = indexOfLastItem - itemPerPage
    return (
        <div>

            {users.slice(indexOfFirstItem, indexOfLastItem).map((item) => {
                return <div key={item.id}>
                    <h2>{item.name}</h2>
                </div>
            })}


            <div className='button-div'>
                <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => prev - 1)}>Previous</button>

                {Array.from({ length: Math.ceil(users.length / itemPerPage) }, (_, i) => i + 1).map(item => (

                    <div key={item}>
                        <button
                            className={currentPage === item ? 'active':''}
                            onClick={() => setCurrentPage(item)}>{item}</button>
                    </div>

                ))}

                <button
                    disabled={currentPage === Math.ceil(users.length / itemPerPage)}
                    onClick={() => setCurrentPage(prev => prev + 1)}>Next</button>
            </div>
        </div>
    )
}

export default Pagination