import React, { useState } from 'react';
import { MessageCircle, Send, Image, Paperclip, Plus, Bell, Search } from 'lucide-react';

const Communication = ({ context }) => {
  const { enfants } = context;
  const [activeTab, setActiveTab] = useState('messages'); // messages, annonces, journal
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messageText, setMessageText] = useState('');

  // Conversations simulées
  const conversations = enfants.map(enfant => ({
    id: enfant.id,
    nom: enfant.nom.split(' ')[1], // Nom de famille
    prenom: enfant.nom.split(' ')[0], // Prénom
    dernierMessage: 'Bonjour, comment s\'est passée la journée ?',
    heure: '14:30',
    nonLu: Math.floor(Math.random() * 3) // 0, 1 ou 2 messages non lus
  }));

  // Messages simulés
  const messages = [
    {
      id: 1,
      expediteur: 'parent',
      texte: 'Bonjour, comment s\'est passée la journée de Lucas aujourd\'hui ?',
      heure: '14:30'
    },
    {
      id: 2,
      expediteur: 'creche',
      texte: 'Bonjour ! Lucas a passé une très bonne journée. Il a participé à l\'atelier peinture ce matin et a bien mangé à midi.',
      heure: '14:45'
    },
    {
      id: 3,
      expediteur: 'parent',
      texte: 'Super, merci pour ces informations ! Est-ce qu\'il a fait la sieste ?',
      heure: '14:50'
    },
    {
      id: 4,
      expediteur: 'creche',
      texte: 'Oui, il a dormi de 13h à 15h environ. Il s\'est réveillé de bonne humeur et a ensuite participé aux jeux dans la cour.',
      heure: '15:05'
    }
  ];

  // Annonces simulées
  const annonces = [
    {
      id: 1,
      titre: 'Fermeture exceptionnelle',
      contenu: 'La crèche sera fermée le vendredi 24 juin pour une journée pédagogique.',
      date: '15/06/2025',
      important: true
    },
    {
      id: 2,
      titre: 'Fête de fin d\'année',
      contenu: 'Nous organisons une fête de fin d\'année le mercredi 30 juin à partir de 16h. Tous les parents sont conviés !',
      date: '10/06/2025',
      important: false
    },
    {
      id: 3,
      titre: 'Atelier parents-enfants',
      contenu: 'Un atelier cuisine parents-enfants sera organisé le samedi 19 juin de 10h à 12h. Inscription obligatoire.',
      date: '05/06/2025',
      important: false
    }
  ];

  // Envoi d'un message
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (messageText.trim() === '') return;
    
    // Ici, on simulerait l'envoi du message
    console.log('Message envoyé:', messageText);
    setMessageText('');
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          <MessageCircle className="w-7 h-7 text-indigo-500 mr-2" />
          Communication
        </h2>
        <div className="flex space-x-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-1" />
            Nouvelle annonce
          </button>
        </div>
      </div>

      <div className="flex space-x-4 mb-6">
        <button 
          onClick={() => setActiveTab('messages')}
          className={`px-4 py-2 rounded-xl flex items-center ${
            activeTab === 'messages' 
              ? 'bg-indigo-600 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          <MessageCircle className="w-5 h-5 mr-2" />
          Messages
        </button>
        <button 
          onClick={() => setActiveTab('annonces')}
          className={`px-4 py-2 rounded-xl flex items-center ${
            activeTab === 'annonces' 
              ? 'bg-indigo-600 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Bell className="w-5 h-5 mr-2" />
          Annonces
        </button>
        <button 
          onClick={() => setActiveTab('journal')}
          className={`px-4 py-2 rounded-xl flex items-center ${
            activeTab === 'journal' 
              ? 'bg-indigo-600 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Image className="w-5 h-5 mr-2" />
          Journal de bord
        </button>
      </div>

      {activeTab === 'messages' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Liste des conversations */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-4">
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Rechercher une conversation..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white/70"
                />
              </div>
            </div>
            
            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {conversations.map((conv) => (
                <div 
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv)}
                  className={`flex items-center p-3 rounded-xl cursor-pointer ${
                    selectedConversation?.id === conv.id 
                      ? 'bg-indigo-50 border border-indigo-200' 
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold mr-3">
                    {conv.prenom.charAt(0)}{conv.nom.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-gray-900">Famille {conv.nom}</h4>
                      <span className="text-xs text-gray-500">{conv.heure}</span>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{conv.dernierMessage}</p>
                  </div>
                  {conv.nonLu > 0 && (
                    <span className="w-5 h-5 bg-indigo-600 rounded-full text-xs text-white flex items-center justify-center ml-2">
                      {conv.nonLu}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* Zone de conversation */}
          <div className="lg:col-span-2 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-4 flex flex-col h-[600px]">
            {selectedConversation ? (
              <>
                <div className="border-b border-gray-200 pb-4 mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold mr-3">
                      {selectedConversation.prenom.charAt(0)}{selectedConversation.nom.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Famille {selectedConversation.nom}</h4>
                      <p className="text-sm text-gray-600">Parents de {selectedConversation.prenom}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 overflow-y-auto mb-4 space-y-4 p-2">
                  {messages.map((message) => (
                    <div 
                      key={message.id}
                      className={`flex ${message.expediteur === 'creche' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[70%] rounded-2xl p-3 ${
                        message.expediteur === 'creche' 
                          ? 'bg-indigo-600 text-white' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        <p className="text-sm">{message.texte}</p>
                        <p className={`text-xs mt-1 text-right ${
                          message.expediteur === 'creche' ? 'text-indigo-200' : 'text-gray-500'
                        }`}>
                          {message.heure}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                  <button 
                    type="button"
                    className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full"
                  >
                    <Paperclip className="w-5 h-5" />
                  </button>
                  <button 
                    type="button"
                    className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full"
                  >
                    <Image className="w-5 h-5" />
                  </button>
                  <input
                    type="text"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Écrivez votre message..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  <button 
                    type="submit"
                    className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
                <MessageCircle className="w-16 h-16 mb-4 text-gray-300" />
                <p className="text-lg font-medium">Sélectionnez une conversation</p>
                <p className="text-sm">Choisissez une famille dans la liste pour commencer à discuter</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'annonces' && (
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">Annonces</h3>
            <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium bg-indigo-50 px-4 py-2 rounded-xl flex items-center">
              <Plus className="w-4 h-4 mr-1" />
              Nouvelle annonce
            </button>
          </div>
          
          <div className="space-y-4">
            {annonces.map((annonce) => (
              <div 
                key={annonce.id}
                className={`p-4 rounded-xl border ${
                  annonce.important 
                    ? 'bg-red-50 border-red-200' 
                    : 'bg-white border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className={`font-semibold ${annonce.important ? 'text-red-700' : 'text-gray-900'}`}>
                    {annonce.titre}
                  </h4>
                  <span className="text-xs text-gray-500">{annonce.date}</span>
                </div>
                <p className="text-sm text-gray-600">{annonce.contenu}</p>
                <div className="mt-3 flex justify-end space-x-2">
                  <button className="text-gray-600 hover:text-gray-700 text-xs font-medium bg-gray-100 px-3 py-1 rounded-lg">
                    Modifier
                  </button>
                  <button className="text-indigo-600 hover:text-indigo-700 text-xs font-medium bg-indigo-50 px-3 py-1 rounded-lg">
                    Envoyer à tous
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'journal' && (
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">Journal de bord</h3>
            <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium bg-indigo-50 px-4 py-2 rounded-xl flex items-center">
              <Plus className="w-4 h-4 mr-1" />
              Nouvelle entrée
            </button>
          </div>
          
          <div className="text-center py-10 text-gray-500">
            Journal de bord - En développement
          </div>
        </div>
      )}
    </>
  );
};

export default Communication;

