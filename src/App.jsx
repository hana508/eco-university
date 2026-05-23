import { Home, Leaf, BookOpen, Lightbulb } from "lucide-react"
import { useState } from "react"
import "./App.css"

export default function App() {
  const [page, setPage] = useState("home")

  return (
    <div className="app">

      <div className="bg"></div>

      {/* NAVBAR */}
      <header className="header">

  <div className="logo">
    Green ENSET
  </div>

  <nav className="nav">

  <button
    className={`link ${page === "home" ? "active" : ""}`}
    onClick={() => setPage("home")}
  >
    <Home size={18} />
    <span>Home</span>
  </button>

  <button
    className={`link ${page === "waste" ? "active" : ""}`}
    onClick={() => setPage("waste")}
  >
    <Leaf size={18} />
    <span>Waste</span>
  </button>

  <button
    className={`link ${page === "awareness" ? "active" : ""}`}
    onClick={() => setPage("awareness")}
  >
    <BookOpen size={18} />
    <span>Awareness</span>
  </button>

  <button
    className={`link ${page === "ideas" ? "active" : ""}`}
    onClick={() => setPage("ideas")}
  >
    <Lightbulb size={18} />
    <span>Ideas</span>
  </button>

</nav>

  <div className="auth">
    <button className="login">Login</button>
    <button className="signup">Sign up</button>
  </div>

</header>

      {/* HOME PAGE */}
      {page === "home" && (
        <>
          <section className="hero">
            <h1>Build a Sustainable Future</h1>
            <p>
              A modern student platform focused on environmental awareness,
              recycling systems, and eco innovation.
            </p>

            <div className="hero-buttons">
              <button className="primary">Get Started</button>
              <button className="secondary">Explore</button>
            </div>
          </section>

          <section className="stats">
            <div className="stat">
              <h3>♻ 100%</h3>
              <p>Recycling Focus</p>
            </div>

            <div className="stat">
              <h3>🌱 3</h3>
              <p>Main Sections</p>
            </div>

            <div className="stat">
              <h3>💡 ∞</h3>
              <p>Student Ideas</p>
            </div>
          </section>

          <section className="features">
            <div className="card">
              <h3>Waste Sorting</h3>
              <p>Structured classification system.</p>
            </div>

            <div className="card">
              <h3>Awareness</h3>
              <p>Environmental education content.</p>
            </div>

            <div className="card">
              <h3>Innovation</h3>
              <p>Eco project submissions.</p>
            </div>
          </section>
        </>
      )}

      {/* WASTE PAGE */}
      {page === "waste" && (
  <div className="waste-page">

    <h1>Waste Sorting Guide</h1>

    <section className="waste-section">
      <h2>1. Scientific Principle of Waste Sorting</h2>
      <p>
        Waste sorting is based on source separation, a fundamental principle of modern waste management.
      </p>
      <ul>
        <li>Reduce cross-contamination</li>
        <li>Improve recyclability</li>
        <li>Facilitate processing (recycling – decomposition – final disposal)</li>
      </ul>
    </section>

    <section className="waste-section">
      <h2>2. Waste Categories and Color System</h2>

      <div className="waste-card green">
        <h3> Organic Waste — Green Containers</h3>
        <p><b>Definition:</b> Biodegradable waste</p>
        <p><b>Examples:</b> Food scraps, fruit peels, coffee grounds, garden waste</p>
        <p><b>Treatment:</b> Aerobic & anaerobic decomposition → biogas</p>
      </div>

      <div className="waste-card blue">
        <h3> Plastic Waste — Blue Containers</h3>
        <p><b>Definition:</b> Polymer materials</p>
        <p><b>Examples:</b> Bottles, bags, clean packaging</p>
        <p><b>Treatment:</b> Grinding → Melting → Recycling</p>
      </div>

      <div className="waste-card gray">
        <h3> Paper Waste — Gray Containers</h3>
        <p><b>Definition:</b> Paper and cardboard</p>
        <p><b>Examples:</b> Notebooks, newspapers, cardboard</p>
        <p><b>Treatment:</b> Pulping → De-inking → Reformation</p>
      </div>

    </section>

    <section className="waste-section">
      <h2>3. Operational Steps</h2>
      <p>Source Identification → Separation → Collection → Storage → Treatment</p>
    </section>

    <section className="waste-section">
      <h2>4. Monitoring & Control</h2>
      <ul>
        <li>Waste generation rate (kg/person/day)</li>
        <li>Sorting accuracy (%)</li>
        <li>Contamination rate (%)</li>
        <li>Recycling rate (%)</li>
      </ul>
    </section>

    <section className="waste-section">
      <h2>5. System Flow</h2>
      <p>Generation → Sorting → Collection → Storage → Recycling / Composting</p>
    </section>

    <button className="back-btn" onClick={() => setPage("home")}>
      ← Back to Home
    </button>

  </div>
)}

{/* AWARENESS PAGE */}
{page === "awareness" && (
  <div className="awareness-page">

    <h1>Environmental Awareness</h1>
    <p className="awareness-intro">
      Scientific environmental facts supported by current research about
      planetary health, pollution, ecosystems, and biological risks.
    </p>

    <div className="awareness-grid">

      <section className="awareness-card">
        <h2>🧠 1. Penetration of microplastics through the blood-brain barrier (BBB)</h2>

        <p>
          Plastic pollution has gone beyond environmental limits to become part of the human body.
        </p>

        <p>
          <strong>Scientific mechanism:</strong> Microplastics (&lt;5 mm) and nanoplastics (&lt;1 micrometer)
          enter through inhalation or ingestion, then move into the bloodstream.
        </p>

        <p>
          <strong>Brain penetration:</strong> Recent studies indicate the ability of these particles to
          cross the blood-brain barrier (BBB), a highly selective system that prevents toxins
          from reaching the brain.
        </p>

        <p>
          <strong>Biological effects:</strong> Accumulation of particles in neural tissue causes
          cytotoxicity and chronic inflammation, and is associated with increased oxidative stress,
          a potential contributing factor to neurodegenerative diseases such as Alzheimer’s and Parkinson’s.
        </p>
      </section>

      <section className="awareness-card">
        <h2>🧬 2. Microplastics and the reproductive system and declining fertility</h2>

        <p>
          Plastic pollution is no longer limited to vital organs but has reached the reproductive system.
        </p>

        <p>
          <strong>Scientific finding:</strong> Histological analyses have revealed microplastic
          particles in human testicular tissues, with a predominance of materials such as polyethylene.
        </p>

        <p>
          <strong>Barrier penetration:</strong> These particles can cross the blood-testis barrier
          (Blood-Testis Barrier), exposing sperm-producing cells to direct impact.
        </p>

        <p>
          <strong>Functional effects:</strong> This results in local inflammation and chronic oxidative stress,
          with observational links to reduced quality and density of sperm in several epidemiological studies.
        </p>
      </section>

      <section className="awareness-card">
        <h2>🧊 3. Permafrost viruses</h2>

        <p>
          Melting permafrost releases very ancient biological reservoirs.
        </p>

        <p>
          <strong>Scientific basis:</strong> Permafrost acts as a natural freezer that preserved microorganisms
          for tens of thousands of years in an isolated, cold, and oxygen-free environment.
        </p>

        <p>
          <strong>Experimental evidence:</strong> Ancient viruses such as Pithovirus have been successfully
          reactivated in laboratories.
        </p>

        <p>
          <strong>Health risks:</strong> The lack of human immunity to these ancient agents may make them
          a potential epidemic threat.
        </p>
      </section>

      <section className="awareness-card">
        <h2>🌍 4. Exceeding two-thirds of planetary boundaries</h2>

        <p>
          Earth is approaching a critical tipping point.
        </p>

        <p>
          <strong>Theoretical framework:</strong> The Stockholm Resilience Centre defined nine planetary boundaries.
        </p>

        <p>
          <strong>Current reality:</strong> Humanity has exceeded 7 out of 9 planetary boundaries.
        </p>

        <p>
          <strong>Systemic consequences:</strong> Earth systems lose resilience, increasing domino-effect collapse risks.
        </p>
      </section>

      <section className="awareness-card">
        <h2>🦋 5. Sixth Mass Extinction</h2>

        <p>
          Biodiversity is entering an unprecedented decline phase.
        </p>

        <p>
          <strong>Geological background:</strong> Earth experienced five natural mass extinctions.
        </p>

        <p>
          <strong>Current reality:</strong> Extinction rates are 100–1000 times above natural background levels.
        </p>

        <p>
          <strong>Environmental consequence:</strong> Ecosystem services such as pollination and soil fertility are threatened.
        </p>
      </section>

      <section className="awareness-card">
        <h2>🐝 6. Collapse of insect communities</h2>

        <p>
          Insects form the foundation of ecological systems.
        </p>

        <p>
          <strong>Ecological data:</strong> Up to 75% biomass reduction in some regions.
        </p>

        <p>
          <strong>Ecological importance:</strong> Insects pollinate a major portion of global crops.
        </p>

        <p>
          <strong>Food consequence:</strong> Decline threatens food diversity and agricultural productivity.
        </p>
      </section>

      <section className="awareness-card">
        <h2>🌳 7. Amazon transformation into a carbon source</h2>

        <p>
          The rainforest is losing its climate-regulating function.
        </p>

        <p>
          <strong>Mechanism:</strong> Fires, deforestation, and rising temperatures weaken carbon absorption.
        </p>

        <p>
          <strong>Transition:</strong> Some regions emit more CO₂ than they absorb.
        </p>

        <p>
          <strong>Climate impact:</strong> Global warming accelerates.
        </p>
      </section>

      <section className="awareness-card">
        <h2>🌊 8. Ocean acidification</h2>

        <p>
          Oceans are losing chemical balance.
        </p>

        <p>
          <strong>Chemical mechanism:</strong> CO₂ forms carbonic acid and lowers ocean pH.
        </p>

        <p>
          <strong>Biological effect:</strong> Corals and plankton struggle to build shells.
        </p>

        <p>
          <strong>System outcome:</strong> Marine food webs weaken.
        </p>
      </section>

      <section className="awareness-card">
        <h2>🔥 9. Atmospheric drought and vapor pressure deficit (VPD)</h2>

        <p>
          Rising temperatures intensify atmospheric drought.
        </p>

        <p>
          <strong>Physical mechanism:</strong> Air holds more vapor, increasing dryness pressure.
        </p>

        <p>
          <strong>Environmental effect:</strong> Plants lose water even in humid environments.
        </p>

        <p>
          <strong>Final outcome:</strong> Increased wildfires and plant mortality.
        </p>
      </section>

    </div>

    <button className="back-btn" onClick={() => setPage("home")}>
      ← Back to Home
    </button>

  </div>
)}

{/* IDEAS PAGE */}
{page === "ideas" && (
  <div className="ideas-page">

    <div className="ideas-hero">
      <h1>💡 Student Eco-Innovation Hub</h1>

      <p>
        Share sustainable ideas, solve environmental problems on campus,
        and help build a greener university.
      </p>

      <button className="submit-btn">
        + Submit Your Idea
      </button>
    </div>

    <div className="ideas-grid">

      <div className="idea-card">
        <h2>🌱 Campus Composting System</h2>
        <p>
          Transform cafeteria organic waste into compost
          for university green spaces.
        </p>
      </div>

      <div className="idea-card">
        <h2>💧 Smart Water Saving</h2>
        <p>
          Install smart sensors to reduce unnecessary
          water consumption inside campus buildings.
        </p>
      </div>

      <div className="idea-card">
        <h2>♻ Recycling Challenge</h2>
        <p>
          Create competitions between departments
          to improve recycling participation.
        </p>
      </div>

      <div className="idea-card">
        <h2>🔬 Green Research Projects</h2>
        <p>
          Allow students to publish environmental
          scientific projects and innovations.
        </p>
      </div>

      <div className="idea-card">
        <h2>☀ Solar Energy on Campus</h2>
        <p>
          Encourage renewable energy use by
          integrating solar panels in university buildings.
        </p>
      </div>

      <div className="idea-card">
        <h2>📱 Eco Awareness App</h2>
        <p>
          Develop a digital system for awareness,
          sorting guidance, and eco-event tracking.
        </p>
      </div>

    </div>

    <section className="top-ideas">
      <h2>🏆 Top Student Ideas</h2>

      <div className="top-card">
        <p>
          “Reusable bottle stations across campus
          to reduce plastic bottle waste.”
        </p>
      </div>

      <div className="top-card">
        <p>
          “Green points system rewarding sustainable behavior.”
        </p>
      </div>
    </section>

    <button className="back-btn" onClick={() => setPage("home")}>
      ← Back to Home
    </button>

  </div>
)}

      {/* FOOTER */}
      <footer className="footer">
        Eco University © 2026
      </footer>

    </div>
  )
}