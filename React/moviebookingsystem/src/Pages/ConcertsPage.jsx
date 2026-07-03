import React from "react";
import { Button, Card } from "react-bootstrap";
import "../CSS/Concerts.css";
import { useNavigate } from "react-router-dom";

const ConcertsPage = () => {
  const navigate = useNavigate();
  const concerts = [
    {
      id: 1,
      name: "INDIAN OCEAN",
      date: "Sat 21 Nov 2026",
      time: "6:00 PM",
      duration: "3 Hours",
      language: "Hindi,English",
      location: "Phoneix Market City Pune",
      poster_url:
        "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U2F0LCAyMSBOb3Y%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end:l-image,i-discovery-catalog@@icons@@pt-v1.png,t-false,lfo-top_right,lx-N5,ly-0,w-160,l-end/et00146444-qknadewyfj-portrait.jpg",
      price: "₹ 1999",
      about:
        "Indian Ocean, the pioneering Indian fusion-rock band, regularly tours across India and the globe. Known for blending Indian classical and folk music with modern rock, their performances feature cult classics like Kandisa and Bandeh",
    },
    {
      id: 2,
      name: "AbhangWari by Mahesh Kale",
      date: "Sat 25 Jul 2026",
      time: "6:30 PM",
      duration: "2 Hours 40 minutes",
      language: "Marathi",
      location: "Mahalaxmi Lawns Karve Nagar,Pune",
      poster_url:
        "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U2F0LCAyNSBKdWw%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00496127-shylgpedgq-portrait.jpg",
      price: "₹ 1999",
      about:
        "“Abhangwari by Mahesh Kale” is a soulful annual musical offering presented as a sacred tradition on the auspicious occasion of Ashadhi Ekadashi. Through powerful abhangs and devotional compositions, the concert creates a spiritual atmosphere, celebrating devotion, heritage, and the timeless connection to Lord Vitthal.",
    },
    {
      id: 3,
      name: "Papon Live Concert",
      date: "Sat 1 Aug 2026",
      time: "7:00 PM",
      duration: "3 Hours",
      language: "Hindi",
      location: "Mahalaxmi Lawns Karve Nagar,Pune",
      poster_url:
        "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U2F0LCAxIEF1Zw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00448303-rszsfldllq-portrait.jpg",
      price: "₹ 999",
      about:
        "Angaraag Mahanta, known by his stagename Papon, is an Indian playback singer and composer from Assam. Papon has sung in Assamese, Hindi, Bengali, Odia, Tamil and Marathi. He is the lead vocalist and founder of the folk-fusion band Papon and The East India Company",
    },
    {
      id: 4,
      name: "Cassettes and CDs Nostalgia",
      date: "Sat 27 Jun 2026",
      time: "7:00 PM",
      duration: "2 Hours : 30 mins",
      language: "Hindi,English",
      location: "Vithal Tupe Sabhagruh:Pune",
      poster_url:
        "https://assets-in.bmscdn.com/nmcms/events/banner/desktop/media-desktop-cassettes-and-cds-nostalgia-by-avinash-gupta-0-2026-5-29-t-5-14-18.jpg",
      price: "₹ 1999",
      about:
        "The analog generation (Millennials and Gen X) is experiencing a massive resurgence in physical media. From rewinding tapes with a pencil to the satisfying click of a jewel case, collecting and listening to cassettes and CDs offers a tangible, distraction-free connection to music that streaming often lacks.",
    },
    {
      id: 5,
      name: "SwaraMalhar",
      date: "Sat 11 Jul 2026",
      time: "5:00 PM",
      duration: "4 Hours : 00 mins",
      language: "Hindi,Marathi",
      location: "Ganesh Kala Krida Manch:Pune",
      poster_url:
        "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U2F0LCAxMSBKdWw%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00501340-wjqrfynmba-portrait.jpg",
      price: "₹ 300",
      about:
        "Swaramalhar is an exclusive monsoon music festival dedicated to the rare Malhar ragas, traditionally performed as a musical prayer to the rains. The 2025 iteration of the festival featured multiple editions and lineups celebrating these divine melodies, though the event has since concluded",
      about:
        "SwaraMalhar is a prominent classical music festival dedicated exclusively to celebrating rare monsoon Malhar ragas. The 2025 season featured a lineup of celebrated vocalists, instrumentalists, and Kathak performances across multiple cities, most notably returning to Pune in July 2025 at locations like Buntara Bhavana.",
    },
    {
      id: 6,
      name: "Swarajyacha Akhyan",
      date: "Sat 27 Jun 2026",
      time: "8:00 PM",
      duration: "2 Hours : 30 mins",
      language: "Marathi",
      location: "Vithal Tupe Sabhagruh :Pune",
      poster_url:
        "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U2F0LCAyNyBKdW4%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00476287-yrfrvwrcuw-portrait.jpg",
      price: "₹ 200",
      about:
        "“Swarajyacha Aakhyan” is a celebration of the heroic legends, rich traditions, and proud identity deeply rooted in the soil of Maharashtra. Talented young artists, coming together from every corner of the state, will transport the audience straight into the glorious era of Swarajya through their powerful musical expressions.",
    },
    {
      id: 7,
      name: "Asha Tai Ani Me",
      date: "Sat 25 Jun 2026",
      time: "5:00 PM",
      duration: "3 Hours",
      language: "Marathi",
      location: "Yashwantrao Chavan Natyagruha:Pune",
      poster_url:
        "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-VGh1LCAyNSBKdW4%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00501725-gbrmdwxjgq-portrait.jpg",
      price: "₹ 500",
      about:
        "“Asha Tai ani me” is a celebration of the heroic legends, rich traditions, and proud identity deeply rooted in the soil of Maharashtra. Talented young artists, coming together from every corner of the state, will transport the audience straight into the glorious era of Swarajya through their powerful musical expressions.",
    },
    {
      id: 8,
      name: "THE DIVINE JAM",
      date: "Sat 27 Jun 2026",
      time: "4:30 PM",
      duration: "1 Hours : 30 mins",
      language: "Hindi",
      location: "Dr.D.Y.Patil B-School :Pune",
      poster_url:
        "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U2F0LCAyNyBKdW4%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00503666-zhyruqtypf-portrait.jpg",
      price: "₹ 499",
      about:
        "The Divine Jam is a soul-stirring live devotional concert series led by musicians like Nitesh Sharma. It blends traditional bhajans, chants, and spiritual music with contemporary live arrangements. It offers an immersive community experience with mass singing, meditation, and high spiritual energy.",
    },
    {
      id: 9,
      name: "Hits Songs of Kishore-Mukesh",
      date: "Sat 18 Jul 2026",
      time: "9:30 PM",
      duration: "3 Hours",
      language: "Hindi",
      location: "Yashwantrao Chavan Natyagruha :Pune",
      poster_url:
        "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U2F0LCAxOCBKdWw%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00503454-butqljhwjt-portrait.jpg",
      price: "₹ 200",
      about:
        "“Asha Tai ani me” is a celebration of the heroic legends, rich traditions, and proud identity deeply rooted in the soil of Maharashtra. Talented young artists, coming together from every corner of the state, will transport the audience straight into the glorious era of Swarajya through their powerful musical expressions.",
    },
  ];
  return (
    <div className="concerts-page">
      <div className="concert-hero">
        <h1>🎵 Live Concerts & Music Events</h1>
        <p>
          Discover the hottest concerts happening near you and book your tickets
          instantly.
        </p>
      </div>

      <div className="container py-5">
        <div className="row g-4">
          {concerts.map((c) => (
            <div className="col-lg-4 col-md-6" key={c.id}>
              <Card className="concert-card border-0">
                <div className="poster-container">
                  <Card.Img
                    src={c.poster_url}
                    alt={c.name}
                    className="concert-poster"
                  />

                  <div className="price-badge">{c.price}</div>
                </div>

                <Card.Body>
                  <h4 className="concert-name">{c.name}</h4>

                  <div className="concert-meta">
                    <span>📅 {c.date}</span>
                    <span>⏰ {c.time}</span>
                  </div>

                  <div className="concert-meta">
                    <span>⌛ {c.duration}</span>
                  </div>

                  <p className="concert-language">🎤 {c.language}</p>

                  <p className="concert-location">📍 {c.location}</p>

                  <Button
                    className="book-btn"
                    onClick={() => {
                      const data = {
                        concert: c,
                      };

                      console.log("Sending:", data);
                      console.log("About:", c.about);

                      navigate(`/concert/${c.id}`, {
                        state: data,
                      });
                    }}
                  >
                    View More Details
                  </Button>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConcertsPage;
