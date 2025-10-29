import React from 'react'
// import Message from './Message/Message'
// import {Provider} from 'react-redux'
// import {store} from './redux/Store'
// import Product from './Product/Product'
import CustomerAdd from './redux1/CustomerAdd'
import CustomerView from './redux1/CustomerView'
import {Provider} from 'react-redux'
import {store} from './store'

const App = () => {
  return (
    <div>
      {/* <Provider store={store}>
        <h1>App component</h1>
      <Message/>
      <Product/>
    
       </Provider> */}
       <Provider  store={store }>
        <div className="App">
          <h1>react redux customer example</h1>
       <CustomerAdd/>
       <CustomerView/>
       </div>
        </Provider>

    </div>
  )
}

export default App