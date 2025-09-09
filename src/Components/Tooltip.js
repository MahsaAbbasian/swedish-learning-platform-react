import React, { useState } from 'react';

const Tooltip = ({ word, translation }) => {
    const [show, setShow] = useState(false);

    return (
        <span 
            className="tooltip"
            onMouseEnter={() => setShow(true)}
            onMouseLeave={() => setShow(false)}
        >
            {word}
            {show && <span className="tooltiptext">{translation}</span>}
        </span>
    );
};

export default Tooltip;
