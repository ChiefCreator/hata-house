import { SparePartsProvider } from "./hooks/useSparePartsContext";
import Page from "./page";
import Providers from "./providers/Providers";

export default function App() {
  return (
    <Providers>
      <SparePartsProvider>
        <Page />
      </SparePartsProvider>
    </Providers>
  )
}
