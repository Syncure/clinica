import React from "react";
import Layout from "../components/Layout";
import Contenedor from "../components/ui/Contenedor";
import ImagenPanel from "../components/ui/ImagenPanel";
import ItemList from "../components/ui/ItemList";
import Parrafo from "../components/ui/Parrafo";
import ParrafoPrincipal from "../components/ui/ParrafoPrincipal";
import Subtitulo from "../components/ui/Subtitulo";
import Titulo from "../components/ui/Titulo";
import cirugia from "../images/UI/cirugia-dental.jpg";

const Cirugia = () => {
  return (
    <Layout>
      <ImagenPanel image={cirugia} alt="Odontotrends" />

      <Contenedor>
        <Titulo titulo="Tratamiento seguro por parte del especialista en cirugía bucal" />

        <ParrafoPrincipal parrafoPrincipal="La especialidad de la cirugía oral se extiende a la cirugía de los dientes, la boca, los maxilares y el tejido adyacente. La cirugía oral tiene una gama enormemente amplia de tratamientos, que van desde la extracción de las muelas del juicio y la resección del ápice hasta las operaciones de los senos maxilares y los tratamientos de las glándulas salivales. La cirugía oral es altamente especializada. Para poder trabajar como cirujano oral se requieren cuatro años de formación avanzada en el campo de la cirugía dental." />

        <p>
          Los cirujanos orales de la Clínica Dental Odontotrends continúan su
          formación posteriormente para que nuestros pacientes siempre puedan
          ser tratados de forma segura utilizando los últimos conocimientos
          médicos y métodos de tratamiento. Descubra aquí una amplia variedad de
          campos, diagnósticos y métodos de tratamiento que le presentaremos a
          continuación.
        </p>

        <p className="text-blue-600 font-semibold text-2xl mt-10">
          Muelas del juicio
        </p>
        <p>
          Sin embargo, a más tardar, cuando las muelas del juicio causan
          problemas o dolor, es necesario extraerlas, es decir, extraerlas. Si
          un diente ya ha penetrado en la cavidad bucal, se puede extraer de
          forma convencional (extracción). En otros casos, cuando las muelas del
          juicio todavía están total o parcialmente atascadas en la mandíbula,
          es necesario un procedimiento quirúrgico menor.
        </p>

        <p>
          Pero no debe tener miedo, porque la Clínica Dental Odontotrends está
          en una posición ideal no solo para los procedimientos quirúrgicos y
          diagnósticos quirúrgicos orales modernos. También le ofrece la opción
          de realizarse un procedimiento necesario no solo con anestesia local,
          sino también bajo sedación o incluso anestesia general. Entonces, si
          quieres, no sentirás nada. Los expertos de la Clínica Dental
          Odontotrends estarán encantados de asesorarle sobre este tema.
        </p>

        <p className="text-blue-600 font-semibold text-2xl mt-10">
          Desplazamiento y retención de dientes
        </p>

        <p>
          En algunos pacientes, los dientes se han movido en la mandíbula para
          que no crezcan en la posición deseada, sino que buscan una dirección
          diferente y, lamentablemente, incorrecta. Los dientes desplazados
          también se vuelven problemáticos si se interponen en el camino de
          otros dientes para un crecimiento normal, causan inflamación o forman
          un bulto.
        </p>

        <p>
          En el caso de la retención dentaria, en cambio, la transición de los
          dientes de leche a los dientes permanentes es el fenómeno de un diente
          que no quiere erupcionar o al menos no quiere erupcionar a tiempo y
          quizás también deambula en el dirección incorrecta.
        </p>
        <p>
          Y además de los pacientes que tienen un diente demasiado poco en su
          sistema, también hay quienes tienen uno de más.
          <br />
          La causa de todos estos fenómenos son los trastornos del desarrollo.
          Para el cirujano oral, sin embargo, la extracción quirúrgica de tales
          dientes, por ejemplo, no presenta problemas. Dependiendo del grado de
          complicación, los pacientes pueden ser atendidos con anestesia local o
          general.
        </p>

        <p className="text-blue-600 font-semibold text-2xl mt-10">
          Apicectomía
        </p>

        <p>
          La apicectomía es un procedimiento quirúrgico que se utiliza para
          tratar la inflamación de las raíces de los dientes eliminando el
          tejido inflamado de la raíz del diente y para eliminar el tejido
          infectado.
        </p>

        <p className="text-blue-600 font-semibold text-2xl mt-10">
          Correcciones de encías
        </p>
        <p>
          Las encías son la parte más visible de la boca. Las encías sanas son
          rosadas, firmes y no sangran. Las encías que sangran son una señal de
          que algo no está bien. Las encías que sangran pueden ser causadas por
          una variedad de factores, incluidos los problemas de salud general,
          los cambios hormonales, el uso de medicamentos, el tabaquismo, la mala
          higiene bucal, la mala alimentación, la diabetes, la enfermedad
          periodontal y la enfermedad de las encías.
        </p>
      </Contenedor>
    </Layout>
  );
};

export default Cirugia;
