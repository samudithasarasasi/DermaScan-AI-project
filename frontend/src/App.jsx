
import { useState } from "react";

import {
  LayoutDashboard,
  ScanFace,
  History,
  BookOpen,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  Upload,
  Activity,
  ShieldCheck,
  FileImage,
  ArrowUpRight,
  ChevronRight,
  CircleHelp,
  LogOut,
  Sparkles,
  Bot
} from "lucide-react";

import SkinAnalysis from "./pages/SkinAnalysis";
import Assistant from "./pages/Assistant";

import "./App.css";

function App() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Skin Analysis", icon: ScanFace },
    { name: "Prediction History", icon: History },
    { name: "Disease Information", icon: BookOpen },
    { name: "AI Assistant", icon: Bot },
  ];

  const handleNavigation = (name) => {
    setActiveMenu(name);
    setSidebarOpen(false);
  };

  return (
    <div className="app-container">

      {/* SIDEBAR */}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="brand">

          <div className="brand-icon">
            <Activity size={25} />
          </div>

          <div>
            <h2>DermaScan <span>AI</span></h2>
            <p>Intelligent Skin Analysis</p>
          </div>

          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>

        </div>

        <div className="menu-section">

          <p className="menu-label">MAIN MENU</p>

          {menuItems.map((item) => {

            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`menu-item ${
                  activeMenu === item.name ? "active" : ""
                }`}
                onClick={() => handleNavigation(item.name)}
              >

                <Icon size={20} />

                <span>{item.name}</span>

                {activeMenu === item.name && (
                  <div className="active-indicator"></div>
                )}

              </button>

            );

          })}

        </div>

        <div className="menu-section">

          <p className="menu-label">PREFERENCES</p>

          <button
            className={`menu-item ${
              activeMenu === "Settings" ? "active" : ""
            }`}
            onClick={() => handleNavigation("Settings")}
          >
            <Settings size={20} />
            <span>Settings</span>
          </button>

          <button
            className={`menu-item ${
              activeMenu === "Help Center" ? "active" : ""
            }`}
            onClick={() => handleNavigation("Help Center")}
          >
            <CircleHelp size={20} />
            <span>Help Center</span>
          </button>

        </div>

        {/* SIDEBAR BOTTOM */}

        <div className="sidebar-bottom">

          <div className="support-card">

            <div className="support-icon">
              <ShieldCheck size={22} />
            </div>

            <h4>Your Privacy Matters</h4>

            <p>
              Your uploaded images are used for analysis
              through this research application.
            </p>

          </div>

          <button className="logout-button">
            <LogOut size={19} />
            <span>Log Out</span>
          </button>

          <div className="sidebar-footer">
            © 2026 DermaScan AI
          </div>

        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="main-content">

        {/* TOP NAVIGATION */}

        <header className="topbar">

          <div className="topbar-left">

            <button
              className="mobile-menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={23} />
            </button>

            <div>

              <p className="breadcrumb">
                Pages / {activeMenu}
              </p>

              <h3>{activeMenu}</h3>

            </div>

          </div>

          <div className="topbar-right">

            <div className="search-box">

              <Search size={18} />

              <input
                type="text"
                placeholder="Search..."
              />

              <span>⌘ K</span>

            </div>

            <button className="notification-button">
              <Bell size={21} />
              <span></span>
            </button>

            <div className="user-profile">

              <div className="user-avatar">U</div>

              <div className="user-info">
                <h4>User Account</h4>
                <p>Research User</p>
              </div>

            </div>

          </div>

        </header>

        {/* DASHBOARD PAGE */}

        {activeMenu === "Dashboard" && (

          <div className="dashboard-content">

            <section className="welcome-section">

              <div>

                <div className="welcome-tag">
                  <Sparkles size={15} />
                  AI POWERED SKIN ANALYSIS
                </div>

                <h1>
                  Welcome to <span>DermaScan AI</span>
                </h1>

                <p>
                  Explore AI-based skin lesion image classification
                  and access educational skin health information.
                </p>

              </div>

              <div className="welcome-decoration">
                <Activity size={90} strokeWidth={1.2} />
              </div>

            </section>

            {/* STATISTICS */}

            <section className="stats-grid">

              <div className="stat-card">

                <div className="stat-icon purple">
                  <ScanFace size={23} />
                </div>

                <div className="stat-details">
                  <p>Total Analyses</p>
                  <h2>--</h2>
                  <span>Analysis history</span>
                </div>

                <ArrowUpRight className="stat-arrow" size={20} />

              </div>

              <div className="stat-card">

                <div className="stat-icon blue">
                  <FileImage size={23} />
                </div>

                <div className="stat-details">
                  <p>Images Uploaded</p>
                  <h2>--</h2>
                  <span>Uploaded images</span>
                </div>

                <ArrowUpRight className="stat-arrow" size={20} />

              </div>

              <div className="stat-card">

                <div className="stat-icon green">
                  <ShieldCheck size={23} />
                </div>

                <div className="stat-details">
                  <p>AI Model</p>
                  <h2>Ready</h2>
                  <span>EfficientNetB0</span>
                </div>

                <div className="status-dot"></div>

              </div>

            </section>

            {/* MAIN GRID */}

            <section className="dashboard-grid">

              <div className="upload-card">

                <div className="section-heading">

                  <div>
                    <h2>Start Skin Analysis</h2>

                    <p>
                      Upload a skin lesion image to explore
                      the AI classification result.
                    </p>
                  </div>

                  <div className="heading-icon">
                    <ScanFace size={23} />
                  </div>

                </div>

                <div className="upload-area">

                  <div className="upload-icon">
                    <Upload size={30} />
                  </div>

                  <h3>Upload Skin Image</h3>

                  <p>
                    Select a JPG, JPEG or PNG image
                    from your device.
                  </p>

                  <button
                    className="primary-button"
                    onClick={() => handleNavigation("Skin Analysis")}
                  >
                    <Upload size={18} />
                    Start New Analysis
                  </button>

                  <span className="file-info">
                    Maximum file size: 10 MB
                  </span>

                </div>

                <div className="upload-footer">
                  <ShieldCheck size={18} />

                  <span>
                    Research and educational use only.
                  </span>
                </div>

              </div>

              {/* MODEL INFORMATION */}

              <div className="model-card">

                <div className="section-heading">

                  <div>
                    <h2>AI Model Information</h2>
                    <p>Current classification model</p>
                  </div>

                  <div className="model-badge">
                    <Activity size={19} />
                  </div>

                </div>

                <div className="model-visual">

                  <div className="model-circle">
                    <ScanFace size={42} />
                  </div>

                  <h2>EfficientNetB0</h2>

                  <span className="model-status">
                    <span></span>
                    Model Integrated
                  </span>

                </div>

                <div className="model-details">

                  <div>
                    <span>Input Image Size</span>
                    <strong>224 × 224</strong>
                  </div>

                  <div>
                    <span>Classification Classes</span>
                    <strong>07 Classes</strong>
                  </div>

                  <div>
                    <span>Backend</span>
                    <strong>FastAPI</strong>
                  </div>

                  <div>
                    <span>Framework</span>
                    <strong>TensorFlow</strong>
                  </div>

                </div>

                <button
                  className="text-button"
                  onClick={() => handleNavigation("Disease Information")}
                >
                  Explore Disease Information
                  <ChevronRight size={18} />
                </button>

              </div>

            </section>

            {/* BOTTOM SECTION */}

            <section className="bottom-grid">

              <div className="recent-card">

                <div className="section-heading">

                  <div>
                    <h2>Recent Predictions</h2>
                    <p>Your latest image analysis activities</p>
                  </div>

                  <button
                    className="view-all-button"
                    onClick={() => handleNavigation("Prediction History")}
                  >
                    View All
                    <ChevronRight size={17} />
                  </button>

                </div>

                <div className="empty-state">

                  <div className="empty-icon">
                    <History size={27} />
                  </div>

                  <h3>No Prediction History</h3>

                  <p>
                    Your completed image analyses will
                    appear here.
                  </p>

                </div>

              </div>

              <div className="information-card">

                <div className="info-icon">
                  <BookOpen size={24} />
                </div>

                <h2>Learn About Skin Lesions</h2>

                <p>
                  Explore educational information about
                  the seven categories used by the
                  DermaScan AI classification model.
                </p>

                <button
                  className="text-button"
                  onClick={() => handleNavigation("Disease Information")}
                >
                  Explore Information
                  <ChevronRight size={18} />
                </button>

              </div>

            </section>

            {/* DISCLAIMER */}

            <footer className="dashboard-disclaimer">

              <ShieldCheck size={18} />

              <p>
                <strong>Important Disclaimer:</strong>
                DermaScan AI is an educational and research
                support application. Its AI predictions are
                not medical diagnoses and should not be used
                to make medical decisions.
              </p>

            </footer>

          </div>

        )}

        {/* SKIN ANALYSIS PAGE */}

        {activeMenu === "Skin Analysis" && (
          <SkinAnalysis />
        )}

        {/* AI ASSISTANT PAGE */}

        {activeMenu === "AI Assistant" && (
          <Assistant />
        )}

        {/* OTHER MODULES */}

        {activeMenu !== "Dashboard" &&
         activeMenu !== "Skin Analysis" &&
         activeMenu !== "AI Assistant" && (

          <div className="placeholder-page">

            <div className="placeholder-icon">
              <Activity size={35} />
            </div>

            <h2>{activeMenu}</h2>

            <p>
              This module will be developed in the next stage.
            </p>

            <button
              className="primary-button"
              onClick={() => handleNavigation("Dashboard")}
            >
              Back to Dashboard
            </button>

          </div>

        )}

      </main>

      {/* MOBILE SIDEBAR OVERLAY */}

      {sidebarOpen && (

        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        ></div>

      )}

    </div>
  );
}

export default App;
