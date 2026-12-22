import { Fragment } from 'react';

/** Splits a headline into words that rise in one after another when the page opens. Pure CSS, so it starts with the first paint. */
export default function Words({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <Fragment key={i}><span className="word-wrap"><span className="word" style={{ ['--i' as string]: i }}>{w}</span></span>{i < words.length - 1 ? ' ' : ''}</Fragment>
        ))}
      </span>
    </>
  );
}
