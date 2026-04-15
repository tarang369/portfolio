import { contactContent, socialLinks } from "../constants";

const SocialIcon = ({ kind }) => {
    switch (kind) {
        case "instagram":
            return (
                <svg aria-hidden="true" viewBox="0 0 24 24">
                    <rect x="4" y="4" width="16" height="16" rx="4" />
                    <circle cx="12" cy="12" r="3.5" />
                    <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
                </svg>
            );
        case "facebook":
            return (
                <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M14 8H16V4H13C10.7909 4 9 5.79086 9 8V11H6V15H9V20H13V15H16L17 11H13V8C13 7.44772 13.4477 7 14 7H16" />
                </svg>
            );
        case "x":
            return (
                <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 4L10.25 11.3571L5.4 20H8.2L11.5571 13.9857L15.8 20H20L14.5429 12.2429L19.1 4H16.3L13.2643 9.6L9.3 4H5Z" />
                </svg>
            );
        case "linkedin":
            return (
                <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M7.2 8.6C8.52548 8.6 9.6 7.52548 9.6 6.2C9.6 4.87452 8.52548 3.8 7.2 3.8C5.87452 3.8 4.8 4.87452 4.8 6.2C4.8 7.52548 5.87452 8.6 7.2 8.6Z" />
                    <path d="M5.3 10.5H9.1V20H5.3V10.5Z" />
                    <path d="M11.4 10.5H15V11.8H15.1C15.6 10.9 16.8 10.2 18.2 10.2C21.1 10.2 21.6 12.1 21.6 14.6V20H17.8V15.2C17.8 14 17.8 12.6 16.3 12.6C14.8 12.6 14.5 13.8 14.5 15.1V20H11.4V10.5Z" />
                </svg>
            );
        case "youtube":
            return (
                <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M21.8 8.2C21.6 7.4 21 6.8 20.2 6.6C18.8 6.2 12 6.2 12 6.2C12 6.2 5.2 6.2 3.8 6.6C3 6.8 2.4 7.4 2.2 8.2C1.8 9.7 1.8 12 1.8 12C1.8 12 1.8 14.3 2.2 15.8C2.4 16.6 3 17.2 3.8 17.4C5.2 17.8 12 17.8 12 17.8C12 17.8 18.8 17.8 20.2 17.4C21 17.2 21.6 16.6 21.8 15.8C22.2 14.3 22.2 12 22.2 12C22.2 12 22.2 9.7 21.8 8.2ZM10.2 15.1V8.9L15.8 12L10.2 15.1Z" />
                </svg>
            );
        default:
            return null;
    }
};

const Contact = () => {
    return (
        <section className="section-block section-block--contact" id="contact">
            <div className="shell-inner">
                <div className="contact-panel">
                    <p className="section-kicker section-kicker--center">
                        {contactContent.eyebrow}
                    </p>

                    <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
                        <label className="contact-field">
                            <span>{contactContent.fields.name.label}</span>
                            <input
                                name="name"
                                placeholder={contactContent.fields.name.placeholder}
                                type="text"
                            />
                        </label>

                        <label className="contact-field">
                            <span>{contactContent.fields.email.label}</span>
                            <input
                                name="email"
                                placeholder={contactContent.fields.email.placeholder}
                                type="email"
                            />
                        </label>

                        <label className="contact-field contact-field--message">
                            <span>{contactContent.fields.message.label}</span>
                            <textarea
                                name="message"
                                placeholder={contactContent.fields.message.placeholder}
                                rows="5"
                            />
                        </label>
                    </form>
                </div>

                <footer className="page-footer">
                    <p className="section-kicker section-kicker--center">
                        {contactContent.footerTitle}
                    </p>

                    <a className="page-footer__email" href={`mailto:${contactContent.email}`}>
                        {contactContent.email}
                    </a>

                    <div className="social-links" aria-label="Social media links">
                        {socialLinks.map((link) => (
                            <a
                                className="social-links__item"
                                href={link.href}
                                key={link.label}
                                rel="noreferrer"
                                target="_blank"
                            >
                                <span className="sr-only">{link.label}</span>
                                <SocialIcon kind={link.icon} />
                            </a>
                        ))}
                    </div>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
