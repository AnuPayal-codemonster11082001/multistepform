import { useEffect, useState } from "react"

export function PersonalInfo(props){

    const [fName,setfName] = useState(props.firstName)
    const [lName,setlName] = useState(props.lastName)
    const [dateOB,setDateOB] = useState(props.dob)

    useEffect(()=>{
        const isFormValid = fName != "" && lName != "" && dateOB != "1970-01-01"
        props.onValidationChange(isFormValid)
        console.log("Form valid : ",isFormValid)
    },[props,fName,lName,dateOB])

    return(
        <>
        <h2>Personal Information</h2>
        <div className="form-step">
            <label htmlFor="">First Name</label>
            <input type="text" value={fName} onChange={e => {setfName(e.target.value);props.updateFields({firstName:e.target.value})}} autoFocus required />
            <label htmlFor="" >Last Name</label>
            <input type="text" value={lName} onChange={e => {setlName(e.target.value);props.updateFields({lastName:e.target.value})}} required />
            <label htmlFor="">Date of Birth</label>
            <input type="date" value={dateOB} onChange={e => {setDateOB(e.target.value);props.updateFields({dob:e.target.value})}} required/>
        </div>
        </>
    )
}