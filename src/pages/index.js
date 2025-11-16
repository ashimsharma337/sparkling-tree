import { Button, Typography, Container, Box } from "@mui/material";


export default function Home() {
  return (
    <Container maxWidth="md">
      <Box sx={{ textAlign: "center", mt: 10 }}>
        <Typography variant="h2" sx={{ fontWeight: "bold" }}>
          Sparkling Tree
        </Typography>

        <Typography variant="h6" sx={{ mt: 2, mb: 4 }}>
          AI Mind-Map & Knowledge Tree Generator
        </Typography>

        <Button variant="contained" size="large">
          Start creating Mind Map
        </Button>
      </Box>
    </Container>
  )
}