import { useRef } from "react";

/** A swipe shorter than this many pixels is a tap. */
const SHORTEST = 24;

/**
 * Turns a swipe with a finger, a pen or a mouse into one of the board's directions: 0 left, 1 up, 2 right, 3 down.
 * The move happens as soon as the finger has gone far enough, not when it lifts, and one swipe makes one move.
 */
export default function useSwipe(onSwipe) {
    const start = useRef(null);

    const onPointerDown = (event) => {
        if (event.isPrimary === false) {
            return;
        }
        start.current = { x: event.clientX, y: event.clientY };
    };
    const onPointerMove = (event) => {
        if (!start.current || event.isPrimary === false) {
            return;
        }
        const x = event.clientX - start.current.x;
        const y = event.clientY - start.current.y;
        if (Math.max(Math.abs(x), Math.abs(y)) < SHORTEST) {
            return;
        }
        start.current = null;
        if (Math.abs(x) > Math.abs(y)) {
            onSwipe(x < 0 ? 0 : 2);
        } else {
            onSwipe(y < 0 ? 1 : 3);
        }
    };
    const stop = () => {
        start.current = null;
    };

    return { onPointerDown, onPointerMove, onPointerUp: stop, onPointerCancel: stop, onPointerLeave: stop };
}
