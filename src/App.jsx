import { useState } from "react";
import { AccDetails } from "./accDetails";
import { multiStepForm } from "./multiStepForm";
import { PersonalInfo } from "./personalInfo";
import { Submit } from "./submit";
import { Success } from "./success";

const INIT_DATA = {
  firstName:"",
  lastName:"",
  dob:"1970-01-01",
  email:"",
  password:""
}

function App(){
  const [formData, setFormData] = useState(INIT_DATA);
  const [isStepValid,setIsStepValid] = useState(false);
  const updateData = (fields) => {
    setFormData(prev => {
      return{...prev,...fields};
    })
  }

  const {
    steps,
    currStepIndex,
    stepCount,currStep,
    isFirstStep,
    isFinalStep,
    back,
    next
  } = multiStepForm([
  <PersonalInfo {...formData} updateFields={updateData} onValidationChange={setIsStepValid}/>,
  <AccDetails {...formData} updateFields={updateData} onValidationChange={setIsStepValid}/>,
  <Submit {...formData} updateFields={updateData} onValidationChange={setIsStepValid}/>,
  <Success {...formData} />])

  const submitForm = (e) => {
    if (e) e.preventDefault();
    setIsStepValid(false)
    next();
  };

  if (isFinalStep){
    return (
      <>
      {currStep}
      </>
    )
  }

  return(
    <>
    <h1>Login</h1>
     <div className="card-main">
      <div className="step-index-display">Step {currStepIndex+1} of {stepCount-1}</div>
      <form onSubmit={submitForm}>
        {currStep}
        <div className="button-holder">
          {!isFirstStep && <button onClick={back}>Prev</button>}
          <div style={{margin:"auto"}}/>
          <button disabled={!isStepValid} type="submit">{(currStepIndex===2)?"Confirm":"Next"}</button>
        </div>
      </form> 
    </div>
    </>
  )

}

export default App;