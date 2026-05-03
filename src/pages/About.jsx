import coverLetter from "../coverletter.png";
import gabyPhoto from "../gaby.png";
import lawyerPhoto from "../lawer Photo.webp";

function About() {
  return (
    <section className="content-panel about-layout">
      <div>
        <p className="eyebrow">About</p>
        <p>
          I'm a Digital Journalism major with a minor in Criminal Justice at
          Appalachian State University, and I am interested in reporting on
          issues that affect our communities. I have developed a strong
          interest in criminal justice beat reporting.
        </p>
        <p>
          At App TV, a student-run television station at Appalachian State
          University, I worked as a student reporter for our Spanish-language
          news show and as a producer for a narrative-based show.
        </p>
        <p>
          Prior to my time at App TV, I interned with PBS Charlotte, where I
          gained hands-on experience in the journalism industry. Overall, this
          portfolio highlights my work and growth as a storyteller.
        </p>
      </div>

      <div className="about-images">
        <img
          className="profile-image portrait-image"
          src={lawyerPhoto}
          alt="Portrait of Gabriella Coronado"
        />
        <a href={gabyPhoto} target="_blank" rel="noreferrer">
          <img
            className="profile-image resume-image"
            src={gabyPhoto}
            alt="Gabriella Coronado resume"
          />
        </a>
        <a href={coverLetter} target="_blank" rel="noreferrer">
          <img
            className="profile-image resume-image"
            src={coverLetter}
            alt="Gabriella Coronado cover letter"
          />
        </a>
      </div>
    </section>
  );
}

export default About;
