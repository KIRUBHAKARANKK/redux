//action is a function that returns actionable object
//to dispatch action use->usedispatch hook
//-----0000000000====---------
//action is a impure function
//------------00000-------------------
// 1)How to dispatch action 
// 2)How to read redux store data?
// 3)what us actions and reducers?
// 4)pure function vs impure functions
// 5)how to debug redux store?
// 6)How to handle store to react app?
//create action type
let GM='GM'
let GA='GA'

let gmAction=()=>{
    return {type:GM}
}
let gaAction=()=>{
    return {type:GA}
}
export {gmAction,gaAction,GM,GA}
