import PedidoState from "../context/pedido/PedidoState";
import client from "../graphql/ApolloClient";
import CategoriaState from "../context/categoria/CategoriaState";
import HoraState from "../context/hora/HoraState";
import { ApolloProvider } from "@apollo/client";
import { AnimatePresence } from "framer-motion";
import "../styles/globals.css";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "antd/dist/antd.css";
import "react-datetime/css/react-datetime.css";
import "react-toastify/dist/ReactToastify.css";

function MyApp({ Component, pageProps }) {
  return (
    <ApolloProvider client={client}>
      <PedidoState>
        <CategoriaState>
          <HoraState>
            <AnimatePresence exitBeforeEnter>
              <Component {...pageProps} />
            </AnimatePresence>
          </HoraState>
        </CategoriaState>
      </PedidoState>
    </ApolloProvider>
  );
}

export default MyApp;
