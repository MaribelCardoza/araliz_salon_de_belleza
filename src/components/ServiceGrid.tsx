import { Service } from '@/types/service';
//import { useState, useEffect } from 'react';
import Image from 'next/image';

interface ServiceGridProps {
    services: Service[];
    }

    export default function ServiceGrid({ services = [] }: ServiceGridProps) { // <-- Agregamos "= []" por defecto
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
        {/* Usamos el encadenamiento opcional ?. por seguridad adicional */}
        {services?.map((service) => (
            <div key={service.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow border border-gray-100">
            {/* Imagen del Servicio */}
            <div className="relative h-48 w-full">
                <img 
                src={service.image} 
                alt={service.name}
                className="object-cover w-full h-full"
                />
            </div>
            
            <div className="p-4">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                {service.category}
                </span>
                <h3 className="mt-1 text-xl font-bold text-gray-900">{service.name}</h3>
                <p className="mt-2 text-gray-600 text-sm line-clamp-2">
                {service.description}
                </p>
                
                <button className="mt-4 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded transition-colors flex items-center justify-center gap-2">
                Agendar vía WhatsApp
                </button>
            </div>
            </div>
        ))}
        
        {services.length === 0 && (
            <p className="col-span-full text-center text-gray-500 py-10">
            No se encontraron servicios que coincidan con tu búsqueda.
            </p>
        )}
        </div>
    );
}
