import React, { useEffect, useRef, useCallback } from 'react';

const CustomCursor = () => {
    const outerRef = useRef(null);
    const dotRef = useRef(null);
    const isHovering = useRef(false);
    const rafId = useRef(null);
    const mousePos = useRef({ x: 0, y: 0 });

    const updateCursor = useCallback(() => {
        const { x, y } = mousePos.current;
        if (outerRef.current) {
            outerRef.current.style.transform = `translate(${x - 10}px, ${y - 10}px)`;
        }
        if (dotRef.current) {
            dotRef.current.style.transform = `translate(${x - 2}px, ${y - 2}px)`;
        }
        rafId.current = requestAnimationFrame(updateCursor);
    }, []);

    useEffect(() => {
        const onMouseMove = (e) => {
            mousePos.current = { x: e.clientX, y: e.clientY };
        };

        const onMouseOver = (e) => {
            const t = e.target;
            const hovering =
                t.tagName === 'BUTTON' ||
                t.tagName === 'A' ||
                t.tagName === 'INPUT' ||
                t.tagName === 'TEXTAREA' ||
                t.closest('.interactive') ||
                t.closest('button') ||
                t.closest('a');

            if (hovering && !isHovering.current) {
                isHovering.current = true;
                outerRef.current?.classList.add('cursor-hover');
                dotRef.current?.classList.add('cursor-dot-hover');
            } else if (!hovering && isHovering.current) {
                isHovering.current = false;
                outerRef.current?.classList.remove('cursor-hover');
                dotRef.current?.classList.remove('cursor-dot-hover');
            }
        };

        const onMouseDown = () => outerRef.current?.classList.add('cursor-click');
        const onMouseUp = () => outerRef.current?.classList.remove('cursor-click');

        window.addEventListener('mousemove', onMouseMove, { passive: true });
        window.addEventListener('mouseover', onMouseOver, { passive: true });
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);

        rafId.current = requestAnimationFrame(updateCursor);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseover', onMouseOver);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
            cancelAnimationFrame(rafId.current);
        };
    }, [updateCursor]);

    return (
        <>
            {/* Outer ring */}
            <div
                ref={outerRef}
                className="cursor-ring"
            />
            {/* Center dot */}
            <div
                ref={dotRef}
                className="cursor-dot"
            />
        </>
    );
};

export default CustomCursor;
