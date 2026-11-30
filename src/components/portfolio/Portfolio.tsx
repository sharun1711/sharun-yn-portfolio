import { useState } from "react";
import { AudioControls, AudioProvider } from "./AudioEngine";
import { Contact } from "./Contact";
import { InteractiveChrome } from "./CustomCursor";
import { Film } from "./Film";
import { Nav } from "./Nav";
import { Preloader } from "./Preloader";
import { Projects } from "./Projects";
import { SmoothScroll } from "./smooth";

export function Portfolio() {
  const [ready, setReady] = useState(false);

  return (
    <AudioProvider>
      <InteractiveChrome>
        <SmoothScroll>
          <Preloader onDone={() => setReady(true)} />
          <Nav />
          <AudioControls />
          <main className="relative">
            <Film ready={ready} />
            <Projects />
            <Contact />
          </main>
        </SmoothScroll>
      </InteractiveChrome>
    </AudioProvider>
  );
}
