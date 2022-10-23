import React from 'react'
import { motion } from "framer-motion"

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

const Contenedor = ({children}) => {
    return (
        <motion.div 
            variants={stagger}
            className="flex justify-center text-justify mt-3 text-xl" 
        >
                <motion.div 
                    variants={fadeInUp}
                    className="w-full max-w-5xl font-body mx-4"
                >
                    {children}
                </motion.div>
        </motion.div>
    )
}

export default Contenedor
