import { useNavigate } from "react-router-dom"
import { errorMessage, successMessage } from "../toast"


//const navigate=useNavigate()
export const loginHandler=async(values)=>{
    
    try {
        const url=`${import.meta.env.VITE_BACKEND_URL}/auth/login`
        const response= await fetch(url,{
            method:"POST",
            headers:{
                "content-type":"application/json"
            },
            body:JSON.stringify(values)
        })
        const result= await response.json()
        const {jwtToken,message,success,user,error}=result;
        if (success) {
            successMessage(message);
            localStorage.setItem("token",jwtToken);
            localStorage.setItem("name",user)
            
        }
        else if (!success) {
            errorMessage(message)
        }
        else if (error) {
            const details= error?.details[0].message
            errorMessage(details)
        }
    } catch (error) {
        console.log(error);
        errorMessage(error.message)
        
    }

}