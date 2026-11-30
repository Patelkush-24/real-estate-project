import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import InstagramLink from "./InstagramLink";
import { CONTACT } from "../contact";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-in">
        <div>
          <strong>Hearth &amp; Hall</strong>
          <p>Verified listings, honest pricing and a reply to every enquiry within a working day.</p>
          <InstagramLink variant="pill" />
        </div>
        <ul>
          <li><FiMail /> {CONTACT.email}</li>
          <li><FiPhone /> {CONTACT.phone}</li>
          <li><FiMapPin /> {CONTACT.address}</li>
        </ul>
      </div>
      <small>© {new Date().getFullYear()} Hearth &amp; Hall. Demo project.</small>
    </footer>
  );
}
