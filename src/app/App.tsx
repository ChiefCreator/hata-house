import Container from "../components/utils/Container/Container";
import SearchFilterBar from "./SearchFilterBar/SearchFilterBar";

import styles from "./App.module.scss";

export default function App() {
  return (
    <Container className={styles.container}>
      <header>
        <SearchFilterBar />
      </header>
    </Container>
  )
}
