import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  TextField,
  Paper,
  List,
  ListItem,
  ListItemText,
  Stack
} from '@mui/material';

function Home() {
  const backgroundImageUrl = 'https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/t1538554792_OJmiiK8OlI-1.jpg';

  return (
    <Box
      sx={{
        backgroundImage: `url(${backgroundImageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        p: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Container maxWidth="md">
        <Paper elevation={6} sx={{ p: 4, backgroundColor: 'rgba(255, 255, 255, 0.85)' }}>
          <Typography variant="h3" gutterBottom align="center" color="primary">
            Welcome to DYP College
          </Typography>
          <Typography variant="body1" paragraph>
            DYP College, located in the heart of Kolhapur, Maharashtra, is a premier institution dedicated to academic excellence, innovation, and holistic development. With a legacy of nurturing bright minds, we offer a wide range of undergraduate and postgraduate programs across science, engineering, and humanities.
          </Typography>
          <Typography variant="body1" paragraph>
            Our campus is equipped with state-of-the-art facilities, experienced faculty, and a vibrant student community. Whether you're passionate about research, eager to explore new technologies, or driven to make a difference in society—DYP College provides the perfect environment to grow and thrive.
          </Typography>
          <Typography variant="body1" paragraph>
            Join us in shaping the future. Discover your potential. Become a part of the DYP legacy.
          </Typography>
          <Box textAlign="center" sx={{ mt: 3 }}>
            <Button variant="contained" color="primary" size="large" component={Link} to="/admission">
              Apply Now
            </Button>
          </Box>
        </Paper>

        {/* Testimonials */}
        <Box sx={{ mt: 5 }}>
          <Typography variant="h5" gutterBottom color="white">
            What Our Students Say:-
          </Typography>
          <Stack spacing={2}>
            <Paper elevation={2} sx={{ p: 2 }}>
              <Typography variant="body1">
                "DYP College gave me the confidence and skills to pursue my dream career in tech. The faculty is incredibly supportive!"
              </Typography>
              <Typography variant="subtitle2" align="right">— Priya S., Computer Science</Typography>
            </Paper>
            <Paper elevation={2} sx={{ p: 2 }}>
              <Typography variant="body1">
                "The campus life is vibrant and full of opportunities. I loved being part of the robotics club and research projects."
              </Typography>
              <Typography variant="subtitle2" align="right">— Rahul M., Mechanical Engineering</Typography>
            </Paper>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

function Departments() {
  const departments = ['Computer Science', 'Mechanical Engineering', 'Physics', 'Mathematics', 'Economics'];
  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom color="primary">
          Our Academic Departments
        </Typography>
        <Typography variant="body1" paragraph>
          DYP College offers a diverse range of departments, each committed to excellence in teaching, research, and innovation. Our faculty members are experts in their fields, and our curriculum is designed to prepare students for real-world challenges and opportunities.
        </Typography>
        <Stack spacing={2}>
          {departments.map((dept, idx) => (
            <Paper key={idx} elevation={1} sx={{ p: 2 }}>
              <Typography variant="h6">{dept}</Typography>
              <Typography variant="body2">
                Explore cutting-edge courses, hands-on labs, and industry collaborations in the {dept} department.
              </Typography>
            </Paper>
          ))}
        </Stack>
      </Paper>
    </Container>
  );
}

function Admission() {
  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom color="primary">
          Admission Form
        </Typography>
        <Typography variant="body1" paragraph>
          Ready to join DYP College? Fill out the form below to begin your journey with us. Our admissions team will get in touch with you shortly.
        </Typography>
        <Box component="form" noValidate autoComplete="off">
          <TextField fullWidth label="Full Name" margin="normal" required />
          <TextField fullWidth label="Email" type="email" margin="normal" required />
          <TextField fullWidth label="Course Interested" margin="normal" required />
          <Button variant="contained" color="primary" sx={{ mt: 2 }}>Submit</Button>
        </Box>
      </Paper>
    </Container>
  );
}

function Contact() {
  return (
    <Container maxWidth="sm">
      <Typography variant="h4" gutterBottom>Contact Us</Typography>
      <Typography>Email: DYP@college.edu</Typography>
      <Typography>Phone: +1 234 567 8900</Typography>
      <Typography>Address: At Kasaba Bawada, Kolhapur, Maharashtra 416210.</Typography>
    </Container>
  );
}

function App() {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            DYP College
          </Typography>
          <Button color="inherit" component={Link} to="/">Home</Button>
          <Button color="inherit" component={Link} to="/departments">Departments</Button>
          <Button color="inherit" component={Link} to="/admission">Admission</Button>
          <Button color="inherit" component={Link} to="/contact">Contact</Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Box>
    </Router>
  );
}

export default App;
