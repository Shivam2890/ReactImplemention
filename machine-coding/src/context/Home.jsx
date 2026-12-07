import React, { useContext } from 'react'
import './Home.css'
import { ThemeContext } from './ThemeProvider'

const Home = () => {
    const { dark, setDark } = useContext(ThemeContext)

    

    return (
        <div className={`${dark ? 'app dark' : 'app light'}`}>
            <button onClick={() => setDark(prev => !prev)}>
                {dark ? 'dark-mode' : 'light-mode'}
            </button>
        </div>
    )
}

export default Home