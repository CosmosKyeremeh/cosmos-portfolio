"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Layers3, MoveHorizontal, SlidersHorizontal } from "lucide-react";
import PointerSurface from "./PointerSurface";
import styles from "./LabExperiments.module.css";

export default function LabExperiments() {
  const [angle, setAngle] = useState(0);
  const [stiffness, setStiffness] = useState(180);
  const [damping, setDamping] = useState(20);
  const [atEnd, setAtEnd] = useState(false);
  const reducedMotion = useReducedMotion();
  const id = useId();

  return (
    <div className={styles.experiments}>
      <article className={styles.experiment}>
        <div className={styles.description}>
          <span className={styles.eyebrow}><Layers3 size={16} aria-hidden="true" /> Spatial interfaces</span>
          <h2>A little perspective.</h2>
          <p>Depth can make an interface feel tangible without getting in the way. Move your pointer across the workspace, or change its angle with the slider.</p>
          <p className={styles.tech}>CSS perspective · pointer events · responsive lighting</p>
        </div>
        <div className={styles.playground}>
          <PointerSurface className={styles.perspectiveStage} tilt>
            <div className={styles.workspace} style={{ transform: `perspective(800px) rotateY(${angle}deg)` }} aria-hidden="true">
              <div className={styles.windowBar}><span /><span /><span /><span className={styles.windowLabel}>a thoughtful workspace</span></div>
              <div className={styles.workspaceBody}>
                <div className={styles.sidebar}><i /><i /><i /></div>
                <div className={styles.workspaceContent}><div className={styles.lineLong} /><div className={styles.lineShort} /><div className={styles.miniCards}><span /><span /></div><div className={styles.chart}><i /><i /><i /><i /><i /><i /></div></div>
              </div>
            </div>
          </PointerSurface>
          <div className={styles.control}>
            <label htmlFor={`${id}-angle`}>Workspace angle <output htmlFor={`${id}-angle`}>{angle}°</output></label>
            <input id={`${id}-angle`} type="range" min={-18} max={18} value={angle} onChange={(event) => setAngle(Number(event.target.value))} />
          </div>
          <p className={styles.hint}>Pointer effects pause for touch and reduced-motion preferences. The slider works with arrow keys.</p>
        </div>
      </article>

      <article className={styles.experiment}>
        <div className={styles.description}>
          <span className={styles.eyebrow}><MoveHorizontal size={16} aria-hidden="true" /> Motion with a purpose</span>
          <h2>Find the right feeling.</h2>
          <p>The same movement can feel playful or precise. Adjust stiffness and damping, then move the marker to see how a spring settles.</p>
          <p className={styles.tech}>Framer Motion · spring physics · reduced-motion fallback</p>
        </div>
        <div className={styles.playground}>
          <div className={styles.springStage}>
            <div className={styles.track} aria-hidden="true"><span className={styles.endpoint} /><motion.div className={styles.marker} initial={false} animate={{ x: atEnd ? 112 : 0 }} transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness, damping, mass: 1 }} /><span className={styles.endpoint} /></div>
            <button type="button" className={styles.playButton} onClick={() => setAtEnd((previous) => !previous)}>{atEnd ? "Move to start" : "Move to end"}</button>
            <span className={styles.position} role="status">Marker at the {atEnd ? "end" : "start"}.</span>
          </div>
          <div className={styles.control}>
            <label htmlFor={`${id}-stiffness`}>Stiffness <output htmlFor={`${id}-stiffness`}>{stiffness}</output></label>
            <input id={`${id}-stiffness`} type="range" min={80} max={400} step={10} value={stiffness} onChange={(event) => setStiffness(Number(event.target.value))} />
          </div>
          <div className={styles.control}>
            <label htmlFor={`${id}-damping`}>Damping <output htmlFor={`${id}-damping`}>{damping}</output></label>
            <input id={`${id}-damping`} type="range" min={8} max={40} value={damping} onChange={(event) => setDamping(Number(event.target.value))} />
          </div>
          <p className={styles.hint}>Higher stiffness pulls harder. Higher damping reduces bounce. With reduced motion, the marker changes position immediately.</p>
        </div>
      </article>

      <article className={styles.experiment}>
        <div className={styles.description}>
          <span className={styles.eyebrow}><SlidersHorizontal size={16} aria-hidden="true" /> Progressive disclosure</span>
          <h2>Less, until you need more.</h2>
          <p>A good interaction sometimes means showing less at once. These native disclosure controls keep the essential idea visible and the detail one action away.</p>
          <p className={styles.tech}>Semantic HTML · native keyboard support · CSS</p>
        </div>
        <div className={`${styles.playground} ${styles.disclosureStage}`}>
          <p className={styles.smallTitle}>A small interface, explained</p>
          <details className={styles.disclosure}>
            <summary>Start with the person using it.</summary>
            <p>Keep the label specific. A visitor should know what they will find before opening a section.</p>
          </details>
          <details className={styles.disclosure}>
            <summary>Make every input feel at home.</summary>
            <p>Click, tap, or focus a heading and press Enter or Space. The browser provides the behavior and announces whether the section is expanded.</p>
          </details>
          <details className={styles.disclosure}>
            <summary>Keep the useful part available.</summary>
            <p>These disclosures still work when JavaScript is disabled. Enhancement should build on a useful foundation.</p>
          </details>
          <p className={styles.hint}>Try this with a keyboard: Tab to a heading, then press Enter.</p>
        </div>
      </article>
    </div>
  );
}
