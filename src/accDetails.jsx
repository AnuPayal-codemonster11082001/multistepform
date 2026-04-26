import { useEffect, useState } from "react"

export function AccDetails(props){

    const [eml, setEmail] = useState(props.email)
    const [passw,setPassword] = useState(props.password)
    const [cPassw,setCPassW] = useState("");

    const [isPassVisible,setIsPassVisible] = useState(false)
    const passCheckClicked = () => {
        setIsPassVisible(!isPassVisible)
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isEmailValid = emailRegex.test(eml)
    const isPasswordValid = (!(passw.length <= 7) && (passw!=""));
    const isPasswordGood = (passw == cPassw)

    useEffect(()=>{
        console.log(passw," : ",cPassw," : ",(passw==cPassw)," : ",passw.length," : ",(passw.length <= 8))
        props.onValidationChange( isEmailValid && isPasswordGood && isPasswordValid )
    },[eml,passw,cPassw,props])

    return(
        <>
        <h2>Account Details</h2>
        <div className="form-step">
            <label htmlFor="">Email</label>
            <input type="text" autoFocus required value={eml} onChange={e => {setEmail(e.target.value);props.updateFields({email:e.target.value})}}/>
            <label htmlFor="">Password</label>
            <div>
                <input type={isPassVisible?"text":"password"} required value={passw} onChange={e => {setPassword(e.target.value);props.updateFields({password:e.target.value})}}/>
                <input type="checkbox" className="password-checkbox" value={isPassVisible} onClick={passCheckClicked}/>
            </div>
            <label htmlFor="">Confirm Password</label>
            <div>
                <input type={isPassVisible?"text":"password"} required value={cPassw} onChange={e => {setCPassW(e.target.value);}}/>
                <input type="checkbox" className="password-checkbox" style={{visibility:"hidden"}}/>
            </div>
        </div>
        {!isEmailValid && <p className="acc-err-msg">Provided email is not valid</p>}
        {!isPasswordValid && <p className="acc-err-msg">Password should be atleast 8 characters</p>}
        {!isPasswordGood && <p className="acc-err-msg">Confirm password does not match password</p>}
        </>
    )
}