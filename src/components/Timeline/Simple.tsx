// TODO: Storybook
import type { CSSProperties, ReactNode } from 'react';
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
  const nodes = events.map((node, index) => {
    console.info(node);
    return (
      <li
        data-name={node.name ?? 'annonymous'}
        key={`timeline-${index}`}
        className={styles.event}
        style={{ '--column': index + 1 } as CSSProperties}
      >
        <span className={styles.node}>{node.logo}</span>

        <div className={styles.label}>
          {node.name && <span className={styles.name}>{node.name}</span>}
          <span className={styles.time}>{node.timeDisplay}</span>
        </div>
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
