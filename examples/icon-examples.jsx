import React, { useId, useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown, TriangleAlert } from 'lucide-react';
import { createTransition } from '../dist/core/animation.js';
import { Example, ExampleSection } from './mini-examples.jsx';

function MorphIcon({ Button }) {
  const content = useRef(null), stroke = useRef(null), motion = useRef(null);
  const [selected, setSelected] = useState(false);

  useLayoutEffect(() => {
    const element = stroke.current;
    const transition = createTransition({
      content: content.current,
      hostOwnsVisibility: true,
      onStateChange(state) {
        if (state === 'open' || state === 'closed') element.style.scale = state === 'open' ? '1 0' : '1';
      },
    }, 'content', () => [{ element, frames: [{ scale: '1' }, { scale: '1 0' }] }]);
    motion.current = transition;
    return () => transition.destroy();
  }, []);

  return <Example name="Morph" component="Plus / minus">
    <Button aria-pressed={selected} onClick={() => {
      motion.current.toggle();
      setSelected(motion.current.isOpen);
    }}>
      <span ref={content} className="icon-example-glyph">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M5 12h14"/>
          <path ref={stroke} className="icon-morph-stroke" d="M12 5v14"/>
        </svg>
      </span>
      Selection
    </Button>
  </Example>;
}

function ShakeIcon({ Button }) {
  const icon = useRef(null), motion = useRef(null);
  const [invalid, setInvalid] = useState(false);

  useLayoutEffect(() => {
    const element = icon.current;
    const transition = createTransition({ content: element, hostOwnsVisibility: true }, 'content', () => [{
      element,
      frames: ['0', '-5px', '4px', '-3px', '2px', '0'].map(translate => ({ translate })),
    }]);
    motion.current = transition;
    return () => transition.destroy();
  }, []);

  return <Example name="Shake" component="Validation feedback">
    <div className="icon-example-stack">
      <Button onClick={() => {
        setInvalid(true);
        motion.current.seek(0);
        motion.current.open();
      }}>
        <span ref={icon} className="icon-example-glyph"><TriangleAlert size={18} aria-hidden="true"/></span>
        Try invalid input
      </Button>
      <p role="status">{invalid ? 'A value is required.' : ''}</p>
    </div>
  </Example>;
}

function RotateIcon({ Button }) {
  const content = useRef(null), icon = useRef(null), details = useRef(null), motion = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();

  useLayoutEffect(() => {
    const element = icon.current;
    const panel = details.current;
    const transition = createTransition({
      content: content.current,
      hostOwnsVisibility: true,
      reveal: [panel],
      onStateChange(state) {
        if (state === 'destroyed') return;
        panel.hidden = state === 'closed';
        if (state === 'open' || state === 'closed') element.style.rotate = state === 'open' ? '180deg' : '0deg';
      },
    }, 'content', () => [{ element, frames: [{ rotate: '0deg' }, { rotate: '180deg' }] }]);
    motion.current = transition;
    return () => transition.destroy();
  }, []);

  return <Example name="Rotate" component="Disclosure indicator">
    <div ref={content} className="icon-example-stack">
      <Button aria-expanded={expanded} aria-controls={detailsId} onClick={() => {
        motion.current.toggle();
        setExpanded(motion.current.isOpen);
      }}>
        <span ref={icon} className="icon-example-glyph"><ChevronDown size={18} aria-hidden="true"/></span>
        Details
      </Button>
      <div className="icon-example-details">
        <p id={detailsId} ref={details} hidden>The chevron follows the disclosure state.</p>
      </div>
    </div>
  </Example>;
}

export function IconExamples({ Button }) {
  return <ExampleSection title="Icons" description="Morph a symbol, shake a validation icon or rotate a disclosure indicator.">
    <MorphIcon Button={Button}/>
    <ShakeIcon Button={Button}/>
    <RotateIcon Button={Button}/>
  </ExampleSection>;
}
