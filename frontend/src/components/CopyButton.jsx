import { useState } from "react";

const CopyButton = ({ text }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };
  return (
    <button onClick={handleCopy} className="btn-secondary">
      {copied ? "Copied!" : "Copy"}
    </button>
  );
};

export default CopyButton;
