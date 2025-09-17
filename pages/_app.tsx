import Header from "@/components/common/Header";
import { persistor, store } from "@/store/Store";
import "@/styles/globals.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

const queryClient = new QueryClient();


const routeList = ['/login', '/signup']

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  return <>
    <QueryClientProvider client={queryClient}>
      <Provider store={store} >
        <PersistGate loading={null} persistor={persistor}>
          {!routeList.includes(router.pathname) && <Header />}
          <Component {...pageProps} />
        </PersistGate>
      </Provider>
    </QueryClientProvider>
  </>
}
