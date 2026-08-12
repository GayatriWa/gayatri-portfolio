import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./sections/Home";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Home />
      </main>
    </BrowserRouter>
  );
}

export default App;