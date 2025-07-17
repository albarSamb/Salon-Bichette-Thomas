import React, { useState } from 'react';
import { 
  User, ShoppingBag, Calendar, DollarSign, Settings, 
  Users, Package, MessageSquare, LogOut, Menu, X,
  Plus, Edit, Trash2, Eye, Search, Filter, Download,
  TrendingUp, TrendingDown, Star, Phone, Mail
} from 'lucide-react';

const SalonApp = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // États pour les données
  const [products, setProducts] = useState([
    { id: 1, name: "Sac de Marque", price: "10,000 Fcfa", category: "Sac à main", stock: 15, image: "👜" },
    { id: 2, name: "Perruque Premium", price: "25,000 Fcfa", category: "Accessoires", stock: 8, image: "💇‍♀️" },
    { id: 3, name: "Bijoux Dorés", price: "5,000 Fcfa", category: "Accessoires", stock: 20, image: "💍" },
    { id: 4, name: "Sac Élégant", price: "15,000 Fcfa", category: "Sac à main", stock: 12, image: "👛" },
    { id: 5, name: "Accessoires Mode", price: "8,000 Fcfa", category: "Accessoires", stock: 25, image: "✨" },
    { id: 6, name: "Sac de Luxe", price: "30,000 Fcfa", category: "Sac à main", stock: 5, image: "👜" }
  ]);

  const [appointments, setAppointments] = useState([
    { id: 1, client: "Aissata Sow", phone: "+221 77 456 7890", service: "Coupe", date: "20/05/2025", time: "09:00", status: "confirmé" },
    { id: 2, client: "Mariama Diouf", phone: "+221 76 321 6549", service: "Coloration", date: "20/05/2025", time: "11:30", status: "confirmé" },
    { id: 3, client: "Fatou Mbengue", phone: "+221 78 987 1234", service: "Extensions", date: "21/05/2025", time: "14:00", status: "en attente" },
    { id: 4, client: "Ndeye Gueye", phone: "+221 76 654 3210", service: "Tresse", date: "21/05/2025", time: "16:30", status: "confirmé" },
    { id: 5, client: "Aminata Fall", phone: "+221 77 123 4567", service: "Manucure", date: "22/05/2025", time: "10:00", status: "confirmé" }
  ]);

  const [expenses, setExpenses] = useState([
    { id: 1, description: "Achat produits capillaires", amount: "50,000 Fcfa", user: "Proprietaire", date: "15/05/2025" },
    { id: 2, description: "Réparation séchoir", amount: "15,000 Fcfa", user: "Gerante", date: "12/05/2025" },
    { id: 3, description: "Stock perruques", amount: "200,000 Fcfa", user: "Proprietaire", date: "10/05/2025" },
    { id: 4, description: "Produits de manucure", amount: "25,000 Fcfa", user: "Gerante", date: "08/05/2025" },
    { id: 5, description: "Électricité salon", amount: "35,000 Fcfa", user: "Proprietaire", date: "05/05/2025" }
  ]);

  const [categories] = useState([
    { id: 1, name: "Sac à main", articles: 18, color: "bg-pink-500" },
    { id: 2, name: "Accessoires", articles: 15, color: "bg-purple-500" },
    { id: 3, name: "Produits beauté", articles: 22, color: "bg-blue-500" },
    { id: 4, name: "Perruques", articles: 12, color: "bg-green-500" },
    { id: 5, name: "Bijoux", articles: 8, color: "bg-yellow-500" }
  ]);

  // Données utilisateurs
  const users = {
    proprietaire: { name: "Bichette Thomas", role: "Propriétaire", access: "full" },
    gerante: { name: "Amine", role: "Gérante", access: "limited" },
    client: { name: "Cliente", role: "Client", access: "client" }
  };

  // Composant de connexion
  const LoginPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-pink-300 flex items-center justify-center fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96 hover-scale">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">💇‍♀️</div>
          <h1 className="text-3xl font-bold text-pink-800 mb-2">BICHETTE THOMAS</h1>
          <hr className="w-24 h-1 bg-pink-600 mx-auto mb-4" />
          <p className="text-pink-600 text-lg">Connectez-vous</p>
        </div>
        
        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Nom d'utilisateur" 
            className="w-full p-3 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
          />
          <input 
            type="password" 
            placeholder="Mot de passe" 
            className="w-full p-3 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
          />
          
          <div className="space-y-3">
            <button 
              onClick={() => { setCurrentUser('proprietaire'); setCurrentPage('dashboard'); }}
              className="w-full bg-pink-600 text-white p-3 rounded-lg hover:bg-pink-700 transition-all font-semibold"
            >
              Connexion !
            </button>
            
            <div className="text-center text-pink-600 font-medium">
              OU
            </div>
            
            <button 
              onClick={() => { setCurrentUser('client'); setCurrentPage('client-home'); }}
              className="w-full bg-pink-500 text-white p-3 rounded-lg hover:bg-pink-600 transition-all font-semibold"
            >
              S'inscrire !
            </button>
          </div>
        </div>
        
        <div className="mt-6 text-center">
          <div className="flex justify-center space-x-4 text-sm text-pink-600">
            <button 
              onClick={() => { setCurrentUser('proprietaire'); setCurrentPage('dashboard'); }}
              className="hover:text-pink-800 transition"
            >
              Demo Propriétaire
            </button>
            <button 
              onClick={() => { setCurrentUser('gerante'); setCurrentPage('dashboard'); }}
              className="hover:text-pink-800 transition"
            >
              Demo Gérante
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Sidebar
  const Sidebar = () => {
    const menuItems = [
      { id: 'dashboard', icon: TrendingUp, label: 'Dashboard', access: ['proprietaire', 'gerante'] },
      { id: 'articles', icon: Package, label: 'Articles', access: ['proprietaire', 'gerante'] },
      { id: 'categories', icon: Settings, label: 'Catégories', access: ['proprietaire', 'gerante'] },
      { id: 'appointments', icon: Calendar, label: 'Rendez-vous', access: ['proprietaire', 'gerante'] },
      { id: 'clients', icon: Users, label: 'Clients', access: ['proprietaire', 'gerante'] },
      { id: 'employees', icon: User, label: 'Employés', access: ['proprietaire'] },
      { id: 'finances', icon: DollarSign, label: 'Finances', access: ['proprietaire'] },
      { id: 'messages', icon: MessageSquare, label: 'Messages', access: ['proprietaire', 'gerante'] },
    ];

    const userAccess = users[currentUser]?.access;
    const visibleItems = menuItems.filter(item => 
      item.access.includes(currentUser) || 
      (userAccess === 'full' && item.access.includes('proprietaire'))
    );

    return (
      <div className={`bg-pink-100 h-screen transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-16'} flex flex-col`}>
        <div className="p-4 border-b border-pink-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center text-white font-bold">
              {users[currentUser]?.name.charAt(0)}
            </div>
            {sidebarOpen && (
              <div>
                <h2 className="text-lg font-bold text-pink-800">{users[currentUser]?.name}</h2>
                <p className="text-sm text-pink-600">{users[currentUser]?.role}</p>
              </div>
            )}
          </div>
        </div>
        
        <nav className="flex-1 space-y-2 px-2 py-4">
          {visibleItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-pink-200 transition-all ${
                currentPage === item.id ? 'bg-pink-200 text-pink-800 shadow-sm' : 'text-pink-700'
              }`}
            >
              <item.icon size={20} />
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>
        
        <div className="p-4 border-t border-pink-200">
          <button
            onClick={() => { setCurrentUser(null); setCurrentPage('login'); }}
            className="w-full flex items-center space-x-3 p-3 text-pink-600 hover:text-pink-800 hover:bg-pink-200 rounded-lg transition-all"
          >
            <LogOut size={20} />
            {sidebarOpen && <span>Déconnexion</span>}
          </button>
        </div>
      </div>
    );
  };

  // Header
  const Header = () => (
    <div className="bg-white shadow-sm border-b border-pink-100 p-4 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 hover:bg-pink-100 rounded-lg transition-all"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-pink-800">Salon Bichette Thomas</h1>
          <p className="text-sm text-pink-600">Système de gestion</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search size={20} className="absolute left-3 top-3 text-pink-400" />
          <input 
            type="text" 
            placeholder="Rechercher..." 
            className="pl-10 pr-4 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
          />
        </div>
        <div className="text-right">
          <p className="font-semibold text-pink-800">{users[currentUser]?.name}</p>
          <p className="text-sm text-pink-600">{users[currentUser]?.role}</p>
        </div>
      </div>
    </div>
  );

  // Dashboard
  const Dashboard = () => (
    <div className="p-6 space-y-6 fade-in">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="gradient-card text-white p-6 rounded-xl hover-scale">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-pink-100">Revenus/mois</p>
              <p className="text-3xl font-bold">500K</p>
              <p className="text-sm text-pink-200 mt-1">Fcfa</p>
            </div>
            <TrendingUp size={40} className="text-pink-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-xl hover-scale">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">CA Total</p>
              <p className="text-3xl font-bold">10K</p>
              <p className="text-sm text-purple-200 mt-1">Fcfa</p>
            </div>
            <DollarSign size={40} className="text-purple-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-xl hover-scale">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">RDV Aujourd'hui</p>
              <p className="text-3xl font-bold">{appointments.length}</p>
              <p className="text-sm text-blue-200 mt-1">Rendez-vous</p>
            </div>
            <Calendar size={40} className="text-blue-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-xl hover-scale">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Produits Stock</p>
              <p className="text-3xl font-bold">{products.length}</p>
              <p className="text-sm text-green-200 mt-1">Articles</p>
            </div>
            <Package size={40} className="text-green-200" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-pink-100">
          <h3 className="text-lg font-semibold text-pink-800 mb-4 flex items-center">
            <TrendingUp className="mr-2" size={20} />
            Revenus : Services vs Produits
          </h3>
          <div className="h-64 bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-4">📊</div>
              <p className="text-pink-600 font-medium">Graphique des revenus</p>
              <p className="text-sm text-pink-500 mt-2">Services: 70% • Produits: 30%</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-pink-100">
          <h3 className="text-lg font-semibold text-pink-800 mb-4 flex items-center">
            <DollarSign className="mr-2" size={20} />
            Répartition des Dépenses
          </h3>
          <div className="h-64 bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-4">🥧</div>
              <p className="text-pink-600 font-medium">Graphique circulaire</p>
              <p className="text-sm text-pink-500 mt-2">Produits • Équipement • Salaires</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-pink-100">
        <h3 className="text-lg font-semibold text-pink-800 mb-4">Prochains Rendez-vous</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {appointments.slice(0, 3).map(appointment => (
            <div key={appointment.id} className="border border-pink-200 rounded-lg p-4 hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-pink-800">{appointment.client}</h4>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  appointment.status === 'confirmé' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {appointment.status}
                </span>
              </div>
              <p className="text-sm text-pink-600 mb-1">{appointment.service}</p>
              <p className="text-sm text-gray-500">{appointment.date} à {appointment.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Gestion des articles
  const ArticlesPage = () => (
    <div className="p-6 fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-pink-800">Gestion des Articles</h2>
        <div className="flex space-x-4">
          <select className="p-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-500">
            <option>Toutes catégories</option>
            <option>Sac à main</option>
            <option>Accessoires</option>
            <option>Produits beauté</option>
          </select>
          <button className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 flex items-center space-x-2 transition-all">
            <Plus size={20} />
            <span>Ajouter Article</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white border border-pink-200 rounded-xl p-4 hover:shadow-lg transition-all hover-scale">
            <div className="text-6xl mb-4 text-center">{product.image}</div>
            <h3 className="font-semibold text-pink-800 mb-2">{product.name}</h3>
            <p className="text-pink-600 mb-2 font-bold">{product.price}</p>
            <p className="text-sm text-gray-500 mb-2">Stock: {product.stock}</p>
            <p className="text-xs text-pink-500 mb-4">{product.category}</p>
            <div className="flex space-x-2">
              <button className="flex-1 bg-pink-100 text-pink-600 py-2 rounded-lg hover:bg-pink-200 transition-all">
                <Edit size={16} className="mx-auto" />
              </button>
              <button className="flex-1 bg-blue-100 text-blue-600 py-2 rounded-lg hover:bg-blue-200 transition-all">
                <Eye size={16} className="mx-auto" />
              </button>
              <button className="flex-1 bg-red-100 text-red-600 py-2 rounded-lg hover:bg-red-200 transition-all">
                <Trash2 size={16} className="mx-auto" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Gestion des catégories
  const CategoriesPage = () => (
    <div className="p-6 fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-pink-800">Gestion des Catégories</h2>
        <button className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 flex items-center space-x-2 transition-all">
          <Plus size={20} />
          <span>Ajouter Catégorie</span>
        </button>
      </div>

      <div className="mb-4">
        <select className="p-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-500">
          <option>Plus récents</option>
          <option>Plus d'articles</option>
          <option>Moins d'articles</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {categories.map((category, index) => (
          <div key={category.id} className="bg-white border border-pink-200 rounded-xl p-4 text-center hover:shadow-lg transition-all hover-scale">
            <div className={`w-16 h-16 ${category.color} rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold`}>
              {category.name.charAt(0)}
            </div>
            <h3 className="font-semibold text-pink-800 mb-2">{category.name}</h3>
            <p className="text-sm text-pink-600">{category.articles} articles</p>
            <div className="mt-4 flex space-x-2">
              <button className="flex-1 bg-pink-100 text-pink-600 py-1 rounded text-xs hover:bg-pink-200 transition-all">
                Modifier
              </button>
              <button className="flex-1 bg-red-100 text-red-600 py-1 rounded text-xs hover:bg-red-200 transition-all">
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Gestion des rendez-vous
  const AppointmentsPage = () => (
    <div className="p-6 fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-pink-800">Gestion des Rendez-vous</h2>
        <div className="flex space-x-4">
          <select className="p-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-500">
            <option>Aujourd'hui</option>
            <option>Cette semaine</option>
            <option>Ce mois</option>
          </select>
          <button className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 flex items-center space-x-2 transition-all">
            <Plus size={20} />
            <span>Ajouter un Rendez-vous</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-pink-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-pink-50">
            <tr>
              <th className="text-left p-4 text-pink-800 font-semibold">Nom Complet</th>
              <th className="text-left p-4 text-pink-800 font-semibold">Numéro de Téléphone</th>
              <th className="text-left p-4 text-pink-800 font-semibold">Type de Coiffure</th>
              <th className="text-left p-4 text-pink-800 font-semibold">Date</th>
              <th className="text-left p-4 text-pink-800 font-semibold">Heure</th>
              <th className="text-left p-4 text-pink-800 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map(appointment => (
              <tr key={appointment.id} className="border-t border-pink-100 hover:bg-pink-50 transition-all">
                <td className="p-4 font-medium">{appointment.client}</td>
                <td className="p-4 text-pink-600">{appointment.phone}</td>
                <td className="p-4">{appointment.service}</td>
                <td className="p-4">{appointment.date}</td>
                <td className="p-4 font-semibold">{appointment.time}</td>
                <td className="p-4">
                  <div className="flex space-x-2">
                    <button className="text-green-600 hover:bg-green-100 p-2 rounded transition-all" title="Confirmer">
                      ✓
                    </button>
                    <button className="text-red-600 hover:bg-red-100 p-2 rounded transition-all" title="Annuler">
                      ✗
                    </button>
                    <button className="text-pink-600 hover:bg-pink-100 p-2 rounded transition-all" title="Modifier">
                      <Edit size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Page Clients
  const ClientsPage = () => (
    <div className="p-6 fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-pink-800">Gestion des Clients</h2>
        <button className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 flex items-center space-x-2 transition-all">
          <Plus size={20} />
          <span>Nouveau Client</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {appointments.map(appointment => (
          <div key={appointment.id} className="bg-white border border-pink-200 rounded-xl p-6 hover:shadow-lg transition-all hover-scale">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center text-white font-bold">
                {appointment.client.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-pink-800">{appointment.client}</h3>
                <p className="text-sm text-pink-600">{appointment.phone}</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm"><span className="font-medium">Dernier RDV:</span> {appointment.date}</p>
              <p className="text-sm"><span className="font-medium">Service:</span> {appointment.service}</p>
              <div className="flex space-x-2 mt-4">
                <button className="flex-1 bg-pink-100 text-pink-600 py-2 rounded-lg hover:bg-pink-200 transition-all text-sm">
                  Voir Historique
                </button>
                <button className="flex-1 bg-blue-100 text-blue-600 py-2 rounded-lg hover:bg-blue-200 transition-all text-sm">
                  Nouveau RDV
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Page Employés (accessible uniquement par la propriétaire)
  const EmployeesPage = () => {
    if (currentUser !== 'proprietaire') {
      return (
        <div className="p-6 text-center fade-in">
          <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-lg">
            <h3 className="font-semibold mb-2">Accès refusé</h3>
            <p>Cette section est réservée à la propriétaire.</p>
          </div>
        </div>
      );
    }

    const employees = [
      { id: 1, name: "Amine (Gérante)", specialty: "Tresses, Coloration", phone: "+221 77 111 2222", status: "active" },
      { id: 2, name: "Fatima Ndiaye", specialty: "Manucure, Pédicure", phone: "+221 76 333 4444", status: "active" },
      { id: 3, name: "Khady Seck", specialty: "Coupe, Brushing", phone: "+221 78 555 6666", status: "congé" }
    ];

    return (
      <div className="p-6 fade-in">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-pink-800">Gestion des Employés</h2>
          <button className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 flex items-center space-x-2 transition-all">
            <Plus size={20} />
            <span>Nouvel Employé</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {employees.map(employee => (
            <div key={employee.id} className="bg-white border border-pink-200 rounded-xl p-6 hover:shadow-lg transition-all hover-scale">
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-pink-600 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-xl font-bold">
                  {employee.name.charAt(0)}
                </div>
                <h3 className="font-semibold text-pink-800">{employee.name}</h3>
                <p className="text-sm text-pink-600 mb-2">{employee.specialty}</p>
                <span className={`px-3 py-1 rounded-full text-xs ${
                  employee.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {employee.status === 'active' ? 'Actif' : 'En congé'}
                </span>
              </div>
              <div className="space-y-2">
                <p className="text-sm flex items-center">
                  <Phone size={14} className="mr-2 text-pink-600" />
                  {employee.phone}
                </p>
                <div className="flex space-x-2 mt-4">
                  <button className="flex-1 bg-pink-100 text-pink-600 py-2 rounded-lg hover:bg-pink-200 transition-all text-sm">
                    Planning
                  </button>
                  <button className="flex-1 bg-blue-100 text-blue-600 py-2 rounded-lg hover:bg-blue-200 transition-all text-sm">
                    Modifier
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Page Finances (accessible uniquement par la propriétaire)
  const FinancesPage = () => {
    if (currentUser !== 'proprietaire') {
      return (
        <div className="p-6 text-center fade-in">
          <div className="bg-red-100 border border-red-300 text-red-700 px-6 py-4 rounded-lg">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="font-semibold mb-2 text-lg">Accès refusé</h3>
            <p>Cette section finances est réservée exclusivement à la propriétaire.</p>
          </div>
        </div>
      );
    }

    return (
      <div className="p-6 fade-in">
        <h2 className="text-2xl font-bold text-pink-800 mb-6">Visualisation des Finances</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="gradient-card text-white p-6 rounded-xl">
            <p className="text-pink-100">Revenus/mois</p>
            <p className="text-3xl font-bold">500K</p>
            <p className="text-sm text-pink-200">Fcfa</p>
          </div>
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-xl">
            <p className="text-purple-100">Chiffre d'affaires</p>
            <p className="text-3xl font-bold">10K</p>
            <p className="text-sm text-purple-200">Fcfa</p>
          </div>
          <div className="gradient-card text-white p-6 rounded-xl">
            <p className="text-pink-100">Bénéfices</p>
            <p className="text-3xl font-bold">300K</p>
            <p className="text-sm text-pink-200">Fcfa</p>
          </div>
          <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-6 rounded-xl">
            <p className="text-red-100">Dépenses</p>
            <p className="text-3xl font-bold">200K</p>
            <p className="text-sm text-red-200">Fcfa</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-pink-100 p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-pink-800">Historique des Dépenses</h3>
            <button className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 flex items-center space-x-2 transition-all">
              <Plus size={16} />
              <span>Ajouter Dépense</span>
            </button>
          </div>
          <div className="space-y-3">
            {expenses.map(expense => (
              <div key={expense.id} className="flex justify-between items-center p-4 bg-pink-50 rounded-lg hover:bg-pink-100 transition-all">
                <div>
                  <p className="font-medium text-pink-800">{expense.description}</p>
                  <p className="text-sm text-pink-600">
                    Par: <span className="font-medium">{expense.user}</span> - {expense.date}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-pink-800">{expense.amount}</p>
                  <div className="flex space-x-1 mt-1">
                    <button className="text-blue-600 hover:bg-blue-100 p-1 rounded transition-all">
                      <Edit size={12} />
                    </button>
                    <button className="text-red-600 hover:bg-red-100 p-1 rounded transition-all">
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-pink-100">
            <h3 className="text-lg font-semibold text-pink-800 mb-4">Revenus par Catégorie</h3>
            <div className="h-64 bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-4">📊</div>
                <p className="text-pink-600 font-medium">Graphique des revenus par catégorie</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-pink-100">
            <h3 className="text-lg font-semibold text-pink-800 mb-4">Évolution des Revenus et Dépenses</h3>
            <div className="h-64 bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-4">📈</div>
                <p className="text-pink-600 font-medium">Graphique linéaire d'évolution</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Page Messages
  const MessagesPage = () => (
    <div className="p-6 fade-in">
      <h2 className="text-2xl font-bold text-pink-800 mb-6">Messages et Notifications</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-pink-100 p-6">
          <h3 className="text-lg font-semibold text-pink-800 mb-4">Messages Récents</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-pink-500 bg-pink-50 p-4 rounded-r-lg">
              <p className="font-medium text-pink-800">Nouveau rendez-vous</p>
              <p className="text-sm text-pink-600">Aissata Sow a pris un rendez-vous pour demain à 9h</p>
              <p className="text-xs text-gray-500 mt-2">Il y a 5 minutes</p>
            </div>
            <div className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-r-lg">
              <p className="font-medium text-blue-800">Stock faible</p>
              <p className="text-sm text-blue-600">Le stock de perruques premium est faible (8 restants)</p>
              <p className="text-xs text-gray-500 mt-2">Il y a 1 heure</p>
            </div>
            <div className="border-l-4 border-green-500 bg-green-50 p-4 rounded-r-lg">
              <p className="font-medium text-green-800">Commande terminée</p>
              <p className="text-sm text-green-600">La commande de Mariama Diouf a été livrée</p>
              <p className="text-xs text-gray-500 mt-2">Il y a 2 heures</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-pink-100 p-6">
          <h3 className="text-lg font-semibold text-pink-800 mb-4">Actions Rapides</h3>
          <div className="space-y-3">
            <button className="w-full bg-pink-100 text-pink-600 p-3 rounded-lg hover:bg-pink-200 transition-all text-left">
              📱 Envoyer SMS groupé
            </button>
            <button className="w-full bg-blue-100 text-blue-600 p-3 rounded-lg hover:bg-blue-200 transition-all text-left">
              📧 Email de promotion
            </button>
            <button className="w-full bg-green-100 text-green-600 p-3 rounded-lg hover:bg-green-200 transition-all text-left">
              🎉 Offre spéciale
            </button>
            <button className="w-full bg-purple-100 text-purple-600 p-3 rounded-lg hover:bg-purple-200 transition-all text-left">
              📊 Rapport mensuel
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Interface client (site vitrine)
  const ClientHome = () => (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-pink-300 fade-in">
      <nav className="bg-white shadow-sm p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">💇‍♀️</div>
            <h1 className="text-2xl font-bold text-pink-800">BICHETTE THOMAS</h1>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="text-pink-600 hover:text-pink-800 font-medium transition-all">Accueil</a>
            <a href="#" className="text-pink-600 hover:text-pink-800 font-medium transition-all">Boutique</a>
            <a href="#" className="text-pink-600 hover:text-pink-800 font-medium transition-all">Coiffure</a>
            <a href="#" className="text-pink-600 hover:text-pink-800 font-medium transition-all">À propos</a>
            <button 
              onClick={() => setCurrentPage('login')}
              className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition-all"
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-8">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-pink-800 mb-4">
            Bienvenue dans votre univers beauté
          </h2>
          <p className="text-xl text-pink-700 mb-8 max-w-3xl mx-auto">
            Offrez-vous l'élégance que vous méritez. Chez BICHETTE THOMAS, 
            chaque coiffure est une œuvre d'art, chaque accessoire une touche de magie. 
            Que ce soit pour sublimer vos cheveux ou révéler votre style, notre passion est de vous rendre inoubliable.
          </p>
          <p className="text-lg text-pink-600 mb-8 font-medium">
            Coiffures tendances • Accessoires raffinés • Service sur mesure
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-pink-600 text-white px-8 py-4 rounded-lg hover:bg-pink-700 transition-all font-semibold text-lg">
              Prendre Rendez-vous !
            </button>
            <button className="bg-pink-500 text-white px-8 py-4 rounded-lg hover:bg-pink-600 transition-all font-semibold text-lg">
              Boutique en ligne !
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-lg hover-scale">
            <h3 className="text-xl font-semibold text-pink-800 mb-4 flex items-center">
              🛍️ ACCESSOIRES
              <span className="ml-2 text-lg">SACS À MAIN</span>
            </h3>
            <p className="text-pink-600 mb-6">Découvrez notre collection exclusive de sacs à main de luxe et accessoires tendances</p>
            <div className="grid grid-cols-2 gap-4">
              {products.slice(0, 4).map(product => (
                <div key={product.id} className="text-center border border-pink-200 rounded-lg p-3 hover:shadow-md transition-all">
                  <div className="text-4xl mb-2">{product.image}</div>
                  <p className="text-sm font-medium text-pink-800">{product.name}</p>
                  <p className="text-pink-600 font-bold">{product.price}</p>
                  <div className="flex justify-center mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className="text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover-scale">
            <h3 className="text-xl font-semibold text-pink-800 mb-4">💇‍♀️ NOS SERVICES</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-pink-500 pl-4 bg-pink-50 p-3 rounded-r-lg">
                <h4 className="font-semibold text-pink-800">Coiffures tendances</h4>
                <p className="text-sm text-pink-600">Tresses sénégalaises, coupes modernes, colorations</p>
              </div>
              <div className="border-l-4 border-purple-500 pl-4 bg-purple-50 p-3 rounded-r-lg">
                <h4 className="font-semibold text-purple-800">Accessoires raffinés</h4>
                <p className="text-sm text-purple-600">Perruques premium, extensions, bijoux</p>
              </div>
              <div className="border-l-4 border-blue-500 pl-4 bg-blue-50 p-3 rounded-r-lg">
                <h4 className="font-semibold text-blue-800">Soins beauté</h4>
                <p className="text-sm text-blue-600">Manucure, pédicure, maquillage</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4 bg-green-50 p-3 rounded-r-lg">
                <h4 className="font-semibold text-green-800">Service sur mesure</h4>
                <p className="text-sm text-green-600">Consultation personnalisée et conseils</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover-scale">
            <h3 className="text-xl font-semibold text-pink-800 mb-4">📞 NOUS CONTACTER</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 bg-pink-50 p-3 rounded-lg">
                <Phone size={20} className="text-pink-600" />
                <div>
                  <p className="font-semibold">+221 77 123 4567</p>
                  <p className="text-sm text-pink-600">Appelez-nous</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-pink-50 p-3 rounded-lg">
                <Mail size={20} className="text-pink-600" />
                <div>
                  <p className="font-semibold">contact@bichettethomas.sn</p>
                  <p className="text-sm text-pink-600">Écrivez-nous</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-pink-50 p-3 rounded-lg">
                <Calendar size={20} className="text-pink-600" />
                <div>
                  <p className="font-semibold">Lun-Sam: 8h-19h</p>
                  <p className="text-sm text-pink-600">Horaires d'ouverture</p>
                </div>
              </div>
              <button className="w-full bg-pink-600 text-white py-3 rounded-lg hover:bg-pink-700 transition-all font-semibold">
                📅 Prendre Rendez-vous
              </button>
              <button className="w-full bg-pink-500 text-white py-3 rounded-lg hover:bg-pink-600 transition-all font-semibold">
                🛒 Voir la Boutique
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-pink-800 text-center mb-8">Pourquoi Choisir Bichette Thomas ?</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-4">👑</div>
              <h4 className="font-semibold text-pink-800 mb-2">Expertise</h4>
              <p className="text-sm text-pink-600">Plus de 10 ans d'expérience dans la beauté</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">✨</div>
              <h4 className="font-semibold text-pink-800 mb-2">Qualité</h4>
              <p className="text-sm text-pink-600">Produits haut de gamme et techniques modernes</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">💝</div>
              <h4 className="font-semibold text-pink-800 mb-2">Personnalisé</h4>
              <p className="text-sm text-pink-600">Service adapté à vos besoins et style</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🏆</div>
              <h4 className="font-semibold text-pink-800 mb-2">Satisfaction</h4>
              <p className="text-sm text-pink-600">Clients satisfaites depuis des années</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Rendu principal
  if (!currentUser) {
    return <LoginPage />;
  }

  if (currentUser === 'client') {
    return <ClientHome />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'articles': return <ArticlesPage />;
      case 'categories': return <CategoriesPage />;
      case 'appointments': return <AppointmentsPage />;
      case 'clients': return <ClientsPage />;
      case 'employees': return <EmployeesPage />;
      case 'finances': return <FinancesPage />;
      case 'messages': return <MessagesPage />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1">
        <Header />
        <main className="overflow-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default SalonApp;