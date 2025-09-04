import '../styles/globals.scss'
import 'bootstrap/dist/css/bootstrap.css'
import { Provider } from "react-redux";
// import "@fontsource/chakra-petch";

import {store} from "../redux/store";

function MyApp({ Component, pageProps, }) {
  return (
    <Provider  store={store}>
      <Component {...pageProps} />
    </Provider>

  )
}

export default MyApp;