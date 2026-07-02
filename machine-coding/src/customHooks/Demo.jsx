
import React from 'react'
import { useFetch } from './user.js'
import { useTimer } from './timer.js'
import { ErrorBoundary, getErrorMessage } from 'react-error-boundary';

const Demo = () => {
    const { data, isLoading, err } = useFetch('https://dummyjson.com/users')

    const timer = useTimer(10)
    console.log(timer, 'timer')

    const user = null
    return (
        <ErrorBoundary
            fallbackRender={({ error, resetErrorBoundary }) => (
                <div role="alert">
                    <p>Something went wrong:</p>
                    <pre>{getErrorMessage(error)}</pre>
                    <button onClick={resetErrorBoundary}>Try again</button>
                </div>
            )}
        >
            <div className=' h-screen flex justify-center items-center'>
                <h2 className='text-3xl text-cyan-100 font-semibold transition-colors -bottom-4/12 tracking-widest scroll-m-0.5 focus:forced-colors:bg-red-400 cursor-cell border-4 w-32 h-28 items-center flex justify-center '>
                    {timer}
                </h2>

                <p>{user.name}</p>
            </div>
        </ErrorBoundary>

    )
}

export default Demo