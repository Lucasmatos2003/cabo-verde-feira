import { useState } from "react";
import { translations, items } from "./data";

function App() {
  const [language, setLanguage] = useState("pt");
  const [page, setPage] = useState("home");

  const t = translations[language];
  const content = items[language];

  function changeLanguage() {
    setLanguage(language === "pt" ? "en" : "pt");
  }

  function menuButton(pageName, label) {
    return (
      <button
        className={page === pageName ? "active" : ""}
        onClick={() => setPage(pageName)}
      >
        {label}
      </button>
    );
  }

  function renderCards(list) {
    return (
      <div className="cards">
        {list.map((item, index) => (
          <div className="card" key={index}>
            <div
              className="card-image-area"
              style={{ "--image": `url(${item.image})` }}
            >
              <img className="card-photo" src={item.image} alt={item.name} />
            </div>

            <div className="card-content">
              <h3>{item.name}</h3>

              <p>{item.intro}</p>

              <div className="card-detail">
                <strong>{t.labels.representation}</strong>
                <p>{item.representation}</p>
              </div>

              <div className="card-detail">
                <strong>{t.labels.culturalMeaning}</strong>
                <p>{item.culturalMeaning}</p>
              </div>

              <span>
                <strong>{t.labels.curiosity}: </strong>
                {item.curiosity}
              </span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  function renderWorldCupPage() {
    return (
      <section className="section">
        <h2>{t.worldCup.title}</h2>
        <p>{t.worldCup.intro}</p>

        <div className="card-detail">
          <strong>{t.worldCup.historicTitle}</strong>
          <p>{t.worldCup.historicText}</p>
        </div>

        <div className="card-detail">
          <strong>{t.worldCup.groupTitle}</strong>
          <p>{t.worldCup.groupText}</p>
        </div>

        <div className="card-detail">
          <strong>{t.worldCup.meaningTitle}</strong>
          <p>{t.worldCup.meaningText}</p>
        </div>

        <span>
          <strong>{t.worldCup.curiosityTitle}: </strong>
          {t.worldCup.curiosityText}
        </span>
      </section>
    );
  }

  function renderPage() {
    if (page === "home") {
      return (
        <section className="hero">
          <div className="hero-text">
            <p className="tag">{t.home.tag}</p>
            <h1>{t.home.title}</h1>
            <p>{t.home.text}</p>
            <div className="highlight">{t.home.highlight}</div>
          </div>

          <div className="hero-card">
            <h2>Cabo Verde</h2>
            <p>{t.subtitle}</p>
          </div>
        </section>
      );
    }

    if (page === "about") {
      return (
        <section className="section">
          <h2>{t.about.title}</h2>
          <p>{t.about.text1}</p>
          <p>{t.about.text2}</p>
          <p>{t.about.text3}</p>
        </section>
      );
    }

    if (page === "worldCup") {
      return renderWorldCupPage();
    }

    if (page === "clothes") {
      return (
        <section className="section">
          <h2>{t.clothes.title}</h2>
          <p>{t.clothes.description}</p>
          {renderCards(content.clothes)}
        </section>
      );
    }

    if (page === "objects") {
      return (
        <section className="section">
          <h2>{t.objects.title}</h2>
          <p>{t.objects.description}</p>
          {renderCards(content.objects)}
        </section>
      );
    }

    if (page === "crafts") {
      return (
        <section className="section">
          <h2>{t.crafts.title}</h2>
          <p>{t.crafts.description}</p>
          {renderCards(content.crafts)}
        </section>
      );
    }

    if (page === "gallery") {
      const allImages = [
        ...content.clothes,
        ...content.objects,
        ...content.crafts,
      ];

      return (
        <section className="section">
          <h2>{t.gallery.title}</h2>
          <p>{t.gallery.description}</p>

          <div className="gallery">
            {allImages.map((item, index) => (
              <div className="gallery-item" key={index}>
                <div
                  className="gallery-image-area"
                  style={{ "--image": `url(${item.image})` }}
                >
                  <img src={item.image} alt={item.name} />
                </div>
                <p>{item.name}</p>
              </div>
            ))}
          </div>
        </section>
      );
    }
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          <span>CV</span>
          <div>
            <strong>{t.siteTitle}</strong>
            <small>{t.subtitle}</small>
          </div>
        </div>

        <nav>
          {menuButton("home", t.menu.home)}
          {menuButton("about", t.menu.about)}
          {menuButton("worldCup", t.menu.worldCup)}
          {menuButton("clothes", t.menu.clothes)}
          {menuButton("objects", t.menu.objects)}
          {menuButton("crafts", t.menu.crafts)}
          {menuButton("gallery", t.menu.gallery)}
        </nav>

        <button className="language-btn" onClick={changeLanguage}>
          {t.languageButton}
        </button>
      </header>

      <main>{renderPage()}</main>

      <footer>
        <p>{t.footer}</p>
      </footer>
    </div>
  );
}

export default App;