
import React, { useState } from 'react';
import { Utensils, Wine, Clock, Beef, Beer, Coffee, IceCream, ChefHat, Download, Info as InfoIcon, X, Check, Star } from 'lucide-react';

interface MenuItem {
  name: string;
  price: string;
  desc?: string;
  gf?: boolean;
  v?: boolean;
  organic?: boolean;
  sustainable?: boolean;
  notes?: string;
  details?: string;
  cookingOptions?: string[];
}

interface MenuProps {
  onBookClick?: () => void;
}

const Menu: React.FC<MenuProps> = ({ onBookClick }) => {

  const [activeTab, setActiveTab] = useState<'dinner' | 'house' | 'daytime' | 'specials' | 'drinks'>('dinner');
  const [activeCategory, setActiveCategory] = useState<string>('starters');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const dinnerMenu = {
    starters: [
      {
        name: "Mixed Platter for Two",
        price: "19",
        desc: "Assortment of our finest appetizers.",
        details: "A curated selection featuring our signature tiger prawns, tender beef and chicken skewers, slow-cooked BBQ ribs, grilled halloumi, and crisp vegetable croquettes. Perfect for sharing."
      },
      {
        name: "Smoked Salmon",
        price: "9",
        desc: "Oak-fired salmon, served with traditional accompaniments.",
        gf: true,
        details: "Fresh Atlantic salmon, slowly smoked over oak wood chips. Served with capers, shallots, crisp lettuce, a creamy horseradish emulsion, and artisan garlic toast."
      },
      {
        name: "Pan Fried Sea Scallops",
        price: "12",
        desc: "Hand-dived scallops with grilled asparagus.",
        details: "Plump, pan-seared scallops served with tender seasonal asparagus and finished with a zesty clarified lime butter sauce."
      },
      { name: "Grilled Calamari", price: "8.50", desc: "Rosemary marinated grilled calamari, cherry tomato salsa, garlic toast.", gf: true },
      { name: "Teriyaki Beef Skewers", price: "8", desc: "Japanese style marinated strips of beef." },
      { name: "Pan Fried Jumbo Tiger Prawns", price: "13", desc: "Garlic and chilli jumbo tiger prawns served with peppery lettuce.", gf: true },
      {
        name: "Steak Tartar",
        price: "8.50",
        desc: "Hand-cut fillet steak with truffle essence.",
        gf: true,
        details: "Finely chopped prime fillet steak, seasoned with capers, shallots, parsley, and Worcestershire sauce. Topped with a quail egg yolk and drizzled with white truffle oil."
      },
      { name: "Veggie Cakes", price: "6.50", desc: "Mix vegetable cakes with jalapeño, mozzarella, coriander-chipotle sauce.", v: true },
      { name: "BBQ Spare Ribs", price: "8.00", desc: "Served with mixed greens." },
      { name: "Spicy Fusion Chicken", price: "8.50", desc: "Fresh spring onion, coriander and chilli infused chicken mince balls." },
      { name: "Tomato Mozzarella Salad", price: "6.50", desc: "With aged balsamic dressing.", gf: true },
      { name: "Soup of the Day", price: "4.50", desc: "Served with bread and butter." },
      { name: "Ciabatta Garlic Breads", price: "3.25", v: true },
      { name: "Mediterranean Olives", price: "4.50", v: true },
      { name: "Assorted Bread Basket", price: "3.25", v: true },
    ],
    steaks: [
      {
        name: "Charred Tenderloin (Fillet) 10oz",
        price: "42",
        desc: "Lean, tender and elegant cut.",
        details: "The most tender of all steaks, our 10oz Fillet is lean with a delicate flavor. Sourced from grass-fed Hampshire beef and aged for 28 days.",
        cookingOptions: ["Blue", "Rare", "Medium-Rare", "Medium", "Medium-Well"]
      },
      {
        name: "Char-Grilled Sirloin 12oz",
        price: "38",
        desc: "Well-marbled and full of flavour.",
        details: "A classic cut with a rich rim of fat that renders beautifully when grilled, providing deep, beefy flavor and succulent texture.",
        cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"]
      },
      {
        name: "Char-Grilled Sirloin 16oz",
        price: "42",
        desc: "Well-marbled and full of flavour.",
        cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"]
      },
      {
        name: "Char-Grilled Rib Eye 12oz",
        price: "38",
        desc: "Rich, juicy and exceptionally tender.",
        details: "A favorite among steak connoisseurs. The heavy marbling ensures a juicy and intensely flavorful steak. Best cooked medium-rear to allow the fat to caramelize.",
        cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"]
      },
      {
        name: "Char-Grilled Rib Eye 16oz",
        price: "42",
        desc: "Rich, juicy and exceptionally tender.",
        cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"]
      },
      {
        name: "Char-Grilled Rump 16oz",
        price: "28",
        cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"]
      },
      {
        name: "Char-Grilled T-Bone 18oz",
        price: "39",
        cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"]
      },
      {
        name: "Char-Grilled Prime Rib 20oz",
        price: "45",
        desc: "Rib on the bone.",
        details: "Rib on the bone. Prime Rib is tender, juicy and extremely flavourful because the fat-marbled muscles aren't heavily used.",
        cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"]
      },
      {
        name: "32oz Porterhouse (For Two)",
        price: "72",
        desc: "The ultimate steak experience.",
        notes: "Allow 30 minutes cooking time.",
        details: "The King of Steaks. A huge cut featuring both the Fillet and the Sirloin on the bone. Perfect for sharing between two true steak lovers.",
        cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well"]
      },
      {
        name: "Wagyu 14oz Rib Eye",
        price: "75",
        desc: "Ultra-premium olive-fed Wagyu.",
        notes: "Limited availability.",
        details: "Exquisite marbling from Freedown Hills UK Wagyu, finished on a diet of olives for 4 months. Delivers an unparalleled melt-in-the-mouth umami experience.",
        cookingOptions: ["Rare", "Medium-Rare", "Medium"]
      },
    ],
    sides: [
      { name: "Baked Broccoli & Cheddar", price: "5.90", v: true },
      { name: "Baked Potato & Sour Cream", price: "2.50", v: true, gf: true },
      { name: "Garlic Sautéed Mushroom", price: "4.50", v: true, gf: true },
      { name: "Grilled Asparagus, Truffle Oil", price: "4.75", v: true, gf: true },
      { name: "Roasted Vegetables", price: "4.50", v: true, gf: true },
      { name: "Fresh Green Beans", price: "3.75", v: true, gf: true },
      { name: "Mixed Green Salad", price: "3.25", v: true, gf: true },
      { name: "Red Onion & Tomato Salad", price: "3.25", desc: "Served with balsamic dressing.", v: true, gf: true },
      { name: "Mash Potato", price: "2.50", v: true, gf: true },
    ],
    desserts: [
      { name: "Homemade Baileys Cheesecake", price: "7.2" },
      { name: "Homemade Chocolate Brownie", price: "7.2", desc: "Served with Vanilla Ice Cream.", gf: true },
      { name: "Homemade Apple and Raspberry Crumble", price: "7.2", desc: "Served with Vanilla Ice Cream." },
      { name: "Homemade Sticky Toffee Pudding", price: "7.2", desc: "Served with Vanilla Ice Cream.", gf: true },
      { name: "Ice Cream or Sorbet", price: "5.3", desc: "Mint Chocolate, Pistachio, Caramelita, Blackcurrant Sorbet, or Lemon Sorbet." },
      { name: "Cheese Selection", price: "8.3" },
    ]
  };

  const houseMenu = {
    specialities: [
      { name: "Chimichurri Beef Skewers", price: "24", desc: "Chimichurri grilled beef skewers, red onion & vine tomato salad.", gf: true },
      { name: "Grilled Trio", price: "27", desc: "Grilled fillet mignon, chicken breast, lamb chops.", gf: true },
      { name: "Hampshire Pork Loin", price: "20", desc: "With roasted vegetables, vintage port & fig sauce." },
      { name: "Grilled Lamb Chops", price: "27", desc: "English lamb chops, mint and wholegrain mustard crushed baby potatoes, rosemary red wine sauce." },
      { name: "Chicken Provencal", price: "19", desc: "Chicken breasts Provencal. Served with fine green beans." },
      { name: "Pan Fried Salmon", price: "25", desc: "Salmon fillet, mix vegetables, lime butter sauce." },
      { name: "Roasted Vegetable Stack", price: "16", desc: "Aubergine, artichoke, zucchini, asparagus, mozzarella, vine tomato, basil.", v: true, gf: true },
    ],
    starters: [
      { name: "Mixed Platter for Two", price: "19", desc: "Tiger prawns, beef skewers, chicken skewers, BBQ spare ribs, grilled haloumi cheese and vegetable croquettes." },
      { name: "Smoked Salmon", price: "9", desc: "Oak wood chips-fired fresh smoked salmon, onion, capers, lettuce, creamy horseradish and garlic toast.", gf: true },
      { name: "Pan Fried Sea Scallops", price: "12", desc: "Sea scallops, grilled asparagus, lime butter." },
      { name: "Grilled Calamari", price: "8.50", desc: "Rosemary marinated grilled calamari, cherry tomato salsa, garlic toast.", gf: true },
      { name: "Teriyaki Beef Skewers", price: "8", desc: "Japanese style marinated strips of beef." },
      { name: "Pan Fried Jumbo Tiger Prawns", price: "13", desc: "Garlic and chilli jumbo tiger prawns served with peppery lettuce.", gf: true },
      { name: "Steak Tartar", price: "8.50", desc: "Seared fillet steak, capers, shallots, parsley, Worcestershire sauce, crushed mustard seeds, young rocket, truffle oil.", gf: true },
      { name: "Veggie Cakes", price: "6.50", desc: "Mixed vegetable cakes with jalapeño, mozzarella, coriander-chipotle sauce.", v: true },
      { name: "BBQ Spare Ribs", price: "8", desc: "Served with mixed greens." },
      { name: "Spicy Fusion Chicken", price: "8.50", desc: "Fresh spring onion, coriander and chilli infused chicken mince balls." },
      { name: "Tomato Mozzarella Salad", price: "6.50", desc: "With aged balsamic dressing.", gf: true },
      { name: "Soup of the Day", price: "4.50", desc: "Served with bread and butter." },
      { name: "Ciabatta Garlic Breads", price: "3.25", v: true },
      { name: "Mediterranean Olives", price: "4.50", v: true },
      { name: "Assorted Bread Basket", price: "3.25", v: true },
    ],
    steaks: [
      { name: "Charred Tenderloin (Fillet) Steak 10oz", price: "42", cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"] },
      { name: "Char-Grilled Sirloin Steak 12oz", price: "38", cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"] },
      { name: "Char-Grilled Sirloin Steak 16oz", price: "42", cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"] },
      { name: "Char-Grilled Rib Eye Steak 12oz", price: "38", cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"] },
      { name: "Char-Grilled Rib Eye Steak 16oz", price: "42", cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"] },
      { name: "Char-Grilled Rump Steak 16oz", price: "28", cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"] },
      { name: "Char-Grilled T-Bone 18oz", price: "39", cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"] },
      { name: "Char-Grilled Prime Rib 20oz", price: "45", desc: "Rib on the bone. Prime Rib is tender, juicy and extremely flavourful because the fat-marbled muscles aren't heavily used.", cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"] },
      { name: "Porterhouse for Two 32oz", price: "72", desc: "A traditional cut of two muscles, the flavourful top loin and buttery soft tenderloin.", notes: "Please allow 30 minutes cooking time.", cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"] },
      { name: "Freedown Hills UK Olive Fed Wagyu 14oz RibEye Steak", price: "75", desc: "Raised in Yorkshire, Freedown Hills Wagyu delivers an amazing umami experience. Animals are fed for 14 months on grass, then grain for 7 months, and finished on a mix of olive and grain for 4 months.", notes: "Limited availability. Pre-orders welcome.", cookingOptions: ["Rare", "Medium-Rare", "Medium", "Medium-Well", "Well-Done"] },
    ],
    sides: [
      { name: "Baked Broccoli & Cheddar Cheese", price: "5.90", v: true },
      { name: "Baked Potato with Sour Cream", price: "2.50", v: true, gf: true },
      { name: "Garlic Sautéed Mushroom", price: "4.50", v: true, gf: true },
      { name: "Grilled Asparagus, Truffle Oil", price: "4.75", v: true, gf: true },
      { name: "Roasted Vegetables", price: "4.50", v: true, gf: true },
      { name: "Fresh Green Beans", price: "3.75", v: true, gf: true },
      { name: "Mixed Green Salad", price: "3.25", v: true, gf: true },
      { name: "Red Onion & Vine Tomato Salad", price: "3.25", desc: "Served with balsamic dressing.", v: true, gf: true },
      { name: "Mash Potato", price: "2.50", v: true, gf: true },
    ],
  };

  const daytimeMenu = {
    starters: [
      {
        name: "Mixed Platter for Two",
        price: "19",
        desc: "Assortment of tiger prawns, beef skewers, chicken skewers, BBQ spare ribs, grilled halloumi cheese and vegetable croquets."
      },
      {
        name: "Smoked Salmon",
        price: "9",
        desc: "Oak wood chips - fired. Fresh smoked salmon, served with onion, capers, lettuce, creamy horseradish and garlic toast."
      },
      { name: "BBQ Spare Ribs", price: "8", desc: "Served with mixed greens." },
      { name: "Pan Fried Jumbo Tiger Prawns", price: "13", desc: "Garlic and chilli jumbo tiger prawns served with peppery lettuce." },
      { name: "Grilled Calamari", price: "8.50", desc: "Rosemary marinated grilled calamari, cherry tomato salsa, garlic baguette." },
      { name: "Teriyaki Beef Skewers", price: "8", desc: "Japanese style marinated strips of beef." },
      { name: "Pan Fried Sea Scallops", price: "12", desc: "Sea scallops, grilled asparagus, lime butter." },
      {
        name: "Steak Tartar",
        price: "8.50",
        desc: "Seared fillet steak, capers, shallots, parsley, Worcestershire sauce, crushed mustard seeds with young wild rocket and citrus truffle dressing."
      },
      { name: "Spicy Fusion Chicken", price: "8.50", desc: "Fresh spring onion, coriander and chilli infused chicken mince balls." },
      { name: "Tomato Mozzarella Salad", price: "6.50", desc: "With aged balsamic dressing." },
      { name: "Greek Salad", price: "5.50", desc: "Topped with feta cheese." },
      { name: "Garlic Breads", price: "3.25" },
      { name: "Mediterranean Olives", price: "4.50" },
      { name: "Soup of the Day", price: "4.50", desc: "Served with bread and butter." },
      { name: "Bread Basket", price: "3.25" },
    ],
    mains: [
      { name: "8oz Rib Eye Steak", price: "20", desc: "Served with a selection of vegetables and chips." },
      { name: "8oz Rump Steak", price: "15", desc: "Served with a selection of vegetables and chips." },
      { name: "8oz Sirloin Steak", price: "20", desc: "Served with selection of vegetable and chips." },
      {
        name: "8oz Grilled Gammon Steak",
        price: "9.50",
        desc: "Served with a selection of vegetables and chips and garnished with grilled pineapple or a fried egg."
      },
      { name: "8oz Porterhouse Burger", price: "11", desc: "Topped with crispy bacon, served with a salad and chips." },
      {
        name: "Grilled Breast of Chicken",
        price: "14.50",
        desc: "With a white wine and mushroom sauce, served with a selection of vegetables and chips."
      },
      {
        name: "Porterhouse Sandwich",
        price: "11",
        desc: "Sliced tender beef, grilled and served in a fresh baguette with horseradish, with crispy salad and chips."
      },
      { name: "Penne Arrabiata", price: "11", desc: "Penne pasta made in a rich spicy tomato sauce." },
      { name: "Pan Fried Sea Bass", price: "16", desc: "Sea bass fillet, baby spinach, lime butter sauce." },
      {
        name: "Chateaubriand For Two",
        price: "74",
        desc: "From the head of the prime fillet, lean and exquisitely tender.",
        details: "To start grilled halloumi, aspragus & mixed green salad. Followed by 21oz Chateaubriand. Served with roasted vegetables, roasted potatoes and chips with béarnaise & peppercorn sauces."
      }
    ]
  };

  const specialsMenu = {
    starters: [
      { name: "Pan Fried Prawns", price: "Special", desc: "Garlic and chilli prawns served with peppery lettuce." },
      { name: "Trio of Skewers", price: "Special", desc: "Chicken, beef and grilled calamari served with crunchy salad." },
      { name: "Seafood Medley", price: "Special", desc: "Pan fried scallop, grilled prawn and smoked salmon." },
      { name: "Greek Salad", price: "Special", desc: "Crisp, fresh salad tossed in herbs, vinaigrette and topped with feta cheese." },
      { name: "Soup of the Day", price: "Special", desc: "Served with bread and butter." },
    ],
    mains: [
      { name: "8 oz Rump Steak", price: "Special" },
      { name: "5 oz Fillet Steak", price: "Add 5.95" },
      { name: "8 oz Sirloin Steak", price: "Add 5.95" },
      { name: "8 oz Ribeye Steak", price: "Add 5.95" },
      { name: "Grilled Breast of Chicken", price: "Special", desc: "With a white wine and mushroom sauce, roasted vegetables and chips." },
      { name: "Pan Fried Sea Bass", price: "Special", desc: "Sea bass fillet, baby spinach, lime butter sauce." },
      { name: "Mix Vegetable Pasta", price: "Special", desc: "Made with a spicy tomato sauce OR a creamy mushroom sauce." },
    ],
    desserts: [
      { name: "Bailey's Cheese Cake", price: "Special" },
      { name: "Chocolate Brownie", price: "Special", desc: "Served with vanilla ice cream." },
      { name: "Mint Chocolate Ice Cream", price: "Special" },
      { name: "Blackcurrant Sorbet", price: "Special" },
      { name: "Vanilla Ice Cream", price: "Special" },
    ]
  };

  const wineMenu = {
    sparkling: [
      { name: "La Fornarina Valdobbiadene Prosecco DOCG", price: "33", notes: "Veneto, Italy | 125ml: £7.2", desc: "Elegant, fresh and restrained with citrus, pear and nuts; dry and subtle with fine bubbles." },
      { name: "La Fornarina Prosecco Rosé", price: "33", notes: "Veneto, Italy | 125ml: £7.2", desc: "Aromas of bright citrus, white flowers, and perfumes of strawberries and cherries." },
    ],
    champagne: [
      { name: "Baron Albert L’Universelle Champagne", price: "49", notes: "France", desc: "Bright, light and very fresh, this is an easy drinking ‘aperitif’ champagne with a very good finish." },
      { name: "Exton Park Reserve Blend Brut", price: "69", notes: "Hampshire, England", desc: "Savoury notes of brioche & baked apple, with a mineral freshness from local vineyards." },
      { name: "Bollinger Special Cuvée Champagne", price: "85", notes: "France", desc: "Structure, length and vivacity; bubbles like velvet; pear, brioche and spicy aromas." },
      { name: "Laurent-Perrier Cuvée Rosé Champagne", price: "115", notes: "France", desc: "Richest and most subtle expression of Pinot Noir, characterised by its ripe red fruit aromas." },
    ],
    frenchWhites: [
      { name: "Bruno Andreu Viognier", price: "35", notes: "Languedoc", desc: "Apricot, and bright citrus, leads onto a lively palate brimming with vibrant tropical fruits." },
      { name: "Domaine La Barbotaine Sancerre", price: "51", notes: "Loire", desc: "Brilliant reflections full of finesse and complexity with delicate minerality." },
      { name: "Denis Race Chablis", price: "55", notes: "Burgundy", desc: "Zesty lemon, honeyed apple, and wet stone with a clean flinty minerality to savour.", sustainable: true },
    ],
    worldWhites: [
      { name: "Vivolo di Sasso Pinot Grigio", price: "29", notes: "Veneto, Italy | 175ml: £7.4", desc: "Stone fruit characters and hints of white flowers are abundant." },
      { name: "Santa Alba Chardonnay", price: "33", notes: "Curico, Chile | 175ml: £8.3", desc: "Stone fruit, peach and floral notes; round with a pure expression of orchard fruits." },
      { name: "Pluma Alvarinho", price: "35", notes: "Vinho Verde, Portugal", desc: "Peach, nectarine and apricot alongside quince and brisk, lemony zestiness." },
      { name: "Neptune Point Sauvignon Blanc", price: "37", notes: "Marlborough, New Zealand | 175ml: £8.9", desc: "Elegant, restrained style with notes of bell pepper, herbs, lemons and asparagus." },
    ],
    rose: [
      { name: "Crazy Tropez", price: "31", notes: "Méditerranée, France | 175ml: £7.9", desc: "Crushed bramble fruit and cranberries; lively with a hint of sweetness." },
      { name: "Minuty Prestige Rosé", price: "48", notes: "Provence, France", desc: "White peach, pink grapefruit, and white flowers, unfolding into a silky, balanced palate." },
    ],
    argentinianReds: [
      { name: "Despacito Malbec", price: "35", notes: "Mendoza", desc: "Unoaked bright red with fresh aromas of plums and blackberries and a hint of spice." },
      { name: "Los Haroldos Chacabuco Malbec", price: "37", notes: "Mendoza | 175ml: £8.9", desc: "Plum, damson and black cherry with soft texture and warm spice." },
      { name: "La Pausa Malbec", price: "39", notes: "Famitina Valley", desc: "A moment to reflect and remember what is important; low-intervention organic malbec.", organic: true },
      { name: "Goye Malbec", price: "45", notes: "Mendoza", desc: "Complex with subtle oak integration, notes of sweet tomato, lavender and caramel." },
      { name: "Familia Falasco Hermandad Malbec", price: "75", notes: "Uco Valley", desc: "Full & rich deliciously ripe blackberries, blueberries and black cherry veiled in violet aromas." },
    ],
    southAmericanReds: [
      { name: "Cielo del Sur Merlot", price: "29", notes: "Central Valley, Chile | 175ml: £7.4", desc: "Cherries, raspberries and plums that lead to a palate of fresh and soft juicy flavours." },
      { name: "Santa Alba Pinot Noir Reserve", price: "36", notes: "Central Valley, Chile", desc: "Elegant and fine with smoky tannins, dark cherries covered in chocolate and vanilla.", sustainable: true },
      { name: "Adobe Carmenere", price: "39", notes: "Colchagua Valley, Chile", desc: "Dark berry and red fruit flavours, subtle spice, a hint of herbal character.", organic: true },
    ],
    worldReds: [
      { name: "Kleindal Pinotage", price: "30", notes: "Robertson, South Africa", desc: "Plum, wild berries, and dark fruit, paired with hints of vanilla, spice and smoke." },
      { name: "Ellis Cooper Shiraz", price: "38", notes: "Barossa Valley, Australia", desc: "Dark plums, blackberry fruits, and spicy cedar, complemented by hints of sweet spice.", sustainable: true },
      { name: "Cline Cellars Lodi Vineyards Zinfandel", price: "48", notes: "California, USA", desc: "Black cherry and strawberry with dark spicy notes of star anise and clove." },
    ],
    europeanReds: [
      { name: "Bruno Andreu Cabernet Sauvignon", price: "33", notes: "Languedoc, France | 175ml: £8.3", desc: "Liquorice aromas with complex bouquet of cedar, tobacco, soft spices and pepper notes." },
      { name: "Integro Primitivo", price: "37", notes: "Puglia, Italy", desc: "Spicy and juicy plums, ripe dark cherries and warm spice; grippy, yet smooth.", organic: true },
      { name: "Bodegas Fos Saltaviñas", price: "39", notes: "Rioja Alavesa, Spain | 175ml: £9.5", desc: "Forest fruits, floral notes and a hint of delicate spice and roasted coffee from oak ageing." },
      { name: "Maucoil Côtes du Rhône", price: "45", notes: "Rhône Valley, France", desc: "Classic strawberry grenache fruit matched with syrah's tell tale peppery spice.", organic: true },
      { name: "Herdade de Esporão Colheita", price: "49", notes: "Alentejo, Portugal", desc: "Direct, fresh and vibrant wine using local varietals in harmony with nature.", organic: true },
      { name: "Terrasses de Tour St Christophe St Emilion Grand Cru", price: "55", notes: "Bordeaux, France", desc: "Dark blackberries, cherries, and elegant dry herbs with smoky oak and fine tannins." },
      { name: "Real Rubio Gran Reserva", price: "68", notes: "Rioja, Spain", desc: "Tertiary aromas, complex bouquet with dried fruit and leather, dates and dried apricots.", sustainable: true },
      { name: "Le Volte dell’Ornellaia", price: "80", notes: "Tuscany, Italy", desc: "Super Tuscan delivers vibrant aromas of red berries and dark cherries and savoury notes." },
      { name: "Chateau Duluc de Branaire, Saint Julien", price: "85", notes: "Bordeaux, France", desc: "Blackberry, cassis, plum, red cherry alongside spice, subtle mint, pepper and cigar box." },
    ],
    magnum: [
      { name: "Bodegas Fos Saltaviñas", price: "78", notes: "Rioja Alavesa, Spain | Magnum", desc: "Forest fruits, floral notes and a hint of delicate spice and roasted coffee from oak ageing." },
    ],
  };

  const drinksMenu = {
    beer: [
      { name: "Peroni / Asahi", price: "4.3", notes: "330ml" },
      { name: "Peroni 0.0 (Alcohol Free)", price: "3.5", notes: "330ml" },
      { name: "Alfred's Brewery Winchester Pale Ale", price: "5.3", notes: "440ml Can" },
      { name: "Budweiser / Corona / Becks / Magners / Guinness Foreign Extra", price: "4.1" },
    ],
    sweetFortified: [
      { name: "Chateau Delmond Sauternes", price: "25", notes: "Bordeaux, France | 50ml: £8 | 37.5cl: £25", desc: "Elegant & luscious with pineapple, marmalade flavours reminiscent of botrytis." },
      { name: "Graham's Late Bottled Vintage Port", price: "35", notes: "Vila Nova de Gaia, Portugal | 50ml: £5.5", desc: "Poised & balanced with beautiful richness, intensity and opulence." },
      { name: "Taylor's Vintage Port 2007", price: "80", notes: "Douro Valley, Portugal | Bottle only", desc: "Subtle & rich with aromas of prunes, juniper berry with big round tannins." },
    ],
    liqueurs: [
      { name: "Limoncetta di Sorrento", price: "5", notes: "Italy" },
      { name: "Cotswold Cream Liqueur", price: "5", notes: "England" },
      { name: "Standard Selection", price: "4", desc: "Grand Marnier, Sambuca, Amaretto, Baileys, Tia Maria & Cointreau" },
    ],
    digestifs: [
      { name: "Jagermeister", price: "4", notes: "Germany | 25ml" },
      { name: "Amaro Montenegro", price: "5", notes: "Italy | 25ml" },
      { name: "Grappa", price: "5", notes: "Italy | 25ml" },
      { name: "Vivir Reposado Tequila", price: "6", notes: "Mexico | 25ml" },
      { name: "Baron de Sigognac Bas Armagnac VSOP", price: "6", notes: "France | 25ml" },
      { name: "Baron de Sigognac Bas Armagnac 10yr. Old", price: "7.5", notes: "France | 25ml" },
      { name: "Maxime Trijol Grande Champagne VSOP Cognac", price: "8.5", notes: "France | 25ml" },
      { name: "Hennessy XO Cognac", price: "16.5", notes: "France | 25ml" },
      { name: "Cotswold Single Malt Whisky", price: "5.5", notes: "England | 25ml" },
      { name: "Knob Creek 9yr. Old Bourbon", price: "5.5", notes: "USA | 25ml" },
      { name: "Sazerac Straight Rye", price: "6.5", notes: "Kentucky, USA | 25ml" },
    ],
    spirits: [
      { name: "Aperitifs", price: "4.5", desc: "Martini, Pimm's, Pernod, Campari" },
      { name: "Premium Spirits", price: "5.9", desc: "Winchester Twisted Nose, Hendricks, Conker Dorset, Hayman's Old Tom, Cotswold Wildflower, Pinkster Gin, Greygoose Vodka, Mermaid Salt Vodka" },
      { name: "Regular Spirits", price: "4.5", desc: "Vodka, Gin, Rum, Whisky" },
    ],
    softDrinks: [
      { name: "Coke, Lemonade, Orange/Apple Juice", price: "2.5" },
      { name: "J20", price: "2.5" },
      { name: "Water", price: "2.1", notes: "330ml: £2.1 | 750ml: £3.8" },
    ],
    coffee: [
      { name: "Liqueur Coffees", price: "7.5", desc: "Irish, Royal, Calypso or Baileys" },
      { name: "Espresso or Coffee", price: "2.8" },
      { name: "Cappuccino or Latte", price: "3.5" },
      { name: "Tea, Mint Tea, Earl Grey & Infusions", price: "2.8" },
    ]
  };

  const SectionHeader = ({ title, icon }: { title: string, icon?: React.ReactNode }) => (
    <div className="flex items-center space-x-3 mb-10 border-b border-zinc-800 pb-4">
      {icon && <div className="text-gold">{icon}</div>}
      <h3 className="text-3xl serif text-white tracking-wide">{title}</h3>
    </div>
  );

  const MenuGrid = ({ items }: { items: MenuItem[] }) => (
    <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="group relative flex flex-col cursor-pointer pb-2"
          onClick={() => setSelectedItem(item)}
        >
          <div className="flex justify-between items-baseline mb-1">
            <h4 className="flex items-center text-zinc-100 font-bold tracking-wide group-hover:text-gold transition-colors uppercase text-base">
              {item.name}
              <span className="ml-2 inline-flex gap-1">
                {item.gf && <span className="text-[9px] border border-zinc-700 px-1 text-white font-bold">GF</span>}
                {item.v && <span className="text-[9px] border border-green-900/50 px-1 text-green-700 font-normal">V</span>}
                {item.organic && <span className="text-[9px] border border-green-700/60 px-1 text-green-500 font-bold">Organic</span>}
                {item.sustainable && <span className="text-[9px] border border-gold-dark/60 px-1 text-gold font-bold">Sustainable</span>}
              </span>
              <div className="ml-4 transition-all duration-300 bg-amber-900/10 group-hover:bg-amber-600/20 p-2 rounded-full border border-amber-600/0 group-hover:border-amber-600/30">
                <InfoIcon size={20} className="text-amber-600 group-hover:text-amber-500 transition-colors shadow-[0_0_10px_rgba(217,119,6,0.2)]" />
              </div>
            </h4>
            <div className="flex-1 mx-4 border-b border-dotted border-zinc-800 self-center"></div>
            <span className="serif text-white font-bold text-lg">£{item.price}</span>
          </div>
          {item.desc && <p className="text-xs text-zinc-500 leading-relaxed italic">{item.desc}</p>}
          {item.notes && <p className="text-[10px] text-gold-dark/80 uppercase tracking-widest mt-1 font-bold">{item.notes}</p>}
        </div>
      ))}
    </div>
  );

  const CookingPreferences = () => (
    <div className="mt-16 p-8 border border-gold-dark/20 bg-gold-dark/5">
      <h4 className="text-gold text-[10px] font-black uppercase tracking-[0.3em] mb-6 text-center">Steak Cooking Preferences</h4>
      <div className="grid md:grid-cols-5 gap-6">
        {[
          { level: "Rare", text: "Cool or warm red centre, cooked on the outside." },
          { level: "Medium Rare", text: "Warm, mostly pink to red centre, soft and juicy inside." },
          { level: "Medium", text: "A pronounced pink band in the middle with more grey-brown than pink." },
          { level: "Medium Well", text: "Mostly grey-brown with a hint of pale pink." },
          { level: "Well Done", text: "Grey-brown throughout, usually slightly charred outside." },
        ].map((pref) => (
          <div key={pref.level}>
            <h5 className="text-zinc-100 text-[10px] font-black uppercase tracking-widest mb-2">{pref.level}</h5>
            <p className="text-zinc-500 text-xs italic leading-relaxed">{pref.text}</p>
          </div>
        ))}
      </div>
      <p className="text-[10px] text-zinc-500 italic mt-6 text-center">Steak weights are approximate uncooked weights.</p>
    </div>
  );

  const drinkLabels: Record<string, string> = {
    sparkling: 'Sparkling & Champagne',
    whiteWine: 'White Wine',
    roseWine: 'Rosé Wine',
    redWine: 'Red Wine',
    sweetFortified: 'Sweet Wine',
    softDrinks: 'Soft Drinks'
  };

  const WineSection = ({ title, items }: { title: string, items: MenuItem[] }) => (
    <div>
      <SectionHeader title={title} icon={categoryIcons.drinks} />
      <MenuGrid items={items} />
    </div>
  );

  const WineNote = () => (
    <p className="text-[10px] text-zinc-400 italic text-center leading-relaxed">
      Wine prices are per bottle unless stated. All wines are between 11 and 15% ABV and contain sulphites.
      <br />
      For other allergen details and precise ABV please refer to bottle.
    </p>
  );

  const categoryIcons: Record<string, React.ReactNode> = {
    starters: <Utensils size={24} />,
    specialities: <ChefHat size={24} />,
    steaks: <Beef size={24} />,
    sides: <Beer size={24} />,
    desserts: <IceCream size={24} />,
    mains: <Beef size={24} />,
    drinks: <Wine size={24} />,
    coffee: <Coffee size={24} />
  };

  return (
    <section id="menu" className="relative py-32 bg-[#080808] overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-dark/30 to-transparent"></div>
      <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-5 pointer-events-none">
        <h2 className="text-[200px] font-display text-white rotate-90 select-none">PORTERHOUSE</h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <p className="text-gold uppercase tracking-[0.5em] text-[10px] font-black mb-4">Established Excellence</p>
          <h2 className="text-6xl md:text-8xl serif text-white mb-6">Our Menu</h2>
          <p className="text-zinc-500 max-w-lg mx-auto text-sm font-light uppercase tracking-widest">
            100% Grass-Fed, Naturally Reared Beef. We do one thing better than anyone else: Beef.
          </p>
        </div>

        {/* Primary Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {[
            { id: 'dinner', label: 'Dinner Menu', icon: <Utensils size={14} /> },
            { id: 'daytime', label: 'Day Time', icon: <Clock size={14} /> },
            { id: 'specials', label: 'Specials', icon: <Star size={14} /> },
            { id: 'drinks', label: 'Beverages', icon: <Wine size={14} /> },
            { id: 'house', label: 'House Specialities', icon: <ChefHat size={14} /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                if (tab.id === 'dinner') setActiveCategory('starters');
                if (tab.id === 'house') setActiveCategory('specialities');
                if (tab.id === 'daytime') setActiveCategory('starters');
                if (tab.id === 'specials') setActiveCategory('starters');
                if (tab.id === 'drinks') setActiveCategory('sparkling');
              }}
              className={`group flex items-center space-x-3 px-10 py-4 transition-all duration-500 ${activeTab === tab.id
                ? 'bg-gold-dark text-white shadow-[0_0_30px_rgba(153,101,21,0.3)]'
                : 'bg-zinc-900/50 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900'
                }`}
            >
              <span className={`transition-transform duration-500 ${activeTab === tab.id ? 'scale-110' : 'group-hover:scale-110'}`}>
                {tab.icon}
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Secondary Navigation (Categories) */}
        <div className="flex justify-center flex-wrap gap-8 mb-16 border-b border-zinc-900 pb-8">
          {activeTab === 'dinner' && ['starters', 'steaks', 'sides', 'desserts'].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[11px] uppercase tracking-[0.3em] font-bold transition-all ${activeCategory === cat ? 'text-gold scale-110' : 'text-zinc-600 hover:text-zinc-400'
                }`}
            >
              {cat}
            </button>
          ))}
          {activeTab === 'house' && ['specialities', 'starters', 'steaks', 'sides'].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[11px] uppercase tracking-[0.3em] font-bold transition-all ${activeCategory === cat ? 'text-gold scale-110' : 'text-zinc-600 hover:text-zinc-400'
                }`}
            >
              {cat === 'specialities' ? 'House Specialities' : cat === 'sides' ? 'Side Orders' : cat}
            </button>
          ))}
          {activeTab === 'daytime' && ['starters', 'mains'].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[11px] uppercase tracking-[0.3em] font-bold transition-all ${activeCategory === cat ? 'text-gold scale-110' : 'text-zinc-600 hover:text-zinc-400'
                }`}
            >
              {cat}
            </button>
          ))}
          {activeTab === 'specials' && ['starters', 'mains', 'desserts'].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[11px] uppercase tracking-[0.3em] font-bold transition-all ${activeCategory === cat ? 'text-gold scale-110' : 'text-zinc-600 hover:text-zinc-400'
                }`}
            >
              {cat}
            </button>
          ))}
          {activeTab === 'drinks' && ['sparkling', 'whiteWine', 'roseWine', 'redWine', 'beer', 'sweetFortified', 'liqueurs', 'digestifs', 'spirits', 'softDrinks', 'coffee'].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[11px] uppercase tracking-[0.3em] font-bold transition-all ${activeCategory === cat ? 'text-gold scale-110' : 'text-zinc-600 hover:text-zinc-400'
                }`}
            >
              {drinkLabels[cat] ?? cat}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="min-h-[400px]">
          {activeTab === 'dinner' && (
            <div className="animate-fadeIn space-y-20">
              {activeCategory === 'starters' && (
                <div>
                  <SectionHeader title="To Begin" icon={categoryIcons.starters} />
                  <MenuGrid items={dinnerMenu.starters} />
                </div>
              )}
              {activeCategory === 'steaks' && (
                <div>
                  <SectionHeader title="The Cuts" icon={categoryIcons.steaks} />
                  <div className="bg-gold-dark/5 border border-gold-dark/20 p-6 mb-12 text-center">
                    <p className="text-[10px] text-zinc-400 uppercase tracking-[0.4em]">All steaks are served with chips and two house sauces of the day</p>
                  </div>
                  <MenuGrid items={dinnerMenu.steaks} />
                  <CookingPreferences />
                </div>
              )}
              {activeCategory === 'sides' && (
                <div>
                  <SectionHeader title="Accompaniments" icon={categoryIcons.sides} />
                  <MenuGrid items={dinnerMenu.sides} />
                </div>
              )}
              {activeCategory === 'desserts' && (
                <div>
                  <SectionHeader title="Sweet Endings" icon={categoryIcons.desserts} />
                  <MenuGrid items={dinnerMenu.desserts} />
                </div>
              )}
            </div>
          )}

          {activeTab === 'house' && (
            <div className="animate-fadeIn space-y-20">
              {activeCategory === 'specialities' && (
                <div>
                  <SectionHeader title="House Specialities" icon={categoryIcons.specialities} />
                  <div className="bg-gold-dark/5 border border-gold-dark/20 p-6 mb-12 text-center">
                    <p className="text-[10px] text-zinc-400 uppercase tracking-[0.4em]">All mains are served with chips</p>
                  </div>
                  <MenuGrid items={houseMenu.specialities} />
                </div>
              )}
              {activeCategory === 'starters' && (
                <div>
                  <SectionHeader title="Starters" icon={categoryIcons.starters} />
                  <MenuGrid items={houseMenu.starters} />
                </div>
              )}
              {activeCategory === 'steaks' && (
                <div>
                  <SectionHeader title="Steaks" icon={categoryIcons.steaks} />
                  <div className="bg-gold-dark/5 border border-gold-dark/20 p-6 mb-12 text-center">
                    <p className="text-[10px] text-zinc-400 uppercase tracking-[0.4em]">All steaks are served with chips and two house sauces of the day</p>
                  </div>
                  <MenuGrid items={houseMenu.steaks} />
                  <CookingPreferences />
                </div>
              )}
              {activeCategory === 'sides' && (
                <div>
                  <SectionHeader title="Side Orders" icon={categoryIcons.sides} />
                  <MenuGrid items={houseMenu.sides} />
                </div>
              )}
            </div>
          )}

          {activeTab === 'daytime' && (
            <div className="animate-fadeIn space-y-20">
              <div className="flex flex-col items-center space-y-4">
                <div className="px-6 py-2 bg-gold-dark/20 border border-gold-dark/30 text-gold text-[10px] font-black uppercase tracking-[0.3em]">
                  Available 12:00 noon till 4:00 pm
                </div>
              </div>
              {activeCategory === 'starters' && (
                <div>
                  <SectionHeader title="Lunch Starters" icon={categoryIcons.starters} />
                  <MenuGrid items={daytimeMenu.starters} />
                </div>
              )}
              {activeCategory === 'mains' && (
                <div>
                  <SectionHeader title="Lunch Mains" icon={categoryIcons.mains} />
                  <MenuGrid items={daytimeMenu.mains} />
                </div>
              )}
            </div>
          )}

          {activeTab === 'specials' && (
            <div className="animate-fadeIn space-y-20">
              <div className="flex flex-col items-center space-y-4 text-center">
                <div className="px-6 py-2 bg-gold-dark/20 border border-gold-dark/30 text-gold text-[10px] font-black uppercase tracking-[0.3em]">
                  Served Sunday - Thursday 12:00 noon - 10:00 pm
                </div>
                <div className="mt-8 p-8 border border-gold-dark/20 bg-gold-dark/5 max-w-3xl">
                  <h3 className="text-2xl serif text-white mb-2">Chateaubriand For Two at only £74.00</h3>
                  <p className="text-zinc-400 text-sm italic mb-4">From the head of the prime fillet, lean and exquisitely tender</p>
                  <div className="grid md:grid-cols-2 gap-8 text-left border-t border-gold-dark/10 pt-6">
                    <div>
                      <h4 className="text-gold text-[10px] font-black uppercase tracking-widest mb-2">To start</h4>
                      <p className="text-zinc-300 text-xs">Grilled Halloumi, Asparagus & Mixed Green Salad</p>
                    </div>
                    <div>
                      <h4 className="text-gold text-[10px] font-black uppercase tracking-widest mb-2">Followed by</h4>
                      <p className="text-zinc-300 text-xs text-bold">21 oz Chateaubriand</p>
                      <p className="text-zinc-500 text-[10px] mt-1 italic">Served with roasted vegetables, roasted potatoes and chips with Béarnaise & Peppercorn sauces</p>
                    </div>
                  </div>
                </div>
                <div className="text-white text-xl serif italic mt-12 bg-zinc-900/50 px-8 py-4 border border-zinc-800">
                  2 Courses £22.95 | 3 Courses £27.95
                </div>
              </div>

              {activeCategory === 'starters' && (
                <div>
                  <SectionHeader title="Specials Starters" icon={categoryIcons.starters} />
                  <MenuGrid items={specialsMenu.starters} />
                </div>
              )}
              {activeCategory === 'mains' && (
                <div>
                  <SectionHeader title="Specials Mains" icon={categoryIcons.mains} />
                  <div className="mb-8 p-4 bg-zinc-900/30 border-l-2 border-gold-dark">
                    <p className="text-zinc-400 text-[10px] uppercase tracking-[0.2em] font-bold">• All steaks are served with roasted vegetables, chips and two sauces of the day</p>
                  </div>
                  <MenuGrid items={specialsMenu.mains} />
                </div>
              )}
              {activeCategory === 'desserts' && (
                <div>
                  <SectionHeader title="Specials Desserts" icon={categoryIcons.desserts} />
                  <MenuGrid items={specialsMenu.desserts} />
                </div>
              )}
            </div>
          )}

          {activeTab === 'drinks' && (
            <div className="animate-fadeIn">
              <div className="flex justify-center mb-16">
                <a
                  href="porterhouse-wine-list-december-2026.pdf"
                  download="Porterhouse-Wine-List-December-2026.pdf"
                  className="inline-flex items-center space-x-3 px-10 py-4 border border-gold-dark text-gold hover:bg-gold-dark hover:text-white text-[10px] font-black uppercase tracking-[0.3em] transition-all"
                >
                  <Download size={14} />
                  <span>Download Wine List (PDF)</span>
                </a>
              </div>
              {activeCategory === 'sparkling' && (
                <div className="space-y-20">
                  <WineSection title="Sparkling Wine" items={wineMenu.sparkling} />
                  <WineSection title="Champagne" items={wineMenu.champagne} />
                  <WineNote />
                </div>
              )}
              {activeCategory === 'whiteWine' && (
                <div className="space-y-20">
                  <WineSection title="French Whites" items={wineMenu.frenchWhites} />
                  <WineSection title="Rest of the World Whites" items={wineMenu.worldWhites} />
                  <WineNote />
                </div>
              )}
              {activeCategory === 'roseWine' && (
                <div className="space-y-20">
                  <WineSection title="Rosé Wine" items={wineMenu.rose} />
                  <WineNote />
                </div>
              )}
              {activeCategory === 'redWine' && (
                <div className="space-y-20">
                  <WineSection title="Argentinian Reds" items={wineMenu.argentinianReds} />
                  <WineSection title="South American Reds" items={wineMenu.southAmericanReds} />
                  <WineSection title="Rest of World Reds" items={wineMenu.worldReds} />
                  <WineSection title="European Reds" items={wineMenu.europeanReds} />
                  <WineSection title="Large Format - Magnum" items={wineMenu.magnum} />
                  <WineNote />
                </div>
              )}
              {activeCategory === 'beer' && (
                <div>
                  <SectionHeader title="Beer & Cider" icon={categoryIcons.drinks} />
                  <MenuGrid items={drinksMenu.beer} />
                </div>
              )}
              {activeCategory === 'sweetFortified' && (
                <div>
                  <SectionHeader title="Sweet & Fortified Wine" icon={categoryIcons.drinks} />
                  <MenuGrid items={drinksMenu.sweetFortified} />
                </div>
              )}
              {activeCategory === 'liqueurs' && (
                <div>
                  <SectionHeader title="Liqueurs" icon={categoryIcons.drinks} />
                  <MenuGrid items={drinksMenu.liqueurs} />
                </div>
              )}
              {activeCategory === 'digestifs' && (
                <div>
                  <SectionHeader title="Digestifs" icon={categoryIcons.drinks} />
                  <MenuGrid items={drinksMenu.digestifs} />
                </div>
              )}
              {activeCategory === 'spirits' && (
                <div>
                  <SectionHeader title="Spirits" icon={categoryIcons.drinks} />
                  <MenuGrid items={drinksMenu.spirits} />
                </div>
              )}
              {activeCategory === 'softDrinks' && (
                <div>
                  <SectionHeader title="Soft Drinks" icon={categoryIcons.drinks} />
                  <MenuGrid items={drinksMenu.softDrinks} />
                </div>
              )}
              {activeCategory === 'coffee' && (
                <div>
                  <SectionHeader title="Hot Drinks" icon={categoryIcons.coffee} />
                  <MenuGrid items={drinksMenu.coffee} />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Note */}
        <div className="mt-32 pt-12 border-t border-zinc-900 flex flex-col items-center space-y-6">
          <div className="flex items-center space-x-8 text-[9px] text-zinc-300 uppercase tracking-[0.2em]">
            <span className="flex items-center"><span className="w-2 h-2 border border-zinc-700 mr-2"></span> GLUTEN FREE AVAILABLE</span>
            <span className="flex items-center"><span className="w-2 h-2 border border-green-900/50 mr-2"></span> VEGETARIAN FRIENDLY</span>
          </div>
          <p className="max-w-2xl text-center text-[10px] text-zinc-200 italic leading-relaxed">
            Please inform your server of any dietary requirements or allergies.
            We take every precaution but cannot guarantee a transition-free environment.
            <br />
            All wines available by the glass can be served in 125ml measures upon request.
          </p>
          <div className="pt-8">
            <button
              onClick={onBookClick}
              className="px-10 py-4 bg-gold-dark hover:bg-gold text-white text-[10px] font-black uppercase tracking-[0.3em] transition-all"
            >
              Ready to Order? Book Your Table
            </button>
          </div>
        </div>

      </div>
      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#0a0a0a]/95 backdrop-blur-md animate-fadeIn">
          <div
            className="bg-[#121212] border border-zinc-800 w-full max-w-5xl overflow-hidden flex flex-col md:flex-row shadow-[0_0_100px_rgba(153,101,21,0.2)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Content Section */}
            <div className="w-full p-8 md:p-14 flex flex-col h-full bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]">
              <div className="flex justify-between items-start mb-8">
                <div className="space-y-2">
                  <h3 className="text-gold uppercase tracking-[0.3em] text-xs font-bold leading-none">Dish Details</h3>
                  <h2 className="text-4xl md:text-5xl serif text-white tracking-tight">{selectedItem.name}</h2>
                </div>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-2 text-zinc-500 hover:text-white transition-colors bg-zinc-900/50 rounded-full"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 space-y-10 overflow-y-auto custom-scrollbar pr-4">
                <div className="space-y-4">
                  <p className="text-xl serif italic text-zinc-100 leading-relaxed md:max-w-3xl">
                    {selectedItem.details || selectedItem.desc}
                  </p>
                  <div className="flex items-center space-x-4">
                    <span className="serif text-white text-3xl font-bold">£{selectedItem.price}</span>
                    <div className="h-4 w-px bg-zinc-800"></div>
                    <div className="flex gap-2">
                      {selectedItem.gf && <span className="text-[10px] border border-zinc-700 px-2 py-0.5 text-zinc-400 font-bold uppercase tracking-widest">Gluten Free</span>}
                      {selectedItem.v && <span className="text-[10px] border border-green-900/50 px-2 py-0.5 text-green-700 font-bold uppercase tracking-widest">Vegetarian</span>}
                      {selectedItem.organic && <span className="text-[10px] border border-green-700/60 px-2 py-0.5 text-green-500 font-bold uppercase tracking-widest">Organic</span>}
                      {selectedItem.sustainable && <span className="text-[10px] border border-gold-dark/60 px-2 py-0.5 text-gold font-bold uppercase tracking-widest">Sustainable</span>}
                    </div>
                  </div>
                </div>

                {/* Cooking Options for Steaks */}
                {selectedItem.cookingOptions && (
                  <div className="space-y-4 pt-10 border-t border-zinc-900">
                    <div className="flex items-center space-x-3 text-gold">
                      <Beef size={18} />
                      <h4 className="text-xs font-black uppercase tracking-[0.3em]">Cooking Options</h4>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      {selectedItem.cookingOptions.map((opt) => (
                        <div key={opt} className="flex items-center space-x-2 bg-zinc-900/50 border border-zinc-800 p-3">
                          <Check size={14} className="text-gold-dark" />
                          <span className="text-[10px] text-zinc-300 font-bold uppercase tracking-tighter">{opt}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-[10px] text-zinc-500 italic mt-4">
                      All our steaks are seasoned with sea salt and cracked black pepper, then finished with herb-infused butter.
                    </p>
                  </div>
                )}

                {/* General Note */}
                <div className="pt-10 border-t border-zinc-900">
                  <div className="flex items-start space-x-3 bg-gold-dark/5 border border-gold-dark/10 p-4">
                    <Clock size={16} className="text-gold-dark mt-0.5" />
                    <p className="text-[10px] text-zinc-400 leading-relaxed uppercase tracking-widest">
                      Every dish is prepared fresh to order. Please inform your waiter of any allergies or specific dietary preferences before ordering.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="w-full md:w-max px-12 py-5 bg-gold-dark text-white font-bold uppercase tracking-[0.2em] text-xs shadow-xl"
                >
                  Return to Menu
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Menu;

