import Container from "../components/utils/Container/Container";
import SearchFilterBar from "./SearchFilterBar/SearchFilterBar";

import SparePartsList from "../components/sparePart/SparePartsList/SparePartsList";
import styles from "./App.module.scss";
import { SparePartsProvider } from "./hooks/useSparePartsContext";
import Providers from "./providers/Providers";

export default function App() {
  return (
    <Providers>
      <SparePartsProvider>
        <Container className={styles.container}>
          <header className={styles.header}>
            <SearchFilterBar />
          </header>

          <div className={styles.content}>
            <SparePartsList />
          </div>
        </Container>
      </SparePartsProvider>
    </Providers>
  )
}
