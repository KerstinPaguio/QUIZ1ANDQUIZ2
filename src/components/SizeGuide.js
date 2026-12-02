import { useEffect } from 'react';

function SizeGuide({ sizes, onClose }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="size-guide-overlay">
      <button
        aria-label="Close size guide"
        className="size-guide-backdrop"
        onClick={onClose}
        type="button"
      />
      <section
        aria-labelledby="size-guide-title"
        aria-modal="true"
        className="size-guide-dialog"
        role="dialog"
      >
        <button
          aria-label="Close size guide"
          className="size-guide-close"
          onClick={onClose}
          type="button"
        >
          ×
        </button>
        <p className="eyebrow">Fit notes</p>
        <h2 id="size-guide-title">Size guide</h2>
        <p className="size-guide-intro">Available sizes for this piece</p>
        <ul className="size-guide-sizes">
          {sizes.map((size) => (
            <li key={size}>{size}</li>
          ))}
        </ul>
        <p className="size-guide-note">
          Fit can vary by style. Check the product listing for detailed
          measurements, and choose the size that best matches how you like your
          clothes to fit.
        </p>
      </section>
    </div>
  );
}

export default SizeGuide;
