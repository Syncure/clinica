import {
    OBTENER_HORA_DATA    
  } from "../../types";
  
  const HoraReducer = (state, action) => {
      switch (action.type) {
      case OBTENER_HORA_DATA:
        return {
          ...state,
          hora: action.payload,
        };      
      default:
          return state;
      }
    };
    
    export default HoraReducer;