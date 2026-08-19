import React, { useState, useEffect } from 'react';
import { Language, PageId, CustomPlaygroundOrder, ProjectItem, ContactInquiry } from './types';
import { INITIAL_PROJECTS, INITIAL_ORDERS } from './data/mockData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { TashkentCityCaseStudy } from './components/TashkentCityCaseStudy';
import { LatestProjectsSneakPeek } from './components/LatestProjectsSneakPeek';
import { ProjectsPage } from './components/ProjectsPage';
import { PlaygroundCustomizer } from './components/PlaygroundCustomizer';
import { AboutUsPage } from './components/AboutUsPage';
import { ContactPage } from './components/ContactPage';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';
import { PresentationCanvasModal } from './components/PresentationCanvasModal';

export default function App() {
  // Navigation & Language State
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [lang, setLang] = useState<Language>('uz');
  const [isPresentationOpen, setIsPresentationOpen] = useState<boolean>(false);

  // Central Application Data State
  const [projectsList, setProjectsList] = useState<ProjectItem[]>(INITIAL_PROJECTS);
  const [ordersList, setOrdersList] = useState<CustomPlaygroundOrder[]>(INITIAL_ORDERS);
  const [inquiriesList, setInquiriesList] = useState<ContactInquiry[]>([
    {
      id: 'INQ-101',
      createdAt: '2026-03-01',
      fullName: 'Sardorbek Alimov',
      phone: '+998 90 987 65 43',
      email: 'sardor@park.uz',
      subject: 'Yangi bog\'cha maydonchasi narxi',
      message: 'Yakkasaroy tumanida 120 m² maydon uchun smeta kerak.',
      isRead: false,
    },
  ]);
  const [prefillProject, setPrefillProject] = useState<ProjectItem | null>(null);

  // Handle Order addition from Customizer
  const handleAddOrder = (newOrder: CustomPlaygroundOrder) => {
    setOrdersList((prev) => [newOrder, ...prev]);
  };

  // Handle Order status update from Admin Panel
  const handleUpdateOrderStatus = (orderId: string, status: CustomPlaygroundOrder['status']) => {
    setOrdersList((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  // Handle Add Project from Admin Panel
  const handleAddProject = (newProject: ProjectItem) => {
    setProjectsList((prev) => [newProject, ...prev]);
  };

  // Handle Contact Inquiry
  const handleAddInquiry = (newInquiry: ContactInquiry) => {
    setInquiriesList((prev) => [newInquiry, ...prev]);
  };

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // If viewing the Admin Panel mockup
  if (currentPage === 'admin') {
    return (
      <div className="min-h-screen bg-slate-900 font-sans text-slate-100 antialiased selection:bg-amber-400 selection:text-red-950">
        <AdminPanel
          lang={lang}
          setCurrentPage={setCurrentPage}
          orders={ordersList}
          onUpdateOrderStatus={handleUpdateOrderStatus}
          projects={projectsList}
          onAddProject={handleAddProject}
          inquiries={inquiriesList}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-900 antialiased selection:bg-amber-400 selection:text-red-950">
      
      {/* Top Sticky Header with Navigation, Brand, Language Toggle, and Presentation Mode */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        lang={lang}
        setLang={setLang}
        onOpenPresentation={() => setIsPresentationOpen(true)}
      />

      {/* Main Content Body based on currentPage */}
      <main className="flex-1">
        
        {/* 1. HOME SCREEN */}
        {currentPage === 'home' && (
          <>
            {/* Hero Section with Interactive Live Playground Visualizer */}
            <Hero
              setCurrentPage={setCurrentPage}
              lang={lang}
            />

            {/* Quality, Safety & Design Features */}
            <Features setCurrentPage={setCurrentPage} lang={lang} />

            {/* Toshkent City Central Park Featured Case Study */}
            <TashkentCityCaseStudy
              setCurrentPage={setCurrentPage}
              lang={lang}
            />

            {/* Latest Projects Sneakpeek Gallery */}
            <LatestProjectsSneakPeek
              setCurrentPage={setCurrentPage}
              lang={lang}
            />
          </>
        )}

        {/* 2. COMPLETED PROJECTS PORTFOLIO PAGE */}
        {currentPage === 'projects' && (
          <ProjectsPage
            setCurrentPage={setCurrentPage}
            lang={lang}
            projectsList={projectsList}
            onSelectProjectToCustomize={(project) => {
              setPrefillProject(project);
            }}
          />
        )}

        {/* 3. ORDER & PLAYGROUND CUSTOMIZER PAGE */}
        {currentPage === 'order' && (
          <PlaygroundCustomizer
            lang={lang}
            onAddOrder={handleAddOrder}
            prefillProject={prefillProject}
          />
        )}

        {/* 4. ABOUT US & BIZNING JAMOA (OUR TEAM) PAGE */}
        {currentPage === 'about' && (
          <AboutUsPage
            setCurrentPage={setCurrentPage}
            lang={lang}
          />
        )}

        {/* 5. CONTACT PAGE */}
        {currentPage === 'contact' && (
          <ContactPage
            lang={lang}
            onAddInquiry={handleAddInquiry}
          />
        )}

      </main>

      {/* Footer */}
      <Footer
        lang={lang}
        setCurrentPage={setCurrentPage}
        onOpenPresentation={() => setIsPresentationOpen(true)}
      />

      {/* Presentation Canvas Modal */}
      <PresentationCanvasModal
        isOpen={isPresentationOpen}
        onClose={() => setIsPresentationOpen(false)}
        lang={lang}
        onNavigateToScreen={(screen) => {
          setCurrentPage(screen);
        }}
      />

    </div>
  );
}
