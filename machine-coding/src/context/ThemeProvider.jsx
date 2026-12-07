import React, { createContext, useEffect, useState } from 'react'

export const ThemeContext = createContext(null)

const ThemeProvider = ({ children }) => {

    const [dark, setDark] = useState(() => {
        return JSON.parse(localStorage.getItem("theme") ?? false )
    })

    useEffect(() => {
        localStorage.setItem("theme", JSON.stringify(dark))
    }, [dark])
    return (
        <ThemeContext.Provider value={{ dark, setDark }}>
            {children}
        </ThemeContext.Provider>
    )
}

export default ThemeProvider