import React from "react";
import { Card } from "react-bootstrap";
import "../CSS/Upcoming.css";

const Upcoming = () => {
  const upcoming = [
    {
      id: 1,
      name: "Minions and Monsters",
      poster_url:
        "https://media.themoviedb.org/t/p/w300_and_h450_face/nz7i42yhLIJ4ve9JKgM6NthoLHO.jpg",
      duration: "1h 30 mins",
      language: "English,Hindi",
      release_date: "07/1/2026",
      genre: "Adventure, Animation, Comedy, Family, and Fantasy",
      description:
        "This is the rambunctious, ridiculous and totally true story of how the Minions conquered Hollywood, became movie stars, lost everything, unleashed monsters onto the world and then banded together to try and save the planet from the mayhem they had just created.",
    },
    {
      id: 2,
      name: "Evil Dead Burn",
      poster_url:
        "https://media.themoviedb.org/t/p/w220_and_h330_face/ztadKzIIR0ERYqpHteaPFtk7inP.jpg",
      duration: "1h 50 mins",
      language: "English,Hindi",
      release_date: "07/10/2026",
      genre: "Horror and Thriller",
      description:
        "After the loss of her husband, a woman seeks solace with her in-laws in their secluded family home. As one by one they are transformed into Deadites—turning the gathering into a family reunion from hell—she comes to discover that the vows she took in life... live on even in death.",
    },
    {
      id: 3,
      name: "DHAMAAL 4",
      poster_url:
        "https://media.themoviedb.org/t/p/w300_and_h450_face/p9UigGEhOuybxVcBRggenjctdft.jpg",
      duration: "2h 00 mins",
      language: "Hindi",
      release_date: "07/10/2026",
      genre: "Comedy",
      description:
        "We don't have an overview translated in English. Help us expand our database by adding one.",
    },
    {
      id: 4,
      name: "CARRY ON JATAA 4",
      poster_url:
        "https://media.themoviedb.org/t/p/w300_and_h450_face/ksgkgssd76TDJZtEUKvswkTEiNI.jpg",
      duration: "2h 00 mins",
      language: "Hindi",
      release_date: "06/3/2026",
      genre: "Comedy",
      description:
        "Carry On Jatta 4 is the fourth installment of the iconic Punjabi comedy franchise, produced by Humble Motion Pictures, set for release on June 26, 2026. Expect a hilarious rollercoaster of misunderstandings, quirky characters, and laugh-out-loud moments, continuing the legacy of the beloved series.",
    },
    {
      id: 5,
      name: "Alpha",
      poster_url:
        "https://media.themoviedb.org/t/p/w300_and_h450_face/fQRbBCbqortBDx3PixdpU50oVDj.jpg",
      duration: "2h 30 mins",
      language: "Hindi",
      release_date: "07/3/2026",
      genre: "Action and Thriller",
      description:
        "Two fierce female agents tackle dangerous missions in a thrilling world of espionage, as they navigate perilous situations, execute daring stunts, and face unexpected turns in this action-packed adventure.",
    },
    {
      id: 6,
      name: "Rao Bahadur",
      poster_url:
        "https://media.themoviedb.org/t/p/w300_and_h450_face/9hzKAJImKEHBz0vnF5EazPMA8D4.jpg",
      duration: "2h 40 mins",
      language: "Hindi",
      release_date: "07/3/2026",
      genre: "Thriller, Drama, and Fantasy",
      description:
        "A demon haunts a mansion in the 1970s as India changes and the aristocracy fades.",
    },
    {
      id: 7,
      name: "Demonte Colony 3",
      poster_url:
        "https://media.themoviedb.org/t/p/w300_and_h450_face/rtIXvC3ShBY6dyogJYTkoTxB48D.jpg",
      duration: "2h 50 mins",
      language: "Hindi,Tamil,Telgu",
      release_date: "06/26/2026",
      genre: "Horror and Thriller",
      description:
        "We don't have an overview translated in English. Help us expand our database by adding one.",
    },
    {
      id: 8,
      name: "Lenin",
      poster_url:
        "https://media.themoviedb.org/t/p/w300_and_h450_face/rAHQviBq8Fxi20hNtHPGLnr4L0f.jpg",
      duration: "2h 50 mins",
      language: "Hindi,Tamil,Telgu",
      release_date: "07/10/2026",
      genre: "Drama",
      description:
        "The life of Russian communist revolutionary, Vladimir Lenin.",
    },
    {
      id: 9,
      name: "Ananthan Kaadu",
      poster_url:
        "https://media.themoviedb.org/t/p/w300_and_h450_face/a8Ut1fkbqvolWfEIl8Voa1oUsDG.jpg",
      duration: "2h 36 mins",
      language: "Hindi,Tamil,Telgu",
      release_date: "06/25/2026",
      genre: "Action and Thriller",
      description:
        "This is a tale, which almost became a true story. It unfolds in the late Eighties and early Nineties, when the country was going through a dark phase both politically and socially a time when turmoil was writ all over the political scape of the nation.",
    },
  ];
  return (
    <>
      <div className="container py-5">
        <h2 className="upcoming-title">🎬 Upcoming Movies</h2>

        <div className="row g-4">
          {upcoming.map((u) => (
            <div className="col-lg-4 col-md-6" key={u.id}>
              <Card className="upcoming-movie-card h-100">
                <Card.Img
                  variant="top"
                  src={u.poster_url}
                  alt={u.name}
                  className="movie-poster"
                />

                <Card.Body>
                  <h4 className="upcoming-movie-name">{u.name}</h4>

                  <div className="upcoming-movie-info">
                    <span className="badge bg-primary">
                      📅 {u.release_date}
                    </span>

                    <span className="badge bg-warning text-dark">
                      ⏱ {u.duration}
                    </span>
                  </div>

                  <p className="upcoming-genre-text">
                    🎭 <strong>Genre:</strong> {u.genre}
                  </p>

                  <p className="upcoming-language-text">
                    🌐 <strong>Language:</strong> {u.language}
                  </p>

                  <p className="upcoming-description">
                    {u.description.length > 140
                      ? `${u.description.substring(0, 140)}...`
                      : u.description}
                  </p>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Upcoming;
