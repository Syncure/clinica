import React, { useEffect, useContext, useState } from "react";
import Select from "react-select";

import { gql, useLazyQuery } from "@apollo/client";
import HoraContext from "../../context/hora/HoraContext";
import CategoriaContext from "../../context/categoria/CategoriaContext";

const OBTENER_ESPECIALIDAD_HORAS = gql`
  query ObtenerHorasEspecialidad($especialidad: String!) {
    obtenerHorasEspecialidad(especialidad: $especialidad) {
      id
      nombre
      apellido
      especialidad
      horario
      solicitado
    }
  }
`;

const SelectCategoria = ({ fecha }) => {
  const [diasDisponibles, setDiasDisponibles] = useState([])

  // Context de hora
  const horaContext = useContext(HoraContext);
  const { obtenerDataHora } = horaContext;

  const categoriaContext = useContext(CategoriaContext);
  const { categoria } = categoriaContext;
  const [obtenerHorasDisponibles, { loading, error, data, refetch }] =
    useLazyQuery(OBTENER_ESPECIALIDAD_HORAS, {
      variables: {
        especialidad: categoria,
      },
    });


  useEffect(() => {
    obtenerHorasDisponibles({
      variables: {
        especialidad: categoria,
      },
    });
    refetch;

    if(!obtenerHorasEspecialidad) return null
    const traducirDia = () => {
      let diaTraducido;
      const iniciales = fecha.toString().substring(0, 3);
      switch (iniciales) {
        case "Mon":
          diaTraducido = "Lun";
          break;
        case "Tue":
          diaTraducido = "Mar";
          break;
        case "Wed":
          diaTraducido = "Mié";
          break;
        case "Thu":
          diaTraducido = "Jue";
          break;
        case "Fri":
          diaTraducido = "Vie";
          break;
        case "Sat":
          diaTraducido = "Sab";
          break;
      }

      setDiasDisponibles(filtrarFechas(diaTraducido).map((item) => {
      const regex = /(\d+)/g; // Será utilizado como filtro
      const hora = item.horario.match(regex); // Obtener hora
        if(hora[0] > 12){
          return {
            ...item,
            horario:`${hora[0] - 12} : ${hora[1]} PM`
          }
        }
        else if (hora[0] === 12){
          return {
            ...item,
            horario:`${hora[0]} : ${hora[1]} PM`
          }
        }
        else{
          return {
            ...item,
            horario:`${hora[0]} : ${hora[1]} AM`
          }
        }
      }));

    };
    traducirDia();
  }, [categoria, fecha]);



  if (loading) return null;
  if (error) return null;

  if (!data)
    return (
      <div className="mt-2">
        <p>Selecciona un tratamiento</p>
      </div>
    );
  if (!fecha)
    return (
      <div className="mt-2">
        <p>Selecciona una fecha</p>
      </div>
    );
  const { obtenerHorasEspecialidad } = data;

  const filtrarFechas = (dia) => {
    return obtenerHorasEspecialidad.filter(item => item.horario.substring(0,3) === dia);
  }
  return (
    <>
      <Select
        options={diasDisponibles}
        onChange={(opcion) => obtenerDataHora(opcion)}
        getOptionLabel={(opciones) => opciones.horario}
        getOptionValue={(opciones) => opciones.id}
        placeholder={"Seleccionar hora"}
        noOptionsMessage={() => "Seleccione un tratamiento"}
      />
    </>
  );
};

export default SelectCategoria;
