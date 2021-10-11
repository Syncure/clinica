import React from 'react';
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemCheck from '../components/ui/ItemCheck';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import odontologia from '../images/UI/odontologia-deportiva.jpg';

const Deportiva = () => {
    return (
        <Layout>
            <ImagenPanel 
                image={odontologia}
                alt="Odontotrends odontología deportiva"
            />
            
            <div className="w-full bg-blue-600 bg-opacity-75 ">
                <div className="flex justify-center">
                    <p className="uppercase my-12 text-3xl text-blue-800 text-opacity-80 border-blue-800 border-opacity-80 border-t-4 border-b-4">
                        POR QUE ODONTOLOGÍA DEPORTIVA
                    </p>
                </div>
                <div className="grid sm:grid-cols-2 grid-cols-1 text-white text-center">
                    <div className="mb-11 mx-24">
                        <p className="uppercase text-3xl">BANDA ANCHA</p>
                        <p>La odontología deportiva abarca mucho más que la atención profesional de las lesiones dentales en los deportes de contacto. Es por eso que nuestros dentistas especialmente capacitados no solo están familiarizados con la traumatología, sino también con la mala regulación de los dientes, los maxilares y los músculos masticatorios, los procesos de cambio metabólico, la fascinante interacción del cuerpo y los dientes y la optimización del rendimiento individual.</p>
                    </div>
                    <div className="mb-11 mx-24">
                        <p className="uppercase text-3xl">OPTIMIZACIÓN DEL RENDIMIENTO</p>
                        <p>Para muchos profesionales y cada vez más atletas aficionados ambiciosos, la odontología deportiva ha sido durante mucho tiempo un componente indispensable para un mayor rendimiento personal. Sobre la base de diagnósticos bien fundamentados y utilizando conceptos terapéuticos sofisticados, eliminamos los factores disruptivos en la cavidad bucal, aseguramos que nuestros pacientes puedan ser utilizados nuevamente más rápidamente y prevenimos lesiones. Siempre confiamos en un resultado de tratamiento altamente estético.</p>
                    </div>
                    
                </div>
            </div>

            <div className="w-full">
                <div className="flex justify-center">
                    <p className="uppercase my-12 text-3xl text-blue-800 text-opacity-80 border-blue-800 border-opacity-80 border-t-4 border-b-4">
                        Las ventajas de un vistazo
                    </p>
                </div>
                <div className="flex justify-center text-xs sm:text-lg md:text-2xl text-center items-center uppercase">
                    <div className="mb-11 mx-24">
                        <ItemCheck
                            item="Procesos y coordinación de movimiento mejorados"
                        />
                        <ItemCheck
                            item="Aumento de rendimiento muscular, la fuerza y la resistencia"
                        />
                        <ItemCheck
                            item="tiempos de respuesta reducidos"
                        />
                        <ItemCheck
                            item="Captación de oxígeno mejorada"
                        />
                        <ItemCheck
                            item="Actúa contra el estrés y la fatiga"
                        />
                    </div> 
                </div>
            </div>

            <div className="w-full bg-blue-600 bg-opacity-75 ">
                <div className=" ">
                    <div className="flex mb-12 justify-center">
                        <p className="uppercase flex flex-col mx-24 mt-12 text-3xl max-w-lg text-center text-blue-800 text-opacity-80 border-blue-800 border-opacity-80 border-t-4 border-b-4">
                            FÉRULA DEPORTIVA
                        </p>
                    </div>
                    
                    <p className="text-white mb-16 mx-28 text-center">
                        LO SABES: CON ESPECIAL ESFUERZO, APRIETAMOS LOS DIENTES Y RECHINAMOS. LA TENSIÓN DE LOS MÚSCULOS MASTICATORIOS DOLOROSOS, LOS DOLORES DE CABEZA O LOS PROBLEMAS DE LA ARTICULACIÓN TEMPOROMANDIBULAR SON POSIBLES CONSECUENCIAS, QUE A MENUDO SE ASOCIAN CON LA INCLINACIÓN PÉLVICA, MOLESTIAS DE LA ESPALDA O DE LA COLUMNA CERVICAL.
                    </p>
                </div>
                <div className="grid sm:grid-cols-2 grid-cols-1 text-white text-center">
                    <div className="mb-11 mx-24 ">
                        <p className="uppercase text-3xl">BANDA ANCHA</p>
                        <p>La odontología deportiva abarca mucho más que la atención profesional de las lesiones dentales en los deportes de contacto. Es por eso que nuestros dentistas especialmente capacitados no solo están familiarizados con la traumatología, sino también con la mala regulación de los dientes, los maxilares y los músculos masticatorios, los procesos de cambio metabólico, la fascinante interacción del cuerpo y los dientes y la optimización del rendimiento individual.</p>
                    </div>
                    <div className="mb-11 mx-24 ">
                        <p className="uppercase text-3xl">OPTIMIZACIÓN DEL RENDIMIENTO</p>
                        <p>Para muchos profesionales y cada vez más atletas aficionados ambiciosos, la odontología deportiva ha sido durante mucho tiempo un componente indispensable para un mayor rendimiento personal. Sobre la base de diagnósticos bien fundamentados y utilizando conceptos terapéuticos sofisticados, eliminamos los factores disruptivos en la cavidad bucal, aseguramos que nuestros pacientes puedan ser utilizados nuevamente más rápidamente y prevenimos lesiones. Siempre confiamos en un resultado de tratamiento altamente estético.</p>
                    </div>
                    
                </div>
            </div>
            
        </Layout>
    )
}

export default Deportiva
