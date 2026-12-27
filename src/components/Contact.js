import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_ADDRESS,
} from "../utils/constants";

const Contact = () => {
  return (
    <div className="contact-container">
      <h1 className="contact-heading">Contact Us 📞</h1>

      <p className="contact-text">
        We&apos;d love to hear from you! Whether you have a question, feedback,
        or need support, feel free to reach out to us.
      </p>

      <div className="contact-box">
        <p>Email: {CONTACT_EMAIL || "Configure CONTACT_EMAIL in .env"}</p>
        <p>Phone: {CONTACT_PHONE || "Configure CONTACT_PHONE in .env"}</p>
        <p>Address: {CONTACT_ADDRESS || "Configure CONTACT_ADDRESS in .env"}</p>
      </div>
    </div>
  );
};

export default Contact;