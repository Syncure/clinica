 import React, { useReducer } from "react";
import PedidoContext from "./PedidoContext";
import PedidoReducer from "./PedidoReducer";

import {
    SELECCIONA_CATEGORIA,
    AGREGAR_CARRITO,
    BORRAR_DEL_CARRITO,
    ACTUALIZAR_CANTIDAD,
    ACTUALIZAR_TOTAL
  } from "../../types";

  const PedidoState = ({ children }) => {
    // State de paciente
    const initialState = {
        categoria: 'TODOS',
        carrito: [],
        total:0
    };
    
    const [state, dispatch] = useReducer(PedidoReducer, initialState);
    
    const seleccionarCategoria = data => {
      // console.log("perfil",data);
        dispatch({
          type: SELECCIONA_CATEGORIA,
          payload: data
        });
      };

    const agregarItemCarrito = data => {
      dispatch({
        type: AGREGAR_CARRITO,
        payload: data
      })
    }

    const borrarItem = data => {
      dispatch({
        type: BORRAR_DEL_CARRITO,
        payload: data
      })
    }

    const actualizarCantidadProducto = data => {
      dispatch({
        type: ACTUALIZAR_CANTIDAD,
        payload: data
      })
    }
    const actualizarTotal = () => {
      dispatch({
        type: ACTUALIZAR_TOTAL
      })
    }
    return (
        <PedidoContext.Provider
          value={{
            categoria: state.categoria,
            carrito: state.carrito,
            total: state.total,
            seleccionarCategoria,
            agregarItemCarrito,
            borrarItem,
            actualizarCantidadProducto,
            actualizarTotal
          }}
        >
          {children}
        </PedidoContext.Provider>
      );
  };
  
  export default PedidoState;