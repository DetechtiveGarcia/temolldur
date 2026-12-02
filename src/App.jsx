import "./App.module.css";
import { Link } from "./components/ui/link";
import { Logo } from "./components/ui/logo";
import { Flex } from "./components/layout/flex";

function App() {
  return (
    <header>
      <div>
        <Logo />
        <nav>
          <Link href="" label="lyssna" />
          <Link href="" label="diskografi" />
          <Link href="" label="om mig" />
          <Link href="" label="tjänster" />
        </nav>
        <button>Boka</button>
      </div>
    </header>
  );
}

export default App;
