import Container from "../components/utils/Container/Container";
import SearchFilterBar from "./SearchFilterBar/SearchFilterBar";

import styles from "./App.module.scss";
import Providers from "./providers/Providers";

export default function App() {
  return (
    <Providers>
      <Container className={styles.container}>
        <header>
          <SearchFilterBar />
        </header>
      </Container>
    </Providers>
  )
}
