import obtienes from '../../images/features/nosotros.jpg';
import unicos from '../../images/features/odonto.jpg';
import porti from '../../images/features/paciente.jpg';


const Data = [
    {   
        id : 1,
        image : porti,
        label : 'Lo que hacemos por ti',
        pid : 'hacemos-por-ti',
        info: 'pero también el salto a la composición tipográfica electrónica, permaneciendo esencialmente sin cambios. Se popularizó en la década de 1960 con el lanzamiento de hojas de Letraset que contenían pasajes de Lorem Ipsum y, más recientemente, con software de autoedición como Aldus PageMaker que incluía versiones de Lorem Ipsum.',
        style: 'text-greenCustom border-greenCustom'
    },
    {   
        id : 2,
        image : unicos,
        label : 'Lo que nos distingue',
        pid : 'somos-unicos',
        info: 'and web page editors now use Lorem Ipsum as their default model text, and a search for lorem ipsum will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).',
        style: 'text-blueCustom border-blueCustom',
    },
    {   
        id : 3,
        image : obtienes,
        label : 'Lo que obtienes de eso',
        pid : 'obtienes-de-eso',
        info: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English. Many desktop publishing packages',
        style: 'text-gray-500 border-gray-500',
    }
]

export default Data;