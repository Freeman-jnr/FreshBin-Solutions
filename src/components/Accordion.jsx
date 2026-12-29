import { useState } from 'react';

export default function Accordion({ id, items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="accordion" id={id}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${id}-panel-${idx}`;
        const headerId = `${id}-header-${idx}`;
        return (
          <div className="accordion-item" key={item.question}>
            <h2 className="accordion-header" id={headerId}>
              <button
                className={`accordion-button${isOpen ? '' : ' collapsed'}`}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex((prev) => (prev === idx ? -1 : idx))}
              >
                {item.question}
              </button>
            </h2>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              className={`accordion-collapse collapse${isOpen ? ' show' : ''}`}
              style={{ display: isOpen ? 'block' : 'none' }}
            >
              <div className="accordion-body">{item.answer}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
