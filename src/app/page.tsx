"use client";

import { useState, useMemo } from 'react';
import servicesData from '@/data/services.json';
import Hero from '@/components/Hero';
import Sidebar from '@/components/Sidebar';
import ServiceGrid from '@/components/ServiceGrid';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  // Usamos useMemo para que el filtrado solo se ejecute cuando searchTerm cambie
  const filteredServices = useMemo(() => {
    return servicesData.filter(service =>
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <main className="min-h-screen bg-gray-50">
      <Hero />
      <div className="container mx-auto px-4 py-12 flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-1/4">
          {/* Pasamos el estado y la función para cambiarlo */}
          <Sidebar 
            searchTerm={searchTerm} 
            setSearchTerm={setSearchTerm} 
            services={servicesData} 
          />
        </aside>
        <section className="w-full md:w-3/4">
          <ServiceGrid services={filteredServices} />
        </section>
      </div>
    </main>
  );
}
