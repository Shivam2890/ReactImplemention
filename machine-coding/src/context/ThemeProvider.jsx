import React, { createContext, useState } from 'react'

export const ThemeContext = createContext(null)

const ThemeProvider = ({ children }) => {

    const [theme, setTheme] = useState(false)
    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

export default ThemeProvider