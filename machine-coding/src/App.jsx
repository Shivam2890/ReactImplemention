import React from 'react'
import Todo from './machine-design/Todo'
import State from './hooks/reducer/State'
import Reducer from './hooks/reducer/Reducer'
import CartReducer from './hooks/reducer/CartReducer'
import History from './hooks/History'
import Demo from './customHooks/Demo'
import Crud from './machine-design/Crud'
import ListCrud from './machine-design/ListCrud'
import Custom from './customHooks/Custom'
import CrudTwo from './machine-design/CrudTwo'
import CrudThree from './machine-design/CrudThree'
import ThemeProvider from './context/ThemeProvider'
import Home from './context/Home'
import StarRating from './machine-design/StarRating'
import Accordian from './machine-design/Accordian'
import AccordianMulti from './machine-design/AccordianMulti'
import Pagination from './machine-design/Pagination'




const App = () => {
  return (
    <div>
      {/* <Todo /> */}
      {/* <Crud /> */}
      {/* <ListCrud /> */}
      {/* <CrudTwo /> */}
      {/* <CrudThree /> */}
      {/* <State /> */}
      {/* <Reducer /> */}
      {/* <CartReducer /> */}

      {/** RTK*/}
      {/* <History /> */}
      {/* <Demo /> */}
      {/* <Custom /> */}

      {/* Custom Hooks */}

      {/* <ThemeProvider>
        <Home />  
      </ThemeProvider> */}

      {/* <StarRating /> */}
      {/* <Accordian /> */}
      {/* <AccordianMulti /> */}
      <Pagination />

    </div>
  )
}

export default App