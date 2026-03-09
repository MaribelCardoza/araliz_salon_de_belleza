interface SidebarProps {
    searchTerm: string;
    setSearchTerm: (value: string) => void;
    services: any[];
}

export default function Sidebar({ searchTerm, setSearchTerm, services }: SidebarProps) {
    return (
        <div className="sticky top-6 space-y-8">
        {/* Buscador */}
        <div>
            <h3 className="text-lg font-semibold mb-3">Buscar</h3>
            <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="¿Qué servicio buscas?"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition-all"
            />
        </div>

        {/* Lista de Servicios (Navegación rápida) */}
        <div className="hidden md:block">
            <h3 className="text-lg font-semibold mb-3">Acceso Rápido</h3>
            <ul className="space-y-2">
            {services.map(service => (
                <li key={service.id}>
                <button
                    onClick={() => setSearchTerm(service.name)}
                    className="text-gray-600 hover:text-green-600 hover:underline text-sm text-left"
                >
                    {service.name}
                </button>
                </li>
            ))}
            </ul>
        </div>
        </div>
    );
}
