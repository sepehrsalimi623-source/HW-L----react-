import { useEffect } from "react";
import { loadData, saveData } from "../utis/Storge"
import Expensecontext from "./Expensecontext";
import { useReducer } from "react";

const initialstate  = {
transactions:[],
categories:['Food', 'transporation','bill','entertainment','buying products','sallery']


}


const expenseReducer = (state = initialstate,action)=>{
switch(action.type){
    case 'ADD_TRANSACTION':
        {
        const newTransactions = [...state.transactions,action.payload]
        saveData('transactions',newTransactions);
        return {...state, transactions:newTransactions};}

     case 'DELETE_TRANSACTION':{
        
    const filtransactions = state.transactions.filter(transaction => transaction.id !== action.payload);
    saveData('transactions', filtransactions);
            return { ...state, transactions: filtransactions }; }
            

        case 'ADD-CATEGORY':{
            const newCategories = [...state.categories, action.payload]

saveData('categories',newCategories);
return {...state, categories:newCategories};
        }
            


        case 'LOAD_DATA':
            return{
                transactions:action.payload.transactions || [],
                categories:action.payload.categories || initialstate.categories,

            }

            default: 

            return state;

}


}


export const ExpenseProvider = ({children}) =>{
    const [state, dispatch] = useReducer(expenseReducer,initialstate)

    useEffect(()=>{

const transactions = loadData('transactions') || [];
const categories = loadData('categories') || initialstate.categories;

dispatch({
type:'LOAD_DATA',
payload:{
    transactions,
    categories
}

})
    },[])


const addTransaction = (transaction)=>{
    const newTransaction = {...transaction , 
        id:Date.now().toString(),
        date:transaction.date || new Date().toISOString().split('T')[0],
    };
    dispatch({type:'ADD_TRANSACTION',payload:newTransaction})
};


const deleteTransaction = (id)=>{
    dispatch({type:'DELETE_TRANSACTION',payload:id})
}

const addCategory = (category) => {
    dispatch({type:'ADD-CATEGORY',payload:category})
}

const value = {
    transactions : state.transactions,
    categories:state.categories,
    addTransaction,
    addCategory,
    deleteTransaction,
}



return (
    <Expensecontext.Provider value={value}>
        {children}
    </Expensecontext.Provider>
)




}