import type { menu } from "../Type/types"
import type {Orderactions} from "../Reducer/Calculadorareducer"
type MenuProps = {
    item: menu

    dispatch:  React.Dispatch<Orderactions>
}

export const Menus = ({item, dispatch}:MenuProps) => {
    return (
    <>
        <button className="
        font-black
        bg-red-300
        border-mauve-600
        border-3
        w-full
        p-3
        flex
        justify-between
        hover:bg-red-400
         mb-5"
        onClick={()=> dispatch({type:"ADD_ORDER", payload:{item}})}>
         <p>{item.name}</p>
        <p className="font-black">${item.price}</p>
        </button>
    </>
    )
}