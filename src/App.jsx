import styles from './App.module.css'
import { Flex } from "./components/layout/flex"
import { Text } from "./components/ui/typography/text"

function App() {


  return (
    <Flex>
      <Text as="p" className={styles.pTag}>Hej</Text>
      <Text as="p" className={styles.pTag}>Hej</Text>
    </Flex>
  )
}

export default App
