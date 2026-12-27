"use client";

import { useRef, useState, type PointerEvent, type KeyboardEvent, type MouseEvent } from "react";

export function useCardDeck(count: number) {
  const wrap = (n: number) => (n + count) % count;
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0);
  const flight = useRef<Animation | null>(null);
  const gesture = useRef<{ pointer: number; start: number; last: number; time: number; velocity: number } | null>(null);
  const deck = useRef<HTMLDivElement>(null);
  const width = useRef(1);
  const moved = useRef(false);

  function dismiss(step: number, exitDirection = -Math.sign(step)) {
    gesture.current = null;
    flight.current?.cancel();
    const card = deck.current?.querySelector<HTMLElement>('[data-depth="0"]');
    if (card && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Animate only the departing card. The new top card is interactive immediately.
      flight.current = card.animate([
        { transform: getComputedStyle(card).transform, opacity: 1, zIndex: 4, visibility: "visible" },
        { transform: `translateX(${exitDirection * 112}%) rotate(${exitDirection * 13}deg)`, opacity: 0, zIndex: 4, visibility: "visible" },
      ], { duration: 290, easing: "cubic-bezier(.25,.55,.4,1)" });
    }
    setIndex(i => wrap(i + step));
    setDrag(0);
  }

  function begin(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    moved.current = false;
    flight.current?.cancel();
    width.current = event.currentTarget.clientWidth;
    gesture.current = {
      pointer: event.pointerId, start: event.clientX, last: event.clientX,
      time: event.timeStamp, velocity: 0,
    };
    // Keep taps on the source link intact until an actual drag starts.
    (event.target as Element).setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const held = gesture.current;
    if (!held || held.pointer !== event.pointerId) return;
    const distance = event.clientX - held.start;
    if (Math.abs(distance) > 5) moved.current = true;
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      if (Math.abs(distance) < 5) return;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    held.velocity = (event.clientX - held.last) / Math.max(event.timeStamp - held.time, 1);
    held.last = event.clientX;
    held.time = event.timeStamp;
    setDrag(Math.max(-1, Math.min(1, distance / width.current)));
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    const held = gesture.current;
    if (!held || held.pointer !== event.pointerId) return;
    gesture.current = null;
    const distance = held.last - held.start;
    const flick = Math.abs(distance) > 24 && event.timeStamp - held.time < 85 &&
      held.velocity * Math.sign(distance) > 0.55;
    if (event.type === "pointerup" && (Math.abs(distance) > width.current * 0.23 || flick)) {
      dismiss(1, Math.sign(distance));
    } else {
      setDrag(0);
    }
  }


  const deckProps = {
    ref: deck,
    tabIndex: 0,
    "data-dragging": !!drag,
    "data-reveal": drag ? 1 : 0,
    onPointerDown: begin,
    onPointerMove: move,
    onPointerUp: release,
    onPointerCancel: release,
    onClick(event: MouseEvent<HTMLDivElement>) {
      // Browsers also emit a click after dragging. Consume it to avoid a second turn.
      if (moved.current) {
        moved.current = false;
        event.preventDefault();
        return;
      }
      if ((event.target as Element).closest("a, button")) return;
      dismiss(1);
    },
    onLostPointerCapture(event: PointerEvent<HTMLDivElement>) {
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) release(event);
    },
    onDragStart: (event: React.DragEvent) => event.preventDefault(),
    onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        dismiss(1, event.key === "ArrowRight" ? 1 : -1);
      }
    },
  };

  function cardProps(i: number) {
    const offset = wrap(i - index);
    return {
      "data-depth": offset < 2 ? offset : offset === count - 1 ? 2 : 3,
      inert: offset !== 0,
      style: !offset && drag ? {
        transform: `translateX(${drag * 100}%) rotate(${drag * 11}deg)`,
      } : undefined,
    };
  }

  function select(i: number) {
    const distance = wrap(i - index);
    if (distance) dismiss(distance > count / 2 ? distance - count : distance);
  }

  return { index, select, deckProps, cardProps };
}
