import '../styles/contact.css';
function Contact() {
  return (
    <section className="page contact-page">
<article className="contact">

<form class="contact-form" action="https://formspree.io/f/xnpdezlp" method="POST">
  <h2> Let's talk</h2>  
  <p>Please connect via<br/>
  akacyman@proton.me | <a href="https://www.linkedin.com/in/mealings/" target="_blank" rel="noreferrer">LinkedIn</a> or
  </p>

  <label for="name">Your name</label>
  <input id="name" type="text" name="name" required></input>

  <label for="email">Email address</label>
  <input id="email" type="email" name="email" required></input>

  <label for="subject">Subject</label>
  <input id="subject" type="text" name="subject" required></input>

  <label for="message">Message</label>
  <textarea id="message" name="message" rows="5" required></textarea>

  <button type="submit">Send message</button>
</form>
  </article>
    </section>

  );
}

export default Contact;