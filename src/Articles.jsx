import art_1 from "./articl_1.png"
import art_2 from "./article_2.png"
import art_3 from "./article_3.png"

function Articles() {
    return(
        <div className="article_con" id="articles">
            <h1>Articles</h1>
            <p>Here are some of my recent articles. Click on the image to read the full article.</p>
            <section className="article_section">
                <article className="article_item">
                    <a href="https://docs.google.com/document/d/1PLgaUOFMUKKaK1b3zMJGXss0kYum19MtIcamOuJRuoc/edit?tab=t.0" target="_blank" rel="noreferrer">
                    <img src={art_1} alt="Article 1" />
                    </a>
                </article>
                <article className="article_item">
                    <a href="https://media.journoportfolio.com/users/501825/uploads/80dcfcc8-cb57-4c48-af56-d6bbfa4e9436.pdf" target="_blank" rel="noreferrer">
                    <img src={art_2} alt="Article 2" />
                    </a>
                </article>
                <article className="article_item">
                    <a href="https://docs.google.com/document/d/1PLgaUOFMUKKaK1b3zMJGXss0kYum19MtIcamOuJRuoc/edit?tab=t.0" target="_blank" rel="noreferrer">
                    <img src={art_3} alt="Article 3" />
                    </a>
                </article>
            </section>
        </div>
    )
}

export default Articles;
