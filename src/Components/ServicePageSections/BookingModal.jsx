"use client";
import { usePageHeadingFormatter } from "./PageHeadingContext";


import { memo } from "react";
import BookingForm from "./BookingForm";

function BookingModal({
  content,
  open,
  onClose,
  selectedItem,
  bookingState,
}) {
  const toTitleCase = usePageHeadingFormatter();
  if (!open) return null;

  return (
    <div
      className="service-landing__modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="service-landing__modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="page-booking-modal-title"
      >
        <button
          type="button"
          className="service-landing__modal-close"
          onClick={onClose}
          aria-label={content.modal?.closeLabel || "Close booking form"}
        >
          {"\u00D7"}
        </button>
        {content.modal?.eyebrow && (
          <span className="service-landing__modal-eyebrow">
            {content.modal.eyebrow}
          </span>
        )}
        <h2 id="page-booking-modal-title">
          {toTitleCase(selectedItem || content.defaultService)}
        </h2>
        <p>{content.modal?.description || content.description}</p>
        <BookingForm
          content={content}
          {...bookingState}
          submitLabel={content.modal?.submitLabel || content.submitLabel}
          prefix="modal-booking"
        />
      </section>
    </div>
  );
}

export default memo(BookingModal);
