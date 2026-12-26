import styles from "./DiscographySection.module.css";

export default function DiscographySection() {
  return (
    <section id="discography" className={styles.discographySection}>
      <span>Diskografi</span>
      <h2>Ett decenium med sex strängar</h2>
      <p>
        3 Album med egen-komponerade låtar med hjälp av loopstation, mick och
        gitarr.
      </p>
      <div>
        <ul>
          <li>
            <div>
              <img src="" alt="" />
              <div>
                <div>
                  <h4>Rapalbum</h4>
                  <p>10 låtar</p>
                </div>
                <p>2024</p>
              </div>
            </div>
          </li>
          <li>
            <div>
              <img src="" alt="" />
              <div>
                <div>
                  <h4>Årstidsvisor</h4>
                  <p>8 låtar</p>
                </div>
                <p>2025</p>
              </div>
            </div>
          </li>
          <li>
            <div>
              <img src="" alt="" />
              <div>
                <div>
                  <h4>Kärleks-album</h4>
                  <p>8 låtar</p>
                </div>
                <p>2026</p>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
