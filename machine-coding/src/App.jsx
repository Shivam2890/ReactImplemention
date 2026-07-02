import React from 'react'
import Todo from './machine-design/Todo'
import State from './hooks/reducer/State'
import Reducer from './hooks/reducer/Reducer'
import CartReducer from './hooks/reducer/CartReducer'
import History from './hooks/History'
import Demo from './customHooks/Demo'
import Crud from './machine-design/Crud'
import ListCrud from './machine-design/ListCrud'

const App = () => {
  return (
    <div>
      {/* <Todo /> */}
      {/* <Crud /> */}
      <ListCrud />
      {/* <State /> */}
      {/* <Reducer /> */}
      {/* <CartReducer /> */}

      {/** RTK*/}
      {/* <History /> */}
      {/* <Demo /> */}
    </div>
  )
}

export default App