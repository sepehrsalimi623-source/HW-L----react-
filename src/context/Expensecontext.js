import { createContext, useContext } from "react";

const Expensecontext = createContext();




export const useExpense = () => {
const context = useContext(Expensecontext) ;

if(!context){
    throw new Error('useExpense must be used within an ExpenseProvider')
    
}
return context;


}


export default Expensecontext;