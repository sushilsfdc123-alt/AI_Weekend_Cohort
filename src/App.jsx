import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PainPoints from "./components/PainPoints";
import WhyConfidence from "./components/WhyConfidence";
import WhoIsThisFor from "./components/WhoIsThisFor";
import Journey from "./components/Journey";
import FAQ from "./components/FAQ";
import WhatsAppButton from "./components/WhatsAppButton";
import WaitlistModal from "./components/WaitlistModal";

function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Navbar onReserveClick={() => setShowModal(true)} />

      <Hero onReserveClick={() => setShowModal(true)} />

      <PainPoints />

      <WhyConfidence />

      <WhoIsThisFor />

      <Journey />

      <FAQ />

      <WhatsAppButton />

      <WaitlistModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
}

export default App;