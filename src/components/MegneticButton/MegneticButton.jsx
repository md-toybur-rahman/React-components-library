import React, { useRef } from 'react';
import './MegneticButton.css'

const MegneticButton = () => {
    const buttonRef = useRef(null);
    const handleMouseMove = (e) => {
        const button = buttonRef.current;
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        button.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    };
    const handleMouseLeave = () => {
        buttonRef.current.style.transform = "translate(0,0)";
    }
    return (
        <button
            className='magnetic-btn'
            ref={buttonRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            Megnetic Button
        </button>
    );
};

export default MegneticButton;