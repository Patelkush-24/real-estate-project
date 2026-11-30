import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import Logo from "./Logo";
import InstagramLink from "./InstagramLink";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-in">
        <div>
          <Logo size={42} />
          <p>Verified listings, honest pricing and a reply to every enquiry within a working day.</p>
          <InstagramLink variant="pill" />
        </div>
        <ul>
          <li><FiMail /> hello@hearthandhall.example</li>
          <li><FiPhone /> +91 98765 43210</li>
          <li><FiMapPin /> 12 Station Road, India</li>
        </ul>
      </div>
      <small>© {new Date().getFullYear()} Hearth &amp; Hall. Demo project.</small>
    </footer>
  );
}
