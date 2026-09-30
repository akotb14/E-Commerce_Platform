import React, { useEffect } from 'react';

const MasterCardButton = () => {
  useEffect(() => {
    // Dynamically load the Mastercard SDK script
    const script = document.createElement('script');
    script.src = 'https://src.mastercard.com/srci/integration/components/src-ui-kit/src-ui-kit.esm.js';
    script.type = 'module';
    document.body.appendChild(script);

    // Cleanup the script when the component is unmounted
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div>
      <link
        rel="stylesheet"
        href="https://src.mastercard.com/srci/integration/components/src-ui-kit/src-ui-kit.css"
      />
      {/* Mastercard SRC button */}
      <style>
        {`
          src-button {
            --background-color: #0044cc;
            --font-size: 18px;
            --border: none; /* Disable border */
            --border-width: 0px; /* Ensure no border */
            --border-color: transparent; /* Transparent border if needed */
            width: 100%;
            padding: 10px;
          }
        `}
      </style>
      <src-button theme="light" card-brands="mastercard,visa"></src-button>
    </div>
  );
};

export default MasterCardButton;
