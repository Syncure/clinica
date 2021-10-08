import React, {useRef, useEffect, useCallback} from 'react';

const SlideImage = ({
		children,
		controles = false,
		autoplay = false,
		velocidad,
		intervalo
	}) => {
	const slideshow = useRef(null);
	const intervaloSlideshow = useRef(null);

	const siguiente = () => {
		// Comprobamos que el slideshow tenga elementos
		try {
			if(slideshow.current.children.length > 0){
				
	
				// Obtenemos el primer elemento del slideshow.
				const primerElemento = slideshow.current.children[0];
	
				// Establecemos la transicion para el slideshow.
				slideshow.current.style.transition = `${velocidad}ms ease-out all`;
	
				const tamañoSlide = slideshow.current.children[0].offsetWidth;
	
				// Movemos el slideshow
				slideshow.current.style.transform = `translateX(-${tamañoSlide}px)`;
	
				const transicion = () => {
					// Reiniciamos la posicion del Slideshow.
					slideshow.current.style.transition = 'none';
					slideshow.current.style.transform = `translateX(0)`;
	
					// Tomamos el primer elemento y lo mandamos al final.
					slideshow.current.appendChild(primerElemento);
	
					slideshow.current.removeEventListener('transitionend', transicion);
				}
	
				// Eventlistener para cuando termina la animacion.
				slideshow.current.addEventListener('transitionend', transicion);
	
			}	
		} catch (error) {
			return null;
			console.log(error.message);
		}
		
	}
	
	const anterior = () => {
		if(autoplay) {
			autoplay = false;
		}
		if(slideshow.current.children.length > 0){
			// Obtenemos el ultimo elemento del slideshow.
			const index = slideshow.current.children.length - 1;
			const ultimoElemento = slideshow.current.children[index];
			slideshow.current.insertBefore(ultimoElemento, slideshow.current.firstChild);
			
			slideshow.current.style.transition = 'none';
			const tamañoSlide = slideshow.current.children[0].offsetWidth;
			slideshow.current.style.transform = `translateX(-${tamañoSlide}px)`;
		
			setTimeout(() => {
				slideshow.current.style.transition = `${velocidad}ms ease-out all`;
				slideshow.current.style.transform = `translateX(0)`;
			}, 300);
			setTimeout(() => {
				autoplay = true;
			}, 1000)
		}
	}

	useEffect(() => {
		if(!slideshow) return null;
		setTimeout(() => {
			intervaloSlideshow.current = setInterval(() => {
				siguiente();
			}, intervalo);	
		}, 2000);
			
	
			// // Eliminamos los intervalos
			// slideshow.current.addEventListener('mouseenter', () => {
			// 	clearInterval(intervalo.current);
			// });
	
			// Volvemos a poner el intervalo cuando saquen el cursor del slideshow
			// slideshow.current.addEventListener('mouseleave', () => {
			// 	intervaloSlideshow.current = setInterval(() => {
			// 		siguiente();
			// 	}, intervalo);
			// });
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [autoplay]);

	return (
		<div className="relative max-h-110 w-screen">
			<div className="flex flex-nowrap" ref={slideshow}>
				{children}
			</div>
			{controles && <div className="absolute top-0 w-full h-full pointer-events-none">
                {/* <button className="absolute bg-none pointer-events-auto border-none cursor-pointer outline-none w-14 h-full transition duration-75 ease-in">
                    <Image src={FlechaIzquierda} />
                </button>
                <button className="absolute bg-none pointer-events-auto border-none cursor-pointer outline-none w-14 h-full transition duration-75 ease-in">
                    <Image src={FlechaDerecha} />  
                </button> */}
				<button className="absolute pointer-events-auto bg-opacity-30 bg-gray-500 border-1 cursor-pointer outline-none w-16 h-full transition delay-75 ease-in text-green-700 font-bold" onClick={anterior}>
					<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" className="stroke-current text-white stroke-2 ml-5" fillRule="evenodd" clipRule="evenodd"><path d="M20 .755l-14.374 11.245 14.374 11.219-.619.781-15.381-12 15.391-12 .609.755z"/></svg>
				</button>
				<button className="absolute pointer-events-auto bg-opacity-30 bg-gray-500 border-1 cursor-pointer outline-none w-16 h-full transition delay-75 ease-in right-0 text-green-700 font-bold" onClick={siguiente}>
					<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" className="stroke-current text-white stroke-2 ml-5" fillRule="evenodd" clipRule="evenodd"><path d="M4 .755l14.374 11.245-14.374 11.219.619.781 15.381-12-15.391-12-.609.755z"/></svg>
				</button>
			</div>}
		</div>
	);
}


 
export default SlideImage;
