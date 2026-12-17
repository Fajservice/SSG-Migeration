"use client";

import { memo } from "react";

function BookingFields({ content, form, setForm, prefix }) {
  const fields = {
    name: { label: "Full name", placeholder: "e.g. John Doe", ...content.fields?.name },
    phone: { label: "Phone number (UAE)", placeholder: "e.g. +971 50 123 4567", ...content.fields?.phone },
    location: { label: "Property location / city", ...content.fields?.location },
    date: { label: "Preferred appointment date", ...content.fields?.date },
  };
  const update = (field) => (event) =>
    setForm((current) => ({
      ...current,
      [field]: event.target.value,
    }));

  return (
    <div className="service-landing__form-grid">
      <label htmlFor={`${prefix}-name`}>
        <span>{fields.name.label}</span>
        <input
          id={`${prefix}-name`}
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={update("name")}
          placeholder={fields.name.placeholder}
          required
        />
      </label>

      <label htmlFor={`${prefix}-phone`}>
        <span>{fields.phone.label}</span>
        <input
          id={`${prefix}-phone`}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={update("phone")}
          placeholder={fields.phone.placeholder}
          required
        />
      </label>

      <label htmlFor={`${prefix}-location`}>
        <span>{fields.location.label}</span>
        <select
          id={`${prefix}-location`}
          autoComplete="address-level2"
          value={form.location}
          onChange={update("location")}
        >
          {(Array.isArray(content?.locations)
            ? content.locations
            : Array.isArray(content?.areas)
            ? content.areas
            : ["Dubai", "Sharjah", "Abu Dhabi"]
          ).map((location) => (
            <option value={location} key={location}>
              {location}
            </option>
          ))}
        </select>
      </label>

      <label htmlFor={`${prefix}-date`}>
        <span>{fields.date.label}</span>
        <input
          id={`${prefix}-date`}
          type="date"
          value={form.date}
          onChange={update("date")}
          required
        />
      </label>
    </div>
  );
}

export default memo(BookingFields);
