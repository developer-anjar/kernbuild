import { ContactForm } from '../../contact/components/Forms';
import { SITE_CONFIG } from '../../../shared/config/site';

export function ContactSection({ page = false }: { page?: boolean }) {
  return (
    <section className={`section section--muted contact-section${page ? ' contact-section--page' : ''}`} id={page ? undefined : 'contact'}>
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">Have a project in mind?</p>
          {page ? <h1>Let’s make something useful.</h1> : <h2>Let’s make something useful.</h2>}
          <p>
            Share a little about your project and we’ll get back to you using the email address you provide.
          </p>
          <div className="contact-note">
            <span aria-hidden="true">✦</span>
            <p>No pressure. Just a first conversation about your goals.</p>
          </div>
          <div className="contact-social">
            <p className="contact-social__label">You can also contact us through:</p>
            <div className="contact-social__links">
              <a
                className="contact-social__link contact-social__link--whatsapp"
                href={SITE_CONFIG.socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact KernBuild on WhatsApp"
              >
                <svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true">
                  <path fill="currentColor" d="M16.04 3C8.86 3 3.02 8.82 3.02 15.98c0 2.3.61 4.55 1.77 6.54L3 29l6.65-1.74a13.1 13.1 0 0 0 6.38 1.63h.01c7.18 0 13.02-5.82 13.02-12.98A12.9 12.9 0 0 0 25.24 6.7 12.96 12.96 0 0 0 16.04 3Zm0 23.68h-.01c-1.97 0-3.9-.53-5.58-1.54l-.4-.24-3.95 1.03 1.05-3.83-.26-.42a10.77 10.77 0 0 1-1.66-5.7c0-5.95 4.85-10.79 10.82-10.79 2.89 0 5.61 1.12 7.65 3.16a10.7 10.7 0 0 1 3.17 7.63c0 5.95-4.86 10.7-10.83 10.7Zm5.94-8.06c-.33-.16-1.95-.96-2.25-1.07-.3-.11-.52-.16-.74.16-.22.33-.85 1.07-1.04 1.29-.19.22-.38.25-.71.08-.33-.16-1.4-.51-2.67-1.63-.99-.88-1.66-1.97-1.85-2.3-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.77-1.01-2.43-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.12-1.14 2.73s1.17 3.17 1.33 3.39c.16.22 2.3 3.51 5.57 4.92.78.33 1.39.53 1.86.68.78.25 1.49.22 2.05.13.63-.09 1.95-.8 2.22-1.58.27-.77.27-1.43.19-1.57-.08-.14-.3-.22-.63-.38Z" />
                </svg>
                <span>WhatsApp</span>
              </a>
              <a
                className="contact-social__link contact-social__link--instagram"
                href={SITE_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact KernBuild on Instagram"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
