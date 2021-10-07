import React, { useState } from 'react';
import ReactMapGL, { Marker, Popup } from 'react-map-gl';

const Map = () => {
    
    const [ info, setInfo ] = useState('Av. Angélica Gamarra 561, Los Olivos 15302');
    const [mostrarPopUp, setmostrarPopUp] = useState(false)

    const coordenadas = { 
        latitude: -12.005608, 
        longitude: -77.0671194 
    }


    const [viewport, setViewport] = useState({
        width: 400,
        height: 400,
        latitude: coordenadas.latitude,
        longitude: coordenadas.longitude,
        zoom: 17
      });

      const mostrarMensaje = () => {
          setmostrarPopUp(true)

          setTimeout(() => {
              setmostrarPopUp(false)
          }, 2400);
      }

  return (
    <ReactMapGL
      
      mapboxApiAccessToken={process.env.MAPBOX_KEY}
      mapStyle={`mapbox://styles/syncure/ckt84ms662lku17nke43ddjk0`}
      onViewportChange={nextViewport => setViewport(nextViewport)}
      {...viewport}
    >
        <div>
        <Marker 
            latitude = {coordenadas.latitude}
            longitude = {coordenadas.longitude}
             offsetLeft={-20}
             offsetTop={-10}
        >
            <p 
                onClick = { () => mostrarMensaje()}
                role="img"
                aria-label="push-pin"
                className="cursor-pointer text-blue-500 animate-bounce"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {/* Se mostrará en caso que se haga click */}
               
            </p> 
             
        </Marker>

        {
            mostrarPopUp && (
                <Popup
                    latitude={coordenadas.latitude}
                    longitude={coordenadas.longitude}
                    closeButton={true}

                >
                    <p className="text-xs">
                        <h1 className="text-sm font-bold">ODONTOTRENDS</h1>
                        { info }
                    </p>
                    
                </Popup>
            )
        }  
        </div>
                
    </ReactMapGL>
  );
}

export default Map