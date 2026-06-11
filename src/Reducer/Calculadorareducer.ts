import type {menu, order} from "../Type/types.ts";


export type Orderactions =
    {type : "ADD_ORDER", payload:{item:menu}} |
    {type : "REMOVE_ORDER", payload:{id:menu['id']}} |
    {type : "Place_Order"} |
    {type : "add_tip", payload:{value:number}} |
    {type : "remove_tip"}

export type Orderstate = {
    order: order[],
    tip: number
}
export const initialstate: Orderstate = {
    order:[],
    tip:0
}

export const Calculadorareducer = (
    state: Orderstate = initialstate,
    action: Orderactions
)=> {
    if (action.type === "ADD_ORDER") {
            const Itemexist = state.order.find (order => order.id === action.payload.item.id)
        let uptadteorder: order[]
        if (Itemexist) {
             uptadteorder = state.order.map(order => order.id === action.payload.item.id ?
                {...order, quantity: order.quantity + 1} : order)
        }
        else
        {
            const newitem : order = {...action.payload.item, quantity: 1}
            uptadteorder = [...state.order, newitem]
        }
        return {
          ...state,
            order : uptadteorder
        }
    }
    if (action.type === "REMOVE_ORDER") {
        const exist = state.order.filter(item => item.id !== action.payload.id)

        return {
            ...state,
            order: exist
        }
    }
    if (action.type === "Place_Order") {
        return {
            ...state,
            order: [],
            tip: 0
        }
    }
    if (action.type === "add_tip") {
        const tip = action.payload.value
        return {
            ...state,
            tip
        }
    }
    return state
}