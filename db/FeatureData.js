import obtienes from '../images/features/nosotros.jpg';
import unicos from '../images/features/odonto.jpg';
import porti from '../images/features/paciente.jpg';


const Data = [
    {   
        id : 1,
        image : porti,
        label : 'Lo que hacemos por ti',
        pid : 'hacemos-por-ti',
        info: '¿Te gustaría conservar o embellecer tus dientes, encontrar una prótesis estética y disfrutar de las últimas técnicas y métodos con un trato profesional?',
        style: 'text-greenCustom border-greenCustom'
    },
    {   
        id : 2,
        image : unicos,
        label : 'Lo que nos distingue',
        pid : 'somos-unicos',
        info: 'Más de 2000 implantes dentales exitosos cada año: nuestros pacientes no solo pueden confiar en la excelente capacitación de nuestros dentistas, sino también en su experiencia.',
    },
    {   
        id : 3,
        image : obtienes,
        label : 'Lo que obtienes de eso',
        pid : 'obtienes-de-eso',
        info: '¡Nos complace dedicar tiempo a usted! Porque con nuestra información transparente, asesoramiento individual y trato competente, el foco está siempre en la persona.',
        style: 'text-gray-500 border-gray-500',
    }
]

export default Data;