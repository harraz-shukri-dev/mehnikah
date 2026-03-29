import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppCTA from "@/components/WhatsAppCTA";

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <section style={{ padding: "160px 0 100px", background: "var(--bg-primary)" }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "3rem", marginBottom: "40px" }}>Privacy Policy</h1>
          <div style={{ lineHeight: "1.8", color: "var(--text-secondary)" }}>
            <p>Your privacy is important to us. It is Mehnikah's policy to respect your privacy regarding any information we may collect from you across our website, and other sites we own and operate.</p>
            <br />
            <h3>1. Information we collect</h3>
            <p>We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We also let you know why we’re collecting it and how it will be used.</p>
            <br />
            <h3>2. Log data</h3>
            <p>When you visit our website, our servers may automatically log the standard data provided by your web browser. It may include your computer’s Internet Protocol (IP) address, your browser type and version, the pages you visit, the time and date of your visit, the time spent on each page, and other details.</p>
            <br />
            <h3>3. Use of information</h3>
            <p>We may use a combination of identifying and non-identifying information to understand who our visitors are, how they use our services, and how we may improve their experience of our website in the future.</p>
            <br />
            <h3>4. Data security</h3>
            <p>We only retain collected information for as long as necessary to provide you with your requested service. What data we store, we’ll protect within commercially acceptable means to prevent loss and theft, as well as unauthorized access, disclosure, copying, use or modification.</p>
          </div>
        </div>
      </section>
      <WhatsAppCTA />
      <Footer />
    </>
  );
}
