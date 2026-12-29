"use client";

import { FaWhatsapp } from "react-icons/fa";
import { EMAIL, WHATSAPP_URL } from "../links";

const topics = ["Web app", "Mobile app", "UX/UI design", "Full-time role"];

export default function ContactForm() {
  // No backend: opens the visitor's own email app or WhatsApp with the message ready to send.
  const send = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const topic = data.get("topic");
    const name = data.get("name").trim();
    const message = data.get("message").trim();

    if (event.nativeEvent.submitter?.value === "whatsapp") {
      const text = `Hi Mirshad, I'm ${name}.\nTopic: ${topic}\n\n${message}`;
      window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    } else {
      const subject = encodeURIComponent(`${topic}: message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}`);
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    }
  };

  return (
    <form className="contact-form" onSubmit={send}>
      <fieldset>
        <legend>What do you need?</legend>
        <div className="chips">
          {topics.map((topic, i) => (
            <label key={topic}>
              <input type="radio" name="topic" value={topic} defaultChecked={i === 0} />
              <span>{topic}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label htmlFor="contact-name">
        Your name
        <input id="contact-name" name="name" autoComplete="name" required pattern=".*\S.*" />
      </label>
      <label htmlFor="contact-message" className="contact-message">
        Your message
        <textarea id="contact-message" name="message" rows={5} required />
      </label>
      <div className="contact-send">
        <button type="submit" className="btn" value="email">Write email</button>
        <button type="submit" className="btn btn-dark" value="whatsapp">
          <FaWhatsapp aria-hidden="true" /> Send on WhatsApp
        </button>
      </div>
      <p>Opens your email app or WhatsApp with the message filled in.</p>
    </form>
  );
}
