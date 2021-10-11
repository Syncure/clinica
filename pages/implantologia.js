import React from 'react'
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import implantologia from '../images/UI/implantologia.jpg';

const Implantologia = () => {
    return (
        <Layout>
            <ImagenPanel 
                image={implantologia}
                alt="Odontotrends implantología"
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
                    parrafo="Pero el mercado de los implantes es confuso para la gente común. ¿En quién puede confiar realmente como paciente? En Essen Dental Center te damos respuestas muy sencillas. Con más de 2.000 implantes que utilizamos cada año, el implantólogo de renombre tiene las siguientes características en nuestra opinión:"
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

                <Parrafo 
                    parrafo="Reclamamos estas propiedades para nosotros."
                />

                <Subtitulo
                    subTitulo="Los implantes dentales acaban con la inflamación y los puntos de presión incómodos"
                />

                <Parrafo 
                    parrafo="Finalmente pudiendo masticar todo de nuevo, no más deslizamientos y no más puntos de presión o incluso inflamación: con los implantes se obtiene una dentadura postiza fija con raíces artificiales de titanio biológicamente compatible. No importa si solo desea restaurar un solo diente o tal vez incluso un conjunto completo de dientes."
                />

                <Parrafo 
                    parrafo="Los implantes se pueden usar incluso si ha sufrido pérdida de dientes durante años o si la sustancia ósea ha disminuido. En este caso, ayuda el material de construcción óseo compatible con el cuerpo, que se rellena en la mandíbula. Después de todo, al igual que un diente, un implante necesita una raíz fuerte. Un buen efecto secundario del implante: se detiene la contracción de la mandíbula y la rotura de las encías."
                />
            </Contenedor>
        </Layout>
    )
}

export default Implantologia
