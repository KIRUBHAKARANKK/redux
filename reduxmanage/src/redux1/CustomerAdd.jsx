import React from 'react'
import {useState} from 'react'
import CustomerView from './CustomerView'
import {addCustomer as addCustomerAction} from '../Slices/CustomerSlice'
import {useDispatch} from 'react-redux'
const CustomerAdd = () => {
    const [input,setInput]=useState("")
    //const [customers,setCustomers]=useState([])
    const dispatch=useDispatch();  

    function addCustomer(){
        if(input){
           // setCustomers((prevcustomers)=> [...prevcustomers,input])
           dispatch(addCustomerAction(input))
            setInput("")
        }
    }
  return (
   <>
    <div>
        <h1>Add new customer</h1>
        <input type="text" value={input} onChange={(e)=>setInput(e.target.value)}/>
        <button onClick={addCustomer}>Add</button>
    </div>
        {/* <CustomerView customers={customers}/> */}
    </> 

  )
}

export default CustomerAdd