
import React, { useState } from 'react';
import { Calendar, User, ArrowRight, Share2, Clock, Check, AlertCircle } from 'lucide-react';
import { BlogPost } from './BlogPostDetail';
import emailjs from '@emailjs/browser';

const winePairings = [
    {
        title: "Sparkling & Champagne",
        intro: "Bubbles do more than open the evening. Their freshness cuts through salt, smoke and butter, which makes them a natural partner for our starters.",
        wines: [
            { name: "La Fornarina Valdobbiadene Prosecco DOCG", region: "Veneto, Italy", pairing: "Dry and restrained, with citrus, pear and nuts. Pour it with our Mixed Platter for Two: the fine bubbles refresh the palate between tiger prawns, skewers and BBQ ribs." },
            { name: "La Fornarina Prosecco Rosé", region: "Veneto, Italy", pairing: "Strawberry and cherry perfume with bright citrus. Lovely with the Tomato Mozzarella Salad, where the red fruit meets sweet tomato and aged balsamic." },
            { name: "Baron Albert L’Universelle Champagne", region: "France", pairing: "Bright, light and made for an aperitif. Its freshness lifts our oak-smoked salmon and stands up to the capers and creamy horseradish." },
            { name: "Exton Park Reserve Blend Brut", region: "Hampshire, England", pairing: "Our local sparkling wine, with savoury brioche, baked apple and a mineral edge. Try it with Pan Fried Sea Scallops and grilled asparagus." },
            { name: "Bollinger Special Cuvée Champagne", region: "France", pairing: "Structured and long, with pear, brioche and spice. It has the depth for Steak Tartar, balancing the rich fillet, shallots and truffle oil." },
            { name: "Laurent-Perrier Cuvée Rosé Champagne", region: "France", pairing: "A Pinot Noir champagne full of ripe red fruit. Serve it with a rare Charred Tenderloin for a celebration: delicate enough for the lean fillet, with fruit to match the char." },
        ]
    },
    {
        title: "White Wines",
        intro: "White wine belongs in a steakhouse too, especially alongside our seafood, chicken and vegetable dishes.",
        wines: [
            { name: "Bruno Andreu Viognier", region: "Languedoc", pairing: "Apricot, citrus and tropical fruit. That generous fruit cools the chilli in our Spicy Fusion Chicken and complements its fresh coriander." },
            { name: "Domaine La Barbotaine Sancerre", region: "Loire", pairing: "Fine, complex and delicately mineral. A classic match for Pan Fried Sea Bass with baby spinach and lime butter sauce." },
            { name: "Denis Race Chablis", region: "Burgundy", pairing: "Zesty lemon, honeyed apple and flinty minerality. It sharpens the sweetness of Pan Fried Sea Scallops and cuts cleanly through the lime butter." },
            { name: "Vivolo di Sasso Pinot Grigio", region: "Veneto, Italy", pairing: "Stone fruit and white flowers in an easy, gentle style. It lets Grilled Calamari with rosemary and cherry tomato salsa do the talking." },
            { name: "Santa Alba Chardonnay", region: "Curico, Chile", pairing: "Round, with peach and orchard fruit. Just right for Grilled Breast of Chicken in white wine and mushroom sauce." },
            { name: "Pluma Alvarinho", region: "Vinho Verde, Portugal", pairing: "Peach and nectarine with brisk, lemony zest. That zing is made for garlic and chilli Jumbo Tiger Prawns." },
            { name: "Neptune Point Sauvignon Blanc", region: "Marlborough, New Zealand", pairing: "Bell pepper, herbs, lemon and asparagus. The green notes echo our Roasted Vegetable Stack with artichoke, courgette, asparagus and basil." },
        ]
    },
    {
        title: "Rosé Wines",
        intro: "Fresh enough for fish and fruity enough for the grill, rosé is the easy answer when the table is ordering a bit of everything.",
        wines: [
            { name: "Crazy Tropez", region: "Méditerranée, France", pairing: "Crushed bramble fruit and cranberry with a hint of sweetness. A great foil for sticky BBQ Spare Ribs." },
            { name: "Minuty Prestige Rosé", region: "Provence, France", pairing: "White peach and pink grapefruit with a silky palate. Pair it with Pan Fried Salmon, where the citrus picks up the lime butter sauce." },
        ]
    },
    {
        title: "Argentinian Malbec",
        intro: "Steak and Malbec is a partnership for good reason: dark, ripe fruit and warm spice flatter the char on grilled beef. We list five, each with its own character.",
        wines: [
            { name: "Despacito Malbec", region: "Mendoza", pairing: "Unoaked and bright, with plum, blackberry and a hint of spice. Its fresh fruit suits the honest, beefy flavour of our Char-Grilled Rump." },
            { name: "Los Haroldos Chacabuco Malbec", region: "Mendoza", pairing: "Plum, damson and black cherry with a soft texture. Available by the glass, it is our go-to for a Char-Grilled Sirloin." },
            { name: "La Pausa Malbec", region: "Famitina Valley", pairing: "An organic, low-intervention Malbec that puts fruit first. Enjoy it with Chimichurri Beef Skewers, a thoroughly Argentinian combination." },
            { name: "Goye Malbec", region: "Mendoza", pairing: "Subtle oak, sweet tomato, lavender and caramel. The caramel note meets the seared crust of a Char-Grilled Rib Eye beautifully." },
            { name: "Familia Falasco Hermandad Malbec", region: "Uco Valley", pairing: "Full and rich, with blackberry, blueberry and black cherry wrapped in violets. A wine with the presence for our Wagyu 14oz Rib Eye." },
        ]
    },
    {
        title: "South American Reds",
        intro: "Three Chilean reds that range from soft and juicy to herbal and spicy.",
        wines: [
            { name: "Cielo del Sur Merlot", region: "Central Valley, Chile", pairing: "Soft cherry, raspberry and plum. Easy-going and juicy, it is ideal with the 8oz Porterhouse Burger and crispy bacon." },
            { name: "Santa Alba Pinot Noir Reserve", region: "Central Valley, Chile", pairing: "Elegant, with smoky tannins and dark cherry. Fillet is our leanest cut, and this finer style complements it without overwhelming it. Add Garlic Sautéed Mushrooms on the side." },
            { name: "Adobe Carmenere", region: "Colchagua Valley, Chile", pairing: "Organic, with dark berries, subtle spice and a herbal hint. That herbal note makes it a smart choice with peppercorn sauce on your steak." },
        ]
    },
    {
        title: "Rest of the World Reds",
        intro: "Bold, sunny and spicy: these are wines for smoke and char.",
        wines: [
            { name: "Kleindal Pinotage", region: "Robertson, South Africa", pairing: "Plum and wild berries with vanilla, spice and smoke. The smoky side is a natural with our BBQ Spare Ribs or a well-charred rump." },
            { name: "Ellis Cooper Shiraz", region: "Barossa Valley, Australia", pairing: "Dark plum, blackberry and spicy cedar. Generous enough for the 20oz Prime Rib, served on the bone." },
            { name: "Cline Cellars Lodi Vineyards Zinfandel", region: "California, USA", pairing: "Black cherry and strawberry with star anise and clove. The sweet spice works wonderfully with Teriyaki Beef Skewers." },
        ]
    },
    {
        title: "European Reds",
        intro: "From southern Italy to Saint Julien, these are the classic dinner-table reds, with the structure that marbled beef loves.",
        wines: [
            { name: "Bruno Andreu Cabernet Sauvignon", region: "Languedoc, France", pairing: "Liquorice, cedar, tobacco and pepper. A dependable steak wine by the glass, and excellent with a Char-Grilled T-Bone." },
            { name: "Integro Primitivo", region: "Puglia, Italy", pairing: "Organic, with juicy plums, dark cherries and a grippy yet smooth finish. Good with spicy tomato Penne Arrabiata as well as a juicy rib eye." },
            { name: "Bodegas Fos Saltaviñas", region: "Rioja Alavesa, Spain", pairing: "Forest fruits, delicate spice and roasted coffee from oak ageing. The coffee note loves the charred edge of a sirloin. Also available in magnum for larger tables." },
            { name: "Maucoil Côtes du Rhône", region: "Rhône Valley, France", pairing: "Organic, with strawberry Grenache fruit and peppery Syrah spice. Well suited to Chicken Provencal and its southern French flavours." },
            { name: "Herdade de Esporão Colheita", region: "Alentejo, Portugal", pairing: "Organic, direct and vibrant. Its freshness balances Hampshire Pork Loin with vintage port and fig sauce." },
            { name: "Terrasses de Tour St Christophe St Emilion Grand Cru", region: "Bordeaux, France", pairing: "Dark blackberry, dry herbs, smoky oak and fine tannins. Choose it for Grilled Lamb Chops with rosemary red wine sauce." },
            { name: "Real Rubio Gran Reserva", region: "Rioja, Spain", pairing: "Mature and complex, with dried fruit, leather and dates. Let it accompany a sirloin with roasted vegetables, or linger over it with our Cheese Selection." },
            { name: "Le Volte dell’Ornellaia", region: "Tuscany, Italy", pairing: "A Super Tuscan of red berries, dark cherries and savoury notes. A refined match for Chateaubriand For Two with béarnaise." },
            { name: "Chateau Duluc de Branaire, Saint Julien", region: "Bordeaux, France", pairing: "Blackberry, cassis, mint, pepper and cigar box. Our pick for the 32oz Porterhouse: structure for the sirloin side, elegance for the fillet." },
        ]
    },
];

/**
 * Blog Component - Standardized Version
 */
export const blogPosts: BlogPost[] = [
    {
        id: 'wine-list-steak-pairings',
        title: "Our New Wine List: The Perfect Pairing for Every Steak",
        excerpt: "Meet every wine on our December 2026 list, and discover which Porterhouse steak or dish each one complements best.",
        date: "December 16, 2026",
        author: "The Porterhouse Team",
        image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=2070&auto=format&fit=crop",
        category: "Wine & Spirits",
        readTime: "5 min read",
        content: (
            <>
                <p>Our new wine list has arrived, with bottles from Hampshire to Mendoza and five different Malbecs. Here is every wine on it, along with the steak or dish we would choose to go with each one.</p>
                <p>A simple rule to start: the richer the cut, the bolder the wine. Marbled steaks such as rib eye welcome firm tannins and dark fruit, while lean fillet shines with something more elegant.</p>
                {winePairings.map((section) => (
                    <div key={section.title}>
                        <h3 className="text-3xl font-serif text-white mt-16 mb-4">{section.title}</h3>
                        <p>{section.intro}</p>
                        <ul className="space-y-4 mt-8">
                            {section.wines.map((wine) => (
                                <li key={wine.name} className="border-l-2 border-gold-dark pl-6 transition-all hover:bg-zinc-900/40 py-3">
                                    <strong className="text-white block text-xl font-serif">{wine.name}</strong>
                                    <span className="text-gold text-xs uppercase tracking-widest">{wine.region}</span>
                                    <p className="mt-2 text-zinc-400 font-light">{wine.pairing}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
                <p className="mt-16">Not sure which to choose? Tell us how you like your steak and our team will happily help. All wines sold by the glass are also available in 125ml on request.</p>
                <p><a href="porterhouse-wine-list-december-2026.pdf" download="Porterhouse-Wine-List-December-2026.pdf" className="text-gold underline hover:text-white transition-colors">Download the full wine list (PDF)</a></p>
            </>
        )
    },
    {
        id: 'perfect-sear',
        title: "The Art of the Perfect Sear: Tips from Our Master Chef",
        excerpt: "Discover the secrets behind our legendary steaks. From temperature control to the importance of resting your meat, we reveal it all.",
        date: "January 24, 2026",
        author: "Chef de Cuisine",
        image: "sirloin_blog.png",

        category: "Masterclass",
        readTime: "5 min read",
        content: (
            <>
                <p>There is nothing quite like the sound of a steak hitting a piping hot grill. But achieving that perfect, caramelised crust while maintaining a tender, juicy interior is an art form that takes years to master. Today, our Master Chef shares the foundational secrets of the Porterhouse sear.</p>
                <div className="my-12 relative h-96 overflow-hidden rounded-lg">
                    <img src="sirloin_blog.png" alt="Perfectly Seared T-Bone Steak" className="w-full h-full object-cover" />

                    <p className="text-[10px] uppercase tracking-widest text-zinc-500 mt-2 text-center">The Chef's Choice: A perfectly seared T-Bone Steak seasoned with sea salt and thyme</p>
                </div>
                <h3 className="text-2xl font-serif text-white mt-8 mb-4">1. Temperature is Everything</h3>
                <p>Never take a steak straight from the fridge to the flame. We temper our cuts for at least 30-40 minutes, allowing the internal temperature to rise. This ensures even cooking and prevents the exterior from burning before the center is ready.</p>
                <h3 className="text-2xl font-serif text-white mt-8 mb-4">2. The Power of Salt</h3>
                <p>We use high-quality sea salt flakes. Salt doesn't just season; it draws out moisture which then creates a concentrated brine that gets reabsorbed, deeply seasoning the muscle fibers.</p>
                <h3 className="text-2xl font-serif text-white mt-8 mb-4">3. The Rest</h3>
                <p>The most important step is the one where you do nothing. Resting a steak for at least half of its cooking time allows the juices to redistribute. Cut too early, and you lose the very essence of the steak.</p>
            </>
        )
    },
    {
        id: 'grass-fed-beef',
        title: "Sourcing the Finest Grass-Fed Beef in Hampshire",
        excerpt: "A deep dive into our partnership with local farmers and why grass-fed makes all the difference in flavor and quality.",
        date: "January 15, 2026",
        author: "The Butcher",
        image: "gallery/signature-dish-1.jpg",

        category: "Our Heritage",
        readTime: "7 min read",
        content: (
            <>
                <p>At Porterhouse, we believe that exceptional flavor starts long before the kitchen. It starts in the rolling hills of Hampshire, where our cattle graze on nutrient-rich pasture for the duration of their lives.</p>
                <div className="my-12 relative h-96 overflow-hidden rounded-lg">
                    <img src="gallery/signature-dish-1.jpg" alt="Sliced Sirloin Steak with Red Wine and Greens" className="w-full h-full object-cover" />

                    <p className="text-[10px] uppercase tracking-widest text-zinc-500 mt-2 text-center">Our premium 28-day aged Sirloin, sliced and served with fresh Hampshire micro-greens</p>
                </div>
                <h3 className="text-2xl font-serif text-white mt-8 mb-4">Why Grass-Fed Matters</h3>
                <p>Grass-fed beef isn't just a trend; it's a return to traditional excellence. Cattle raised on natural pasture develop a more complex flavor profile—earthy, nutty, and deeply satisfying—compared to grain-fed alternatives. Furthermore, the health benefits are significant, with higher levels of Omega-3 fatty acids and Vitamin E.</p>
                <h3 className="text-2xl font-serif text-white mt-8 mb-4">Local Partnerships</h3>
                <p>We work exclusively with three select farms within a 30-mile radius of Winchester. This close proximity allows us to monitor every stage of the rearing process and ensures that our environmental footprint is kept to an absolute minimum.</p>
            </>
        )
    }
];

interface BlogProps {
    onPostClick: (post: BlogPost) => void;
}

const Blog: React.FC<BlogProps> = ({ onPostClick }) => {
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setIsSubmitting(true);
        setStatus('idle');

        try {
            const serviceId = 'service_gb7pqtd';
            const templateId = 'template_wyex1ya';
            const publicKey = 'S8TJnWXuMsqfDaOJr';

            const templateParams = {
                from_email: email,
                from_business: 'Porterhouse Blog Subscription',
                subject: 'New Newsletter Subscription',
                message: `New subscriber joining the Rare Circle: ${email}`,
                to_email: 'winchester@posso.uk',
            };

            await emailjs.send(serviceId, templateId, templateParams, publicKey);
            setStatus('success');
            setEmail('');
        } catch (error) {
            console.error('Subscription error:', error);
            setStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-[#0a0a0a] min-h-screen">
            <section className="relative py-32 md:py-48 px-6 border-b border-zinc-900 bg-[url('https://images.unsplash.com/photo-1550966841-3ee29648b30d?q=80&w=2070&auto=format&fit=crop')] bg-fixed bg-center bg-cover">
                <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]"></div>
                <div className="max-w-7xl mx-auto relative z-10 text-center space-y-6">
                    <h3 className="text-gold uppercase tracking-[0.5em] text-sm font-bold animate-fadeInUp">The Journal</h3>
                    <h1 className="text-6xl md:text-8xl serif text-white leading-tight">The <span className="text-gold-dark">Porterhouse</span> Blog</h1>
                    <p className="text-zinc-400 text-xl font-light tracking-wide max-w-2xl mx-auto">
                        Stories of passion, provenance, and the pursuit of the perfect steak.
                    </p>
                </div>
            </section>

            <section className="py-24 px-6 max-w-7xl mx-auto">
                <div
                    onClick={() => onPostClick(blogPosts[0])}
                    className="group cursor-pointer relative overflow-hidden bg-zinc-900 border border-zinc-800 flex flex-col md:flex-row shadow-2xl"
                >
                    <div className="md:w-1/2 overflow-hidden h-[400px] md:h-auto">
                        <img
                            src={blogPosts[0].image}
                            alt={blogPosts[0].title}
                            className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                        />
                    </div>
                    <div className="md:w-1/2 p-12 flex flex-col justify-center space-y-6">
                        <span className="text-gold uppercase tracking-widest text-xs font-bold">{blogPosts[0].category}</span>
                        <h2 className="text-4xl serif text-white group-hover:text-gold transition-colors duration-300">
                            {blogPosts[0].title}
                        </h2>
                        <p className="text-zinc-400 text-lg leading-relaxed font-light">
                            {blogPosts[0].excerpt}
                        </p>
                        <div className="flex flex-wrap items-center gap-6 text-zinc-500 text-sm">
                            <div className="flex items-center space-x-2">
                                <Calendar size={14} />
                                <span>{blogPosts[0].date}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <User size={14} />
                                <span>{blogPosts[0].author}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-gold/80">
                                <Clock size={14} />
                                <span>{blogPosts[0].readTime}</span>
                            </div>
                        </div>
                        <button className="flex items-center space-x-3 text-white uppercase tracking-widest text-sm font-bold group-hover:translate-x-3 transition-transform duration-300">
                            <span>Read Story</span>
                            <ArrowRight size={18} className="text-gold" />
                        </button>
                    </div>
                </div>
            </section>

            <section className="py-24 px-6 max-w-7xl mx-auto border-t border-zinc-900">
                <div className="flex justify-between items-end mb-16">
                    <div className="space-y-4">
                        <h3 className="text-white text-3xl serif italic">Recent Articles</h3>
                        <div className="w-20 h-1 bg-gold-dark"></div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
                    {blogPosts.slice(1).map((post) => (
                        <div
                            key={post.id}
                            onClick={() => onPostClick(post)}
                            className="group cursor-pointer space-y-8"
                        >
                            <div className="relative overflow-hidden h-80 border border-zinc-800 shadow-xl">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                />
                                <div className="absolute top-6 left-6">
                                    <span className="bg-[#0a0a0a]/90 backdrop-blur-md px-4 py-2 text-zinc-300 text-[10px] uppercase tracking-widest border border-zinc-800">
                                        {post.category}
                                    </span>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-2xl md:text-3xl serif text-white group-hover:text-gold transition-colors duration-300 leading-snug">
                                    {post.title}
                                </h3>
                                <p className="text-zinc-500 line-clamp-2 leading-relaxed font-light">
                                    {post.excerpt}
                                </p>
                                <div className="flex items-center justify-between pt-4 border-t border-zinc-900">
                                    <div className="flex items-center space-x-4 text-zinc-600 text-[10px] uppercase tracking-widest">
                                        <span>{post.date}</span>
                                        <span>•</span>
                                        <span>{post.readTime}</span>
                                    </div>
                                    <Share2 size={16} className="text-zinc-700 hover:text-gold cursor-pointer transition-colors" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-32 bg-[#0d0d0d] border-t border-zinc-900">
                <div className="max-w-4xl mx-auto px-6 text-center space-y-12">
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-6xl serif text-white">Join the <span className="text-gold-dark italic">Rare</span> Circle</h2>
                        <p className="text-zinc-400 text-lg font-light tracking-wide max-w-xl mx-auto">
                            Subscribe for exclusive insights, event invitations, and a deep dive into the world of premium beef.
                        </p>
                    </div>

                    <div className="max-w-md mx-auto space-y-6">
                        <form className="flex flex-col md:flex-row gap-4" onSubmit={handleSubscribe}>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="ENTER YOUR EMAIL"
                                className="flex-grow bg-transparent border border-zinc-800 px-6 py-4 text-white text-xs tracking-widest focus:border-gold-dark outline-none transition-colors"
                            />
                            <button
                                disabled={isSubmitting}
                                className="bg-gold-dark hover:bg-gold text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all disabled:opacity-50 flex items-center justify-center min-w-[140px]"
                            >
                                {isSubmitting ? (
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                ) : 'Subscribe'}
                            </button>
                        </form>

                        {status === 'success' && (
                            <div className="flex items-center justify-center space-x-2 text-green-500 text-sm animate-fadeIn">
                                <Check size={16} />
                                <span>You're in. Welcome to the Circle.</span>
                            </div>
                        )}

                        {status === 'error' && (
                            <div className="flex items-center justify-center space-x-2 text-gold text-sm animate-fadeIn">
                                <AlertCircle size={16} />
                                <span>Something went wrong. Please try again.</span>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Blog;
