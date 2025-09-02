import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiOutlineTwitter,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              <span className="purple"> Profil </span> 
            </h1>
            <p className="home-about-body">
              Je suis titulaire d’une licence d'Ingénierie des Systèmes Informatiques (Computer Engineering).<br />
              <br /> J'ai des compétences en développement <b className="purple">frontend</b> et <b className="purple">backend</b> :
              <i>
                <b className="purple"> HTML, CSS, JavaScript, React.js, Node.js, Nest.js (TypeORM, JWT), MySQL, MongoDB </b>
              </i>.
              <br />
              <br />
              Je maîtrise la <b className="purple">programmation orientée objet</b> en :
              <i>
                <b className="purple"> Python, Java, C </b>
              </i>.
              <br />
              J'utilise <b className="purple">Draw.io</b> pour la conception <b className="purple">UML</b>.
              <br />
              <br />
              J'ai également des connaissances en réseaux, notamment avec :
              <i>
                <b className="purple"> Cisco Packet Tracer </b>
              </i>.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>Contact</h1>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Bilelhmem1"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/bilel-hmem-1b9690319"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;