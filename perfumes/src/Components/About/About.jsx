import "./About.css";
import { Container, Typography } from "@mui/material";

function About() {
  return (
    <>
      <Container sx={{py:8}}>
        <Typography
          variant="h2"
          align="center"
          fontWeight="Blob"
          color="rgb(163, 85, 111)"
          gutterBottom
        >
          Breathe in Beauty
        </Typography>
        <Typography variant="body1" align="center" color="rgb(167, 42, 83)">
          Each perfume captures the essence of timeless charm, blending
          exquisite notes that awaken your senses, leaving a lingering
          impression of elegance and sophistication wherever you go.
        </Typography>
      </Container>
    </>
  );
}

export default About;
