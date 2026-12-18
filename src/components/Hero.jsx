import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => (
  <section id="hero" className="home-hero">
    <div className="home-hero-content">
      <div className="site-badge">Engineering for all</div>
      <h1><span>Enginuity</span> STEM Program</h1>
      <p>
        Enginuity is an engineering education program under Siblings Keeper, which has special consultative status with the UN Economic and Social Council (ECOSOC). We make and ship our own engineering kits, teach CAD and circuitry, and work with schools and UN member states to reach more students.
      </p>
      <Link to="/impact" className="home-hero-link">Our Impact</Link>
    </div>
  </section>
);

export default Hero;
