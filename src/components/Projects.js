import React from 'react';
// CSS importini OLIB TASHLANG

const Projects = () => {
  const projects = [
    {
      title: "Yunusobod tumani yo'llari",
      description: "10 km yo'l asfaltlash ishlari",
      type: "Yo'l qurilishi"
    },
    {
      title: "Chilonzor parkovka maydoni",
      description: "500 ta mashina uchun parkovka",
      type: "Parkovka qurilishi"
    },
    {
      title: "Olmazor sport majmuasi",
      description: "Tennis korti va futbol maydoni",
      type: "Sport maydoni"
    },
    {
      title: "Shayxontohur ko'chalari",
      description: "5 km yo'l ta'mirlash ishlari",
      type: "Ta'mirlash"
    },
    {
      title: "Yakkasaroy xusiy uylari",
      description: "50 ta xusuy uy yo'llari",
      type: "Xusuy loyiha"
    },
    {
      title: "Mirzo Ulug'bek tumani",
      description: "8 km yangi yo'l qurilishi",
      type: "Yo'l qurilishi"
    }
  ];

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">Bajarilgan Loyihalar</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <div className="project-type">{project.type}</div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;