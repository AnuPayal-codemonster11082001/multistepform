import {ReactElement, useState} from 'react';
export function multiStepForm(steps){
    const [currStepIndex,setCurrStepIndex] = useState(0)
    function next(){
        setCurrStepIndex(i => {
            if (i >= steps.length - 1)return i
            return i+1
        })
    }
    function back(){
        setCurrStepIndex(i => {
            if (i <= 0){
                return i
            }
            return i-1
        })

    }
    function goto(index){
        setCurrStepIndex(index)
    }

    const currStep=steps[currStepIndex]
    const stepCount = steps.length;
    const isFirstStep = (currStepIndex === 0);
    const isFinalStep = (currStepIndex === stepCount-1);
    return{
        steps,
        currStepIndex,
        stepCount,
        currStep,
        isFirstStep,
        isFinalStep,
        goto,
        next,
        back
    };

}