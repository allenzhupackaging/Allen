/**
 * SLPT Packaging Technology - Product & Company Data
 * Central data store for consistent content across the website
 */

const COMPANY_DATA = {
    name: "Wuhan Shunlong Packaging Technology Co., Ltd.",
    shortName: "SLPT",
    founded: 2013,
    description: "A high-tech enterprise specializing in the research, development, production, and sales of packaging machinery and equipment. Located in Wuhan, Hubei Province, the company operates modern production bases and advanced R&D facilities, committed to providing high-quality, high-efficiency packaging machinery solutions for global customers.",
    certifications: ["ISO9001", "GMP", "CE"],
    phone: "+86 15629842433",
    email: "allenzhu.packaging@gmail.com",
    address: "Wuhan, Hubei Province, China",
    linkedin: "https://www.linkedin.com/company/wuhan-shunlong-packaging-technology/?viewAsMember=true",
    whatsapp: "+86 15629842433",
    stats: {
        years: 12,
        countries: 50,
        machines: 200
    }
};

const PRODUCT_DATA = [
    {
        id: "sl-100",
        category: "Bottle Washing Machine",
        model: "SL-100",
        name: "Automatic Water Washing Bottle Washing Machine",
        description: "SL-100 Automatic water washing bottle washing machine cleans glass and polyester bottles before filling. It uses continuous tracking flushing, featuring high efficiency, great rinsing performance and wide adaptability to various bottle types. Compared with traditional models, it cuts energy consumption and floor space by over 80%, with low environmental impact, easy maintenance and low operating costs. Equipped with a filtration system for water recycling.",
        features: [
            "Continuous tracking flushing technology",
            "High efficiency rinsing performance",
            "Wide bottle type adaptability",
            "80% energy/space savings vs traditional",
            "Water recycling filtration system",
            "Low maintenance and operating costs"
        ],
        applications: ["Food & Beverage", "Pharmaceutical", "Daily Chemical"],
        icon: "washing"
    },
    {
        id: "sl-120",
        category: "Bottle Unscrambler",
        model: "SL-120",
        name: "Automatic Round Bottle Unscrambler (3000-4000BPH)",
        description: "SL-120 Automatic round bottle unscrambler sorts disordered polyester bottles. Scattered bottles are delivered into the bottle storage area via the elevator. Driven by the turntable, bottles enter and position themselves in bottle slots. With the help of turning device and airflow, all bottles stand upright with mouths upward, then are conveyed to the next process by the air bottle feeding system.",
        features: [
            "PLC combined with LCD touch screen panel",
            "GMP compliant, SUS304 stainless steel",
            "3000-4000 bottles per hour",
            "Air bottle feeding system",
            "Automatic sorting and positioning",
            "Easy changeover for different bottle sizes"
        ],
        applications: ["Food & Beverage", "Pharmaceutical", "Cosmetic"],
        icon: "unscrambler"
    },
    {
        id: "sl-8h",
        category: "Filling Machine",
        model: "SL-8H",
        name: "Automatic Piston Type Filling Machine (8 Nozzles)",
        description: "SL-8H Automatic piston type filling machine is suitable for filling various kinds of liquid with different viscosity, such as nursing liquid, oral liquid, hair care liquid, hand washing liquid, skin care liquid, disinfectant, foundation solution, antifreeze liquid, shampoo, eye wash, nutrient solution, injection, pesticide, medicine, cleaning, shower gel, perfume, edible oil, lubricating oil and liquid filling in special industries.",
        features: [
            "8-nozzle high-speed filling",
            "Wide viscosity range capability",
            "PLC touch screen control",
            "GMP compliant, SUS304 stainless steel",
            "Precise piston metering",
            "No-drip nozzle design"
        ],
        applications: ["Pharmaceutical", "Cosmetic", "Chemical", "Food"],
        icon: "filling"
    },
    {
        id: "sl-300wfc",
        category: "3-in-1 Machine",
        model: "SL-300WFC",
        name: "Automatic 3-in-1 Washing, Filling & Capping Machine",
        description: "Automatic washing, filling and capping three-in-one machine is a kind of efficient equipment integrating the functions of washing, filling and capping, which is widely used in food, beverage, pharmaceutical and other industries. The equipment has high degree of automation and easy operation, which can significantly improve production efficiency and ensure product quality.",
        features: [
            "Integrated design reduces footprint",
            "PLC control for full automation",
            "Washing, filling, capping in one unit",
            "High production efficiency",
            "GMP compliant, SUS304 stainless steel",
            "Easy operation and maintenance"
        ],
        applications: ["Food & Beverage", "Pharmaceutical", "Daily Chemical"],
        icon: "3in1"
    },
    {
        id: "sl-250",
        category: "Filling Machine",
        model: "SL-250",
        name: "Automatic Powder Filling Machine",
        description: "Automatic Powder Filling Machine is a kind of automatic filling equipment specially used for powder materials (such as milk powder, coffee powder, seasoning powder, chemical powder, pharmaceutical powder, etc.). It can quickly and accurately fill powder materials into packaging containers through high-precision metering and automation control, and is widely used in food, chemical, pharmaceutical, agricultural and other industries.",
        features: [
            "High-precision powder metering",
            "Suitable for various powder types",
            "PLC automation control",
            "GMP compliant design",
            "Quick and accurate filling",
            "Dust-proof operation"
        ],
        applications: ["Food", "Pharmaceutical", "Chemical", "Agricultural"],
        icon: "filling"
    },
    {
        id: "sl-150",
        category: "Capping Machine",
        model: "SL-150",
        name: "Automatic Linear Screw Capping Machine",
        description: "SL-150 Automatic linear screw capping machine adopts a capping head corresponding to a cap lid, and the torque force is adjustable to prevent the lid from being broken and sprained. This machine is suitable for round flat-top lids capping, especially for the bottles with bottle mouth height lower than or equal to bottle body.",
        features: [
            "Adjustable torque force prevents cap damage",
            "Man-machine control with data storage",
            "SUS304 stainless steel, GMP standard",
            "Single/dual head configurations",
            "Wide cap size adaptability",
            "High speed and precision"
        ],
        applications: ["Food & Beverage", "Pharmaceutical", "Cosmetic", "Chemical"],
        icon: "capping"
    },
    {
        id: "sl-510",
        category: "Labeling Machine",
        model: "SL-510",
        name: "Automatic Around Bottle Labeling Machine",
        description: "SL-510 Automatic round bottle labeling machine is designed for different size of round shape products, such as bottle, jars, can etc. It is widely used in food, beverage, medicine, daily chemical, cosmetic and other light industries. It can be incorporated with a packing line or operated individually.",
        features: [
            "PLC with LCD touch screen panel",
            "GMP compliant, SUS304 stainless steel",
            "Guiding, separating, labeling, counting",
            "Adjustable labeling position",
            "High labeling accuracy",
            "Can integrate with packing line"
        ],
        applications: ["Food & Beverage", "Pharmaceutical", "Cosmetic", "Daily Chemical"],
        icon: "labeling"
    },
    {
        id: "sl-620",
        category: "Labeling Machine",
        model: "SL-620",
        name: "Automatic Two-Side Labeling Machine",
        description: "SL-620 automatic double sides labeling machine is designed for two sides labeling on various shapes of bottles and containers, the machine is widely used in medicine, food, daily chemical and other industries. It can be incorporated with a line or operated individually.",
        features: [
            "Dual-side labeling capability",
            "PLC touch screen control",
            "GMP compliant, SUS304 stainless steel",
            "Hot foil printer option available",
            "Various bottle shape compatibility",
            "High speed: up to 250 pcs/min"
        ],
        applications: ["Pharmaceutical", "Food", "Daily Chemical"],
        icon: "labeling"
    },
    {
        id: "sl-215",
        category: "Labeling Machine",
        model: "SL-215",
        name: "Auto Horizontal Wrap-Around Labeling Machine",
        description: "SL-215 horizontal labeling machine is designed for non-standing cylindrical containers (round bottom or head-heavy) or products that cannot stand stable, such as ampoule, vial, crayon, tube, lip balm containers, small batteries, etc.",
        features: [
            "Horizontal labeling for unstable products",
            "High speed: up to 250 pcs/min",
            "GMP compliant, SUS304 stainless steel",
            "Auto feed device option",
            "Precise wrap-around labeling",
            "Compact footprint"
        ],
        applications: ["Pharmaceutical", "Cosmetic", "Electronics"],
        icon: "labeling"
    },
    {
        id: "sl-400",
        category: "Packing Machine",
        model: "SL-400",
        name: "Automatic L-Type Sealing, Cutting & Shrink Wrapping Machine",
        description: "Automatic L-shape sealing and cutting shrink packaging machine is an efficient and intelligent packaging equipment, widely used in many industries such as food, medicine, daily chemicals, electronics and so on. It can realize the functions of automatic feeding, bagging, sealing and cutting and shrink wrapping, which significantly improves the packing efficiency.",
        features: [
            "No manual intervention needed",
            "Wide application range",
            "Advanced sealing technology",
            "Automatic feeding, bagging, sealing",
            "Intelligent control system",
            "High packing efficiency"
        ],
        applications: ["Food", "Pharmaceutical", "Daily Chemical", "Electronics"],
        icon: "packing"
    },
    {
        id: "sl-case-opener",
        category: "Case Handling",
        model: "SL Series",
        name: "Automatic Case Opening Machine",
        description: "Automatic case opening machine designed to efficiently open and form cardboard cases for packaging lines. Ideal for high-speed production environments requiring reliable case handling operations, seamlessly integrating with existing packaging systems.",
        features: [
            "High-speed case opening",
            "Automatic feeding system",
            "PLC controlled operation",
            "Adjustable for various case sizes",
            "GMP compliant design",
            "Easy integration with existing lines"
        ],
        applications: ["Food & Beverage", "Pharmaceutical", "Logistics"],
        icon: "packing"
    },
    {
        id: "sl-case-packer",
        category: "Case Handling",
        model: "SL Series",
        name: "Automatic Case Packing Machine",
        description: "Automatic case packing machine engineered for efficient product loading into shipping cases. Features precise product handling to ensure proper orientation and placement within cases, suitable for a wide range of product types and sizes.",
        features: [
            "Precise product positioning",
            "Multiple packing patterns",
            "PLC with touch screen control",
            "Quick size changeover",
            "SUS304 stainless steel",
            "Collision-free product handling"
        ],
        applications: ["Food & Beverage", "Pharmaceutical", "Consumer Goods"],
        icon: "packing"
    },
    {
        id: "sl-case-sealer",
        category: "Case Handling",
        model: "SL Series",
        name: "Automatic Case Sealing Machine",
        description: "Automatic case sealing machine providing reliable tape or hot melt sealing solutions for shipping cases. Ensures secure closure for transportation while maintaining production line speed and efficiency. Available in various configurations for different case sizes.",
        features: [
            "Tape and hot melt options",
            "Adjustable sealing height/width",
            "High-speed operation",
            "Consistent sealing quality",
            "Low tape consumption",
            "Easy maintenance"
        ],
        applications: ["Food & Beverage", "Pharmaceutical", "Logistics", "Consumer Goods"],
        icon: "packing"
    },
    {
        id: "sl-palletizer",
        category: "End of Line",
        model: "SL Series",
        name: "Automatic Palletizer System",
        description: "Automatic palletizing system designed for end-of-line automation, efficiently stacking cases, boxes, or bags onto pallets. Features flexible programming for various stacking patterns, ensuring stable loads for transportation and warehousing.",
        features: [
            "Flexible stacking patterns",
            "High payload capacity",
            "PLC programming interface",
            "Safety light curtains",
            "Compact footprint options",
            "Integration with conveyor systems"
        ],
        applications: ["Food & Beverage", "Pharmaceutical", "Chemical", "Logistics"],
        icon: "packing"
    }
];

const INDUSTRY_DATA = [
    "Food & Beverage",
    "Pharmaceutical",
    "Cosmetic & Personal Care",
    "Daily Chemical",
    "Chemical Industry",
    "Agricultural",
    "Electronics",
    "Logistics & Warehousing",
    "Consumer Goods"
];

const BLOG_DATA = [
    {
        id: 1,
        title: "How to Choose the Right Filling Machine for Your Production Line",
        date: "2026-05-15",
        category: "Technical Guide",
        excerpt: "Selecting the appropriate filling machine is crucial for optimizing your production efficiency. This guide walks through key considerations including viscosity range, container types, production speed requirements, and budget constraints.",
        content: "<p>Choosing the right filling machine is one of the most important decisions for any packaging operation. Whether you're handling liquids, pastes, or powders, the filling machine you select will directly impact your production efficiency, product quality, and bottom line.</p><h2>Key Factors to Consider</h2><p><strong>1. Product Viscosity:</strong> Different products require different filling technologies. Thin liquids like water use overflow fillers, while thick pastes need piston fillers.</p><p><strong>2. Container Type:</strong> Your bottles, jars, or tubes will determine the nozzle design and filling method.</p><p><strong>3. Production Speed:</strong> Match your filling machine's BPH (bottles per hour) to your production targets.</p><p><strong>4. Accuracy Requirements:</strong> High-value products need precise volumetric or gravimetric filling systems.</p><p><strong>5. Clean-in-Place (CIP):</strong> For pharmaceutical and food applications, easy cleaning is essential.</p><h2>Why Choose SLPT?</h2><p>At SLPT, our SL-8H piston filling machine handles a wide viscosity range with 8 nozzles for high throughput, while our SL-250 powder filling machine provides precise metering for dry products. Contact us today for a customized solution.</p>"
    },
    {
        id: 2,
        title: "The Evolution of Bottle Washing Technology: From Manual to Automated",
        date: "2026-04-28",
        category: "Industry Trends",
        excerpt: "Explore how bottle washing technology has evolved over the decades. Modern automated systems like the SL-100 now clean faster, use less water, and deliver superior results compared to traditional methods.",
        content: "<p>Bottle washing technology has come a long way from manual scrubbing and basic spray systems. Today's automated washing machines combine sophisticated engineering with smart controls to deliver unprecedented efficiency and cleanliness.</p><h2>The Journey of Innovation</h2><p>Early bottle washing required significant manual labor and vast amounts of water. The introduction of rotary washing machines in the mid-20th century was a breakthrough, but these systems were large, energy-intensive, and inflexible.</p><p>Modern systems like SLPT's SL-100 have revolutionized the process. Using continuous tracking flushing technology, these machines achieve superior cleaning results while consuming 80% less energy and floor space compared to traditional models.</p><h2>Key Innovations in Modern Bottle Washing</h2><p><strong>Water Recycling:</strong> Integrated filtration systems allow water to be recycled, reducing consumption dramatically.</p><p><strong>Multi-Stage Cleaning:</strong> Pre-wash, main wash, and final rinse stages ensure thorough cleaning.</p><p><strong>Touch Screen Controls:</strong> Operators can adjust parameters quickly without mechanical adjustments.</p><p><strong>GMP Compliance:</strong> Full stainless steel construction with hygienic design meets pharmaceutical standards.</p>"
    },
    {
        id: 3,
        title: "Understanding CE Certification for Packaging Machinery",
        date: "2026-04-10",
        category: "Certification",
        excerpt: "CE certification is essential for selling packaging machinery in the European market. Learn what CE marking means, the testing process, and why SLPT machines meet these rigorous standards.",
        content: "<p>CE marking is a declaration by the manufacturer that their product meets all applicable EU health, safety, and environmental requirements. For packaging machinery manufacturers looking to enter the European market, CE certification is non-negotiable.</p><h2>What CE Certification Covers</h2><p>The Machinery Directive (2006/42/EC) is the primary regulation governing packaging machinery. It establishes essential health and safety requirements covering mechanical, electrical, and control system safety.</p><h2>SLPT's Commitment to Quality</h2><p>All SLPT machines are designed and manufactured to meet international standards including CE, ISO9001, and GMP requirements. Our quality management system ensures consistent compliance across our entire product range, giving our customers confidence in every machine they purchase.</p>"
    },
    {
        id: 4,
        title: "GMP Compliance in Pharmaceutical Packaging: What You Need to Know",
        date: "2026-03-22",
        category: "Compliance",
        excerpt: "Good Manufacturing Practice (GMP) is critical in pharmaceutical packaging. Discover how SLPT packaging machines are designed to meet stringent GMP requirements for pharmaceutical production.",
        content: "<p>Good Manufacturing Practice (GMP) regulations ensure that pharmaceutical products are consistently produced and controlled according to quality standards. Packaging machinery plays a crucial role in maintaining GMP compliance throughout the production process.</p><h2>GMP Requirements for Packaging Equipment</h2><p>GMP-compliant packaging machinery must meet several key requirements: full stainless steel (SUS304/316L) construction for product contact parts, no dead zones where product can accumulate, easy cleanability with CIP/SIP capability, documented validation protocols, and full traceability of materials.</p><h2>SLPT's GMP-Ready Solutions</h2><p>All SLPT machines are built with GMP compliance in mind. Our SUS304 stainless steel construction, hygienic design principles, and comprehensive documentation packages make validation straightforward. From our SL-100 bottle washer to our SL-250 powder filler, every machine meets the rigorous standards pharmaceutical manufacturers demand.</p>"
    },
    {
        id: 5,
        title: "Maximizing ROI with Integrated Packaging Lines",
        date: "2026-03-05",
        category: "Business",
        excerpt: "Integrated packaging lines that combine washing, filling, capping, labeling, and packing can dramatically improve ROI. Learn how SLPT's integrated solutions optimize your entire packaging process.",
        content: "<p>In today's competitive manufacturing environment, maximizing return on investment (ROI) is a top priority. Integrated packaging lines that combine multiple operations into a seamless workflow offer one of the most effective paths to improved profitability.</p><h2>The Power of Integration</h2><p>When washing, filling, capping, labeling, and packing operations are integrated into a single line, manufacturers benefit from reduced labor costs, lower energy consumption, minimized product handling, improved quality control, and faster changeover times.</p><h2>SLPT's Integrated Approach</h2><p>Our SL-300WFC 3-in-1 machine is a perfect example of integration done right. By combining washing, filling, and capping in a single unit, it reduces footprint by up to 60% while maintaining high throughput. When paired with our labeling and packing machines, you get a complete end-to-end solution from a single supplier.</p>"
    },
    {
        id: 6,
        title: "The Rise of Smart Packaging Machinery: Industry 4.0 Trends",
        date: "2026-02-18",
        category: "Industry Trends",
        excerpt: "Industry 4.0 is transforming packaging machinery. From IoT connectivity to predictive maintenance, discover the smart technologies shaping the future of packaging automation.",
        content: "<p>The fourth industrial revolution, or Industry 4.0, is reshaping every aspect of manufacturing, and packaging machinery is no exception. Smart, connected machines are becoming the new standard in packaging automation.</p><h2>Key Industry 4.0 Technologies in Packaging</h2><p><strong>IoT Connectivity:</strong> Machines that communicate production data in real-time to central monitoring systems.</p><p><strong>Predictive Maintenance:</strong> Sensors that detect wear patterns and alert operators before failures occur.</p><p><strong>Digital Twins:</strong> Virtual replicas of production lines for simulation and optimization.</p><p><strong>AI-Powered Quality Control:</strong> Machine vision systems that detect defects with superhuman accuracy.</p><p>SLPT is actively incorporating smart technologies into our machine designs, ensuring our customers stay at the forefront of packaging innovation.</p>"
    }
];

// Load custom data from localStorage if available
function loadCustomData(key, defaultData) {
    try {
        const stored = localStorage.getItem(key);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (e) {
        console.warn('Failed to load custom data for', key);
    }
    return defaultData;
}

// Initialize data with localStorage override
let products = loadCustomData('slpt_products', PRODUCT_DATA);
let blogs = loadCustomData('slpt_blogs', BLOG_DATA);
let companyInfo = loadCustomData('slpt_company', COMPANY_DATA);

// Save functions for admin use
function saveProducts(data) {
    products = data;
    localStorage.setItem('slpt_products', JSON.stringify(data));
}

function saveBlogs(data) {
    blogs = data;
    localStorage.setItem('slpt_blogs', JSON.stringify(data));
}

function saveCompanyInfo(data) {
    companyInfo = data;
    localStorage.setItem('slpt_company', JSON.stringify(data));
}
