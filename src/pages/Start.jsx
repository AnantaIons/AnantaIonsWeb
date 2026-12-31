import Layout from '../components/Layout.jsx';
import Icon from '../components/Icon.jsx';
import EnquiryWizard from '../components/EnquiryWizard.jsx';
import { Section, PageHero } from '../components/Ui.jsx';
import { contact } from '../content/site.js';
import { owner } from '../content/owner.js';
import Where from '../components/Where.jsx';

export default function Start() {
  const tel = contact.phone.value.replace(/\s/g, '');
  return (
    <Layout current="/start/">
      <PageHero
        title="What do you need?"
        lede="Five short questions. Or skip them and send us a message, in Hindi or English."
      />

      <Section tight labelledBy="form-title">
        <div className="contact-grid">
          <EnquiryWizard />

          <aside className="aside" id="contact" aria-labelledby="direct-title">
            <h2 className="h-2" id="direct-title">Or reach us directly</h2>
            <ul className="contact-list">
              <li><Icon name="phone" size={20} /><a href={`tel:${tel}`}>{contact.phone.value}</a></li>
              <li>
                <Icon name="whatsapp" size={20} />
                <a href={`https://wa.me/${contact.whatsapp.value}`} rel="noopener noreferrer" target="_blank">
                  WhatsApp {contact.phone.value}<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <Icon name="camera" size={20} />
                <a href={contact.instagram.value} rel="noopener noreferrer" target="_blank">Instagram {contact.instagram.handle}<span className="visually-hidden"> (opens in a new tab)</span></a>
              </li>
              <li><Icon name="mail" size={20} /><a href={`mailto:${contact.email.value}`}>{contact.email.value}</a></li>
              <li><Icon name="pin" size={20} />{owner.address || owner.city || owner.gst ? <Where /> : <span>{contact.location.value}</span>}</li>
            </ul>
            <h3 className="h-3">What happens next</h3>
            <ol className="checks" style={{ marginTop: '12px' }}>
              <li>An engineer reads it. There is no call centre and no bot.</li>
              <li>We ask what we do not understand, and suggest a way to do it.</li>
              <li>You get the price in writing, or an honest no.</li>
            </ol>
          </aside>
        </div>
      </Section>
    </Layout>
  );
}
