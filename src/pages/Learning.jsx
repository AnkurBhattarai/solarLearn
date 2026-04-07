import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/learning.css";

function Learning() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("solar");

  /* ---------- CHECK LOGIN ---------- */
  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn");
    if (loggedIn !== "true") {
      alert("Please login first to access courses.");
      navigate("/login");
      return;
    }
    const user = localStorage.getItem("currentUser");
    if (!user) {
      alert("Session expired. Please login again.");
      navigate("/login");
    }
  }, [navigate]);

  return (
    <main className="page-wrapper">
      <div className="course-box">

        <h2>Choose a Learning Topic</h2>

        <div className="course-options">
          <div
            className={`option-box${activeTab === "solar" ? " active" : ""}`}
            onClick={() => setActiveTab("solar")}
          >
            🌞 Solar System
          </div>
          <div
            className={`option-box${activeTab === "eclipse" ? " active" : ""}`}
            onClick={() => setActiveTab("eclipse")}
          >
            🌘 Eclipse
          </div>
        </div>

        <div className="assessment-btn-container">
          <button
            className="assessment-btn"
            onClick={() => navigate("/assessment")}
          >
            📝 Take Assessment
          </button>
        </div>

        {/* ================= SOLAR SYSTEM CONTENT ================= */}
        {activeTab === "solar" && (
          <section className="content-section">

            <h3 className="separateh3">🌞 Solar System Overview</h3>
            <p className="intro-text">
              The Solar System consists of the Sun and all celestial bodies that revolve
              around it due to gravitational force. It includes planets, moons, dwarf
              planets, asteroids, comets, and meteoroids.
            </p>

            {/* SUN */}
            <div className="info-block">
              <div className="info-text">
                <h4>The Sun</h4>
                <p>
                  The Sun is a massive star composed mainly of hydrogen and helium.
                  It produces energy through nuclear fusion and controls the motion
                  of all planets.
                </p>
                <p><b>Average distance to Earth:</b> 149.6 million km</p>
              </div>
              <div className="info-image">
                <img src="/sun.png" alt="Sun" />
              </div>
            </div>

            {/* INNER PLANETS */}
            <h4 className="separateh4">🪐 Inner (Terrestrial) Planets</h4>
            <p>
              Inner planets are rocky planets located close to the Sun. They have solid
              surfaces, high densities, and fewer moons.
            </p>

            {/* MERCURY */}
            <div className="info-block">
              <div className="info-text">
                <h5>Mercury</h5>
                <p>
                  Mercury is the closest planet to the Sun, located at an average distance
                  of <b>57.9 million km</b>. It is the smallest planet and has no atmosphere
                  to trap heat, resulting in extreme temperature variations.
                </p>
                <p><b>Number of moons:</b> 0</p>
              </div>
              <div className="info-image">
                <img src="/mercury.png" alt="Mercury" />
              </div>
            </div>

            {/* VENUS */}
            <div className="info-block">
              <div className="info-text">
                <h5>Venus</h5>
                <p>
                  Venus is the second planet from the Sun, about <b>108.2 million km</b> away.
                  It has a thick carbon dioxide atmosphere that traps heat, making it the
                  hottest planet in the Solar System.
                </p>
                <p><b>Number of moons:</b> 0</p>
              </div>
              <div className="info-image">
                <img src="/venus.png" alt="Venus" />
              </div>
            </div>

            {/* EARTH */}
            <div className="info-block">
              <div className="info-text">
                <h5>Earth</h5>
                <p>
                  Earth is the third planet from the Sun, located about <b>149.6 million km</b> away.
                  It is the only known planet that supports life due to the presence of water,
                  atmosphere, and suitable temperature.
                </p>
                <p><b>Number of moons:</b> 1 (The Moon)</p>
              </div>
              <div className="info-image">
                <img src="/earth.png" alt="Earth" />
              </div>
            </div>

            {/* MARS */}
            <div className="info-block">
              <div className="info-text">
                <h5>Mars</h5>
                <p>
                  Mars is the fourth planet from the Sun, approximately <b>227.9 million km</b> away.
                  It is known as the Red Planet due to iron oxide on its surface. Mars has the
                  largest volcano in the Solar System.
                </p>
                <p><b>Number of moons:</b> 2 (Phobos and Deimos)</p>
              </div>
              <div className="info-image">
                <img src="/mars.png" alt="Mars" />
              </div>
            </div>

            {/* OUTER PLANETS */}
            <h4 className="separateh4">🌌 Outer (Giant) Planets</h4>
            <p>
              Outer planets are massive gas and ice giants located far from the Sun.
              They have thick atmospheres, ring systems, and many moons.
            </p>

            {/* JUPITER */}
            <div className="info-block">
              <div className="info-text">
                <h5>Jupiter</h5>
                <p>
                  Jupiter is the largest planet in the Solar System and lies about <b>778.5 million km</b> from
                  the Sun. It is known for its Great Red Spot, a massive storm larger than Earth.
                </p>
                <p><b>Number of moons:</b> 95+ (including Ganymede)</p>
              </div>
              <div className="info-image">
                <img src="/jupiter.png" alt="Jupiter" />
              </div>
            </div>

            {/* SATURN */}
            <div className="info-block">
              <div className="info-text">
                <h5>Saturn</h5>
                <p>
                  Saturn is famous for its spectacular ring system and is located about <b>1.43 billion km</b> from
                  the Sun. Its rings are made of ice and rock.
                </p>
                <p><b>Number of moons:</b> 80+ (including Titan)</p>
              </div>
              <div className="info-image">
                <img src="/saturn.png" alt="Saturn" />
              </div>
            </div>

            {/* URANUS */}
            <div className="info-block">
              <div className="info-text">
                <h5>Uranus</h5>
                <p>
                  Uranus is an ice giant located about <b>2.87 billion km</b> from the Sun.
                  It rotates on its side, making it unique among planets.
                </p>
                <p><b>Number of moons:</b> 27</p>
              </div>
              <div className="info-image">
                <img src="/uranus.png" alt="Uranus" />
              </div>
            </div>

            {/* NEPTUNE */}
            <div className="info-block">
              <div className="info-text">
                <h5>Neptune</h5>
                <p>
                  Neptune is the farthest planet from the Sun at about <b>4.5 billion km</b>.
                  It is known for the strongest winds in the Solar System.
                </p>
                <p><b>Number of moons:</b> 14</p>
              </div>
              <div className="info-image">
                <img src="/neptune.png" alt="Neptune" />
              </div>
            </div>

            {/* SOLAR SYSTEM VIDEO 1 */}
            <div className="video-container">
              <iframe
                src="https://www.youtube.com/embed/libKVRa01L8"
                title="Solar System Video"
                allowFullScreen
              ></iframe>
            </div>

            {/* OTHER CELESTIAL OBJECTS */}
            <h4 className="after_video1">🔥 Other Celestial Objects</h4>
            <p>
              Dwarf planets, moons, asteroids, comets, and meteoroids are smaller
              objects that provide valuable information about the formation of
              the Solar System.
            </p>

            {/* DWARF PLANETS */}
            <div className="info-block">
              <div className="info-text">
                <h5>Dwarf Planets</h5>
                <p>
                  Dwarf planets orbit the Sun but do not clear their orbital path.
                  Pluto is the most famous dwarf planet and lies in the Kuiper Belt.
                </p>
                <p>Examples include Pluto, Eris, Haumea, Makemake, and Ceres.</p>
              </div>
              <div className="info-image">
                <img src="/pluto.png" alt="Solar Dwarf Objects" />
              </div>
            </div>

            {/* MOONS */}
            <div className="info-block">
              <div className="info-text">
                <h5>Moons</h5>
                <p>
                  Moons are natural satellites that orbit planets. They vary greatly in
                  size and composition. Earth's Moon influences tides and stabilizes
                  Earth's rotation.
                </p>
              </div>
              <div className="info-image">
                <img src="/moon.png" alt="Moon" />
              </div>
            </div>

            {/* ASTEROIDS */}
            <div className="info-block">
              <div className="info-text">
                <h5>Asteroids</h5>
                <p>
                  Asteroids are rocky objects mostly found in the asteroid belt between
                  Mars and Jupiter. They are remnants from the early Solar System.
                </p>
              </div>
              <div className="info-image">
                <img src="/asteroids.png" alt="Asteroids" />
              </div>
            </div>

            {/* COMETS */}
            <div className="info-block">
              <div className="info-text">
                <h5>Comets</h5>
                <p>
                  Comets are icy bodies with highly elliptical orbits. When they approach
                  the Sun, they form a glowing coma and tail.
                </p>
              </div>
              <div className="info-image">
                <img src="/comets.png" alt="Comets" />
              </div>
            </div>

            {/* METEOROIDS */}
            <div className="info-block">
              <div className="info-text">
                <h5>Meteoroids, Meteors &amp; Meteorites</h5>
                <p>
                  Meteoroids are small rocky fragments in space. When they burn in Earth's
                  atmosphere, they are called meteors. If they reach the ground, they
                  are known as meteorites.
                </p>
              </div>
              <div className="info-image">
                <img src="/meteor.png" alt="Meteor" />
              </div>
            </div>

            {/* SOLAR SYSTEM VIDEO 2 */}
            <div className="video-container">
              <iframe
                src="https://www.youtube.com/embed/8xvQt2NhK18"
                title="Solar System Video 2"
                allowFullScreen
              ></iframe>
            </div>

          </section>
        )}

        {/* ================= ECLIPSE CONTENT ================= */}
        {activeTab === "eclipse" && (
          <section className="content-section">

            <h3 className="separateh3">🌘 Eclipse Overview</h3>
            <p className="intro-text">
              An eclipse is a natural astronomical phenomenon that occurs when one celestial
              body moves into the shadow of another. Eclipses help us understand the movement
              and alignment of the Sun, Earth, and Moon.
            </p>

            {/* ECLIPSE OVERVIEW */}
            <div className="eclipse-info-block">
              <div className="eclipse-info-text">
                <h4>What is an Eclipse?</h4>
                <p>
                  An eclipse occurs when the Sun, Earth, and Moon align in a straight line.
                  Depending on the position of these celestial bodies, either a solar
                  eclipse or a lunar eclipse can occur.
                </p>
              </div>
              <div className="eclipse-info-image">
                <img src="/eclipse-overview.png" alt="Eclipse Overview" />
              </div>
            </div>

            {/* SOLAR ECLIPSE */}
            <h4 className="separateh4">🌞 Solar Eclipse</h4>
            <p>
              A solar eclipse occurs when the Moon comes between the Sun and the Earth,
              blocking sunlight either partially or completely.
            </p>

            {/* TOTAL SOLAR ECLIPSE */}
            <div className="eclipse-info-block">
              <div className="eclipse-info-text">
                <h5>Total Solar Eclipse</h5>
                <p>
                  In a total solar eclipse, the Moon completely covers the Sun, causing
                  temporary darkness during the daytime. This occurs when the Moon is
                  closest to the Earth.
                </p>
              </div>
              <div className="eclipse-info-image">
                <img src="/total-solar-eclipse.png" alt="Total Solar Eclipse" />
              </div>
            </div>

            {/* PARTIAL SOLAR ECLIPSE */}
            <div className="eclipse-info-block">
              <div className="eclipse-info-text">
                <h5>Partial Solar Eclipse</h5>
                <p>
                  A partial solar eclipse occurs when only a portion of the Sun is covered
                  by the Moon. It is visible from regions where the alignment is not perfect.
                </p>
              </div>
              <div className="eclipse-info-image">
                <img src="/partial-solar-eclipse.png" alt="Partial Solar Eclipse" />
              </div>
            </div>

            {/* ANNULAR SOLAR ECLIPSE */}
            <div className="eclipse-info-block">
              <div className="eclipse-info-text">
                <h5>Annular Solar Eclipse</h5>
                <p>
                  An annular solar eclipse occurs when the Moon is farther from the Earth
                  and appears smaller than the Sun, creating a bright ring known as the
                  "Ring of Fire."
                </p>
              </div>
              <div className="eclipse-info-image">
                <img src="/annular-solar-eclipse.png" alt="Annular Solar Eclipse" />
              </div>
            </div>

            {/* LUNAR ECLIPSE */}
            <h4 className="separateh4">🌕 Lunar Eclipse</h4>
            <p>
              A lunar eclipse occurs when the Earth comes between the Sun and the Moon,
              casting its shadow on the Moon.
            </p>

            {/* TOTAL LUNAR ECLIPSE */}
            <div className="eclipse-info-block">
              <div className="eclipse-info-text">
                <h5>Total Lunar Eclipse</h5>
                <p>
                  In a total lunar eclipse, the Moon passes completely through Earth's
                  shadow. The Moon often appears reddish, known as a "Blood Moon."
                </p>
              </div>
              <div className="eclipse-info-image">
                <img src="/total-lunar-eclipse.png" alt="Total Lunar Eclipse" />
              </div>
            </div>

            {/* PARTIAL LUNAR ECLIPSE */}
            <div className="eclipse-info-block">
              <div className="eclipse-info-text">
                <h5>Partial Lunar Eclipse</h5>
                <p>
                  A partial lunar eclipse occurs when only a portion of the Moon enters
                  Earth's shadow, making part of the Moon appear dark.
                </p>
              </div>
              <div className="eclipse-info-image">
                <img src="/partial-lunar-eclipse.png" alt="Partial Lunar Eclipse" />
              </div>
            </div>

            {/* PENUMBRAL LUNAR ECLIPSE */}
            <div className="eclipse-info-block">
              <div className="eclipse-info-text">
                <h5>Penumbral Lunar Eclipse</h5>
                <p>
                  In a penumbral lunar eclipse, the Moon passes through the lighter outer
                  shadow of the Earth, causing a subtle shading on the Moon's surface.
                </p>
              </div>
              <div className="eclipse-info-image">
                <img src="/penumbral-lunar-eclipse.png" alt="Penumbral Lunar Eclipse" />
              </div>
            </div>

            {/* PRECAUTIONS */}
            <h4 className="separateh4">⚠️ Precautions while watching an Eclipse</h4>
            <p>
              To safely watch an eclipse, use certified ISO 12312-2 eclipse glasses or pinhole projectors, never
              look directly at the sun without proper filters, and avoid using regular sunglasses or unfiltered
              cameras/telescopes, which can cause permanent eye damage; also, protect your skin from the sun and
              exercise caution while driving, pulling off the road in a safe spot to view.
            </p>

            {/* EYE SAFETY */}
            <div className="eclipse-info-block">
              <div className="eclipse-info-text">
                <h5>Eye Safety (Most Important)</h5>
                <ul>
                  <li><b>Use Certified Glasses:</b> Only use eclipse glasses or handheld solar viewers that meet the ISO 12312-2 safety standard.</li>
                  <li><b>Inspect Filters:</b> Before use, check for scratches, tears, or damage; discard if compromised.</li>
                  <li><b>Never look directly:</b> Do not look at the sun without proper eye protection, even during partial phases.</li>
                  <li><b>Totality Exception:</b> You can only look directly at the sun briefly during the few minutes of a total solar eclipse when the sun is 100% blocked (totality).</li>
                  <li><b>No Unfiltered Devices:</b> Do not use cameras, telescopes, binoculars, or phone cameras without a dedicated solar filter, as they concentrate sunlight and cause severe eye injury.</li>
                  <li><b>No DIY Filters:</b> Regular sunglasses, smoked glass, CDs, or DVDs are NOT safe.</li>
                  <li><b>Indirect Viewing:</b> A safe method is using a pinhole projector to cast the sun's image onto a surface.</li>
                </ul>
              </div>
            </div>

            {/* SKIN & GENERAL SAFETY */}
            <div className="eclipse-info-block">
              <div className="eclipse-info-text">
                <h5>Skin &amp; General Safety</h5>
                <ul>
                  <li><b>Sun Protection:</b> Wear sunscreen, a hat, and protective clothing, as you'll be in the sun for hours.</li>
                  <li><b>While Driving:</b> Keep headlights on, use your sun visor, don't wear eclipse glasses, and pull completely off the road in a safe area to view.</li>
                  <li><b>Supervise Children:</b> Ensure kids use safe viewing methods and glasses correctly.</li>
                </ul>
              </div>
            </div>

            {/* WHY CAUTION */}
            <h4 className="separateh4">❓ Why to be cautious while watching an Eclipse?</h4>
            <p>
              Watching a solar eclipse requires extreme caution because looking directly at the sun—even when it
              is partially covered—can cause permanent eye damage, including blindness. The danger arises because
              the sun's intense, focused light can burn the retina without causing immediate pain, leading to a
              condition known as "eclipse blindness" or solar retinopathy.
            </p>

            {/* HARMFUL EFFECTS */}
            <div className="eclipse-info-block">
              <div className="eclipse-info-text">
                <h5>Harmful Effects of Eclipses on Human Body</h5>
                <ul>
                  <li><b>Permanent Retina Damage (Solar Retinopathy):</b> The retina has no pain receptors, meaning you can damage your eyes without feeling any discomfort while it is happening. Symptoms like dark spots, distorted vision, or blurred vision may only appear hours or days after the event.</li>
                  <li><b>The Deception of Dimness:</b> During a partial eclipse, the surrounding environment becomes dimmer, causing your pupils to dilate (open wider). This dilation allows more harmful ultraviolet (UV) and infrared (IR) radiation to enter your eye, even though the sun appears less bright.</li>
                  <li><b>Insidious Damage:</b> Even a few seconds of looking at the sun without proper protection can cause lasting retinal damage, which is sometimes irreversible.</li>
                  <li><b>Safe vs. Unsafe Times:</b> You can only look directly at a total solar eclipse during the brief, exact moment of "totality" (when the moon fully covers the sun). During partial or annular phases, it is never safe to look directly at the sun.</li>
                  <li><b>Equipment Risks:</b> Looking through cameras, binoculars, or telescopes without a specialized, certified solar filter is extremely dangerous, as these devices concentrate solar rays, causing immediate and severe eye injury.</li>
                </ul>
              </div>
            </div>

            {/* ECLIPSE VIDEO */}
            <div className="video-container">
              <iframe
                src="https://www.youtube.com/embed/n7tnHPDH5d8"
                title="Eclipse Explained"
                allowFullScreen
              ></iframe>
            </div>

          </section>
        )}

      </div>
    </main>
  );
}

export default Learning;
