 import React, { useReducer } from "react";
import PedidoContext from "./PedidoContext";
import PedidoReducer from "./PedidoReducer";

import {
    SELECCIONA_CATEGORIA
  } from "../../types";

  const PedidoState = ({ children }) => {
    // State de paciente
    const initialState = {
        categoria: 'TODOS',
        
    };
    
    const [state, dispatch] = useReducer(PedidoReducer, initialState);
    
    const seleccionarCategoria = data => {
      // console.log("perfil",data);
        dispatch({
          type: SELECCIONA_CATEGORIA,
          payload: data
        });
      };
    return (
        <PedidoContext.Provider
          value={{
            categoria: state.categoria,
            seleccionarCategoria
          }}
        >
          {children}
        </PedidoContext.Provider>
      );
  };
  
  export default PedidoState;