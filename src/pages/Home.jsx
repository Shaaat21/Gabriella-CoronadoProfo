import beyondPunishmentImage from "../beyond-punishment.jpg";
import secondVideoPoster from "../boo.png";
import communityImage from "../comname.png";
import logoPhoto from "../lawer Photo.webp";
import airportPoster from "../ug.png";
import airportVideo from "../workvid3.mp4";
import readingVideo from "../wordvid1.mp4";
import secondVideo from "../wordvid2.mp4";
import youthCenterImage from "../wyn-youth-center.png";
import readingPoster from "../yuhhhhhh.png";

const articles = [
  {
    title:
      "Beyond punishment: Local organization puts relationships at the center of justice",
    summary:
      "A look at restorative programs focused on reducing and repairing harm rather than punishment.",
    image: beyondPunishmentImage,
    url: "https://www.wataugademocrat.com/news/local/beyond-punishment-local-organization-puts-relationships-at-the-center-of-justice/article_9bdc714f-5c97-4df1-9847-787d4004df9f.html",
    section: "Local News",
  },
  {
    title: "WYN's new youth center taking shape as fundraising push continues",
    summary:
      "Coverage of Western Youth Network's building project and expanded youth services.",
    image: youthCenterImage,
    url: "https://www.wataugademocrat.com/community/wyns-new-youth-center-taking-shape-as-fundraising-push-continues/article_1c837107-d47c-4b86-9980-ea2c3a29c604.html",
    section: "Community",
  },
  {
    title: "App State marks Sexual Assault Awareness Month with events",
    summary:
      "Reporting on campus and community partnerships for Sexual Assault Awareness Month.",
    image: communityImage,
    url: "https://www.wataugademocrat.com/news/asu_news/app-state-marks-sexual-assault-awareness-month-with-events/article_c1018fe6-6c99-4fa6-9bf3-b057d90f8e57.html",
    section: "ASU News",
  },
];

const videos = [
  {
    title: "Union County Reading Program short",
    poster: readingPoster,
    video: readingVideo,
  },
  {
    title: "Word Video 2 Short",
    poster: secondVideoPoster,
    video: secondVideo,
  },
  {
    title: "Charlotte Douglas Airport Expansion short",
    poster: airportPoster,
    video: airportVideo,
  },
];

function Home() {
  return (
    <>
      <section className="hero-section home-hero">
        <div className="hero-copy">
          <p className="eyebrow">Portfolio</p>
          <div className="home-title">
            <h1>Gabriella Coronado</h1>
          </div>
          <p>
            Journalist covering local news, community stories, and campus
            reporting in the High Country.
          </p>
        </div>
        <div className="home-logo-panel" aria-hidden="true">
          <img src={logoPhoto} alt="" />
        </div>
      </section>

      <section className="content-panel">
        <div className="section-heading">
          <p className="eyebrow">Featured Work</p>
          <h1>Recent Articles</h1>
        </div>

        <div className="article-grid">
          {articles.map((article) => (
            <article className="article-card" key={article.url}>
              <a href={article.url} target="_blank" rel="noreferrer">
                <img src={article.image} alt="" />
                <div className="article-card-copy">
                  <p className="article-section">{article.section}</p>
                  <h2>{article.title}</h2>
                  <p>{article.summary}</p>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="content-panel">
        <div className="section-heading">
          <p className="eyebrow">Video Work</p>
          <h1>Short Videos</h1>
        </div>

        <div className="article-grid">
          {videos.map((item) => (
            <article className="article-card video-card" key={item.video}>
              <video controls poster={item.poster} preload="metadata">
                <source src={item.video} type="video/mp4" />
              </video>
              <div className="article-card-copy">
                <p className="article-section">Short</p>
                <h2>{item.title}</h2>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
