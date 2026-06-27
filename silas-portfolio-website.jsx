import React, { useState, useEffect } from 'react';
import { ChevronDown, Mail, Smartphone, ExternalLink, Instagram } from 'lucide-react';

export default function PortfolioWebsite() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      id: 1,
      title: 'Jameson Re-Fix Campaign',
      client: 'Pernod Ricard',
      category: 'Campaign & Social',
      description: 'Mysterious teaser campaign building brand mystique through sequenced social content for major East African event.',
      skills: ['Campaign Strategy', 'Social Media', 'Motion Graphics']
    },
    {
      id: 2,
      title: 'LG Side-by-Side Campaign',
      client: 'LG Electronics',
      category: 'Campaign',
      description: 'Large-format campaign showcasing colossal fridge capacity through nature-scale environments. Print, digital, and retail formats.',
      skills: ['Campaign Art Direction', '3D Visualization', 'Retail Marketing']
    },
    {
      id: 3,
      title: 'Crown Paints Social Strategy',
      client: 'Crown Paints Kenya',
      category: 'Social & Branding',
      description: 'Multi-phase social campaigns for eco-friendly and seasonal product lines. Built visual identity across Instagram and Facebook.',
      skills: ['Social Strategy', 'Brand Identity', 'Content Creation']
    },
    {
      id: 4,
      title: 'Mock & Proper Wine',
      client: 'Spirits Brand',
      category: 'Branding & Packaging',
      description: 'Premium wine brand positioning through sophisticated packaging design and lifestyle campaign visuals.',
      skills: ['Packaging Design', 'Brand Positioning', 'Lifestyle Photography']
    },
    {
      id: 5,
      title: 'Sendy Fulfillment Campaign',
      client: 'Sendy Ltd',
      category: 'Campaign & Motion',
      description: 'Bold multi-platform social campaign launching Ksh. 49 fulfillment service. Animated assets and campaign creative.',
      skills: ['Motion Graphics', 'Social Campaign', 'Brand Messaging']
    },
    {
      id: 6,
      title: 'NCBA Loop Social Assets',
      client: 'NCBA Bank',
      category: 'Digital Banking',
      description: 'Social media creative building Loop\'s digital banking identity through product education and lifestyle content.',
      skills: ['Social Media Creative', 'Product Education', 'Digital Strategy']
    },
    {
      id: 7,
      title: 'Bella Donna Sanitary Products',
      client: 'Royal Converters Ltd',
      category: 'Product Development',
      description: 'Complete brand-to-shelf journey from naming and identity through packaging design and retail launch.',
      skills: ['Brand Identity', 'Packaging Design', 'Product Development']
    },
    {
      id: 8,
      title: 'Eminent Sounds Brand Identity',
      client: 'Eminent Sounds',
      category: 'Branding',
      description: 'Complete visual identity system including monogram, typography, stationery, and event collateral for music production company.',
      skills: ['Logo Design', 'Brand System', 'Brand Architecture']
    }
  ];

  const skills = {
    'Creative Direction': ['Campaign Strategy', 'Art Direction', 'Brand Positioning', 'Creative Concepting'],
    'Design': ['Brand Identity', 'Logo Design', 'Packaging Design', 'Environmental Branding', 'Typography'],
    'Visual Production': ['3D Visualization', 'Motion Graphics', 'Photography Direction', 'Illustration'],
    'Digital & Social': ['Social Media Strategy', 'Content Creation', 'Campaign Execution', 'Video Production'],
    'Tools': ['Adobe Photoshop', 'Illustrator', 'InDesign', 'After Effects', 'Premiere Pro', 'Cinema 4D', 'Rhino 3D']
  };

  const clients = [
    { name: 'LG', category: 'Electronics' },
    { name: 'Crown Paints', category: 'Paints & Coatings' },
    { name: 'NCBA Loop', category: 'Fintech' },
    { name: 'Sendy', category: 'Logistics' },
    { name: 'Pernod Ricard', category: 'Spirits' },
    { name: 'Vivo', category: 'Mobile' },
    { name: 'Optica Kenya', category: 'Retail' },
    { name: 'Royal Converters', category: 'FMCG' }
  ];

  return (
    <div style={{ background: '#0F0F0F', color: '#FFFFFF', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 1000,
        background: isScrolled ? 'rgba(15, 15, 15, 0.95)' : 'transparent',
        backdropFilter: 'blur(10px)',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.1)' : 'none',
        transition: 'all 0.3s ease'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 600, letterSpacing: '2px' }}>S.O</div>
          <div style={{ display: 'flex', gap: '2rem', fontSize: '0.95rem', color: '#CCCCCC' }}>
            <a href="#work" style={{ cursor: 'pointer', textDecoration: 'none', color: 'inherit', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#D4AF37'} onMouseLeave={(e) => e.target.style.color = '#CCCCCC'}>Work</a>
            <a href="#about" style={{ cursor: 'pointer', textDecoration: 'none', color: 'inherit', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#D4AF37'} onMouseLeave={(e) => e.target.style.color = '#CCCCCC'}>About</a>
            <a href="#contact" style={{ cursor: 'pointer', textDecoration: 'none', color: 'inherit', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#D4AF37'} onMouseLeave={(e) => e.target.style.color = '#CCCCCC'}>Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '3rem 2rem', textAlign: 'center', paddingTop: '6rem' }}>
        <div style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', fontWeight: 700, marginBottom: '1rem', lineHeight: 1.2, letterSpacing: '-1px' }}>
            Art Director &<br />Brand Designer
          </h1>
          <p style={{ fontSize: '1.3rem', color: '#AAAAAA', marginBottom: '2rem', lineHeight: 1.6 }}>
            10 years building brands for Africa's most competitive markets. Specializing in campaign strategy, brand identity, and premium product positioning.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#work" style={{
              padding: '0.75rem 2rem',
              background: '#D4AF37',
              color: '#0F0F0F',
              textDecoration: 'none',
              borderRadius: '4px',
              fontWeight: 600,
              fontSize: '0.95rem',
              transition: 'transform 0.2s, box-shadow 0.2s',
              cursor: 'pointer',
              border: 'none'
            }} onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 24px rgba(212, 175, 55, 0.3)'; }} onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}>
              View Work
            </a>
            <a href="#contact" style={{
              padding: '0.75rem 2rem',
              background: 'transparent',
              color: '#FFFFFF',
              textDecoration: 'none',
              border: '1px solid #FFFFFF',
              borderRadius: '4px',
              fontWeight: 600,
              fontSize: '0.95rem',
              transition: 'all 0.3s',
              cursor: 'pointer'
            }} onMouseEnter={(e) => { e.target.style.background = 'rgba(255, 255, 255, 0.1)'; }} onMouseLeave={(e) => { e.target.style.background = 'transparent'; }}>
              Get in Touch
            </a>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: '3rem', animation: 'bounce 2s infinite' }}>
          <ChevronDown size={32} color="#D4AF37" />
        </div>
        <style>{`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(10px); }
          }
        `}</style>
      </section>

      {/* Work Section */}
      <section id="work" style={{ padding: '5rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem', textAlign: 'center' }}>Selected Work</h2>
        <p style={{ textAlign: 'center', color: '#AAAAAA', marginBottom: '4rem', fontSize: '1.1rem' }}>Featured campaigns, brand identities, and product launches</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem'
        }}>
          {projects.map((project) => (
            <div
              key={project.id}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                padding: '2rem',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                transform: activeProject === project.id ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: activeProject === project.id ? '0 12px 32px rgba(212, 175, 55, 0.15)' : 'none'
              }}
              onMouseEnter={() => setActiveProject(project.id)}
              onMouseLeave={() => setActiveProject(null)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: start, marginBottom: '1rem' }}>
                <div>
                  <p style={{ color: '#D4AF37', fontSize: '0.85rem', fontWeight: 600, margin: '0 0 0.5rem 0', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    {project.category}
                  </p>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0 }}>{project.title}</h3>
                </div>
              </div>
              <p style={{ color: '#AAAAAA', margin: '1rem 0', fontSize: '0.95rem' }}>{project.client}</p>
              <p style={{ color: '#CCCCCC', margin: '1rem 0', lineHeight: 1.6 }}>{project.description}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                {project.skills.map((skill, idx) => (
                  <span key={idx} style={{
                    background: 'rgba(212, 175, 55, 0.15)',
                    color: '#D4AF37',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: 500
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <p style={{ color: '#AAAAAA', marginBottom: '1rem' }}>Want to see more?</p>
          <a href="https://drive.google.com/drive/folders/1NvDyo46_0yIeIyll9yK_Tpm58PSh3hFx" target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-block',
            padding: '0.75rem 2rem',
            border: '1px solid #D4AF37',
            color: '#D4AF37',
            textDecoration: 'none',
            borderRadius: '4px',
            fontWeight: 600,
            transition: 'all 0.3s'
          }} onMouseEnter={(e) => { e.target.style.background = 'rgba(212, 175, 55, 0.1)'; }} onMouseLeave={(e) => { e.target.style.background = 'transparent'; }}>
            View Full Portfolio ↗
          </a>
        </div>
      </section>

      {/* Clients */}
      <section style={{ padding: '4rem 2rem', background: 'rgba(212, 175, 55, 0.05)', borderTop: '1px solid rgba(212, 175, 55, 0.2)', borderBottom: '1px solid rgba(212, 175, 55, 0.2)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h3 style={{ textAlign: 'center', fontSize: '1.1rem', color: '#D4AF37', fontWeight: 600, marginBottom: '3rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
            Trusted by leading brands
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '2rem',
            textAlign: 'center'
          }}>
            {clients.map((client, idx) => (
              <div key={idx}>
                <p style={{ fontSize: '1.1rem', fontWeight: 600, margin: '0 0 0.5rem 0' }}>{client.name}</p>
                <p style={{ color: '#AAAAAA', fontSize: '0.85rem', margin: 0 }}>{client.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="about" style={{ padding: '5rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '3rem', textAlign: 'center' }}>Skills & Expertise</h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <h3 style={{ color: '#D4AF37', fontSize: '0.95rem', fontWeight: 700, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {category}
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {items.map((item, idx) => (
                  <li key={idx} style={{ color: '#CCCCCC', padding: '0.5rem 0', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', fontSize: '0.95rem' }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ background: 'rgba(212, 175, 55, 0.08)', border: '1px solid rgba(212, 175, 55, 0.2)', borderRadius: '8px', padding: '2rem', marginTop: '4rem' }}>
          <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem' }}>About Me</h3>
          <p style={{ color: '#CCCCCC', lineHeight: 1.8, marginBottom: '1rem' }}>
            I'm a creative director with 10 years of experience building brands across East Africa's most competitive markets. My work spans campaign strategy, brand identity, product development, and 3D visualization.
          </p>
          <p style={{ color: '#CCCCCC', lineHeight: 1.8 }}>
            I believe great design is the intermediary between information and understanding. Every project is an opportunity to create work that sparks inspiration and drives meaningful results for brands and their audiences.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{ padding: '5rem 2rem', background: 'rgba(0, 0, 0, 0.5)', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>Let's Work Together</h2>
          <p style={{ color: '#AAAAAA', fontSize: '1.1rem', marginBottom: '3rem', lineHeight: 1.6 }}>
            I'm available for senior creative roles, brand consultancy, and ongoing partnerships. Let's discuss how I can help your brand grow.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            <a href="mailto:silasnowitt@gmail.com" style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              padding: '1rem 2rem',
              background: '#D4AF37',
              color: '#0F0F0F',
              textDecoration: 'none',
              borderRadius: '4px',
              fontWeight: 600,
              transition: 'transform 0.2s, box-shadow 0.2s',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1rem'
            }} onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 24px rgba(212, 175, 55, 0.3)'; }} onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}>
              <Mail size={20} /> silasnowitt@gmail.com
            </a>
            <a href="tel:+254701348063" style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              padding: '1rem 2rem',
              background: 'transparent',
              color: '#FFFFFF',
              textDecoration: 'none',
              border: '1px solid #FFFFFF',
              borderRadius: '4px',
              fontWeight: 600,
              transition: 'all 0.3s',
              cursor: 'pointer',
              fontSize: '1rem'
            }} onMouseEnter={(e) => { e.target.style.background = 'rgba(255, 255, 255, 0.1)'; }} onMouseLeave={(e) => { e.target.style.background = 'transparent'; }}>
              <Smartphone size={20} /> +254 701 348 063
            </a>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', marginTop: '2rem' }}>
            <a href="https://drive.google.com/drive/folders/1NvDyo46_0yIeIyll9yK_Tpm58PSh3hFx" target="_blank" rel="noopener noreferrer" style={{ color: '#D4AF37', textDecoration: 'none', fontWeight: 600, transition: 'color 0.3s', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onMouseEnter={(e) => e.target.style.color = '#FFFFFF'} onMouseLeave={(e) => e.target.style.color = '#D4AF37'}>
              Portfolio <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '2rem', textAlign: 'center', borderTop: '1px solid rgba(255, 255, 255, 0.1)', color: '#888888', fontSize: '0.9rem' }}>
        <p>© 2026 Silas Owiti. All rights reserved. | Nairobi, Kenya</p>
      </footer>
    </div>
  );
}