"use client";
export default function ErrorView({ reset }: { reset: () => void }) {
  return (
    <section className="wrap detail">
      <h1>This page couldn’t load</h1>
      <button className="btn" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
