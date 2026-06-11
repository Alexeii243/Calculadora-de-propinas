import type {order} from "../Type/types.ts";
import {formatCurrency} from "../helpers";
import type {Orderactions} from "../Reducer/Calculadorareducer.ts";
type OrdercontentProps = {
    orderitems: order[],
    dispatch: React.ActionDispatch<[action: Orderactions]>
}


export default function Ordercontent ({orderitems, dispatch}:OrdercontentProps) {
    return (
        <div>
        <h2 className="font-black text-4xl"> consumo </h2>
            <div className="space-y-3 mt-5">
                {
                    orderitems.map(item => (
                        <div key={item.id} className="flex justify-between border-t border-b-gray-200 last-of-type:border-b" >
                            <p className="text-lg"> {item.name} - {formatCurrency(item.price)}</p>
                            <p className="font-black"> cantidad {item.quantity} - {formatCurrency(item.quantity * item.price)} </p>
                            <button className="bg-red-300 p-2 rounded-lg"
                                    onClick={()=> dispatch({type:"REMOVE_ORDER", payload:{id:item.id}} )}>
                                Eliminar
                            </button>
                        </div>

                    ))
                }
            </div>
        </div>
    )

}