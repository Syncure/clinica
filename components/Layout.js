import React from 'react';
import Head from 'next/head';
import Header from './Header';
import Footer from './Footer/Footer';
import Script from 'next/script';

const Layout = ({children}) => {
    return (
        <main>
            <Head>
                <title>ODONTOTRENDS</title>
                <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
                <meta name="description" content="Odontotrends" />
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/normalize/8.0.1/normalize.min.css" integrity="sha512-NhSC1YmyruXifcj/KFRWoC561YpHpc5Jtzgvbuzx5VozKpWvQ+4nXhPdFgmx8xqexRcpAglTj9sIBWINXa8x5w==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
                <link src="https://cdnjs.cloudflare.com/ajax/libs/reactstrap/6.0.1/reactstrap.min.js"/>
                
                
                
                <script src="https://www.google-analytics.com/analytics.js" />
            <script src="https://unpkg.com/react@17/umd/react.production.min.js" />
            <script src="https://unpkg.com/react-dom@17/umd/react-dom.production.min.js" />

    
            </Head>
               
            
                    <Header />
                    <div className="block">      
                       {children}   
                    </div>
                    <Footer />
                  
                        
               
            
        </main>
    )
}

export default Layout
