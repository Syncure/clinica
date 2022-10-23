import React from 'react';
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import Parrafo from '../components/ui/Parrafo';
import ParrafoBold from '../components/ui/ParrafoBold';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import ProfileText from '../components/ui/ProfileText';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import cooperacion from '../images/UI/cooperacion-implantologia.jpg';

const Cooperacion = () => {
    return (
        <Layout>
            <ImagenPanel
                image={cooperacion}
                alt="Odontotrends"
            />
            <Contenedor>
                <Titulo 
                    titulo='Cooperación en implantología'
                />

                <Titulo 
                    titulo='asdadsasadssadasdsa en implantología'
                />

                <ParrafoPrincipal 
                    parrafoPrincipal="Hoy en día, la cooperación y la especialización interdisciplinar son cada vez más importantes. Solo a través de la especialización el paciente puede recibir el más alto nivel de calidad y así ganar confianza y satisfacción en un tratamiento. Es por eso que la Clínica Dental Odontotrends ofrece dos formas con las que usted, como dentista, podrá brindar la mejor atención posible a sus pacientes en el futuro: Cooperación con la Clínica Dental Odontotrends y participación en el Study Club Implantology Rhein-Ruhr, en que puede aprender de los colegas del Centro Dental en instrucción teórica y práctica y así estar en condiciones de poder operar a sus propios pacientes con nosotros o ayudar con ellos."
                />

                <Subtitulo 
                    subTitulo="Implantología exitosa a través de la cooperación"
                />

                <Parrafo 
                    parrafo="Mientras tanto, todo el campo de la odontología se ha vuelto demasiado complejo para poder ofrecer todas las subáreas por igual de alta calidad. Por lo tanto, nos gustaría ofrecerle una cooperación, especialmente en el campo de la implantología, que por un lado garantiza la calidad y, por otro lado, lo integra como médico habitual en el concepto general. La cirugía y la implantología se pueden realizar en nuestra clínica después de consultar con usted en términos de consideraciones protésicas (planificación hacia atrás). Le invitamos a asistir a las intervenciones implantológicas. Después de la fase de curación, recibirá más tratamiento protésico. En esta fase protésica, nosotros o nuestros representantes de ventas de las respectivas empresas de implantes podemos ayudarlo en su práctica e incluso estar en el lugar para los pasos individuales."
                />

                <Subtitulo 
                    subTitulo="Tus pacientes siguen siendo tus pacientes"
                />

                <Parrafo 
                    parrafo="Los tratamientos quirúrgicos de implantes y protésicos de implantes se realizan por separado según la especialización, pero el tratamiento es todo en una sola pieza. La comunicación es especialmente importante para nosotros. Se le informará en todo momento sobre los procesos de tratamiento vigentes."
                />

                <Parrafo 
                    parrafo="Además, a través de la cooperación con nuestras empresas de implantes, podemos, hasta cierto punto, garantizar garantías para la cirugía de implantes y prótesis en los próximos años. Si lo desea, también podemos realizar las prótesis. Sus pacientes siguen siendo sus pacientes. El tratamiento adicional se lleva a cabo en su práctica. Solo la confianza crea el futuro."
                />

                <Parrafo 
                    parrafo="Si está interesado en nuestra cooperación en implantología, estaremos encantados de informarle. Simplemente llámenos o solicite documentos. Estamos a su disposición en cualquier momento y esperamos casos y éxitos conjuntos."
                />

                <Subtitulo 
                    subTitulo="Aprenda implantología en el Study Club Implantology Rhein-Ruhr"
                />

                <Parrafo 
                    parrafo={`Hoy en día, ningún dentista puede ignorar el éxito de la implantología. Algunos derivan a los pacientes afectados a un dentista especialista, otros quieren aprender a usar los implantes ellos mismos. "Queremos presentar a los recién llegados a la implantología en nuestro club de estudios", dice el Dr. Stefan Günther, dentista especialista en cirugía oral e implantología, socio de la Clínica Dental Odontotrends y responsable de esta iniciativa. El equipo también incluye al co-socio Dr. Philip Abramowski, Máster en Implantología, cuyo enfoque principal es la prótesis además de la implantología. "No se trata solo de que el cirujano implante los implantes a la perfección, sino también de integrar una dentadura estéticamente perfecta en los implantes", dice el Dr. Abramowski. Trabajamos en estrecha colaboración con las empresas de implantes en los cursos de formación y cursos de formación avanzada.`}
                />

                <Parrafo 
                    parrafo={`En los cursos mensuales, los dentistas interesados ​​reciben formación teórica y práctica por parte de colegas especialistas del Centro Dental. "No solo está presente durante las operaciones, sino que también acompaña el curso de casos de pacientes seleccionados", asegura Günther. Un máximo de cuatro candidatos trabajarán por grupo para que el curso sea efectivo. Las unidades de enseñanza van desde "principiantes" hasta "estudiantes avanzados" y "expertos" que ya pueden trabajar en el área muy especial de la formación ósea. "Esperamos poder llevar de la mano a nuestros colegas y referencias", dijo el Dr. Günther. "Si lo desea, incluso puede operar o ayudar a sus propios pacientes con nosotros más tarde".`}
                />

                <ParrafoBold 
                    parrafo="Contacto directo"
                />
                <div className="inline max-w-xs">
                    <p>
                    Clínica Dental Odontotrends
                    </p>

                    <p>
                        Sra. Sabrina Kastrop   
                    </p>
                    <p>
                        Herwarthstraße 102 / corner Moltkestraße    
                    </p>
                    <p>
                        45138 Odontotrends   
                    </p>

                    <p>
                        Teléfono: +49 (0) 201/2 80 27-0
                    </p>

                    <ProfileText 
                        nombre="Dr. medicina mella. Stefan Günther"
                        cargo="Dentista de Cirugía Bucal - Implantología"
                    />
                </div>
            </Contenedor>
        </Layout>
    )
}

export default Cooperacion
