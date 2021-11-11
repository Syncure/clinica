import client from "../graphql/ApolloClient";
import PedidoState from '../context/pedido/PedidoState';
import { ApolloProvider } from "@apollo/client";
import { AnimatePresence } from 'framer-motion';
import '../styles/globals.css';


function MyApp({ Component, pageProps }) {
  return (
    <ApolloProvider client={client}>
      <PedidoState>
        <AnimatePresence exitBeforeEnter>
          <Component {...pageProps} />
        </AnimatePresence>
      </PedidoState>
    </ApolloProvider>
  )
}

export default MyApp
