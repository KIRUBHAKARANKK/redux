// createStore()-depricated
// configureStore() -new using redux/toolkit
// creating store based on reducer use create store 
//once store is ready ,handover store to react application using provider

import {createStore} from 'redux'
import {rootReducer} from './rootReducer'
//import {messageReducer} from './Message/message.reducer'
import {composeWithDevTools} from '@redux-devtools/extension'
let store=createStore(rootReducer,composeWithDevTools())


export {store}