import React, { useEffect, useRef, useState } from 'react';
import '../../styles/CustomCursor.css';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isText, setIsText] = useState(false);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    const speed = 0.2;

    const handleMouseMove = (e) => {
      // Use PointerEvent API if available (modern browsers), fallback to MouseEvent
      // This avoids deprecated mozPressure and mozInputSource warnings in Firefox
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target;
      const isClickable = target.tagName === 'A' ||
                         target.tagName === 'BUTTON' ||
                         target.onclick ||
                         target.classList.contains('clickable') ||
                         window.getComputedStyle(target).cursor === 'pointer';

      const isTextInput = target.tagName === 'INPUT' ||
                         target.tagName === 'TEXTAREA' ||
                         target.isContentEditable;

      setIsHovering(isClickable);
      setIsText(isTextInput);
    };

    const handlePointerDown = () => {
      setIsClicking(true);
    };

    const handlePointerUp = () => {
      setIsClicking(false);
    };

    // Fallback handlers for browsers without PointerEvent support
    const handleMouseDown = () => {
      setIsClicking(true);
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    const animate = () => {
      cursorX += (mouseX - cursorX) * speed;
      cursorY += (mouseY - cursorY) * speed;

      setPosition({ x: cursorX, y: cursorY });
      requestAnimationFrame(animate);
    };

    // Use Pointer Events when available (avoids deprecated MouseEvent properties)
    // Fall back to Mouse Events for older browsers
    if (window.PointerEvent) {
      document.addEventListener('pointermove', handleMouseMove);
      document.addEventListener('pointerdown', handlePointerDown);
      document.addEventListener('pointerup', handlePointerUp);
    } else {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mousedown', handleMouseDown);
      document.addEventListener('mouseup', handleMouseUp);
    }

    animate();

    return () => {
      if (window.PointerEvent) {
        document.removeEventListener('pointermove', handleMouseMove);
        document.removeEventListener('pointerdown', handlePointerDown);
        document.removeEventListener('pointerup', handlePointerUp);
      } else {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mousedown', handleMouseDown);
        document.removeEventListener('mouseup', handleMouseUp);
      }
    };
  }, []);

  if (window.innerWidth <= 768) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      className={`custom-cursor ${isHovering ? 'hover' : ''} ${isClicking ? 'click' : ''} ${isText ? 'text' : ''}`}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`
      }}
    >
      <div className="cursor-dot"></div>
      <div className="cursor-outline"></div>
    </div>
  );
};

export default CustomCursor;
