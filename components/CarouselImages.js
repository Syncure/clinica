import React from 'react';
import Image from 'next/image';
import SlideImage from './SlideImage';




const CarouselImages = () => {
	return (
		<div className="min-w-full overflow-hidden font-body	">

			<SlideImage controles={true} autoplay={true} velocidad="800" intervalo="9000">
				<div className="relative min-h-full min-w-full overflow-hidden transition duration-75 ease-in z-0 pointer-events-auto ">
					
					<div className="w-24">
						<div className="absolute h-full bg-tercer-fondo w-full min-h-full bg-no-repeat bg-top bg-cover ">
							{/* <p className="absolute w-full bg-transparent text-white text-4xl text-center pl-96 pt-64 top-0 bottom-0 text-opacity-90">Comenzamos donde otros se detienen</p> */}
							<div className="absolute text-white text-3xl right-0 left-0  bottom-0 top-0 bg-opacity-0">
								<div className="h-full mensaje flex justify-center w-7/12 bg-blueCustom-light bg-opacity-50  ">
									<div className="pt-32 w-auto">
										<p className="bg-blueCustom mb-2 bg-opacity-70">
											Calidad de servicio orientado a
										</p>
										<p className="bg-greenCustom bg-opacity-70">
											la hospitalidad del cliente
										</p>
									</div>
								</div>
							</div>
						</div>
						{/* <Image className="object-cover object-top" src={img1} alt=""/> */}
					</div>
					
						
				</div>
				<div className="relative min-h-full min-w-full overflow-hidden transition duration-75 ease-in z-10 pointer-events-auto">
					
					<div className="w-24">
						<div className="absolute h-full bg-segundo-fondo w-full min-h-full bg-no-repeat bg-top bg-cover ">
							{/* <p className="absolute w-full bg-transparent text-white text-4xl text-center  pt-96  top-0 bottom-0  text-opacity-90">Obtiene una segunda opinión si no está seguro</p> */}
					 		<div className="absolute text-white text-3xl right-0 left-0  bottom-0 top-0 bg-opacity-0">
								<div className="h-full mensaje flex justify-center w-7/12 bg-blueCustom-light bg-opacity-50  ">
									<div className="pt-32 w-auto">
										<p className="bg-blueCustom mb-2 bg-opacity-70">
											Obtiene una segunda
										</p>
										<p className="bg-greenCustom bg-opacity-70">
											opinión si no está seguro
										</p>
									</div>
								</div>
							</div>
						</div>
						{/* <Image className="object-cover object-top" src={img2} alt=""/> */}
					</div>
					
						
				</div>
				<div className="relative min-h-full min-w-full overflow-hidden transition duration-75 ease-in z-10 pointer-events-auto">
					
					<div className="w-24">
						<div className="absolute h-full bg-tercer-fondo w-full min-h-full bg-no-repeat bg-top bg-cover ">
							{/* <p className="absolute w-full bg-transparent text-white text-4xl text-center pr-96 pt-96  top-0 bottom-0 text-opacity-90">Profesionales experimentados</p> */}
							<div className="absolute text-white text-3xl right-0 left-0  bottom-0 top-0 bg-opacity-0">
								<div className="h-full mensaje flex justify-center w-7/12 bg-blueCustom-light bg-opacity-50  ">
									<div className="pt-32 w-auto">
										<p className="bg-blueCustom mb-2 bg-opacity-70">
											Profesionales
										</p>
										<p className="bg-greenCustom bg-opacity-70">
											experimentados
										</p>
									</div>
								</div>
							</div>
						</div>
						{/* <Image className="object-cover object-top" src={img3} alt=""/> */}
					</div>
					
						
				</div>
				<div className="relative min-h-full min-w-full overflow-hidden transition duration-75 ease-in z-10 pointer-events-auto">
					
					<div className="w-24">
						<div className="absolute h-full bg-cuarto-fondo w-full min-h-full bg-no-repeat bg-top bg-cover ">
							{/* <p className="absolute w-full bg-transparent text-white text-4xl text-center pt-52 pr-96  top-0 bottom-0  text-opacity-90">Su hospitalidad tambien es importante </p> */}
							<div className="absolute text-white text-3xl right-0 left-0  bottom-0 top-0 bg-opacity-0">
								<div className="h-full mensaje flex justify-center w-7/12 bg-blueCustom-light bg-opacity-50   ">
									<div className="pt-32 w-auto">
										<p className="bg-blueCustom mb-2 bg-opacity-70">
											Su hospitalidad 
										</p>
										<p className="bg-greenCustom bg-opacity-70">
											tambien es importante
										</p>
									</div>
								</div>
							</div>
						</div>
						{/* <Image className="object-cover object-top" src={img4} alt=""/> */}
					</div>
					
						
				</div>
			</SlideImage>
		</div>
	);
}
 
export default CarouselImages;