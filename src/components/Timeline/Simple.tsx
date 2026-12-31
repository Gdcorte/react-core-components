// TODO: Storybook
'use client';

import { useId, useState, type CSSProperties, type ReactNode } from 'react';
import styles from './simple.module.css';

export type SimpleTimelineEvent = {
  start: Date;
  timeDisplay: string | ReactNode;
  name?: string;
  logo: string | ReactNode;
  card: string | ReactNode;
};

export type SimpleTimelineOptions = {
  desktopOrientation?: 'horizontal' | 'vertical';
};

export type SimpleTimelineProps = {
  events: SimpleTimelineEvent[];
  options?: SimpleTimelineOptions;
};

export default function SimpleTimeline({
  events,
  options = { desktopOrientation: 'horizontal' },
}: SimpleTimelineProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const nodes = events.map((node, index) => {
    console.info(node);

    const nodeId = `${baseId}-${index}`;
    const isOpen = openIndex === index;

    return (
      <li
        data-name={node.name ?? 'annonymous'}
        key={`timeline-${index}`}
        className={styles.event}
        style={{ '--column': index + 1 } as CSSProperties}
      >
        <button
          type="button"
          id={nodeId}
          className={styles.node}
          aria-expanded={isOpen}
          onClick={() => setOpenIndex(isOpen ? null : index)}
        >
          {node.logo}
        </button>

        <label htmlFor={nodeId} className={styles.label}>
          {node.name && <span className={styles.name}>{node.name}</span>}
          <span className={styles.time}>{node.timeDisplay}</span>
        </label>
      </li>
    );
  });

  return (
    <ol
      className={styles.timeline}
      data-orientation={options?.desktopOrientation ?? 'horizontal'}
      style={{ '--columns': events.length - 1 } as CSSProperties}
    >
      {nodes}
    </ol>
  );
}
