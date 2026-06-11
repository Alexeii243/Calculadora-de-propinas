import type {Orderactions} from "../Reducer/Calculadorareducer.ts";


const tipOptions = [
    {
        id: 'tip-10',
        value: .10,
        label: '10%'
    },
    {
        id: 'tip-20',
        value: .20,
        label: '20%'
    },
    {
        id: 'tip-50',
        value: .50,
        label: '50%'
    },
]
type TipProps = {
    dispatch:  React.ActionDispatch<[action: Orderactions]>
    tip: number
}
export default function Propina({dispatch, tip}:TipProps) {


    return (
        <>
         <h3 className="font-black text-2xl"> propina</h3>
             <form>
                 {tipOptions.map(tipOp => (
                 <div key={tipOp.id}>
                     <label htmlFor={tipOp.id}>{tipOp.label} </label>
                         <input type="radio"
                                name="tip"
                                value={tipOp.value}
                                id={tipOp.id}
                                onChange={e => dispatch ({type:'add_tip' , payload:{value:+e.target.value}})}
                                checked={tipOp.value === tip}
                                 />

                 </div>
                 ))}
             </form>

        </>
    )
}