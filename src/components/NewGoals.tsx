import {useRef, type SubmitEvent} from 'react'

interface NewGoalProps{
    onAdd: (text:string,summary:string)=>void;

}

export default function NewGoal({onAdd}:NewGoalProps){


    const goalRef = useRef<HTMLInputElement>(null);
    const summaryRef = useRef<HTMLInputElement>(null);

    function handleSubmit(event:SubmitEvent<HTMLFormElement>){
        event.preventDefault();
        const enteredGoal=goalRef.current!.value;
        const enteredSummary=summaryRef.current!.value;
        onAdd(enteredGoal,enteredSummary);
        goalRef.current!.value='';
        summaryRef.current!.value='';

    }
    return <form onSubmit={handleSubmit} >

        <p>
            <label htmlFor="goal">Your goal</label>
            <input type="text"  id="goal" ref={goalRef} />
        </p>
        <p>
            <label htmlFor="summary">Short </label>
            <input type="text"  id="summary"  ref={summaryRef} />
        </p>
        <p>
            <button>Add Goal</button>
        </p>
    </form>
}