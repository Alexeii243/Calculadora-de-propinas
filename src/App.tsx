import './App.css'
import { menuItems } from './Data/db'
import {Menus} from './Components/Menu'

import Ordercontent from "./Components/Ordercontent.tsx";
import Totalorder from "./Components/Totalorder.tsx";
import Propina from "./Components/Porcentajedepropina.tsx";
import {Calculadorareducer, initialstate} from "./Reducer/Calculadorareducer.ts";
import {useReducer} from "react";
function App() {


    const [state, dispatch] = useReducer(Calculadorareducer, initialstate)
  return (
       <>
            <header className ="bg-amber-500 py-5">
                <h1 className = "text-center text-4xl font-black">
                    Calculadora de propinas y consumo
                </h1>

            </header>
           <main className = "max-w-7xl mx-auto mt py-20 grid md:grid-cols-2">
              <div>
                  <h2 className="font black bg-amber-600 text-5xl  border-3 border-mauve-600 mb-5 flex justify-center p-3 ">
                      Menu
                  </h2>
                  {menuItems.map((item) => (
                      <Menus
                           key={item.id}
                           item={item}
                           dispatch={dispatch}
                          />
                  ))}
              </div>
              <div className="boder border-dashed border-amber-600 p-5 rounded-lg space-y-10">
                  {state.order.length > 0? (
                      <>
                          <Ordercontent
                              orderitems={state.order}
                              dispatch={dispatch}
                          />
                          <Propina
                              dispatch={dispatch}
                              tip={state.tip}/>
                          <Totalorder
                              order={state.order}
                              tip={state.tip}
                              dispatch={dispatch}
                          />
                      </>
                  ) :
                      (
                     <p className="text-center text-2xl font-black">la orden esta vacia</p>

                      )}


              </div>



           </main>

       </>

  )
}

export default App
