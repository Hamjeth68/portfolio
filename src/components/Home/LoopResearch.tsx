import React, { useState } from "react";
import Reveal from "../Reveal";

const POST_URL = "https://lnkd.in/p/gdzE3D6F";
const EMBED_URL = "https://www.linkedin.com/embed/feed/update/urn:li:share:7532981992347406336";

export default function LoopResearch(): JSX.Element {
  const [showPost, setShowPost] = useState(false);
  return (
    <section aria-labelledby="loop-research-title" className="pt-14 text-left md:pt-20">
      <Reveal className="card-surface p-6 md:p-8">
        <p className="section-kicker">Featured research · Preregistered study</p>
        <h2 id="loop-research-title" className="mt-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">
          Loop or Drop?
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-soft">
          Can reusing layers help a pruned language model? On SmolLM2-135M, looping improved perplexity by less than 1% over pruning alone, at about 25% more compute. That fell short of my preregistered threshold.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a className="btn-primary" href={POST_URL} target="_blank" rel="noopener noreferrer">
            Read the post on LinkedIn
          </a>
          <button
            type="button"
            className="btn-secondary"
            aria-expanded={showPost}
            aria-controls="loop-linkedin-embed"
            onClick={() => setShowPost(open => !open)}
          >
            {showPost ? "Hide embedded post" : "Show post here"}
          </button>
        </div>
        <div id="loop-linkedin-embed" hidden={!showPost} className={showPost ? "mt-6" : undefined}>
          {showPost && (
            <iframe
              src={EMBED_URL}
              title="LinkedIn post: Looping Layers vs Pruning in Language Models"
              width="100%"
              height="1387"
              loading="lazy"
              allowFullScreen
              className="block w-full max-w-[504px] rounded-xl border-0 bg-white"
            />
          )}
        </div>
      </Reveal>
    </section>
  );
}
