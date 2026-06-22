import axios from 'axios'
import React, { useEffect, useReducer, useState } from 'react'

const Reducer = () => {
    
    const STAGE = {
        FETCH_START: 'state start',
        FETCH_SUCCESSFULL: 'state successfull',
        FETCH_FAILDED: 'state failed'
    }
    const intialState = {
        user: [],
        isLoading: false,
        err: null
    }

    function reducer(state, action) {
        switch (action.type) {
            case STAGE.FETCH_START: return { ...state, isLoading: true }
            /// taking data form the dispatch argument 
            case STAGE.FETCH_SUCCESSFULL: return { ...state, isLoading: false, user: action.payload }
            case STAGE.FETCH_FAILDED: return { ...state, isLoading: false, err: action.payload }
            default: return state
        }
    }
    //hook
    const [state, dispatch] = useReducer(reducer, intialState)

    const getData = async () => {
        dispatch({ type: STAGE.FETCH_START })
        try {
            setTimeout(async () => {
                const users = await axios.get(`https://dummyjson.com/users`)
                const userData = users.data.users
                //dispatch(action) this for runing the reducer function which have my previous state as well as the action which is pass when calling
                dispatch({ type: STAGE.FETCH_SUCCESSFULL, payload: userData })
            }, 1500)

        } catch (error) {
            console.log(error, 'error form getData')
            dispatch({ type: STAGE.FETCH_FAILDED, payload: 'error form the getData' })
        }
    }
    useEffect(() => {
        getData()
    }, [])
    console.log(state, 'state')
    return (
        <div>Reducer</div>
    )
}

export default Reducer