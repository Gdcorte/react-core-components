// TODO: Storybook
import type { ReactNode } from 'react';
import styles from './simple.module.css';

export type SimpleTimelineEvent = {
  start: Date;
  name?: string;
  logo: string | ReactNode;
  card: string | ReactNode;
};

export type SimpleTimelineProps = {
  events: SimpleTimelineEvent[];
};

export default function SimpleTimeline({ events }: SimpleTimelineProps) {
  const parsed = events.map((node) => {
    return (
      <div className={styles.node}>
        {node.logo},
        <pre>
          {node.name} - {node.start.toString()}
        </pre>
      </div>
    );
  });
  return <>{parsed}</>;
}
