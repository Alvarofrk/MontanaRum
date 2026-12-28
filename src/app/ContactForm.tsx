"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "../contact-config";

const whatsappNumber = WHATSAPP_NUMBER.replace(/\D/g, "");

const interests = [
  "Distribución",
  "Bares & Restaurantes",
  "Eventos Privados",
  "Colaboraciones",
  "Prensa & Media",
  "Otro",
];

function buildMessage(data: FormData) {
  const field = (name: string) => String(data.get(name) ?? "").trim();
  const lines = [
    ["Nombre", field("nombre")],
    ["Email", field("email")],
    ["Teléfono", field("telefono")],
    ["Interés", field("interes")],
    ["Mensaje", field("mensaje")],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);

  return ["Hola, les escribo desde la web de Ron Montana.", "", ...lines].join("\n");
}

export function ContactForm() {
  const [contactUrl, setContactUrl] = useState("");

  // El navegador valida los campos antes de llamar a esta función
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = encodeURIComponent(buildMessage(new FormData(event.currentTarget)));

    if (!whatsappNumber) {
      const subject = encodeURIComponent("Consulta desde la web");
      setContactUrl(`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${text}`);
      return;
    }

    const url = `https://wa.me/${whatsappNumber}?text=${text}`;
    setContactUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form className="cta-form" onSubmit={handleSubmit} onChange={() => setContactUrl("")}>
      <label>
        Nombre completo
        <input
          type="text"
          name="nombre"
          placeholder="Tu nombre"
          autoComplete="name"
          pattern=".*\S.*"
          title="Escribe tu nombre"
          required
        />
      </label>
      <label>
        Email
        <input type="email" name="email" placeholder="tu@email.com" autoComplete="email" required />
      </label>
      <label>
        Teléfono
        <input type="tel" name="telefono" placeholder="+51 999 999 999" autoComplete="tel" />
      </label>
      <label>
        Interés
        <select name="interes" aria-label="Interés">
          <option value="">¿Qué te interesa?</option>
          {interests.map((interest) => (
            <option key={interest} value={interest}>
              {interest}
            </option>
          ))}
        </select>
      </label>
      <label>
        Mensaje
        <textarea
          name="mensaje"
          rows={5}
          placeholder="Cuéntanos sobre tu proyecto, evento o consulta..."
        />
      </label>
      <button className="btn btn--primary" type="submit">
        {whatsappNumber ? "Continuar en WhatsApp" : "Enviar mensaje"}
      </button>
      <div className="cta-form__status" role="status">
        {contactUrl &&
          (whatsappNumber ? (
            <p>
              <strong>Falta un paso:</strong> pulsa enviar en WhatsApp para que recibamos tu
              mensaje. ¿No se abrió?{" "}
              <a href={contactUrl} target="_blank" rel="noopener noreferrer">
                Abrir WhatsApp
              </a>
            </p>
          ) : (
            <p>
              <strong>Tu mensaje aún no se ha enviado.</strong> Escríbenos a{" "}
              <a href={contactUrl}>{CONTACT_EMAIL}</a>. Al pulsar el correo, se abrirá con tu
              mensaje ya escrito.
            </p>
          ))}
      </div>
    </form>
  );
}
