
import { useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';

import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectsPage from './pages/ProjectsPage';

import './App.css';

function HomePage() {
  return (
    <main>
      <Hero />
      <Projects />
      <Skills />
      <Certificates />
      <Contact />
    </main>
  );
}

function App() {
  const [isDark, setIsDark] = useState(false);

  function toggleTheme() {
    setIsDark(!isDark);
  }

  return (
    <BrowserRouter>
      <div className={isDark ? 'app dark' : 'app'}>
        <Header
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />

        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/projects"
            element={<ProjectsPage />}
          />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
