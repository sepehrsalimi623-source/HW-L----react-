export const saveData = (key,data)=>{

    try {
localStorage.setItem(key,JSON.stringify(data))
    }
    catch(error){
        console.log("error saving data",error)
    }
}

export const loadData = (key)=>{
    try{

const data = JSON.parse(localStorage.getItem(key));

return data ?  JSON.parse(data) : null
    }
    
    catch(error){
console.error('error save data ' , error)
return null
    }
    
}