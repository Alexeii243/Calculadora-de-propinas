export type menu = {
    id: number,
    name: string,
    price: number
}
export type order = menu & {
    quantity: number
}