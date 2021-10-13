import React from 'react';
import Head from 'next/head';
import Header from './Header';
import Footer from './Footer/Footer';
import Script from 'next/script';
import { motion } from 'framer-motion';

const Layout = ({children}) => {
    return (
        <main>
            <Head>
                <title>ODONTOTRENDS | Clínica Dental</title>
                <meta name="description" content="En Odontotrends contamos con lo último en tecnología, con los mejores especialistas en odontología y nuestra prioridad es darle una atención de calidad y una experiencia inolvidable" />
                <meta property="og:title" content="ODONTOTRENDS | Clínica Dental" key="title" />
                <meta name="robots" content="noindex" />
                <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/normalize/8.0.1/normalize.min.css" integrity="sha512-NhSC1YmyruXifcj/KFRWoC561YpHpc5Jtzgvbuzx5VozKpWvQ+4nXhPdFgmx8xqexRcpAglTj9sIBWINXa8x5w==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
                <link src="https://cdnjs.cloudflare.com/ajax/libs/reactstrap/6.0.1/reactstrap.min.js"/>
            </Head>
            <Head>
                <meta property="og:title" content="ODONTOTRENDS | Clínica Dental" key="title" />
            </Head>
               
            
                    <Header />
                    <motion.div exit={{opacity: 0 }}  className="block">      
                       {children}   
                    </motion.div>
                    <Footer />
                  
                        
               
            
        </main>
    )
}

export default Layout
