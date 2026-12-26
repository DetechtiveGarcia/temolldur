import styles from "./ServicesSection.module.css";

export default function ServicesSection() {
  return (
    <section id="services" className={styles.servicesSection}>
      <p>Tjänster</p>
      <p>Lektioner & live.</p>
      <p>Endast i Stockholm</p>
      <div>
        <div>
          <p>Gitarrlektioner</p>
          <p>5000kr</p>
          <p>12 st x 60 min</p>
        </div>
        <div>
          <p>
            Perfekt för nybörjare och dig som vill ta nästa steg. Personlig
            undervisning anpassad efter din nivå. Jag lär ut teknik, rytm,
            fingersättning, plock och improvisation. Lär dig spela gitarr på ett
            roligt sätt med hjälp av skalor, teknikövningar, ackord, fingerplock
            och kompförslag till dina favoritlåtar.
          </p>
          <div>
            <p>Online eller hos mig i Nacka</p>
            <p>Online eller hos mig i Nacka</p>
            <p>Online eller hos mig i Nacka</p>
          </div>
        </div>
        <button>Boka lektioner</button>
        <div>
          <p>Liveframträdanden</p>
          <p>5000kr</p>
          <p>3 timmar live</p>
        </div>
        <div>
          <p>
            Covers och egna låtar med massa gitarrsolon emellanåt — perfekt för
            barer, restauranger, privatfester, AW, festivaler och företagsevent.
            Repertoar med klassiker från Creedence Clearwater Revival, Elvis
            Presley, Ben E. King, Tommy Nilsson, Nanne Grönvall, Ed Sheeran,
            Patrik Isaksson, Red Hot Chili Peppers, Evert Taube, Carl Michael
            Bellman, Cornelis Vreeswijk, Lill Lindfors, Björn Skifs, Lasse
            Berghagen m.fl. Blandat med egna låtar för en mer personlig och unik
            upplevelse.
          </p>
          <div>
            <p>Professionellt ljud & bra energi</p>
            <p>Högtalare och mikrofon ingår</p>
            <p>Resekostnader ingår i priset</p>
          </div>
        </div>
        <button>Boka Live</button>
      </div>
    </section>
  );
}
