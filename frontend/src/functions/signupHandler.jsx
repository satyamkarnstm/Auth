import { errorMessage, successMessage } from "../toast";
import { loginHandler } from "./loginFunction";

export const signupHandler=async(values)=>{
    try {
             const url=`${import.meta.env.VITE_BACKEND_URL}/auth/signup`
             const response= await fetch(url,{
                 method:"POST",
                 headers:{
                     "content-type":"application/json"
                 },
                 body:JSON.stringify(values)
             })
             const result= await response.json()
             const {message,success,error}=result;
             if (success) {
                 successMessage(message);
                 const loginvalues={...values}
                 delete loginvalues.name;
                 loginHandler(loginvalues)
                 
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