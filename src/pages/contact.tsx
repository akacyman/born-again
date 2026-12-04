import '../styles/contact.css';
function Contact() {
  return (
    <section className="page contact-page">
<article className="contact">

<form className="contact-form" action="https://formspree.io/f/xnpdezlp" method="POST">
  <h2> Let's talk</h2>  
  <p>Please connect via<br/>
  Phone number provided on request<br/>
  akacyman@proton.me | <a href="https://www.linkedin.com/in/mealings/" target="_blank" rel="noreferrer">LinkedIn</a> or
  </p>

  <label htmlFor="name">Your name</label>
  <input id="name" type="text" name="name" required></input>

  <label htmlFor="email">Email address</label>
  <input id="email" type="email" name="email" required></input>

  <label htmlFor="subject">Subject</label>
  <input id="subject" type="text" name="subject" required></input>

  <label htmlFor="message">Message</label>
  <textarea id="message" name="message" rows={5} required></textarea>

  <button type="submit">Send message</button>
</form>
  </article>
    </section>

  );
}

export default Contact;