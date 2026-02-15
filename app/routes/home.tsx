import type { Route } from "./+types/home";
import { Navbar } from "../../components/Navbar";
import { ArrowUpRight, ArrowRight, Layers, Clock } from "lucide-react";
import Button from "../../components/ui/Button";
import Upload from "../../components/Upload";
import { useNavigate, useOutletContext } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const navigate = useNavigate();
  const { isSignedIn } = useOutletContext<AuthContext>();

  const handleUploadComplete = async (base64Data: string) => {
    const newId = Date.now().toString(); // Generate a unique ID for the project (you can replace this with a more robust method)
    // Here you would typically send the base64Data to your backend to create a new project and get its ID
    // For this example, we'll just navigate to the visualizer with the generated ID
    navigate(`/visualizer/${newId}`);

    return true;
  };

return ( 
  <div className="home">
    <Navbar />

    <section className="hero">
      <div className="announce">
        <div className="dot">
          <div className="pulse"></div>
        </div>
        <p>Introducing ArchDigest 2.2</p>
      </div>

      <h1 className="">Build beautiful spaces at the speed of thought with ArchDigest</h1>
      <a href="#learn" className="link py-4">Learn More</a>

      <p className="subtitle">ArchDigest is an AI based design environment that helps you visualize, render, and ship, architectural projects faster than ever.</p>

      <div className="actions">
        <a href="#upload" className="cta">Start Building <ArrowRight className="icon" /></a>
        
        <Button size="lg" variant="outline" className="demo">
          Watch Demo
        </Button>
      </div>

      <div id="upload" className="upload-shell">
        <div className="z-10 relative">
          <div className="upload-card">
            <div className="upload-head">
              <div className="upload-icon">
                <Layers className="icon"/>
              </div>

              <h3>Upload Floor Plan</h3>
              <h2>Upload your floor plan and start designing</h2>
              <p className="subtitle">Supports JPG, PNG, formats up to 10MB.</p>
              <Button size="lg" variant="primary" className="cta">
                <Upload onComplete={handleUploadComplete}/>
              </Button>
            </div>
          </div>
        </div>
      </div>

    </section>
        

    <section className="projects">
      <div className="section-inner">
        <div className="section-head">
          <div className="copy">
            <h2>Projects</h2>
            <p>Your latest work and shared community projects, all in one place.</p>
          </div>
        </div>

        <div className="projects-grid">
          <div className="project-card group">
            <div className="preview">
              <div className="project-image">
                <img src="https://roomify-mlhuk267-dfwu1i.puter.site/projects/1770803585402/rendered.png" alt="Project 1" />
              </div>

              <div className="badge">
                <span className="badge-text">Community</span>
              </div>
            </div>

            <div className="card-body">
              <h3>Modern Family Home</h3>
              
              <div className="meta">
                <Clock size={12} />
                <span>2 hours ago</span>
                <span>By SupremeTech</span>
              </div>

              <div className="arrow">
              <ArrowUpRight size={18} />
            </div>

            </div>

            
            
          </div>
          

          <div className="project-card">
            <div className="preview">
              <div className="project-image">
                <img src="https://www.myarchitect3d.com/wp-content/uploads/sites/40/2021/04/V18_ArchSeries_BoxFront_mh_1011-XPS-1024x618.jpg" alt="Project 2" />
              </div>

              <div className="badge">
                <span className="badge-text">Enterprise</span>
              </div>
            </div>

            <div className="card-body">
              <h3>Urban Apartment</h3>
              <div className="meta">
                <Clock size={12} />
                <span>5 hours ago</span>
                <span>By ArchMaster</span>
              </div>

              <div className="arrow">
                <ArrowUpRight size={18} />
              </div>

            </div>
          </div>

          <div className="project-card">
            <div className="preview">
              <div className="project-image">
                <img src="https://static.vecteezy.com/system/resources/previews/023/122/853/large_2x/modern-office-building-exterior-3d-render-business-architecture-concept-ai-generated-free-photo.jpg" alt="Project 3" />
              </div>
            </div>

            <div className="card-body">
              <h3>Commercial Masterpiece</h3>
              <div className="meta">
                <Clock size={12} />
                <span>1 day ago</span>
                <span>By NatureLover</span>
              </div>

              <div className="arrow">
                <ArrowUpRight size={18} />
              </div>
            </div>
          </div>
        </div>

        <div className="show-more">
          <a href="#more" className="link">Show More Projects</a>
        </div>
      </div>
    </section>
  </div>
  );
}
