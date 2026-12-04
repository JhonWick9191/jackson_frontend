import { MapPin, Navigation } from 'lucide-react';
import './ContactLocationSection.css';

const GOOGLE_MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/dir//JACSON+ADVERTISEMENT+LLC,+105380275,+flat+No:+4,+Floor+No:+G+-+Ajman+Industrial+1+-+Ajman+-+United+Arab+Emirates/@25.4033605,55.5259493,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3ef5f7318f867185:0xf21bc111e11e3b83!2m2!1d55.4948869!2d25.386523?hl=en-US&entry=ttu&g_ep=EgoyMDI2MTIwMS4wIKXMDSoASAFQAw%3D%3D';

const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=25.386523,55.4948869&z=16&output=embed';

/**
 * Business location and embedded Google Map section for the Contact Us page.
 */
export default function ContactLocationSection() {
  return (
    <section
      className="contact-location-section"
      aria-labelledby="contact-location-heading"
    >
  
      

          <div className="contact-location-map-frame">
            <iframe
              title="JACKSON ADVERTISEMENT LLC - Ajman Industrial 1 Location Map"
              src={GOOGLE_MAPS_EMBED_URL}
              className="contact-location-map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
       
    </section>
  );
}
