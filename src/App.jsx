import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EmpleadoRow from "./components/EmpleadoRow";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <main className="grow container mx-auto my-5">
        <EmpleadoRow></EmpleadoRow>
      </main>
      <Footer></Footer>
    </>
  );
}

export default App;
