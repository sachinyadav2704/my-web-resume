/* eslint-disable react/no-unescaped-entities, react/prop-types */
import './App.css';
import { useEffect } from 'react';
import { FaGithub, FaGlobe, FaLinkedin } from 'react-icons/fa';
import { FaLocationDot } from 'react-icons/fa6';
import { IoMdCall, IoMdMail } from 'react-icons/io';
import { MdFileDownload } from 'react-icons/md';

// Keep in sync with PDF_NAME in scripts/generate-pdf.mjs
const RESUME_FILE_NAME = 'Sachin-Yadav-Full-Stack-Engineer-Resume';

const ExternalLink = ({ href, className = 'plain-link', children }) => (
   <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
   </a>
);

// Browsers use the page title as the default file name in "Save as PDF".
const usePrintFileName = (fileName) => {
   useEffect(() => {
      let originalTitle = document.title;
      const before = () => {
         originalTitle = document.title;
         document.title = fileName;
      };
      const after = () => {
         document.title = originalTitle;
      };
      window.addEventListener('beforeprint', before);
      window.addEventListener('afterprint', after);
      return () => {
         window.removeEventListener('beforeprint', before);
         window.removeEventListener('afterprint', after);
      };
   }, [fileName]);
};

const App = () => {
   usePrintFileName(RESUME_FILE_NAME);

   return (
      <div className="resume-container">
         {/* Header */}
         <header className="resume-header">
            <h1 className="name">
               <ExternalLink href="https://sachin-yadav-portfolio-mern.netlify.app/">SACHIN YADAV</ExternalLink>
            </h1>
            <p className="headline">Senior Full-Stack Engineer | React.js, Node.js, JavaScript, MongoDB, SQL</p>
            <p>
               <span className="contact-row">
                  <span className="contact-item">
                     <FaLocationDot className="contact-icon" /> Bengaluru, India
                  </span>
                  <span className="contact-item">
                     <IoMdCall className="contact-icon" />
                     <a className="plain-link" href="tel:+919321704313">
                        +91 9321704313
                     </a>
                  </span>
                  <span className="contact-item">
                     <IoMdMail className="contact-icon" />
                     <a href="mailto:sachin2704.yadav@gmail.com">sachin2704.yadav@gmail.com</a>
                  </span>
               </span>
               <span className="contact-row">
                  <ExternalLink className="contact-item plain-link" href="https://www.linkedin.com/in/sachin-yadav-b57426141/">
                     <FaLinkedin className="contact-icon" /> linkedin.com/in/sachin-yadav-b57426141
                  </ExternalLink>
                  <ExternalLink className="contact-item plain-link" href="https://github.com/sachinyadav2704">
                     <FaGithub className="contact-icon" /> github.com/sachinyadav2704
                  </ExternalLink>
                  <ExternalLink className="contact-item plain-link" href="https://sachin-yadav-portfolio-mern.netlify.app/">
                     <FaGlobe className="contact-icon" /> sachin-yadav-portfolio-mern.netlify.app
                  </ExternalLink>
               </span>
            </p>
         </header>

         {/* Summary Section */}
         <section className="section">
            <h2 className="section-title">Summary</h2>
            <div className="section-content">
               <p className="summary">
                  <strong>Senior Software Engineer</strong> with 6+ years building production web applications in{' '}
                  <strong>React.js, JavaScript, Node.js, Express</strong> and <strong>MongoDB</strong> at Jio Platforms, and internal business apps for HP
                  at Mphasis in <strong>Retool</strong>, using <strong>JavaScript</strong>, <strong>SQL/PostgreSQL</strong> and external REST APIs. Owned
                  pages from data queries and APIs through to the UI, including OAuth2.0 authentication, role-based access control, data exports and
                  analytics dashboards. Mentored 3+ junior developers in an Agile/Scrum setup.
               </p>
            </div>
         </section>

         {/* Technical Skills Section */}
         <section className="section">
            <h2 className="section-title">Technical Skills</h2>
            <ul className="bullet-list">
               <li>
                  <b>Languages and Frameworks - </b>JavaScript (ES6+), TypeScript, React.js, Redux, Node.js, Express.js
               </li>
               <li>
                  <b>Frontend - </b>HTML5, CSS3, Ant Design, Material UI, Tailwind CSS
               </li>
               <li>
                  <b>Databases - </b>MongoDB, PostgreSQL, SQL
               </li>
               <li>
                  <b>APIs and Security - </b>REST API design and integration, OAuth2.0, JWT, role-based access control (RBAC)
               </li>
               <li>
                  <b>Tools and Platforms - </b>Retool (apps and workflows), Git, Postman, Jira, VS Code
               </li>
               <li>
                  <b>Methodologies - </b>Agile/Scrum
               </li>
            </ul>
         </section>

         {/* Professional Experience Section */}
         <section className="section">
            <h2 className="section-title">Professional Experience</h2>
            <div className="section-content">
               <div className="subsection">
                  <p className="institution">
                     Senior Software Engineer - Mphasis (client: HP)
                     <span className="location">
                        Jul 2025 – Present
                     </span>
                  </p>
                  <p className="details">
                     Build HP's internal business portals in Retool: UI pages with JavaScript for page logic, SQL/PostgreSQL queries and external REST APIs
                     as data sources, plus Retool Workflows for backend jobs.
                  </p>
                  <ul className="bullet-list">
                     <li>
                        Built five UI pages in <strong>CXE 360</strong>, HP's one-stop portal for account, onboarding, contract, order-acceptance and invoice
                        management used by specialists, managers and leadership: Master Agreements, Provider Contracts, Asset Deployment, Order Acceptance
                        Checklist (assigned and unassigned task tracking) and Release Notes.
                     </li>
                     <li>
                        Owned each page end to end, from <strong>SQL/PostgreSQL queries</strong> and API calls to <strong>JavaScript</strong> page logic
                        and UI.
                     </li>
                     <li>
                        Built the <strong>CBA Leasing</strong> and Release Notes pages in <strong>Lease 360</strong>, HP's single hub for leasing tools and
                        lease-deal lifecycle data, and reworked the legacy leasing pages.
                     </li>
                     <li>
                        Built <strong>Retool Workflows</strong> that generate <strong>CSV/Excel</strong> exports based on the filters users select in the UI.
                     </li>
                     <li>
                        Integrated <strong>external REST APIs</strong> as data sources and used JavaScript to process their responses for display in the UI.
                     </li>
                  </ul>
               </div>
            </div>
            <div className="section-content">
               <div className="subsection">
                  <p className="institution">
                     Jio Platforms Limited (Assistant Manager, later Deputy Manager)
                     <span className="location">
                        Aug 2020 – Jun 2025
                     </span>
                  </p>
                  <p className="role">
                     Full-Stack Developer
                     <span className="location">
                        Sep 2023 – Jun 2025
                     </span>
                  </p>
                  <ul className="bullet-list">
                     <li>
                        Built the{' '}
                        <ExternalLink href="https://play.google.com/store/apps/details?id=com.jio.jiofit&pcampaignid=web_share">
                           <strong>JioFit</strong>
                        </ExternalLink>{' '}
                        admin platform full-stack: a <strong>React and TypeScript</strong> admin frontend, plus the{' '}
                        <strong>Node.js, Express and MongoDB</strong> backend for the App and Admin, including CRUD APIs and database query optimization.
                     </li>
                     <li>
                        Secured and standardized JioFit APIs with <strong>OAuth2.0</strong> token-based access, <strong>role-based access control (RBAC)</strong>{' '}
                        and a <strong>custom error-code system</strong>.
                     </li>
                  </ul>
                  <p className="role">
                     React Developer
                     <span className="location">
                        Aug 2020 – Aug 2023
                     </span>
                  </p>
                  <ul className="bullet-list">
                     <li>
                        Independently built the{' '}
                        <ExternalLink href="https://portal-g.instreamo.jio.com/">
                           <strong>Jio Reels (Instreamo)</strong>
                        </ExternalLink>{' '}
                        frontend pages (Channel, Job, Analytics, Dashboard) in <strong>React.js and Redux</strong>, with API integration for ad publishers,
                        including filter-driven tables with dynamic columns and interactive dashboards.
                     </li>
                     <li>
                        Developed the Dashboard, Audience Query, Users, Audience Overview and Audience Taxonomy pages of an internal{' '}
                        <strong>audience-management portal</strong> (React.js, Node.js, MongoDB).
                     </li>
                     <li>
                        Delivered core features of the{' '}
                        <ExternalLink href="https://jioads.jio.com/">
                           <strong>Jio Unified Ads</strong>
                        </ExternalLink>{' '}
                        campaign platform for MyJio and Jio Pages in React.js.
                     </li>
                     <li>
                        Modernized the UI codebase across Jio web platforms: migrated <strong>Material UI to Ant Design</strong>, refactored legacy code into
                        modular components and built <strong>reusable React components</strong>.
                     </li>
                     <li>
                        <strong>Mentored 3+ junior developers</strong> on coding practices and ES6+ standards, and worked with cross-functional teams on
                        delivery.
                     </li>
                  </ul>
               </div>
            </div>
         </section>

         {/* Education Section */}
         <section className="section">
            <h2 className="section-title">Education</h2>
            <div className="section-content">
               <div className="subsection">
                  <p className="institution">
                     SRM Institute of Science and Technology, Delhi NCR
                     <span className="location">
                        (Jul 2016 – Jun 2020)
                     </span>
                  </p>
                  <p className="details">
                     B.Tech, Computer Science and Engineering - <b>78%</b>
                  </p>
               </div>
            </div>
         </section>

         <a className="download-btn no-print" href={`/${RESUME_FILE_NAME}.pdf`} download={`${RESUME_FILE_NAME}.pdf`}>
            <MdFileDownload className="download-icon" aria-hidden="true" />
            Download Resume
         </a>
      </div>
   );
};

export default App;
