import { data } from 'autoprefixer';
import nosotros from '../../images/mainServices/nosotros.jpg';
import odonto from '../../images/mainServices/odonto.jpg';
import paciente from '../../images/mainServices/paciente.jpg';


const Data = [
    {   
        id : 1,
        image : paciente,
        label : 'PARA PACIENTES',
        pid : 'para-pacientes',
        info: 'pero también el salto a la composición tipográfica electrónica, permaneciendo esencialmente sin cambios. Se popularizó en la década de 1960 con el lanzamiento de hojas de Letraset que contenían pasajes de Lorem Ipsum y, más recientemente, con software de autoedición como Aldus PageMaker que incluía versiones de Lorem Ipsum.',
        style: 'bg-blueCustom bg-opacity-70'
    },
    {   
        id : 2,
        image : odonto,
        label : 'PARA ODONTÓLOGOS',
        pid : 'para-odontologos',
        info: 'and web page editors now use Lorem Ipsum as their default model text, and a search for lorem ipsum will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).',
        style: 'bg-greenCustom bg-opacity-60',
    },
    {   
        id : 3,
        image : nosotros,
        label : 'SOBRE NOSOTROS',
        pid : 'sobre-nosotros',
        info: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English. Many desktop publishing packages',
        style: 'bg-blueCustom bg-opacity-40',
    }
]

export default Data;