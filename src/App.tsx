import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/App.css';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Footer from './components/Footer';
import profileData from './data/profile.json';
import projectsData from './data/projects.json';
import { Profile } from './types/Profile';
import { Project } from './types/Project';
import TopNav from './components/TopNav';
import { Routes, Route } from 'react-router-dom';
import TiendaApp from './pages/tienda/TiendaApp';
import AccountPage from './pages/tienda/AccountPage';

function App() {
  const profile: Profile = profileData;
  const projects: Project[] = projectsData;

  return (
    <div className="App">
      <TopNav />   
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero profile={profile} />
              <Projects projects={projects} />
            </>
          }
        />
        <Route path="/tienda" element={<TiendaApp />} />
        <Route path="/tienda/cuenta" element={<AccountPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;