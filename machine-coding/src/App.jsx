import React from 'react'
import Todo from './machine-design/Todo'
import State from './hooks/reducer/State'
import Reducer from './hooks/reducer/Reducer'
import CartReducer from './hooks/reducer/CartReducer'
import History from './hooks/History'

const App = () => {
  return (
    <div>
      {/* <Todo /> */}
      {/* <State /> */}
      {/* <Reducer /> */}
      {/* <CartReducer /> */}
      
      {/** RTK*/}
      <History />
    </div>
  )
}

export default App