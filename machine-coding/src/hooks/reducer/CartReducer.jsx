import React, { useReducer } from 'react'

const CartReducer = () => {
    const allProducts = [{ id: 1, name: 'phone', price: 80000 }, { id: 2, name: 'watch', price: 20000 }]
    const intialState = {
        product: [],
        totalPrice: 0
    }
    function reducer(state, action) {
        switch (action.type) {
            case 'AddItem':
                return { ...state, product: [...state.product, action.payload], totalPrice: state.totalPrice + action.payload.price }
                break;

            default:
                break;
        }
    }
    const [state, dispatch] = useReducer(reducer, intialState)
    return (
        <div className='flex gap-5 mt-7'>
            {allProducts.map((item) => {
                return <div >
                    <div className='border h-22 w-22 gap-8 rounded-2xl'>{item.name}:{item.price}</div>

                    <button onClick={() => dispatch({ type: 'AddItem', payload: item })}
                        className='cursor-pointer border gap-2 bg-violet-400 rounded-2xl'>Add to Cart</button>
                </div>
            })}

            <p>{state.totalPrice}</p>
        </div>
    )
}

export default CartReducer