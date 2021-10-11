import React from 'react';
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoBold from '../components/ui/ParrafoBold';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import ProfileText from '../components/ui/ProfileText';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import nosotros from '../images/features/odonto.jpg';
import Info from '../components/ui/Info';

const Somos = () => {
    return (
        <Layout>
                <ImagenPanel 
                    image={nosotros}
                    alt="Odontotrends somos unicos"
                />
                <Contenedor>
                    <Titulo 
                    titulo="Mejor calidad de vida con implantes dentales profesionales"
                />

                <ParrafoPrincipal 
                    parrafoPrincipal="En lugar de restringirse demasiado a usted mismo y a su propia calidad de vida con las prótesis convencionales, a menudo debería considerar un implante como la mejor solución, incluso para una mandíbula desdentada que ya no ofrece una sujeción confiable para la prótesis."
                />

                <Parrafo 
                    parrafo="Lo que muchos tampoco saben: no hay límite de edad para los implantes dentales una vez que se completa el crecimiento óseo (alrededor de los 18 años)."
                />

                <Subtitulo 
                    subTitulo="La seriedad del implantólogo es importante para el éxito de los implantes dentales."
                />

                <Parrafo 
                    parrafo="Pero el mercado de los implantes es confuso para la gente común. ¿En quién puede confiar realmente como paciente? En el Centro Dental de Essen, damos respuestas muy sencillas. Con más de 2.000 implantes que utilizamos cada año, el implantólogo de renombre tiene las siguientes características en nuestra opinión:"
                />

                <ItemList 
                    item="Sólida formación dental, implantológica y quirúrgica"
                />

                <ItemList 
                    item="Muchos años de experiencia en implantología"
                />

                <ItemList 
                    item="Participación regular en cursos de formación"
                />

                <ItemList 
                    item="Aconsejar a los pacientes sobre el tema de la “profilaxis”, es decir, la protección contra las enfermedades dentales, es muy importante, porque incluso el mejor implante no es superior a un diente natural y sano."
                />

                <ItemList 
                    item="Los hallazgos generales de la cavidad bucal del paciente están en primer plano, y no los espacios en sus filas de dientes."
                />

                <ItemList 
                    item="El objetivo no es un trabajo rápido, sino un cuidado dental sostenible y de alta calidad."
                />

                <Subtitulo 
                    subTitulo="Los implantes te devuelven la naturalidad y la confianza en ti mismo"
                />

                <Parrafo 
                    parrafo="Porque sanos y cuidados para unos dientes bonitos"
                />

                <ItemList 
                    item="proporcionar puntos positivos para la otra persona, de forma privada y profesional,"
                />

                <ItemList 
                    item="evocar una sonrisa natural: la señal que define la apertura, el optimismo y la confianza en uno mismo,"
                />

                <ItemList 
                    item="establecer un signo de vitalidad y salud."
                />

                <Info 
                    text="El deseo de una prótesis dental exitosa no es de ninguna manera una moda de los últimos años, sino un deseo ya muy antiguo de la humanidad. Ya en el siglo IX a.C., los etruscos usaban dientes de animales para encontrar huecos en sus dientes y los unían a los dientes vecinos con finas tiras de oro. Es cierto que estos solo tenían un carácter de joya y tenían muy poco que ver con los útiles implantes de hoy."
                />
                
                </Contenedor>
                
        </Layout>
    )
}

export default Somos
