// Configuration PayTech
const PAYTECH_CONFIG = {
    api_key: '33055ef032abe3a8961037592c7b593283f1e3f60b3df1481f018f6d4e814052',
    secret_key: 'c564fdb51a67888b029d84d208767f826bdda7ac35dbebb0b86777eae4479b59'
};

// Données des produits (80+ articles)
const products = [
    // Vêtements (16 articles)
    {
        id: 1,
        name: "Chemise Africaine Homme en Wax",
        category: "vetements",
        price: 25000,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Chemise traditionnelle en wax de haute qualité",
        stock: 15,
        badge: "Nouveau"
    },
    {
        id: 2,
        name: "Robe Africaine Élégante",
        category: "vetements",
        price: 35000,
        image: "https://images.unsplash.com/photo-1585487000113-28e498ca33d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Robe traditionnelle élégante pour occasions spéciales",
        stock: 8,
        badge: "Populaire"
    },
    {
        id: 3,
        name: "T-shirt Basique Pack 3",
        category: "vetements",
        price: 15000,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Pack de 3 t-shirts en coton de qualité supérieure",
        stock: 20
    },
    {
        id: 4,
        name: "Pagne Traditionnel Coloré",
        category: "vetements",
        price: 12000,
        image: "https://images.unsplash.com/photo-1582282308549-8dcf6e0a8ef5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Pagne en tissu wax authentique aux couleurs vives",
        stock: 25
    },
    {
        id: 5,
        name: "Jeans Slim Homme",
        category: "vetements",
        price: 28000,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Jeans slim moderne, confortable et stylé",
        stock: 12
    },
    {
        id: 6,
        name: "Robe d'Été Florale",
        category: "vetements",
        price: 22000,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Robe légère et fluide avec motif floral",
        stock: 18
    },
    {
        id: 7,
        name: "Costume Africain Complet",
        category: "vetements",
        price: 65000,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Costume traditionnel complet pour hommes",
        stock: 6,
        badge: "Luxe"
    },
    {
        id: 8,
        name: "Sweat-shirt à Capuche",
        category: "vetements",
        price: 18000,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Sweat-shirt confortable avec capuche",
        stock: 15
    },
    {
        id: 9,
        name: "Jupe Africaine Imprimée",
        category: "vetements",
        price: 19000,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Jupe longue avec imprimés africains traditionnels",
        stock: 10
    },
    {
        id: 10,
        name: "Polo Homme Classique",
        category: "vetements",
        price: 14000,
        image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Polo en coton piqué, classique et intemporel",
        stock: 22
    },
    {
        id: 11,
        name: "Ensemble Bébé Africain",
        category: "vetements",
        price: 12000,
        image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Adorable ensemble pour bébé en tissu wax",
        stock: 14
    },
    {
        id: 12,
        name: "Veste en Jean Déstructurée",
        category: "vetements",
        price: 32000,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Veste en jean déstructurée pour un look urbain",
        stock: 8
    },
    {
        id: 13,
        name: "Boubou Traditionnel Brodé",
        category: "vetements",
        price: 45000,
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Boubou traditionnel richement brodé",
        stock: 5,
        badge: "Artisanal"
    },
    {
        id: 14,
        name: "Legging Sport Confortable",
        category: "vetements",
        price: 12000,
        image: "https://images.unsplash.com/photo-1506629905607-e48b0e67d879?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Legging de sport extensible et respirant",
        stock: 20
    },
    {
        id: 15,
        name: "Chemisier Soirée Élégant",
        category: "vetements",
        price: 24000,
        image: "https://images.unsplash.com/photo-1485231183945-fffde7cb34f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Chemisier élégant en soie naturelle",
        stock: 7
    },
    {
        id: 16,
        name: "Short de Plage Homme",
        category: "vetements",
        price: 11000,
        image: "https://images.unsplash.com/photo-1506629905607-e48b0e67d879?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Short de plage léger et confortable",
        stock: 25
    },

    // Nourriture (12 articles)
    {
        id: 17,
        name: "Attiéké Frais 1kg",
        category: "nourriture",
        price: 2500,
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Attiéké frais de qualité supérieure",
        stock: 30
    },
    {
        id: 18,
        name: "Chocolat Ivoirien 70%",
        category: "nourriture",
        price: 4500,
        image: "https://images.unsplash.com/photo-1575377427642-087cf684f29d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Chocolat noir premium à 70% de cacao",
        stock: 15,
        badge: "Local"
    },
    {
        id: 19,
        name: "Café Ivoirien Moulu",
        category: "nourriture",
        price: 6000,
        image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Café arabica moulu, arôme riche et corsé",
        stock: 20
    },
    {
        id: 20,
        name: "Huile de Palme Rouge",
        category: "nourriture",
        price: 3500,
        image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Huile de palme naturelle rouge",
        stock: 18
    },
    {
        id: 21,
        name: "Plantains Mûrs",
        category: "nourriture",
        price: 2000,
        image: "https://images.unsplash.com/photo-1615485500707-84da80a5e5b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Plantains bien mûrs, parfaits pour la cuisson",
        stock: 25
    },
    {
        id: 22,
        name: "Poulet Fermier Ivoirien",
        category: "nourriture",
        price: 8000,
        image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Poulet fermier élevé en plein air",
        stock: 10
    },
    {
        id: 23,
        name: "Poisson Fumé Traditionnel",
        category: "nourriture",
        price: 5500,
        image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Poisson frais fumé selon les méthodes traditionnelles",
        stock: 12
    },
    {
        id: 24,
        name: "Miel Pur d'Afrique",
        category: "nourriture",
        price: 7500,
        image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Miel 100% pur non pasteurisé",
        stock: 8,
        badge: "Bio"
    },
    {
        id: 25,
        name: "Épices Ivoiriennes Assorties",
        category: "nourriture",
        price: 4500,
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Collection d'épices locales pour rehausser vos plats",
        stock: 20
    },
    {
        id: 26,
        name: "Fruits de Saison Locaux",
        category: "nourriture",
        price: 3000,
        image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Sélection de fruits frais de saison cultivés localement",
        stock: 15
    },
    {
        id: 27,
        name: "Noix de Cajou Grillées",
        category: "nourriture",
        price: 5000,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Noix de cajou grillées à sec, sans additifs",
        stock: 18
    },
    {
        id: 28,
        name: "Sauce Gombo Fraîche",
        category: "nourriture",
        price: 1800,
        image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Sauce gombo préparée fraîchement, prête à cuisiner",
        stock: 22
    },

    // Instruments (10 articles)
    {
        id: 29,
        name: "Djembé Artisanal",
        category: "instruments",
        price: 45000,
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Djembé traditionnel fabriqué à la main",
        stock: 6,
        badge: "Artisanal"
    },
    {
        id: 30,
        name: "Guitare Acoustique",
        category: "instruments",
        price: 75000,
        image: "https://images.unsplash.com/photo-1588444650700-6c7f0c89d36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Guitare acoustique de qualité",
        stock: 4
    },
    {
        id: 31,
        name: "Kora Traditionnelle",
        category: "instruments",
        price: 120000,
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Kora authentique à 21 cordes",
        stock: 3,
        badge: "Luxe"
    },
    {
        id: 32,
        name: "Balafon Africain",
        category: "instruments",
        price: 85000,
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Balafon traditionnel avec calebasses",
        stock: 2
    },
    {
        id: 33,
        name: "Clavier Électronique 61 Touches",
        category: "instruments",
        price: 95000,
        image: "https://images.unsplash.com/photo-1588444650700-6c7f0c89d36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Clavier électronique polyvalent avec sons multiples",
        stock: 5
    },
    {
        id: 34,
        name: "Tambour Parlant",
        category: "instruments",
        price: 35000,
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Tambour parlant traditionnel",
        stock: 7
    },
    {
        id: 35,
        name: "Saxophone Alto",
        category: "instruments",
        price: 180000,
        image: "https://images.unsplash.com/photo-1588444650700-6c7f0c89d36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Saxophone alto professionnel",
        stock: 2,
        badge: "Pro"
    },
    {
        id: 36,
        name: "Ukulélé Soprano",
        category: "instruments",
        price: 25000,
        image: "https://images.unsplash.com/photo-1588444650700-6c7f0c89d36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Ukulélé soprano, parfait pour les débutants",
        stock: 8
    },
    {
        id: 37,
        name: "Shekere Africain",
        category: "instruments",
        price: 15000,
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Shekere traditionnel avec perles colorées",
        stock: 12
    },
    {
        id: 38,
        name: "Harmonica Chromatic",
        category: "instruments",
        price: 18000,
        image: "https://images.unsplash.com/photo-1588444650700-6c7f0c89d36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Harmonica chromatic 12 trous",
        stock: 10
    },

    // Chaussures (10 articles)
    {
        id: 39,
        name: "Baskets Sport Urbaines",
        category: "chaussures",
        price: 35000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Baskets modernes et confortables",
        stock: 15
    },
    {
        id: 40,
        name: "Sandales Africaines en Cuir",
        category: "chaussures",
        price: 22000,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Sandales traditionnelles en cuir véritable",
        stock: 8,
        badge: "Artisanal"
    },
    {
        id: 41,
        name: "Escarpins Élégants",
        category: "chaussures",
        price: 28000,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Escarpins élégants pour occasions spéciales",
        stock: 12
    },
    {
        id: 42,
        name: "Chaussures de Sécurité",
        category: "chaussures",
        price: 42000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Chaussures de sécurité normes CE",
        stock: 10
    },
    {
        id: 43,
        name: "Tongs Plage Colorées",
        category: "chaussures",
        price: 8000,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Tongs confortables et colorées",
        stock: 25
    },
    {
        id: 44,
        name: "Bottes en Cuir Classiques",
        category: "chaussures",
        price: 55000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Bottes en cuir véritable, style intemporel",
        stock: 6
    },
    {
        id: 45,
        name: "Chaussures de Running",
        category: "chaussures",
        price: 38000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Chaussures de running techniques",
        stock: 14
    },
    {
        id: 46,
        name: "Mocassins en Cuir Souple",
        category: "chaussures",
        price: 32000,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Mocassins élégants en cuir souple",
        stock: 9
    },
    {
        id: 47,
        name: "Chaussures Bébé en Cuir",
        category: "chaussures",
        price: 15000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Chaussures souples en cuir pour bébé",
        stock: 18
    },
    {
        id: 48,
        name: "Espadrilles Élégantes",
        category: "chaussures",
        price: 19000,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Espadrilles légères et élégantes pour l'été",
        stock: 11
    },

    // Électronique (12 articles)
    {
        id: 49,
        name: "Smartphone Android 128GB",
        category: "electronique",
        price: 120000,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Smartphone Android performant avec 128GB",
        stock: 8
    },
    {
        id: 50,
        name: "Écouteurs Bluetooth",
        category: "electronique",
        price: 25000,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Écouteurs sans fil avec réduction de bruit",
        stock: 15
    },
    {
        id: 51,
        name: "Tablette 10 Pouces",
        category: "electronique",
        price: 85000,
        image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Tablette tactile 10 pouces",
        stock: 6
    },
    {
        id: 52,
        name: "Montre Connectée Sport",
        category: "electronique",
        price: 45000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Montre connectée avec suivi d'activité",
        stock: 12
    },
    {
        id: 53,
        name: "Enceinte Bluetooth Portable",
        category: "electronique",
        price: 32000,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Enceinte portable avec son stéréo puissant",
        stock: 10
    },
    {
        id: 54,
        name: "Power Bank 20000mAh",
        category: "electronique",
        price: 18000,
        image: "https://images.unsplash.com/photo-1609592810794-1c0d49c81c58?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Batterie externe haute capacité",
        stock: 20
    },
    {
        id: 55,
        name: "Casque VR Immersif",
        category: "electronique",
        price: 95000,
        image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Casque de réalité virtuelle immersive",
        stock: 4
    },
    {
        id: 56,
        name: "Drone avec Caméra HD",
        category: "electronique",
        price: 150000,
        image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Drone équipé d'une caméra HD et stabilisation",
        stock: 3,
        badge: "Nouveau"
    },
    {
        id: 57,
        name: "Clavier et Souris Sans Fil",
        category: "electronique",
        price: 22000,
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Combo clavier et souris sans fil ergonomique",
        stock: 15
    },
    {
        id: 58,
        name: "Webcam HD 1080p",
        category: "electronique",
        price: 28000,
        image: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Webcam haute définition avec micro intégré",
        stock: 8
    },
    {
        id: 59,
        name: "Disque Dur Externe 1TB",
        category: "electronique",
        price: 45000,
        image: "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Disque dur externe portable, grande capacité",
        stock: 12
    },
    {
        id: 60,
        name: "Adaptateur Universel Voyage",
        category: "electronique",
        price: 12000,
        image: "https://images.unsplash.com/photo-1608354580875-30d8de2f4f56?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Adaptateur universel pour voyageurs",
        stock: 25
    },

    // Beauté (10 articles)
    {
        id: 61,
        name: "Beurre de Karité Pur",
        category: "beaute",
        price: 8000,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Beurre de karité 100% pur non raffiné",
        stock: 20,
        badge: "Bio"
    },
    {
        id: 62,
        name: "Huile d'Argan Marocaine",
        category: "beaute",
        price: 12000,
        image: "https://images.unsplash.com/photo-1600857062244-5c33118b0293?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Huile d'argan pure pour cheveux et peau",
        stock: 15
    },
    {
        id: 63,
        name: "Masque Visuel Argile Verte",
        category: "beaute",
        price: 6500,
        image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Masque purifiant à l'argile verte",
        stock: 18
    },
    {
        id: 64,
        name: "Parfum Bois de Santal",
        category: "beaute",
        price: 35000,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Parfum élégant aux notes boisées et épicées",
        stock: 8
    },
    {
        id: 65,
        name: "Rouge à Lèvres Longue Tenue",
        category: "beaute",
        price: 8500,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Rouge à lèvres mat longue tenue",
        stock: 22
    },
    {
        id: 66,
        name: "Crème Hydratante Visage",
        category: "beaute",
        price: 9500,
        image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Crème hydratante quotidienne",
        stock: 16
    },
    {
        id: 67,
        name: "Shampoing Naturel Aloé Vera",
        category: "beaute",
        price: 7500,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Shampoing doux à l'aloé vera",
        stock: 14
    },
    {
        id: 68,
        name: "Gel Douche Parfumé",
        category: "beaute",
        price: 5500,
        image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Gel douche hydratant avec parfum frais",
        stock: 20
    },
    {
        id: 69,
        name: "Mascara Volume Intense",
        category: "beaute",
        price: 12500,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Mascara pour cils volumineux et recourbés",
        stock: 12
    },
    {
        id: 70,
        name: "Kit Maquillage Professionnel",
        category: "beaute",
        price: 45000,
        image: "https://images.unsplash.com/photo-1512496015859-c0f97949a0c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Kit complet de maquillage pour professionnels",
        stock: 6,
        badge: "Pro"
    },

    // Maison (10 articles)
    {
        id: 71,
        name: "Tapis Africain Traditionnel",
        category: "maison",
        price: 35000,
        image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Tapis tissé main avec motifs africains",
        stock: 8,
        badge: "Artisanal"
    },
    {
        id: 72,
        name: "Service à Thé en Céramique",
        category: "maison",
        price: 28000,
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Service à thé élégant en céramique artisanale",
        stock: 10
    },
    {
        id: 73,
        name: "Coussin Décoratif Wax",
        category: "maison",
        price: 12000,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Coussin décoratif en tissu wax aux couleurs vives",
        stock: 15
    },
    {
        id: 74,
        name: "Vase Artisanal en Terre Cuite",
        category: "maison",
        price: 18000,
        image: "https://images.unsplash.com/photo-1578507043934-8d1a0cfee7b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Vase traditionnel en terre cuite",
        stock: 7
    },
    {
        id: 75,
        name: "Nappe en Wax Élégante",
        category: "maison",
        price: 22000,
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Nappe de table en wax de haute qualité",
        stock: 9
    },
    {
        id: 76,
        name: "Lampe de Chevet Design",
        category: "maison",
        price: 32000,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Lampe de chevet moderne avec abat-jour en tissu",
        stock: 6
    },
    {
        id: 77,
        name: "Set de Cuisine en Bois",
        category: "maison",
        price: 45000,
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Set complet d'ustensiles de cuisine en bois",
        stock: 5
    },
    {
        id: 78,
        name: "Rideaux en Lin Naturel",
        category: "maison",
        price: 38000,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Rideaux en lin 100% naturel, style épuré",
        stock: 8
    },
    {
        id: 79,
        name: "Plateau de Service en Bois",
        category: "maison",
        price: 15000,
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Plateau de service en bois massif",
        stock: 12
    },
    {
        id: 80,
        name: "Horloge Murale Africaine",
        category: "maison",
        price: 25000,
        image: "https://images.unsplash.com/photo-1494173853739-c21f58b16055?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Horloge murale design avec motifs africains",
        stock: 6
    },

    // Sport (10 articles)
    {
        id: 81,
        name: "Ballon de Football Professionnel",
        category: "sport",
        price: 18000,
        image: "https://images.unsplash.com/photo-1516466723877-e4ec1d736c8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Ballon de football professionnel, taille 5",
        stock: 15
    },
    {
        id: 82,
        name: "Tapis de Yoga Antidérapant",
        category: "sport",
        price: 12000,
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Tapis de yoga écologique antidérapant",
        stock: 20
    },
    {
        id: 83,
        name: "Haltères Réglables 20kg",
        category: "sport",
        price: 35000,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Set d'haltères réglables de 2,5kg à 20kg",
        stock: 8
    },
    {
        id: 84,
        name: "Raquette de Tennis",
        category: "sport",
        price: 45000,
        image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Raquette de tennis légère pour joueurs intermédiaires",
        stock: 6
    },
    {
        id: 85,
        name: "Corde à Sauter Professionnelle",
        category: "sport",
        price: 8000,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Corde à sauter réglable avec roulements à billes",
        stock: 18
    },
    {
        id: 86,
        name: "Ballon de Basket",
        category: "sport",
        price: 15000,
        image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Ballon de basket taille 7, surface grip",
        stock: 12
    },
    {
        id: 87,
        name: "Sac de Sport Multifonction",
        category: "sport",
        price: 22000,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Sac de sport spacieux avec compartiments multiples",
        stock: 10
    },
    {
        id: 88,
        name: "Bouteille d'Eau Sport 1L",
        category: "sport",
        price: 6000,
        image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Bouteille d'eau réutilisable, sans BPA",
        stock: 25
    },
    {
        id: 89,
        name: "Brassards de Natation",
        category: "sport",
        price: 5000,
        image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Brassards de natation pour enfants",
        stock: 20
    },
    {
        id: 90,
        name: "Montre GPS Sport",
        category: "sport",
        price: 75000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Montre GPS avec suivi d'activité",
        stock: 5,
        badge: "Nouveau"
    }
];

// Variables globales
let currentUser = null;
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentCategory = 'all';
let currentSearchTerm = '';

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadProducts();
    updateCartCount();
    setupEventListeners();
});

function initializeApp() {
    // Vérifier si l'utilisateur est connecté
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        currentUser = JSON.parse(userData);
        showUserMenu();
    }
    
    // Afficher la page d'accueil par défaut
    showPage('home');
}

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.target.getAttribute('data-page');
            showPage(page);
        });
    });

    // Authentification
    document.getElementById('loginBtn').addEventListener('click', () => showAuthPage('login'));
    document.getElementById('registerBtn').addEventListener('click', () => showAuthPage('register'));
    document.getElementById('showRegister').addEventListener('click', (e) => {
        e.preventDefault();
        showAuthPage('register');
    });
    document.getElementById('showLogin').addEventListener('click', (e) => {
        e.preventDefault();
        showAuthPage('login');
    });
    document.getElementById('logoutBtn').addEventListener('click', logout);

    // Formulaires
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);

    // Filtres de catégories
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-category');
            loadProducts();
        });
    });

    // Recherche
    document.getElementById('searchInput').addEventListener('input', (e) => {
        currentSearchTerm = e.target.value.toLowerCase();
        loadProducts();
    });

    document.getElementById('productsSearchInput').addEventListener('input', (e) => {
        currentSearchTerm = e.target.value.toLowerCase();
        loadProducts();
    });

    // Paiement
    document.getElementById('checkoutBtn').addEventListener('click', showPaymentModal);
    document.getElementById('cancelPayment').addEventListener('click', hidePaymentModal);
    document.getElementById('confirmPayment').addEventListener('click', processPayment);
}

function showPage(page) {
    // Masquer toutes les pages
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    
    // Afficher la page demandée
    document.getElementById(page + 'Page').style.display = 'block';
    document.querySelector(`[data-page="${page}"]`).classList.add('active');
    
    // Masquer l'authentification
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('registerPage').style.display = 'none';
    document.getElementById('mainContent').style.display = 'block';
    
    // Charger les produits si nécessaire
    if (page === 'home' || page === 'products') {
        loadProducts();
    } else if (page === 'cart') {
        loadCart();
    }
}

function showAuthPage(type) {
    document.getElementById('mainContent').style.display = 'none';
    document.getElementById('loginPage').style.display = type === 'login' ? 'flex' : 'none';
    document.getElementById('registerPage').style.display = type === 'register' ? 'flex' : 'none';
}

function loadProducts() {
    let filteredProducts = products;

    // Filtrer par catégorie
    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === currentCategory);
    }

    // Filtrer par recherche
    if (currentSearchTerm) {
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(currentSearchTerm) ||
            product.description.toLowerCase().includes(currentSearchTerm)
        );
    }

    // Afficher les produits
    displayProducts(filteredProducts, 'productsGrid');
    displayProducts(filteredProducts, 'productsPageGrid');
}

function displayProducts(productsToDisplay, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (productsToDisplay.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <i class="fas fa-search"></i>
                <h3>Aucun produit trouvé</h3>
                <p>Essayez de modifier vos critères de recherche</p>
            </div>
        `;
        return;
    }

    container.innerHTML = productsToDisplay.map(product => `
        <div class="product-card">
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">${formatPrice(product.price)}</div>
                <div class="product-stock ${product.stock > 10 ? 'in-stock' : product.stock > 0 ? 'low-stock' : ''}">
                    ${product.stock > 10 ? 'En stock' : product.stock > 0 ? `Plus que ${product.stock} unités` : 'Rupture de stock'}
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary btn-block btn-sm" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                        <i class="fas fa-cart-plus"></i> Ajouter au panier
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR').format(price) + ' CFA';
}

function addToCart(productId) {
    if (!currentUser) {
        showNotification('Veuillez vous connecter pour ajouter des articles au panier', 'error');
        showAuthPage('login');
        return;
    }

    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity >= product.stock) {
            showNotification('Stock insuffisant pour ce produit', 'error');
            return;
        }
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    showNotification(`${product.name} ajouté au panier`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    loadCart();
    showNotification('Article retiré du panier', 'info');
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    const newQuantity = item.quantity + change;
    
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }

    const product = products.find(p => p.id === productId);
    if (newQuantity > product.stock) {
        showNotification('Stock insuffisant', 'error');
        return;
    }

    item.quantity = newQuantity;
    saveCart();
    updateCartCount();
    loadCart();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
    document.getElementById('quickCartCount').textContent = totalItems;
    
    // Afficher/masquer le panier rapide
    document.getElementById('quickCart').style.display = totalItems > 0 ? 'flex' : 'none';
}

function loadCart() {
    const container = document.getElementById('cartContainer');
    const summary = document.getElementById('cartSummary');

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart"></i>
                <h3>Votre panier est vide</h3>
                <p>Ajoutez des articles à votre panier pour les acheter</p>
                <button class="btn btn-primary" onclick="showPage('products')" style="margin-top: 1rem;">
                    <i class="fas fa-shopping-bag"></i> Découvrir nos produits
                </button>
            </div>
        `;
        summary.style.display = 'none';
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-category">${getCategoryName(item.category)}</p>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="btn btn-outline" onclick="removeFromCart(${item.id})" style="color: var(--accent); border-color: var(--accent);">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');

    updateCartSummary();
    summary.style.display = 'block';
}

function getCategoryName(category) {
    const categories = {
        'vetements': 'Vêtements',
        'nourriture': 'Nourriture',
        'instruments': 'Instruments',
        'chaussures': 'Chaussures',
        'electronique': 'Électronique',
        'beaute': 'Beauté',
        'maison': 'Maison',
        'sport': 'Sport'
    };
    return categories[category] || category;
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 5000;
    const total = subtotal + shipping;

    document.getElementById('subtotal').textContent = formatPrice(subtotal);
    document.getElementById('shipping').textContent = formatPrice(shipping);
    document.getElementById('total').textContent = formatPrice(total);
}

async function handleLogin(e) {
    e.preventDefault();
    const submitBtn = document.getElementById('loginSubmit');
    const btnText = submitBtn.querySelector('.btn-text');
    const loading = submitBtn.querySelector('.loading');

    btnText.style.display = 'none';
    loading.style.display = 'inline-block';

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        // Simulation de connexion
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const user = {
            id: 1,
            name: email.split('@')[0],
            email: email
        };
        
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showUserMenu();
        showPage('home');
        showNotification('Connexion réussie !', 'success');
        
    } catch (error) {
        showNotification('Erreur de connexion', 'error');
    } finally {
        btnText.style.display = 'inline-block';
        loading.style.display = 'none';
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const submitBtn = document.getElementById('registerSubmit');
    const btnText = submitBtn.querySelector('.btn-text');
    const loading = submitBtn.querySelector('.loading');

    btnText.style.display = 'none';
    loading.style.display = 'inline-block';

    const fullName = document.getElementById('registerFullName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    try {
        // Simulation d'inscription
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const user = {
            id: Date.now(),
            name: fullName,
            email: email
        };
        
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showUserMenu();
        showPage('home');
        showNotification('Inscription réussie ! Bienvenue ' + fullName, 'success');
        
    } catch (error) {
        showNotification('Erreur lors de l\'inscription', 'error');
    } finally {
        btnText.style.display = 'inline-block';
        loading.style.display = 'none';
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    hideUserMenu();
    showPage('home');
    showNotification('Déconnexion réussie', 'info');
}

function showUserMenu() {
    document.getElementById('authButtons').style.display = 'none';
    document.getElementById('userMenu').style.display = 'flex';
    document.getElementById('userName').textContent = currentUser.name;
}

function hideUserMenu() {
    document.getElementById('authButtons').style.display = 'flex';
    document.getElementById('userMenu').style.display = 'none';
}

function showPaymentModal() {
    if (!currentUser) {
        showNotification('Veuillez vous connecter pour effectuer un paiement', 'error');
        showAuthPage('login');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 5000;
    document.getElementById('paymentAmount').textContent = formatPrice(total);
    document.getElementById('customerName').value = currentUser.name;
    document.getElementById('customerEmail').value = currentUser.email;
    document.getElementById('customerPhone').value = '';
    
    document.getElementById('paymentModal').classList.add('active');
}

function hidePaymentModal() {
    document.getElementById('paymentModal').classList.remove('active');
}

async function processPayment() {
    const name = document.getElementById('customerName').value;
    const email = document.getElementById('customerEmail').value;
    const phone = document.getElementById('customerPhone').value;

    if (!name || !email || !phone) {
        showNotification('Veuillez remplir tous les champs', 'error');
        return;
    }

    // Calculer le montant total
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 5000;
    const amount = subtotal + shipping;

    // Préparer le payload PayTech
    const payload = {
        item_name: "Paiement MarketPlace CI",
        item_price: amount,
        currency: "XOF",
        ref_command: "CMD" + Date.now(),
        env: "test", // change to "prod" for production
        command_name: "Commande MarketPlace CI",
        ipn_url: window.location.origin + "/ipn",
        success_url: window.location.origin + "/success.html",
        cancel_url: window.location.origin + "/cancel.html",
        custom_field: JSON.stringify({
            customer_name: name,
            customer_phone: phone,
            items: cart.map(item => ({
                name: item.name,
                quantity: item.quantity,
                price: item.price
            }))
        }),
        firstname: name,
        email: email
    };

    showNotification('Initialisation du paiement...', 'info');

    try {
        const response = await fetch("https://paytech.sn/api/payment/request-payment", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "API_KEY": PAYTECH_CONFIG.api_key,
                "API_SECRET": PAYTECH_CONFIG.secret_key
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();
        
        if (data && data.redirect_url) {
            // Sauvegarder la commande en attente
            const pendingOrder = {
                id: payload.ref_command,
                date: new Date().toISOString(),
                items: [...cart],
                total: amount,
                customer: { name, email, phone },
                status: 'pending'
            };
            
            const pendingOrders = JSON.parse(localStorage.getItem('pendingOrders')) || [];
            pendingOrders.push(pendingOrder);
            localStorage.setItem('pendingOrders', JSON.stringify(pendingOrders));
            
            // Rediriger vers PayTech
            window.location.href = data.redirect_url;
        } else {
            showNotification('Erreur de paiement. Vérifiez les informations.', 'error');
            console.log('Erreur PayTech:', data);
        }
    } catch (error) {
        showNotification('Une erreur s\'est produite lors du paiement !', 'error');
        console.error('Erreur:', error);
    }
}

function showNotification(message, type) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function filterProductsByCategory(category) {
    currentCategory = category;
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-category') === category) {
            btn.classList.add('active');
        }
    });
    showPage('products');
    loadProducts();
}

function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value || 
                     document.getElementById('productsSearchInput').value;
    currentSearchTerm = searchTerm.toLowerCase();
    showPage('products');
    loadProducts();
}

// Gestion du retour de paiement
function handlePaymentReturn() {
    const urlParams = new URLSearchParams(window.location.search);
    const success = urlParams.get('success');
    const ref_command = urlParams.get('ref_command');

    if (success === '1') {
        // Paiement réussi
        completeOrder(ref_command);
        showNotification('Paiement réussi ! Votre commande est confirmée.', 'success');
    } else {
        // Paiement annulé ou échoué
        showNotification('Paiement annulé ou échoué', 'error');
    }
}

function completeOrder(ref_command) {
    // Marquer la commande comme complétée
    const pendingOrders = JSON.parse(localStorage.getItem('pendingOrders')) || [];
    const completedOrders = JSON.parse(localStorage.getItem('completedOrders')) || [];
    
    const orderIndex = pendingOrders.findIndex(order => order.id === ref_command);
    if (orderIndex !== -1) {
        const completedOrder = {
            ...pendingOrders[orderIndex],
            status: 'completed',
            completed_at: new Date().toISOString()
        };
        
        completedOrders.push(completedOrder);
        pendingOrders.splice(orderIndex, 1);
        
        localStorage.setItem('completedOrders', JSON.stringify(completedOrders));
        localStorage.setItem('pendingOrders', JSON.stringify(pendingOrders));
        
        // Vider le panier
        cart = [];
        saveCart();
        updateCartCount();
    }
}

// Vérifier si on est sur une page de retour PayTech
if (window.location.pathname.includes('success.html') || window.location.pathname.includes('cancel.html')) {
    document.addEventListener('DOMContentLoaded', handlePaymentReturn);
}