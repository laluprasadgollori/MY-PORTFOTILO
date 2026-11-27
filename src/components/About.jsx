import { useState } from "react";
import { CONFIG } from "../config";
import Section from "./Section";

const biography =
  "I am an aspiring Full Stack Developer and AI enthusiast, currently developing my skills in modern web technologies. I have practical knowledge of HTML, CSS, and JavaScript and am learning React.js, Node.js, Express.js, and MongoDB. I am also interested in Artificial Intelligence and Machine Learning and enjoy building innovative, real-world applications. As an Aarohan AI Fellowship trainee, I am improving my technical knowledge, problem-solving abilities, and project development skills. My goal is to become a successful Full Stack Developer and contribute to impactful technology projects.";

// About content reuses the shared revealable section and falls back to typed signature text.
export default function About() {
  const [signatureLoaded, setSignatureLoaded] = useState(true);

  return (
    <Section id="about" title="About" subtitle="A little about me">
      <p className="max-w-4xl text-base leading-8 sm:text-lg">{biography}</p>
      <div className="mt-8 flex min-h-16 items-end justify-start">
        {signatureLoaded ? (
          <img
            src={CONFIG.assets.signature}
            alt="Gollori Laluprasad signature"
            onError={() => setSignatureLoaded(false)}
            className="max-h-16 max-w-56 object-contain object-left"
          />
        ) : (
          <span className="font-signature text-4xl text-slate-900 dark:text-white">
            Gollori Laluprasad
          </span>
        )}
      </div>
    </Section>
  );
}
