import SEO from './SEO';
import './Club.css';
import govMeeting from '../../govmeeting.png';
import eyfun from '../../images/eyfun.png';
import hlpfun from '../../images/hlpfun.JPG';
import anvayspeakingun from '../../images/anvayspeakingun.JPG';
import iycImg from '../../iyc.png';

const unSpeechPrimarySrc = '/UNspeech-web.mp4';
const unSpeechFallbackSrc = 'https://media.githubusercontent.com/media/anvayajmera/enginuity/main/public/UNspeech.mp4';

const UnitedNations = () => (
  <div className="club-page un-initiative-page">
    <SEO
      title="Enginuity: United Nations"
      description="Our team works with the United Nations and member states on access to engineering education and technology."
      path="/united-nations"
      keywords={["enginuity", "united nations", "member states", "engineering education", "digital divide", "youth advocacy"]}
    />

    <div className="club-background">
      <div className="noise-overlay"></div>
      <div className="club-orbs">
        <>
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
          <div className="orb orb-4"></div>
        </>
      </div>
      <div className="club-grid-pattern"></div>
      <div className="club-floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
        <div className="shape shape-5"></div>
        <div className="shape shape-6"></div>
      </div>
    </div>

    <section id="hero" className="club-hero in-view active">
      <div className="container">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="site-badge">Youth advocacy</div>
            <h1 className="hero-title title-centered">
              <span className="hero-title-line">United Nations</span>
              <span className="hero-title-line impact-word gradient-text">Initiative</span>
            </h1>
            <p className="hero-lead">
              We work with UN representatives, NGOs and member states on access to engineering education and technology, and on getting more young people involved.
            </p>
            <div className="hero-actions">
              <a href="#un" className="btn primary">Our UN work</a>
              <a href="/contact" className="btn ghost">Contact us</a>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-photo-card">
              <div className="card-glare"></div>
              <img src={govMeeting} alt="Enginuity representatives meeting government officials" className="hero-photo-img" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="un" className="club-un-section in-view active">
      <div className="container">
        <div className="section-header">
          <div className="site-badge">UN forums</div>
          <h2 className="section-title">United Nations Initiative</h2>
          <p className="section-description">Members of our team have spoken and met with other delegates at UN events, including ECOSOC, HLPF, CSocD and STI.</p>
        </div>

        <div className="un-details">
          <div className="un-gallery-box">
            <div className="un-gallery-top">
              <div className="top-item un-top-left">
                <img src={anvayspeakingun} alt="Anvay speaking at UN" />
              </div>
              <div className="top-item un-top-middle">
                <video controls playsInline preload="metadata" className="top-video">
                  <source src={unSpeechPrimarySrc} type="video/mp4" />
                  <source src={unSpeechFallbackSrc} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="top-item un-top-right">
                <img src={iycImg} alt="International Youth Conference engagement" />
              </div>
            </div>

            <div className="gallery-portraits">
              <div className="gallery-portrait left">
                <img src={eyfun} alt="EY Fun program portrait" />
              </div>
              <div className="gallery-copy">
                <div className="gallery-copy-inner">
                  <h3 className="gallery-title">Our work at the UN</h3>
                  <p className="gallery-lead">Our team was invited to UN forums in New York to discuss engineering education, unequal access to technology and youth involvement in policymaking.<br />In 2025:</p>

                  <ul className="gallery-points" aria-hidden>
                    <li>We took part in a global assembly with the UN MGCY and over 6,000 participants.</li>
                    <li>Our youth delegates spoke about technology governance.</li>
                  </ul>

                  <div className="gallery-cta">
                    <a href="/contact" className="btn btn-purple-outline small">Contact us</a>
                    <a href="/impact" className="btn btn-purple-outline small">Our impact</a>
                  </div>
                </div>
              </div>
              <div className="gallery-portrait right">
                <img src={hlpfun} alt="HLP Fun program portrait" />
              </div>
            </div>
          </div>

          <div className="sdg-grid">
            <div className="sdg-card glass" aria-hidden>
              <div className="sdg-badge">
                <svg viewBox="0 0 64 64" aria-hidden>
                  <circle cx="32" cy="32" r="30" fill="#e53935" />
                  <text x="32" y="38" textAnchor="middle" fontSize="20" fill="#fff" fontWeight="700">4</text>
                </svg>
              </div>
              <h3>SDG 4: Quality Education</h3>
              <p>Our engineering kits let students practice CAD, circuitry and assembly while building their own projects.</p>
            </div>

            <div className="sdg-card glass" aria-hidden>
              <div className="sdg-badge">
                <svg viewBox="0 0 64 64" aria-hidden>
                  <circle cx="32" cy="32" r="30" fill="#8e44ad" />
                  <text x="32" y="38" textAnchor="middle" fontSize="20" fill="#fff" fontWeight="700">10</text>
                </svg>
              </div>
              <h3>SDG 10: Reduced Inequalities</h3>
              <p>We work with Siblings Keeper to deliver devices and engineering kits to schools with limited access to technology.</p>
            </div>

            <div className="sdg-card glass" aria-hidden>
              <div className="sdg-badge">
                <svg viewBox="0 0 64 64" aria-hidden>
                  <circle cx="32" cy="32" r="30" fill="#1e88e5" />
                  <text x="32" y="38" textAnchor="middle" fontSize="18" fill="#fff" fontWeight="700">17</text>
                </svg>
              </div>
              <h3>SDG 17: Partnerships</h3>
              <p>We work with member-state offices, schools, NGOs and UN youth groups to bring engineering education to more schools.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default UnitedNations;
