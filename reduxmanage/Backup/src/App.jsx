import React from 'react'
import Message from './Message/Message'
import {Provider} from 'react-redux'
import {store} from './redux/Store'
const App = () => {
  return (
    <div>
      <Provider store={store}>
        <h1>App component</h1>
      <Message/>
    
       </Provider>
    </div>
  )
}

export default App