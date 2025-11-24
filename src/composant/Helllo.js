import user from "../Product"
import React from "react"

const Helllo=()=>{
    return(
        <>
        {user.nom && user.nom.trim() !== ''  ? (
            <>
            <p>hello {user.nom} </p> <img style= {{width:'150px', border:'5px solid green'}}src={user.urlimg} alt='not found'/>
            </> ): (
            <p>hello there</p>)}
        </>
    )
}
export default Helllo