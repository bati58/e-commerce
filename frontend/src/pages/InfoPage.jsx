import { useParams } from "react-router-dom";

const CONTENT = {
  privacy: {
    title: "Privacy Policy",
    content: (
      <>
        <h2>1. Information We Collect</h2>
        <p>We collect information to provide better services to our users. This includes basic information like your name, email address, and shipping details when you create an account or place an order. We also collect data about how you interact with our website to improve your shopping experience.</p>
        
        <h2>2. How We Use Information</h2>
        <p>The information we collect is used to process your orders, communicate with you about your account, and personalize your experience on ShopHub. We may also use this information for internal analytics and to send you promotional materials if you have opted in.</p>
        
        <h2>3. Information Sharing</h2>
        <p>We do not share your personal information with companies, organizations, or individuals outside of ShopHub except in the following cases: with your consent, for external processing by our trusted partners (like payment gateways and delivery services), or for legal reasons.</p>
        
        <h2>4. Data Security</h2>
        <p>We work hard to protect ShopHub and our users from unauthorized access, alteration, disclosure, or destruction of information we hold. We use encryption (SSL) to keep your data private while in transit.</p>
        
        <h2>5. Your Rights</h2>
        <p>You have the right to access, update, or delete your personal information at any time. You can manage your preferences from your account dashboard or contact our support team for assistance.</p>
      </>
    )
  },
  terms: {
    title: "Terms & Conditions",
    content: (
      <>
        <h2>1. Acceptance of Terms</h2>
        <p>By accessing and using ShopHub, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by these terms, please do not use our service.</p>
        
        <h2>2. User Accounts</h2>
        <p>To use certain features of our platform, you must register for an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete.</p>
        
        <h2>3. Product Pricing and Availability</h2>
        <p>All prices are subject to change without notice. We reserve the right to modify or discontinue any product at any time. We shall not be liable to you or to any third-party for any modification, price change, suspension or discontinuance of the service.</p>
        
        <h2>4. Shipping and Delivery</h2>
        <p>Delivery times are estimates and are not guaranteed. We are not responsible for any delays in shipping. Risk of loss and title for items purchased from ShopHub pass to you upon delivery of the items to the carrier.</p>
        
        <h2>5. Returns and Refunds</h2>
        <p>We offer a 30-day return policy for most items. Items must be returned in their original condition and packaging. Refunds will be issued to the original payment method within 3-7 business days of receiving the returned item.</p>
      </>
    )
  },
  cookies: {
    title: "Cookie Policy",
    content: (
      <>
        <h2>1. What Are Cookies?</h2>
        <p>Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work, or work more efficiently, as well as to provide information to the owners of the site.</p>
        
        <h2>2. How We Use Cookies</h2>
        <p>We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. Essential cookies are required for basic site functionality, such as keeping you logged in and remembering your cart contents.</p>
        
        <h2>3. Types of Cookies We Use</h2>
        <p><strong>Essential Cookies:</strong> Necessary for the website to function properly.<br/>
        <strong>Performance Cookies:</strong> Help us understand how visitors interact with our website by collecting and reporting information anonymously.<br/>
        <strong>Functionality Cookies:</strong> Allow the website to remember choices you make and provide enhanced, more personal features.<br/>
        <strong>Targeting Cookies:</strong> Used to deliver advertisements more relevant to you and your interests.</p>
        
        <h2>4. Managing Cookies</h2>
        <p>You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of this website may become inaccessible or not function properly.</p>
      </>
    )
  },
  about: {
    title: "About Us",
    content: (
      <>
        <h2>Our Story</h2>
        <p>Founded in 2024, ShopHub was created with a simple mission: to provide high-quality products at accessible prices. We started as a small local business in Adama, Ethiopia, and have grown into a platform serving thousands of customers.</p>
        
        <h2>Our Mission</h2>
        <p>We strive to offer our customers the lowest possible prices, the best available selection, and the utmost convenience. We believe that shopping should be easy, enjoyable, and accessible to everyone.</p>
        
        <h2>Our Values</h2>
        <ul>
          <li><strong>Customer First:</strong> We prioritize our customers' needs and satisfaction above all else.</li>
          <li><strong>Integrity:</strong> We conduct our business with honesty, transparency, and respect.</li>
          <li><strong>Innovation:</strong> We continuously seek new and better ways to serve our customers and improve our platform.</li>
          <li><strong>Quality:</strong> We are committed to offering only the best products from trusted brands and manufacturers.</li>
        </ul>
        
        <h2>Why Choose Us?</h2>
        <p>With a wide selection of premium products, secure payment options, fast shipping, and a dedicated 24/7 customer support team, ShopHub is your trusted partner for all your shopping needs.</p>
      </>
    )
  },
  contact: {
    title: "Contact Us",
    content: (
      <>
        <h2>Get In Touch</h2>
        <p>We're here to help! Whether you have a question about a product, need assistance with an order, or just want to share some feedback, our dedicated support team is ready to assist you.</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
          <div>
            <h3>Contact Information</h3>
            <p><strong>Email:</strong> batidev01@gmail.com</p>
            <p><strong>Phone:</strong> +251 989 977 058</p>
            <p><strong>Address:</strong> Adama, Oromia, Ethiopia</p>
            <p><strong>Business Hours:</strong> Monday - Saturday, 9:00 AM to 8:00 PM EAT</p>
          </div>
          
          <div>
            <h3>Send us a Message</h3>
            <p>For the fastest response, please include your order number if applicable.</p>
            <a href="mailto:batidev01@gmail.com" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem', textDecoration: 'none' }}>
              Email Support Team
            </a>
          </div>
        </div>
      </>
    )
  }
};

const InfoPage = () => {
  const { page } = useParams();
  const pageData = CONTENT[page] || {
    title: "Page Not Found",
    content: <p>The page you are looking for does not exist.</p>
  };

  return (
    <section className="container" style={{ paddingTop: '3rem', paddingBottom: '4rem', maxWidth: '800px' }}>
      <header style={{ marginBottom: '2.5rem', borderBottom: '1px solid #e5e7eb', paddingBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', margin: '0' }}>{pageData.title}</h1>
      </header>
      
      <div className="info-content" style={{ fontSize: '1.05rem', lineHeight: '1.8', color: '#334155' }}>
        {pageData.content}
      </div>
    </section>
  );
};

export default InfoPage;
