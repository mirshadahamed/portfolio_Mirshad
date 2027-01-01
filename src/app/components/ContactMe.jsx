import ContactForm from "./ContactForm";
import CopyButton from "./CopyButton";
import { EMAIL, LINKEDIN_URL, PHONE, PHONE_URL } from "../links";

const [emailUser, emailDomain] = EMAIL.split("@");

export default function ContactMe() {
  return (
    <section id="contact" className="contact">
      <div className="contact-info">
        <h2>Let&apos;s work together</h2>
        <p className="lead">
          I&apos;m open to new projects, freelance and full-time roles. Write to
          me and I&apos;ll get back to you within 24 hours.
        </p>
        <dl>
          <div>
            <dt>Email</dt>
            <dd><a href={`mailto:${EMAIL}`}>{emailUser}<wbr />@{emailDomain}</a></dd>
            <CopyButton text={EMAIL} label="Copy" />
          </div>
          <div>
            <dt>Phone</dt>
            <dd><a href={PHONE_URL}>{PHONE}</a></dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">mirshad-ahamed</a>
            </dd>
          </div>
        </dl>
      </div>
      <ContactForm />
    </section>
  );
}
