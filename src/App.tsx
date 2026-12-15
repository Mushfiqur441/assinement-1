import { Suspense } from "react";
import Banner from "./componentes/shared/Banner";
import Navbar from "./componentes/shared/Navbar";
import Languages from "./componentes/languages/languages";
import type { Ilanguages } from "./types/languages";
import Footer from "./componentes/shared/footer";


const languagesPromise = async (): Promise<Ilanguages[]> => {
  const res = await fetch("/data.json");
  const data = await res.json();
  return data;
};

function App() {
  const promise = languagesPromise();
  console.log(promise);

  return (
    <>
      <Navbar />
      <Banner />
      <Suspense fallback={<div className="p-6">Loading...</div>}>
        < Languages languagespromise={promise} />
      </Suspense>
       <Footer />
    </>
  );
}

export default App;