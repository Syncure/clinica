import {
    SELECCIONA_CATEGORIA,
    AGREGAR_CARRITO,
    BORRAR_DEL_CARRITO,
    ACTUALIZAR_CANTIDAD,
    ACTUALIZAR_TOTAL
  } from "../../types";
  
  const HistorialState = (state, action) => {
      switch (action.type) {
      case SELECCIONA_CATEGORIA:
        return {
          ...state,
          categoria: action.payload,
        }; 
      case AGREGAR_CARRITO:
        return {
          ...state,
          carrito: [...state.carrito, action.payload],
        }; 
      case BORRAR_DEL_CARRITO:
        return {
          ...state,
          carrito: state.carrito.filter(item => item.id !== action.payload ),
        }; 
      case ACTUALIZAR_CANTIDAD:
        return {
          ...state,
          carrito: state.carrito.filter(item => item.id === action.payload.id ? item.cantidad = action.payload.cantidad : item ),
        }; 
      case ACTUALIZAR_TOTAL:
        return {
          ...state,
          // esto es mágico!!!
          total: state.carrito.reduce( (nuevoTotal, articulo) => nuevoTotal += articulo.precio * articulo.cantidad, 0)
        }; 
        
      default:
          return state;
      }
    };
    
    export default HistorialState