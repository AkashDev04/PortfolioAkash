import { useEffect, useRef } from "react";
import "./styles/TechStackNew.css";

interface TechItem {
  name: string;
  icon: string;
  url: string;
}

const techStack: { category: string; items: TechItem[] }[] = [
  {
    "category": "Languages & frontend",
    "items": [
      {
        "name": "Java",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
        "url": "https://dev.java"
      },
      {
        "name": "JavaScript",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
        "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript"
      },
      {
        "name": "TypeScript",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
        "url": "https://typescriptlang.org"
      },
      {
        "name": "Python",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
        "url": "https://python.org"
      },
      {
        "name": "SQL",
        "icon": "/images/sql-badge.svg",
        "url": "https://www.postgresql.org/docs/current/tutorial-sql.html"
      },
      {
        "name": "HTML",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
        "url": "https://developer.mozilla.org/en-US/docs/Web/HTML"
      },
      {
        "name": "CSS",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
        "url": "https://developer.mozilla.org/en-US/docs/Web/CSS"
      },
      {
        "name": "React",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        "url": "https://react.dev"
      },
      {
        "name": "Vite",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg",
        "url": "https://vite.dev"
      },
      {
        "name": "MapLibre",
        "icon": "/images/maplibre-badge.svg",
        "url": "https://maplibre.org"
      }
    ]
  },
  {
    "category": "Backend & data",
    "items": [
      {
        "name": "Node.js",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
        "url": "https://nodejs.org"
      },
      {
        "name": "Express",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
        "url": "https://expressjs.com"
      },
      {
        "name": "FastAPI",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
        "url": "https://fastapi.tiangolo.com"
      },
      {
        "name": "PostgreSQL",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
        "url": "https://postgresql.org"
      },
      {
        "name": "PostGIS",
        "icon": "/images/postgis-badge.svg",
        "url": "https://postgis.net"
      },
      {
        "name": "MongoDB",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
        "url": "https://mongodb.com"
      },
      {
        "name": "MySQL",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
        "url": "https://mysql.com"
      },
      {
        "name": "Redis",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
        "url": "https://redis.io"
      }
    ]
  },
  {
    "category": "AI & testing",
    "items": [
      {
        "name": "PyTorch",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
        "url": "https://pytorch.org"
      },
      {
        "name": "OpenCV",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
        "url": "https://opencv.org"
      },
      {
        "name": "NumPy",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
        "url": "https://numpy.org"
      },
      {
        "name": "Jupyter",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",
        "url": "https://jupyter.org"
      },
      {
        "name": "Vitest",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitest/vitest-original.svg",
        "url": "https://vitest.dev"
      },
      {
        "name": "Pytest",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytest/pytest-original.svg",
        "url": "https://pytest.org"
      }
    ]
  },
  {
    "category": "DevOps & version control",
    "items": [
      {
        "name": "Docker",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
        "url": "https://docker.com"
      },
      {
        "name": "Git",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
        "url": "https://git-scm.com"
      },
      {
        "name": "GitHub",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
        "url": "https://github.com"
      },
      {
        "name": "GitHub Actions",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg",
        "url": "https://github.com/features/actions"
      }
    ]
  },
  {
    "category": "Developer tools",
    "items": [
      {
        "name": "Postman",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
        "url": "https://postman.com"
      },
      {
        "name": "VS Code",
        "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
        "url": "https://code.visualstudio.com"
      }
    ]
  }
];

const TechStackNew = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Only download/play the background video once the section is near the
  // viewport, so visitors who never scroll here don't pay for it.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) {
      video.play().catch(() => {});
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="techstack-new" id="skills">
      {/* Video Background */}
      <div className="techstack-video-container">
        <video
          ref={videoRef}
          preload="none"
          loop
          muted
          playsInline
          className="techstack-video"
        >
          <source src="/video/video.webm" type="video/webm" />
        </video>
        {/* Dark Overlay */}
        <div className="techstack-overlay"></div>
      </div>

      {/* Content */}
      <div className="techstack-content">
        <h2>Tech Stack</h2>
        
        <div className="techstack-pyramid">
          {techStack.map((row, rowIndex) => (
            <div key={rowIndex} className="techstack-row" role="group" aria-label={row.category} title={row.category}>
              {row.items.map((tech, techIndex) => (
                <a
                  key={techIndex}
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="techstack-item"
                  title={`${row.category} · ${tech.name}`}
                  data-cursor="disable"
                >
                  <img src={tech.icon} alt={tech.name} loading="lazy" decoding="async" />
                  <span>{tech.name}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
        <p className="tech-category-legend" style={{textAlign:"center",fontSize:12,color:"#ded2ed",margin:"22px auto 0",lineHeight:1.7,maxWidth:700}} aria-label="Pyramid categories, top to bottom"><span>Top to bottom: </span>{techStack.map(row => row.category).join(" · ")}</p>
      </div>
    </div>
  );
};

export default TechStackNew;
