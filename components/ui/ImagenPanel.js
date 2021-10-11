import React from 'react';
import Image from 'next/image';
import { animate, motion } from 'framer-motion';

const easing = [ 0.6, -0.05, 0.01, 0.99 ];
const fadeInUp = {
    initial:{
        y:60,
        opacity: 0
    },
    animate: {
        y: 0,
        opacity: 1,
        transition: {
            duration: .6,
            ease: easing
        }
    }
}

const stagger = {
    animate : {
        transition: {
            staggerChildren: 0.1
        }
    }
}

const ImagenPanel = ({image, alt}) => {
    
    return (
        <motion.div variants={stagger} className="imagen">
            <div>
            <motion.div variants={fadeInUp}>
            <Image
                className="object-cover object-center"
                src={image}
                sizes="100vw"
                alt={alt}
            />
            </motion.div>
            </div>
        </motion.div>
    )
}

export default ImagenPanel
