import React, { useContext } from 'react'
import './DardMode.css'
import { ThemeContext } from './ThemeProvider.jsx'

const DardMode = () => {
    const { theme, setTheme } = useContext(ThemeContext)

    return (
        <div className={`${theme ? 'app dark' : 'app light'}`}>
            <button onClick={() => setTheme(prev => !prev)}>
                {theme ? 'Dark-mode' : 'light-mode'}
            </button>
        </div>
    )
}

export default DardMode