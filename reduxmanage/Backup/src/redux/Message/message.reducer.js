//reducer is a function it tabes two arguments 1)action 2)initial state
//based on action type reducer will create or update store data.
//---------------0000000000000----------------
//reducer us a pure function
//----------------000000000000000000000008---------------------------

import {GM,GA} from './message.action'
let initialState={
    "msg":"hello"
}
let messageReducer=(state=initialState,action)=>{
     console.log(action.type)
    switch(action.type){
        case GM:
            return {"msg":"Good morning"}
        case GA:
            return {"masg":"Good afternoon"}
        default:
            return state
            
            
}
export {messageReducer}