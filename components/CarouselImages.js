import React from 'react';
import Image from 'next/image';
import ImagenPanel from './ui/ImagenPanel';
import SlideImage from './SlideImage';
import primero from '../public/primero.jpg';
import segundo from '../public/segundo.jpg';
import tercero from '../public/tercero.jpg';
import cuarto from '../public/cuarto.jpg';




const CarouselImages = () => {
	return (
		<div className="min-w-full overflow-hidden font-body	">

			<SlideImage controles={true} autoplay={true} velocidad="800" intervalo="9000">
				<div className="relative max-h-110 min-w-full overflow-hidden transition duration-75 ease-in z-0 pointer-events-auto ">
					
					<div className="w-screen">
						<Image
							className="object-contain object-center"
							layout="responsive"
							src={tercero}
							sizes="100vw"
							alt="Calidad de servicio orientado a la hospitalidad del cliente"
						/>
						
						{/* <ImagenPanel 
							image={primero}
						/> */}

						<div className="absolute text-white my-auto text-sm sm:text-md md:text-xl lg:text-3xl right-0 left-0  bottom-0 top-0 bg-opacity-0">
							<div className="h-full mensaje flex justify-center w-7/12 bg-blueCustom-light bg-opacity-50  ">
								<div className=" flex flex-col my-auto mr-9 w-auto">
									<p className="bg-blueCustom mb-2 bg-opacity-70">
										Calidad de servicio orientado a
									</p>
									<p className="bg-greenCustom bg-opacity-70">
										la hospitalidad del cliente
									</p>
								</div>
							</div>
						</div>

						{/* <Image className="object-cover object-top" src={img1} alt=""/> */}
					</div>
					
						
				</div>
				<div className="relative max-h-110 min-w-full overflow-hidden transition duration-75 ease-in z-10 pointer-events-auto">
					
					<div className="w-screen">
						<Image
							className="object-contain object-center"
							layout="responsive"
							src={segundo}
							sizes="100vw"
							alt="Obtiene una segunda opinión si no está seguro"
						/>
						
						{/* <ImagenPanel 
							image={segundo}
						/> */}
						<div className="absolute text-white my-auto text-sm sm:text-md md:text-xl lg:text-3xl right-0 left-0  bottom-0 top-0 bg-opacity-0">
							<div className="h-full mensaje flex justify-center w-7/12 bg-blueCustom-light bg-opacity-50  ">
								<div className=" flex flex-col my-auto mr-9 w-auto">
									<p className="bg-blueCustom mb-2 bg-opacity-70">
										Obtiene una segunda
									</p>
									<p className="bg-greenCustom bg-opacity-70">
										opinión si no está seguro
									</p>
								</div>
							</div>
						</div>
						{/* <Image className="object-cover object-top" src={img2} alt=""/> */}
					</div>
					
						
				</div>
				<div className="relative max-h-110 min-w-full overflow-hidden transition duration-75 ease-in z-10 pointer-events-auto">
					
					<div className="w-screen">
						<Image
							className="object-contain object-center"
							layout="responsive"
							src={tercero}
							sizes="100vw"
							alt="Profesionales experimentados"
						/>
						
						{/* <ImagenPanel 
							image={tercero}
						/> */}
						<div className="absolute text-white my-auto text-sm sm:text-md md:text-xl lg:text-3xl right-0 left-0  bottom-0 top-0 bg-opacity-0">
							<div className="h-full mensaje flex justify-center w-7/12 bg-blueCustom-light bg-opacity-50  ">
								<div className=" flex flex-col my-auto mr-9 w-auto">
									<p className="bg-blueCustom mb-2 bg-opacity-70">
										Profesionales
									</p>
									<p className="bg-greenCustom bg-opacity-70">
										experimentados
									</p>
								</div>
							</div>
						</div>
						{/* <Image className="object-cover object-top" src={img3} alt=""/> */}
					</div>
					
						
				</div>
				<div className="relative max-h-110 min-w-full overflow-hidden transition duration-75 ease-in z-10 pointer-events-auto">
					
					<div className="w-screen">
						<Image
							className="object-contain object-center"
							layout="responsive"
							src={cuarto}
							sizes="100vw"
							alt="Su hospitalidad tambien es importante"
						/>
						
						{/* <ImagenPanel 
							image={cuarto}
						/> */}
						<div className="absolute text-white my-auto text-sm sm:text-md md:text-xl lg:text-3xl right-0 left-0  bottom-0 top-0 bg-opacity-0">
							<div className="h-full mensaje flex justify-center w-7/12 bg-blueCustom-light bg-opacity-50   ">
								<div className=" flex flex-col my-auto mr-9 w-auto">
									<p className="bg-blueCustom mb-2 bg-opacity-70">
										Su hospitalidad 
									</p>
									<p className="bg-greenCustom bg-opacity-70">
										tambien es importante
									</p>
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