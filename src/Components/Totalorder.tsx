import {useMemo} from 'react';
import type {order} from '../Type/types';
import {formatCurrency} from '../helpers';
import type {Orderactions} from "../Reducer/Calculadorareducer.ts";
type TotalorderProps = {
    order: order[]
    tip: number
    dispatch: React.ActionDispatch<[action: Orderactions]>
}
export default function Totalorder({order, tip, dispatch}:TotalorderProps)  {
    const subtotalAmount = useMemo (() => order.reduce ((total, item) =>
        total + (item.price * item.quantity), 0), [order])
    const tipamount = useMemo (() => subtotalAmount* tip ,[tip, order])
    const total = useMemo (() => subtotalAmount + tipamount ,[tip, order])
    return (
        <>
                <div className="space-y-3">
                    <h2 className="font-black text-2xl"> Totales y propina</h2>
                    <p> subtotal a pagar
                    <span className="font-bold"> {formatCurrency(subtotalAmount)}</span>
                    </p>
                    <p> propina {''}
                    <span className="font-bold">{formatCurrency(tipamount)}</span>
                    </p>
                    <p> total a pagar {''}
                    <span className="font-bold">{formatCurrency(total)}</span>
                    </p>
                </div>

                 <button
                 className="bg-green-500 p-3 rounded-lg mt-5 w-full disabled:opacity-10"
                 disabled={total === 0}
                 onClick={()=> dispatch({type:"Place_Order"})}>
                  Guardar orden
                 </button>
        </>
    )
}