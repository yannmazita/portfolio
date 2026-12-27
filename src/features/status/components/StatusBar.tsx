// src/features/status/components/StatusBar.tsx
import { Fragment } from "react";

// Enough copies to fill wide screens. The animation moves by half of them, so
// the number must be even.
const COPIES = [0, 1, 2, 3];

const MessageSeparator = () => <span className="mx-8 opacity-50">--</span>;

/** Only the first copy is read aloud and reached with the keyboard. */
const Messages: React.FC<{ isCopy: boolean }> = ({ isCopy }) => {
  const messages: React.ReactNode[] = [
    "LATEST PROJECT : APEXGUESSR",
    "Wanna test your racing track knowledge?",
    <>
      Check out{" "}
      <a
        href="https://apexguessr.com"
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={isCopy ? -1 : undefined}
        className="font-bold underline underline-offset-2 hover:opacity-80"
      >
        apexguessr.com
      </a>
    </>,
    "Built with React, Python, PostgreSQL (and many other things)",
  ];

  return (
    <div className="flex" aria-hidden={isCopy}>
      {messages.map((message, index) => (
        <Fragment key={index}>
          <span className="px-4">{message}</span>
          <MessageSeparator />
        </Fragment>
      ))}
    </div>
  );
};

export const StatusBar: React.FC = () => {
  return (
    <div className="bg-sea text-background clip-bl group flex h-8 w-full items-center overflow-hidden font-mono text-sm">
      <div className="animate-marquee group-focus-within:paused group-hover:paused flex whitespace-nowrap">
        {COPIES.map((copy) => (
          <Messages key={copy} isCopy={copy > 0} />
        ))}
      </div>
    </div>
  );
};
