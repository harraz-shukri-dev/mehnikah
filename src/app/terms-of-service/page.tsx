import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppCTA from "@/components/WhatsAppCTA";

export default function TermsOfService() {
  return (
    <>
      <Navbar />
      <section style={{ padding: "160px 0 100px", background: "var(--bg-primary)" }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "3rem", marginBottom: "40px" }}>Terms of Service</h1>
          <div style={{ lineHeight: "1.8", color: "var(--text-secondary)" }}>
            <p>Welcome to Mehnikah. By accessing this website, we assume you accept these terms and conditions in full. Do not continue to use Mehnikah's website if you do not accept all of the terms and conditions stated on this page.</p>
            <br />
            <h3>1. The use of this website is subject to the following terms of use:</h3>
            <p>The content of the pages of this website is for your general information and use only. It is subject to change without notice.</p>
            <br />
            <h3>2. Copyright and Intellectual Property</h3>
            <p>All content on this website, including but not limited to images, logos, text, and designs, is the property of Mehnikah or its content creators and is protected by copyright laws. Unauthorized use of these materials is strictly prohibited.</p>
            <br />
            <h3>3. Service Booking</h3>
            <p>Submission of an inquiry form does not constitute a booking. Bookings are only confirmed once a formal agreement is signed and the deposit is paid.</p>
            <br />
            <h3>4. Limitation of Liability</h3>
            <p>Your use of any information or materials on this website is entirely at your own risk, for which we shall not be liable. It shall be your own responsibility to ensure that any products, services or information available through this website meet your specific requirements.</p>
          </div>
        </div>
      </section>
      <WhatsAppCTA />
      <Footer />
    </>
  );
}
