import React, { useState } from 'react';
import './LiquidToggle.css'

const LiquidToggle = () => {
    const [active, setActive] = useState(false);
    return (
        <div className='toggle-wrapper'>
            <svg width="0" height="0">
                <filter id='gooey'>
                    <feGaussianBlur in="SourceGraphic" stdDeviation="5" result='blur' />
                    <feColorMatrix in='blur' mode="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -10" result='goo' />
                    <feBlend in="SourceGrapic" in2="goo" />
                </filter>
            </svg>

            <button className={`liquid-toggle ${active? "active" : ""}`} onClick={() => {setActive(!active)}}>
                <span className='track'></span>
                <div className='goo-wrapper'>
                    <span className='thumb'>
                        <span className='blob blob-1'></span>
                        <span className='blob blob-2'></span>
                        <span className='blob blob-3'></span>
                    </span>
                </div>
            </button>
                <p className='status'>
                    {active ? "Enabled" : "Disabled"}
                </p>
        </div>
    );
};

export default LiquidToggle;