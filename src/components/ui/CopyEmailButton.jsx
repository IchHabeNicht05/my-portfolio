import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const CopyEmailButton = ({ email = 'martin@domena.cz' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Kopírování selhalo:', err);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`copy-email-btn ${copied ? 'copied' : ''}`}
      aria-label="Zkopírovat e-mailovou adresu"
    >
      <span>{copied ? 'Zkopírováno!' : email}</span>
      {copied ? <Check size={15} /> : <Copy size={15} />}
    </button>
  );
};

export default CopyEmailButton;