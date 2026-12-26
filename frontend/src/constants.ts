import type { Product } from './types';

// --- SACRED HINDU FESTIVAL WISHES CONFIGURATION ---
// STRICT DIRECTIVE: Only authentic Hindu festivals are wished in a decorative, respectful, and professional heritage manner.
// Zero unauthorized commercial discount codes or unapproved sales promotions.
export interface FestivalConfig {
    id: string;
    name: string;
    greeting: string;
    offer?: string;
    offerCode?: string;
    colors: { from: string; to: string; text: string };
    icons: string[]; // Sacred symbols / decorative icons
    isActive: boolean; // Computed at runtime
}

const CURRENT_DATE = new Date();

// Helper to check if today matches a specific day/month
const isDate = (d: number, m: number) => CURRENT_DATE.getDate() === d && CURRENT_DATE.getMonth() === m - 1;

// Helper to check if today falls within a date range (inclusive)
const isDateRange = (startD: number, startM: number, endD: number, endM: number) => {
    const start = new Date(CURRENT_DATE.getFullYear(), startM - 1, startD);
    const end = new Date(CURRENT_DATE.getFullYear(), endM - 1, endD);
    return CURRENT_DATE >= start && CURRENT_DATE <= end;
};

export const GET_ACTIVE_FESTIVAL = (): FestivalConfig | null => {
    // 1. Makar Sankranti & Pongal (Jan 13 - Jan 16)
    if (isDateRange(13, 1, 16, 1)) return {
        id: 'MAKAR_SANKRANTI',
        name: 'Makar Sankranti',
        greeting: 'शुभ मकर संक्रांति! 🪁 सूर्यदेव के उत्तरायण का पावन पर्व',
        offer: 'सूर्यदेव की दिव्य ऊर्जा, तिल-गुड़ की मिठास व सुख-समृद्धि की मंगलकामनाएं',
        colors: { from: 'from-amber-600 via-orange-600', to: 'to-red-600', text: 'text-white' },
        icons: ['🪁', '☀️', '🌾', '🪷', '🙏'],
        isActive: true
    };

    // 2. Vasant Panchami / Saraswati Puja (Jan 31 - Feb 4)
    if (isDateRange(31, 1, 4, 2)) return {
        id: 'VASANT_PANCHAMI',
        name: 'Vasant Panchami',
        greeting: 'शुभ वसंत पंचमी! 🪷 विद्या व ज्ञानदायिनी मां सरस्वती की कृपा बनी रहे',
        offer: 'ज्ञान, विवेक, कला और विद्या की अधिष्ठात्री मां शारदा का दिव्य शुभाशीर्वाद',
        colors: { from: 'from-amber-500 via-yellow-500', to: 'to-amber-600', text: 'text-amber-950' },
        icons: ['🪷', '🪕', '🌼', '🙏'],
        isActive: true
    };

    // 3. Maha Shivratri (Feb 13 - Feb 16 / March)
    if (isDateRange(13, 2, 16, 2) || isDateRange(5, 3, 8, 3)) return {
        id: 'MAHASHIVRATRI',
        name: 'Mahashivratri',
        greeting: 'हर हर महादेव! 🔱 ॐ नमः शिवाय • महाशिवरात्रि की अनंत मंगलकामनाएं',
        offer: 'देवाधिदेव महादेव व माता पार्वती की कृपा से जीवन में शांति, शक्ति व आनंद की प्राप्ति हो',
        colors: { from: 'from-slate-900 via-indigo-950', to: 'to-blue-900', text: 'text-amber-100' },
        icons: ['🔱', '🕉️', '🌙', '🪷', '🌿', '🙏'],
        isActive: true
    };

    // 4. Holi & Holika Dahan (March 2 - March 5 / March 21 - March 24)
    if (isDateRange(2, 3, 5, 3) || isDateRange(21, 3, 24, 3)) return {
        id: 'HOLI',
        name: 'Holi',
        greeting: 'रंगों के महापर्व होली की हार्दिक शुभकामनाएं! 🎨',
        offer: 'स्नेह, सौहार्द और उल्लास के पावन रंगों से आपका जीवन सदा महकता रहे',
        colors: { from: 'from-rose-600 via-purple-700', to: 'to-amber-600', text: 'text-white' },
        icons: ['🎨', '🪷', '🌺', '🕉️', '💖'],
        isActive: true
    };

    // 5. Chaitra Navratri & Ram Navami (March 20 - March 30 / April 6 - April 15)
    if (isDateRange(20, 3, 30, 3) || isDateRange(6, 4, 15, 4)) return {
        id: 'RAM_NAVAMI',
        name: 'Ram Navami',
        greeting: 'जय श्री राम! 🏹 प्रभु श्री राम जन्मोत्सव व चैत्र नवरात्रि की शुभकामनाएं',
        offer: 'मर्यादा पुरुषोत्तम प्रभु श्री राम की कृपा से जीवन में धर्म, शांति और आनंद की वर्षा हो',
        colors: { from: 'from-amber-600 via-orange-600', to: 'to-red-700', text: 'text-white' },
        icons: ['🏹', '🚩', '🕉️', '🪷', '🙏'],
        isActive: true
    };

    // 6. Hanuman Jayanti (April 1 - April 3 / April 20 - April 22)
    if (isDateRange(1, 4, 3, 4) || isDateRange(20, 4, 22, 4)) return {
        id: 'HANUMAN_JAYANTI',
        name: 'Hanuman Jayanti',
        greeting: 'जय संकटमोचन हनुमान! 🚩 श्री हनुमान जन्मोत्सव की हार्दिक शुभकामनाएं',
        offer: 'पवनपुत्र श्री हनुमान जी महाराज आपको बल, बुद्धि, विद्या और आरोग्य प्रदान करें',
        colors: { from: 'from-red-700 via-orange-600', to: 'to-amber-700', text: 'text-white' },
        icons: ['🚩', '🕉️', '🪷', '🙏', '🔱'],
        isActive: true
    };

    // 7. Raksha Bandhan (Aug 26 - Aug 29)
    if (isDateRange(26, 8, 29, 8)) return {
        id: 'RAKSHA_BANDHAN',
        name: 'Raksha Bandhan',
        greeting: 'पावन रक्षाबंधन की हार्दिक शुभकामनाएं! 🎀👫',
        offer: 'भाई-बहन के अटूट विश्वास, सुरक्षा और स्नेह के पावन रिश्ते की मिठास',
        colors: { from: 'from-rose-700 via-red-600', to: 'to-pink-700', text: 'text-white' },
        icons: ['🎀', '🪷', '💖', '👫', '🙏'],
        isActive: true
    };

    // 8. Shri Krishna Janmashtami (Sept 2 - Sept 5)
    if (isDateRange(2, 9, 5, 9)) return {
        id: 'JANMASHTAMI',
        name: 'Janmashtami',
        greeting: 'राधे-राधे! 🏺 श्रीकृष्ण जन्माष्टमी की अनंत शुभकामनाएं',
        offer: 'नटखट यशोदानंदन कन्हैया का जन्मोत्सव आपके परिवार में प्रेम, आनंद व सुख लाए',
        colors: { from: 'from-blue-800 via-indigo-800', to: 'to-amber-600', text: 'text-white' },
        icons: ['🏺', '🦚', '🎶', '🍯', '🧈', '🐮', '🙏'],
        isActive: true
    };

    // 9. Ganesh Chaturthi (Sept 13 - Sept 18)
    if (isDateRange(13, 9, 18, 9)) return {
        id: 'GANESH_CHATURTHI',
        name: 'Ganesh Chaturthi',
        greeting: 'गणपति बप्पा मोरया! 🐘 श्री गणेश चतुर्थी की हार्दिक शुभकामनाएं',
        offer: 'विघ्नहर्ता भगवान श्री गणेश आपके समस्त विघ्न हरें और रिद्धि-सिद्धि प्रदान करें',
        colors: { from: 'from-amber-600 via-orange-600', to: 'to-red-700', text: 'text-white' },
        icons: ['🐘', '🪷', '🕉️', '🥥', '🙏'],
        isActive: true
    };

    // 10. Sharad Navratri (Oct 10 - Oct 18, 2026) — CURRENTLY ACTIVE TODAY!
    if (isDateRange(10, 10, 18, 10)) return {
        id: 'NAVRATRI',
        name: 'Sharad Navratri',
        greeting: 'जय माता दी! 🪷 शारदीय नवरात्रि की हार्दिक शुभकामनाएं',
        offer: 'मां भगवती दुर्गा की असीम अनुकंपा से आपके जीवन में सुख, शांति, शक्ति व समृद्धि का संचार हो',
        colors: { from: 'from-amber-700 via-orange-600', to: 'to-red-700', text: 'text-white' },
        icons: ['🪷', '🕉️', '🔱', '🙏', '🕯️'],
        isActive: true
    };

    // 11. Dussehra / Vijayadashami (Oct 19 - Oct 21, 2026)
    if (isDateRange(19, 10, 21, 10)) return {
        id: 'DUSSEHRA',
        name: 'Dussehra',
        greeting: 'शुभ विजयादशमी! 🏹 अधर्म पर धर्म व असत्य पर सत्य की विजय का महापर्व',
        offer: 'प्रभु श्री राम की कृपा से जीवन में समस्त नकारात्मकता पर विजय और मंगल की प्राप्ति हो',
        colors: { from: 'from-red-800 via-red-700', to: 'to-amber-700', text: 'text-white' },
        icons: ['🏹', '🚩', '🕉️', '🪷', '🙏'],
        isActive: true
    };

    // 12. Karwa Chauth (Oct 28 - Oct 30, 2026)
    if (isDateRange(28, 10, 30, 10)) return {
        id: 'KARWA_CHAUTH',
        name: 'Karwa Chauth',
        greeting: 'पावन करवा चौथ की हार्दिक शुभकामनाएं! 🌙',
        offer: 'अखंड सौभाग्य, अटूट प्रेम, आरोग्य व सुखद दांपत्य जीवन की पावन मंगलकामनाएं',
        colors: { from: 'from-rose-800 via-red-700', to: 'to-pink-700', text: 'text-white' },
        icons: ['🌙', '🪷', '💖', '🕯️', '🙏'],
        isActive: true
    };

    // 13. Dhanteras (Nov 6 - Nov 7, 2026)
    if (isDateRange(6, 11, 7, 11)) return {
        id: 'DHANTERAS',
        name: 'Dhanteras',
        greeting: 'शुभ धनतेरस! 🪙 भगवान धन्वंतरि व मां महालक्ष्मी की कृपा बनी रहे',
        offer: 'आरोग्य, अक्षय ऐश्वर्य, पारिवारिक शांति और समृद्धि की अनंत मंगलकामनाएं',
        colors: { from: 'from-amber-600 via-yellow-600', to: 'to-amber-800', text: 'text-amber-950' },
        icons: ['🪙', '🪔', '🪷', '🕉️', '🙏'],
        isActive: true
    };

    // 14. Diwali / Deepawali (Nov 8 - Nov 12, 2026)
    if (isDateRange(8, 11, 12, 11)) return {
        id: 'DIWALI',
        name: 'Diwali',
        greeting: 'शुभ दीपावली! 🪔 दीपोत्सव की अनंत हार्दिक शुभकामनाएं',
        offer: 'मां लक्ष्मी व भगवान श्री गणेश का दिव्य आशीर्वाद आपके घर-आंगन को सदा आलोकित रखे',
        colors: { from: 'from-amber-700 via-orange-600', to: 'to-red-700', text: 'text-white' },
        icons: ['🪔', '🪷', '🕉️', '🕯️', '🙏'],
        isActive: true
    };

    // 15. Govardhan Puja & Annakut (Nov 13 - Nov 14, 2026)
    if (isDateRange(13, 11, 14, 11)) return {
        id: 'GOVARDHAN_PUJA',
        name: 'Govardhan Puja',
        greeting: 'शुभ गोवर्धन पूजा व अन्नकूट महोत्सव! 🌾🙏',
        offer: 'प्रकृति, गोमाता व अन्नदाता के प्रति कृतज्ञता — घर-घर बरसे सुख और आरोग्य',
        colors: { from: 'from-emerald-800 via-teal-700', to: 'to-amber-700', text: 'text-white' },
        icons: ['🌾', '🐮', '🪷', '🕉️', '🙏'],
        isActive: true
    };

    // 16. Bhai Dooj (Nov 14 - Nov 15, 2026)
    if (isDateRange(14, 11, 15, 11)) return {
        id: 'BHAI_DOOJ',
        name: 'Bhai Dooj',
        greeting: 'शुभ भाई दूज! 👫 भाई-बहन के अटूट स्नेह का पावन पर्व',
        offer: 'परस्पर प्रेम, रक्षा, सद्भाव और दीर्घायु की हार्दिक मंगलकामनाएं',
        colors: { from: 'from-purple-800 via-pink-700', to: 'to-rose-700', text: 'text-white' },
        icons: ['👫', '🪷', '💖', '🙏'],
        isActive: true
    };

    // 17. Chhath Puja (Nov 15 - Nov 18, 2026)
    if (isDateRange(15, 11, 18, 11)) return {
        id: 'CHHATH_PUJA',
        name: 'Chhath Puja',
        greeting: 'जय छठी मैया! 🌅 लोक आस्था के महापर्व छठ पूजा की शुभकामनाएं',
        offer: 'भगवान भास्कर और छठी मैया के आशीर्वाद से परिवार में सदा सुख-समृद्धि बनी रहे',
        colors: { from: 'from-orange-700 via-amber-600', to: 'to-red-700', text: 'text-white' },
        icons: ['🌅', '🌾', '🥥', '🪷', '🙏'],
        isActive: true
    };

    // 18. Devutthana Ekadashi & Tulsi Vivah (Nov 20 - Nov 22, 2026)
    if (isDateRange(20, 11, 22, 11)) return {
        id: 'TULSI_VIVAH',
        name: 'Tulsi Vivah',
        greeting: 'शुभ देवउठनी एकादशी व तुलसी विवाह! 🌿🪔',
        offer: 'भगवान श्री हरि विष्णु व माता तुलसी का पावन आशीर्वाद आपके जीवन में मंगल लाए',
        colors: { from: 'from-emerald-700 via-amber-600', to: 'to-orange-700', text: 'text-white' },
        icons: ['🌿', '🪔', '🪷', '🕉️', '🙏'],
        isActive: true
    };

    // 19. Dev Deepawali / Kartik Purnima (Nov 24 - Nov 26, 2026)
    if (isDateRange(24, 11, 26, 11)) return {
        id: 'DEV_DEEPAWALI',
        name: 'Dev Deepawali',
        greeting: 'शुभ देव दीपावली व त्रिपुरारी पूर्णिमा! 🪔 गंगा मैया की जय',
        offer: 'प्रयागराज व काशी के पावन दीपों की ज्योति आपके जीवन को सदा प्रकाशमय रखे',
        colors: { from: 'from-amber-800 via-orange-700', to: 'to-red-800', text: 'text-white' },
        icons: ['🪔', '🪷', '🕉️', '🌅', '🙏'],
        isActive: true
    };

    return null;
};

export const BRAND_CONFIG = {
    PARENT_BRAND: "Bhojnamrit Foods",
    PRODUCT_BRAND: "बाबा जी",
    COMPANY_LEGAL_NAME: "Bhojnamrit Foods",
    PRIMARY_DISTRICT: "Prayagraj",
    WHATSAPP_NUMBER: "917754865997",
    whatsappNumber: "917754865997",
    phone: "917754865997",
    PHONE: "917754865997",
    PHONE_DISPLAY: "+91 77548 65997",
    website: "https://www.babajiachar.in",
    UPI_ID: "7754865997@kotak811",
    DELIVERY_AREA: "Pan India Delivery",
    FREE_DELIVERY_THRESHOLD: 2000,
    INSTAGRAM_URL: "https://www.instagram.com/babajiachar/",
    LOGO_URL: "/images/logo.png",
    EMAIL: "contact@babajiachar.in",
    QR_IMAGE: "/images/payment_qr_new.jpg",
    BANK_DETAILS: {
        ACCOUNT_NO: "6050917404",
        IFSC: "KKBK0005076",
        BRANCH: "ALLAHABAD-CHOWK"
    },
    FOUNDERS: {
        UTKARSH_PANDEY: {
            name: "Utkarsh Pandey",
            role: "Co-Founder & Chief Technology Officer",
            organization: "Bhojnamrit Foods (Babaji Achar)",
            location: "Prayagraj, Uttar Pradesh, India",
            instagram: "https://www.instagram.com/neel_utkarsh/",
            linkedin: "https://www.linkedin.com/in/utkarsh-pandey29/",
            image: "/images/utkarsh-pandey.jpg",
            profileUrl: "https://www.babajiachar.in/utkarsh-pandey"
        },
        VANDITA_MISHRA: {
            name: "Mrs. Vandita Mishra",
            role: "Founder & Master Culinary Artisan",
            organization: "Bhojnamrit Foods (Babaji Achar)",
            location: "Prayagraj, Uttar Pradesh, India",
            image: "/images/vandita-mishra.jpg",
            profileUrl: "https://www.babajiachar.in/vandita-mishra"
        }
    }
};

export const INITIAL_PRODUCTS: Product[] = [
    {
        id: "buknu-masala-01",
        category: "Spices",
        name: { hi: "पारंपरिक बुकनू", en: "Authentic Buknu Masala", mr: "बुकनू मसाला", bn: "বুকনু মশলা", te: "బుక్ను మసాలా", ta: "புக்னு மசாலா", gu: "બુકનુ મસાલો" },
        description: {
            hi: "प्राचीन भारतीय मसालों का मिश्रण - बुकनू। यह आपके पाचन के लिए बेहतरीन है और हर व्यंजन में स्वाद का तड़का लगाता है।",
            en: "An ancient Indian spice blend - Buknu. Excellent for digestion and adds a burst of flavor to any dish. Made with Pure Desi Ghee & 100% Organic roasted spices."
        },
        tagline: { hi: "स्वाद और सेहत का खजाना", en: "Taste & Health Combined" },
        mainImage: "/images/buknu.jpg",
        galleryImages: ["/images/buknu.jpg"],
        ingredients: ["Cumin Seeds", "Black Salt", "Dried Ginger", "Black Pepper", "Hing (Asafoetida)", "Ajwain", "Dry Mango Powder", "Desi Ghee"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "buknu-100", size: "100g", mrp: 90, stock: 100 }
        ]
    },
    {
        id: "bharwa-masala-01",
        category: "Spices",
        name: { hi: "भरवां मसाला", en: "Bharwa Masala", mr: "भरवा मसाला", bn: "ভরওয়া মশলা", te: "భర్వా మసాలా", ta: "பர்வா மசாலா", gu: "ભરવા મસાલો" },
        description: {
            hi: "भोजनामृत का खास भरवां मसाला। करेला, बैंगन या भिंडी में भरकर बनाने के लिए सबसे बेहतरीन मसाले का मिश्रण।",
            en: "Bhojnamrit's special Bharwa Masala. The perfect spice blend for making stuffed bitter gourd (karela), eggplant, or ladyfinger. 100% Organic & traditionally prepared with Pure Desi Ghee."
        },
        tagline: { hi: "भरवां सब्जियों की जान", en: "Soul of Stuffed Veggies" },
        mainImage: "/images/bharwa_masala.jpg",
        galleryImages: ["/images/bharwa_masala.jpg"],
        ingredients: ["Coriander Powder", "Fennel Powder", "Amchur (Dry Mango) Powder", "Turmeric", "Red Chilli Powder", "Roasted Cumin", "Salt", "Desi Ghee"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "bharwa-100", size: "100g", mrp: 70, stock: 100 }
        ]
    },
    {
        id: "kolhapuri-chutney-01",
        category: "Chutney",
        name: { hi: "कोल्हापुरी लहसुन चटनी", en: "Kolhapuri Lahsun Chutney", mr: "कोल्हापुरी लसूण चटणी", bn: "কোলহাপুরী রসুন চাটনি", te: "కొల్హాపూరి వెల్లుల్లి చట్నీ", ta: "கொல்ஹாபுரி பூண்டு சட்னி", gu: "કોલ્હાપુરી લસણ ચટણી" },
        description: {
            hi: "मसालेदार और तीखी कोल्हापुरी लहसुन चटनी। महाराष्ट्र का असली स्वाद जो आपके भोजन में आग लगा देगा!",
            en: "Spicy and fiery Kolhapuri Lahsun (Garlic) Chutney. The authentic taste of Maharashtra that brings extreme heat and flavor to your food! 100% Organic & blended with Pure Desi Ghee."
        },
        tagline: { hi: "तीखा और मसालेदार", en: "Extremely Spicy & Flavorful" },
        mainImage: "/images/kolhapuri.jpg",
        galleryImages: ["/images/kolhapuri.jpg"],
        ingredients: ["Garlic", "Kolhapuri Red Chilli", "Peanut", "Salt", "Cumin", "Desi Ghee"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "kolhapuri-100", size: "100g", mrp: 80, stock: 50 }
        ]
    },
    {
        id: "rajasthani-lahsun-mirch-01",
        category: "Chutney",
        name: { hi: "राजस्थानी लहसुन मिर्च", en: "Rajasthani Lahsun Mirch", mr: "राजस्थानी लसूण मिरची", bn: "রাজস্থানী রসুন লঙ্কা", te: "రాజస్థానీ వెల్లుల్లి మిర్చి", ta: "ராஜஸ்தானி பூண்டு மிளகாய்", gu: "રાજસ્થાની લસણ મરચું" },
        description: {
            hi: "राजस्थान की प्रसिद्ध लहसुन और मथानिया मिर्च की चटनी। देसी घी या सरसों के तेल में बनी यह चटनी बाजरे की रोटी के साथ लाजवाब लगती है।",
            en: "Rajasthan's famous Garlic and Mathania Chilli paste. Prepared in mustard oil, this chutney pairs perfectly with Bajra Roti and everyday meals. 100% Organic & authentically prepared with Pure Desi Ghee."
        },
        tagline: { hi: "राजस्थान का असली स्वाद", en: "Authentic Taste of Rajasthan" },
        mainImage: "/images/rajasthani.jpg",
        galleryImages: ["/images/rajasthani.jpg"],
        ingredients: ["Garlic", "Mathania Red Chilli", "Desi Ghee", "Salt", "Cumin", "Lemon Juice"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "rajasthani-200", size: "200g", mrp: 180, stock: 60 }
        ]
    }
,
    {
        id: "badhar-pickle-01",
        category: "Pickle",
        name: { hi: "बड़हर का अचार", en: "Badhar Pickle (Monkey Jackfruit)", mr: "बडहर लोणचे", bn: "বাদহার আচার", te: "బదర్ పచ్చడి", ta: "பதர் ஊறுகாய்", gu: "બધર અથાણું" },
        description: {
            hi: "भोजनामृत फूड्स द्वारा बाबाजी बड़हर (मंकी जैकफ्रूट) का अचार एक दुर्लभ, मौसमी और प्रयागराज का प्रसिद्ध अचार है। यह 100% जैविक अचार सरसों के तेल में धीरे-धीरे मैरिनेट किया जाता है, जो एक समृद्ध प्राकृतिक स्वाद प्रदान करता है।",
            en: "Baba Ji Badhar Pickle from Bhojnamrit Foods is a rare, seasonal Prayagraj famous achar made from Badhar (Monkey Jackfruit). This 100% organic achar is slow-marinated in mustard oil, offering a rich natural achar taste. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors."
        },
        tagline: { hi: "केवल इस मौसम में उपलब्ध विशेष अचार", en: "Special: Only this season deal available only!" },
        mainImage: "/images/badhar_final.png",
        galleryImages: ["/images/badhar_final.png"],
        ingredients: ["Badhar (Monkey Jackfruit)", "Mustard Oil", "Fennel Seeds", "Yellow Mustard Seeds", "Fenugreek Seeds", "Nigella Seeds", "Turmeric Powder", "Red Chilli Powder", "Asafoetida", "Iodized Salt"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "badhar-450", size: "450g", mrp: 260, stock: 30 },
            { id: "badhar-200", size: "200g", mrp: 150, stock: 50 }
        ]
    },
    {
        id: "ginger-pickle-01",
        category: "Pickle",
        name: { 
            hi: "अदरक का अचार", 
            en: "Ginger Pickle (Adrak Achar)", 
            mr: "आले लोणचे", 
            bn: "আদা আচার", 
            te: "అల్లం పచ్చడి", 
            ta: "இஞ்சி ஊறுகாய்", 
            gu: "આદુ અથાણું" 
        },
        description: {
            hi: "भोजनामृत फूड्स द्वारा बाबाजी अदरक (अदरक) का अचार एक पारंपरिक, पाचनवर्धक और प्रयागराज का प्रसिद्ध हस्तनिर्मित अचार है। ताजे कटे हुए अदरक के लच्छों को शुद्ध कच्ची घानी सरसों के तेल, कलौंजी, सौंफ, मेथी, चक्रफूल और भुने हुए भारतीय मसालों के साथ धूप में सुखाकर तैयार किया जाता है। यह 100% जैविक अचार भूख बढ़ाने, पाचन सुधारने और मौसमी जुकाम से बचाव में अत्यंत लाभकारी है।",
            en: "Baba Ji Ginger Pickle (Adrak Ka Achar) from Bhojnamrit Foods is an artisanal, digestion-boosting Prayagraj famous achar made from farm-fresh tender julienned ginger. This 100% organic achar is slow-marinated in cold-pressed mustard oil with roasted fenugreek, nigella, fennel seeds, star anise, and whole ground spices. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors, rich gingerols, and powerful natural immunity."
        },
        tagline: { hi: "पाचन और रोग प्रतिरोधक क्षमता का प्राकृतिक स्रोत", en: "Natural Immunity & Digestion Boosting Artisanal Pickle" },
        mainImage: "/images/ginger_traditional.png",
        galleryImages: [
            "/images/ginger_traditional.png",
            "/images/adrak_pickle.png"
        ],
        ingredients: [
            "Fresh Organic Ginger (Adrak)",
            "Cold-Pressed Mustard Oil",
            "Star Anise (Chakraphool)",
            "Fennel Seeds (Saunf)",
            "Yellow Mustard Seeds (Rai)",
            "Fenugreek Seeds (Methi)",
            "Nigella Seeds (Kalonji)",
            "Turmeric Powder",
            "Red Chilli Powder",
            "Asafoetida (Hing)",
            "Black Salt & Rock Salt",
            "Fresh Lemon Juice"
        ],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "ginger-200", size: "200g", mrp: 180, stock: 50 }
        ]
    },
    {
        id: "mix-pickle-01",
        category: "Pickle",
        name: { hi: "बनारसी मिक्स अचार", en: "Banarasi Mix Pickle", mr: "मिक्स लोणचे", bn: "মিক্স আচার", te: "మిక్స్ పచ్చడి", ta: "கலவை ஊறுகாய்", gu: "મિક્સ અથાણું" },
        description: {
            hi: "विभिन्न मौसमी सब्जियों और मसालों का बेहतरीन मिश्रण। शुद्ध सरसों के तेल में निर्मित। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Baba Ji Mix Pickle from Bhojnamrit Foods is a colorful Prayagraj famous achar made with raw mango, lemon, carrot, and green chilli. This 100% organic achar brings a perfect balance of spice and tang, representing natural achar from Prayagraj. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "पीढ़ियों की परंपरा से बना शुद्ध देसी अचार", en: "Pure Traditional Homemade Pickle" },
        mainImage: "/images/mixed_traditional.png",
        galleryImages: [
            "/images/mixed_traditional.png",
            "/images/mixed_replacement.jpg",
            "/images/mixed.jpg"
        ],
        ingredients: ["Raw Mango", "Carrot", "Lemon", "Green Chilli", "Mustard Oil", "Fennel Seeds", "Yellow Mustard Seeds", "Fenugreek Seeds", "Nigella Seeds", "Turmeric Powder", "Red Chilli Powder", "Asafoetida", "Iodized Salt"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "mix-450", size: "450g", mrp: 200, stock: 30 },
            { id: "mix-200", size: "200g", mrp: 120, stock: 50 }
        ]
    },
    {
        id: "garlic-pickle-01",
        category: "Garlic",
        name: { hi: "लहसुन का अचार", en: "Garlic Pickle", mr: "लसूण लोणचे", bn: "রসুনের আচার", te: "వెల్లుల్లి పచ్చడి", ta: "பூண்டு ஊறுகாய்", gu: "લસણનું અથાણું" },
        description: {
            hi: "लहसुन की कलियो और शुद्ध मसालों से बना खास अचार। सेहत और स्वाद का बेहतरीन मेल। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Baba Ji Garlic Pickle from Bhojnamrit Foods is a premium Prayagraj famous achar made from fresh garlic cloves. Preserved in pure mustard oil, this 100% organic achar delivers a pungent, savory punch true to the natural achar taste of Prayagraj. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "सेहत और स्वाद का जोरदार तड़का", en: "A Powerful Punch of Health and Taste" },
        mainImage: "/images/garlic_traditional.png",
        galleryImages: ["/images/garlic_traditional.png", "/images/garlic.jpg"],
        ingredients: ["Garlic Cloves", "Mustard Oil", "Fennel Seeds", "Yellow Mustard Seeds", "Fenugreek Seeds", "Nigella Seeds", "Turmeric Powder", "Red Chilli Powder", "Asafoetida", "Iodized Salt"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "garlic-450", size: "450g", mrp: 300, stock: 30 },
            { id: "garlic-200", size: "200g", mrp: 170, stock: 50 }
        ]
    },
    {
        id: "aawla-pickle-01",
        category: "Aawla",
        name: { hi: "आंवला का अचार", en: "Aawla Pickle", mr: "आवळा लोणचे", bn: "আমলকির আচার", te: "ఉసిరి పచ్చడి", ta: "நெல்லிக்காய் ஊறுகாய்", gu: "આમળાનું અથાણું" },
        description: {
            hi: "सेहत और स्वाद से भरपूर आंवला का पारंपरिक अचार। विटामिन-सी का खजाना। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Baba Ji Awla Pickle from Bhojnamrit Foods is a traditional Prayagraj famous achar made from fresh amla and pure mustard oil. This 100% organic achar offers a balanced tangy flavor and represents the natural achar heritage of Prayagraj. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "सेहत और स्वाद का अनोखा संगम", en: "A Perfect Blend of Health and Taste" },
        mainImage: "/images/aawla_traditional.png",
        galleryImages: ["/images/aawla_traditional.png", "/images/aawla_update.jpg", "/images/aawla.jpg"],
        ingredients: ["Fresh Amla", "Mustard Oil", "Fennel Seeds", "Yellow Mustard Seeds", "Fenugreek Seeds", "Nigella Seeds", "Turmeric Powder", "Red Chilli Powder", "Asafoetida", "Iodized Salt"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "aawla-450", size: "450g", mrp: 370, stock: 25 },
            { id: "aawla-200", size: "200g", mrp: 200, stock: 30 }
        ]
    },
    {
        id: "kathal-pickle-01",
        category: "Kathal",
        name: { hi: "कटहल का अचार", en: "Kathal Pickle", mr: "फणस लोणचे", bn: "কাঁঠালের আচার", te: "పనస పచ్చడి", ta: "பலாக்காய் ஊறுகாய்", gu: "ફણસનું અથાણું" },
        description: {
            hi: "मसालेदार और चटपटा कटहल का अचार। मां के हाथों जैसा असली देसी स्वाद। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Baba Ji Kathal Pickle by Bhojnamrit Foods is a rare Prayagraj famous achar made from raw jackfruit with visible natural texture. This 100% organic achar is slow-marinated in mustard oil, offering a rich natural achar taste from Prayagraj. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "स्वाद जो आपको बचपन की याद दिला दे", en: "Taste That Takes You Back Home" },
        mainImage: "/images/kathal_traditional.png",
        galleryImages: ["/images/kathal_traditional.png", "/images/kathal_update.jpg", "/images/kathal.jpg"],
        ingredients: ["Raw Jackfruit", "Mustard Oil", "Fennel Seeds", "Yellow Mustard Seeds", "Fenugreek Seeds", "Nigella Seeds", "Turmeric Powder", "Red Chilli Powder", "Asafoetida", "Iodized Salt"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "kathal-450", size: "450g", mrp: 300, stock: 15 },
            { id: "kathal-200", size: "200g", mrp: 170, stock: 20 }
        ]
    },
    {
        id: "red-chilli-pickle-01",
        category: "Chilli",
        name: { hi: "बनारसी भरवा लाल मिर्च", en: "Banarasi Red Chilli", mr: "लाल मिरची लोणचे", bn: "লাল লঙ্কার আচার", te: "ఎర్ర మిర్చి పచ్చడి", ta: "சிவப்பு மிளகாய் ஊறுகாய்", gu: "લાલ મરચાનું અથાણું" },
        description: {
            hi: "बनारस की मशहूर भरवा लाल मिर्च। मोटे मसालों और अमचूर का भरपूर स्वाद। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Baba Ji Lal Bharwa Mirch Pickle by Bhojnamrit Foods is a bold and authentic Prayagraj famous achar, made using traditional methods. This 100% organic achar is prepared with hand-selected red chillies and pure mustard oil, delivering a rich, natural achar taste rooted in Prayagraj. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "बनारस का विश्व प्रसिद्ध स्वाद", en: "The World-Famous Taste of Banaras" },
        mainImage: "/images/red_chilli_traditional.png",
        galleryImages: ["/images/red_chilli_traditional.png", "/images/red_chilli_update.jpg", "/images/red-chilli.jpg"],
        ingredients: ["Fresh Red Stuffed Chillies", "Mustard Oil", "Fennel Seeds", "Yellow Mustard Seeds", "Fenugreek Seeds", "Nigella Seeds", "Turmeric Powder", "Red Chilli Powder", "Asafoetida", "Iodized Salt"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "red-450", size: "450g", mrp: 380, stock: 0 },
            { id: "red-200", size: "200g", mrp: 210, stock: 0 }
        ]
    },
    {
        id: "suran-pickle-01",
        category: "Suran",
        name: { hi: "सूरन (जिमीकंद) का अचार", en: "Suran (Yam) Pickle", mr: "सुरण लोणचे", bn: "সুরান আচার", te: "కంద పచ్చడి", ta: "சுரண் ஊறுகாய்", gu: "સુરણનું અથાણું" },
        description: {
            hi: "देसी सूरन और शुद्ध मसालों से बना पारंपरिक अचार। स्वास्थ्य के लिए लाभदायक। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Baba Ji Suran Pickle by Bhojnamrit Foods is a hearty Prayagraj famous achar made from fresh elephant foot yam. Preserved in mustard oil, this 100% organic achar reflects the natural achar legacy of Prayagraj. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "स्वाद और सेहत का खजाना", en: "Treasure of Taste and Health" },
        mainImage: "/images/suran_traditional.png",
        galleryImages: ["/images/suran_traditional.png", "/images/suran_update.jpg", "/images/suran_pickle_premium.png"],
        ingredients: ["Fresh Suran", "Mustard Oil", "Fennel Seeds", "Yellow Mustard Seeds", "Fenugreek Seeds", "Nigella Seeds", "Turmeric Powder", "Red Chilli Powder", "Asafoetida", "Iodized Salt"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "suran-450", size: "450g", mrp: 300, stock: 30 },
            { id: "suran-200", size: "200g", mrp: 170, stock: 50 }
        ]
    },
    {
        id: "tomato-pickle-01",
        category: "Tomato",
        name: { hi: "टमाटर का अचार", en: "Tomato Pickle", mr: "टोमॅटो लोणचे", bn: "টমেটো আচার", te: "టమాటా పచ్చడి", ta: "தக்காளி ஊறுகாய்", gu: "ટામેટાનું અથાણું" },
        description: {
            hi: "खट्टा मीठा और चटपटा टमाटर का अचार। नाश्ते और खाने का स्वाद दोगुना करे। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Baba Ji Tomato Pickle by Bhojnamrit Foods is a tangy and mildly sweet Prayagraj famous achar made from fresh, ripe tomatoes. This 100% organic achar adds a burst of flavor to any meal. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "अनोखा खट्टा-मीठा स्वाद", en: "Unique Sweet and Tangy Taste" },
        mainImage: "/images/tomato_traditional.png",
        galleryImages: ["/images/tomato_traditional.png", "/images/tomato_pickle.png"],
        ingredients: ["Fresh Tomatoes", "Mustard Oil", "Fennel Seeds", "Yellow Mustard Seeds", "Fenugreek Seeds", "Nigella Seeds", "Turmeric Powder", "Red Chilli Powder", "Asafoetida", "Iodized Salt"],
        isFeatured: false,
        isActive: true,
        variants: [
            { id: "tomato-450", size: "450g", mrp: 390, stock: 25 },
            { id: "tomato-200", size: "200g", mrp: 230, stock: 40 }
        ]
    },
    {
        id: "karela-pickle-01",
        category: "Karela",
        name: { hi: "करेला का अचार", en: "Karela Pickle", mr: "कारले लोणचे", bn: "করলার আচার", te: "కాకరకాయ పచ్చడి", ta: "பாகற்காய் ஊறுகாய்", gu: "કારેલાનું અથાણું" },
        description: {
            hi: "सेहतमंद और स्वादिष्ट करेले का अचार। कड़वाहट के बिना असली देसी स्वाद। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Baba Ji Karela Pickle by Bhojnamrit Foods is a healthy Prayagraj famous achar made from fresh bitter gourds. Expertly prepared to reduce bitterness while preserving nutrition, this 100% organic achar is a traditional favorite. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "सेहत और स्वाद का बेहतरीन मेल", en: "Perfect Blend of Health and Taste" },
        mainImage: "/images/karela_traditional.png",
        galleryImages: ["/images/karela_traditional.png", "/images/karela_pickle.png"],
        ingredients: ["Fresh Bitter Gourd (Karela)", "Mustard Oil", "Fennel Seeds", "Yellow Mustard Seeds", "Fenugreek Seeds", "Nigella Seeds", "Turmeric Powder", "Red Chilli Powder", "Dry Mango Powder (Amchur)", "Asafoetida", "Iodized Salt"],
        isFeatured: false,
        isActive: true,
        variants: [
            { id: "karela-450", size: "450g", mrp: 210, stock: 25 },
            { id: "karela-200", size: "200g", mrp: 130, stock: 40 }
        ]
    },
    {
        id: "swadam-pack-combo",
        category: "Special",
        name: { hi: "स्वादम पैक (Grand Combo)", en: "Swadam Pack (Grand Combo)", mr: "स्वादम पॅक", bn: "স্বাদাম প্যাক", te: "స్వదం ప్యాక్", ta: "சுவாதம் பேக்", gu: "સ્વાદમ પેક" },
        description: {
            hi: "हमारे सभी 5 शानदार अचारों का एक अनूठा संगम (100 ग्राम प्रत्येक)। स्वाद का असली महाकुंभ! यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "A grand collection of all premium flavors (100g each). A true treasure chest of taste! Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "एक पैक में पूरा स्वाद", en: "All Flavors in One Pack" },
        mainImage: "/images/swadam_pack_four_jars_v3.jpg",
        galleryImages: ["/images/swadam_pack_four_jars_v3.jpg", "/images/swadam_update_final.jpg"],
        ingredients: ["Mixed", "Mango", "Aawla", "Kathal", "Lemon"],
        isFeatured: true,
        isActive: true,
        isSpecialOffer: true,
        offerLabel: { hi: "धमाका ऑफर", en: "Grand Offer" },
        variants: [
            { id: "swadam-combo", size: "Combo (4 x 100g)", mrp: 499, stock: 100 }
        ]
    },
    {
        id: "mango-pickle-01",
        category: "Mango",
        name: { hi: "आम का अचार", en: "Mango Pickle", mr: "आंब्याचे लोणचे", bn: "আমের আচার", te: "మామిడికాయ పచ్చడి", ta: "மாங்காய் ஊறுகாய்", gu: "કેરીનું અથાણું" },
        description: {
            hi: "कच्चे आम और शुद्ध सरसों के तेल का लाजवाब संगम। असली बनारसी स्वाद। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Baba Ji Aam Pickle from Bhojnamrit Foods is a classic Prayagraj famous achar made from authentic green mangoes preserved in pure mustard oil. This 100% organic achar delivers the traditional natural achar taste of Prayagraj. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "सदाबहार आम का स्वाद", en: "Evergreen Taste of Mango" },
        mainImage: "/images/mango_traditional.png",
        galleryImages: ["/images/mango_traditional.png", "/images/mango_replacement.jpg", "/images/mango.jpg"],
        ingredients: ["Green Mango", "Mustard Oil", "Fennel Seeds", "Yellow Mustard Seeds", "Fenugreek Seeds", "Nigella Seeds", "Turmeric Powder", "Red Chilli Powder", "Asafoetida", "Iodized Salt"],
        isFeatured: false,
        isActive: true,
        variants: [
            { id: "mango-450", size: "450g", mrp: 240, stock: 25 },
            { id: "mango-200", size: "200g", mrp: 140, stock: 40 }
        ]
    },
    {
        id: "meetha-mango-pickle-01",
        category: "Mango",
        name: { hi: "मीठा आम का अचार", en: "Meetha Mango Pickle", mr: "गोड आंब्याचे लोणचे", bn: "মিষ্টি আমের আচার", te: "తీపి మామిడికాయ పచ్చడి", ta: "இனிப்பு மாங்காய் ஊறுகாய்", gu: "મીઠી કેરીનું અથાણું" },
        description: {
            hi: "कच्चे आम और शुद्ध गुड़ की चाशनी में डूबा पारंपरिक मीठा अचार। बच्चों और बड़ों सभी का पसंदीदा। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Baba Ji Meetha Aam Pickle from Bhojnamrit Foods is a delightful Prayagraj famous sweet achar made from raw mango chunks preserved in a rich jaggery and sugar syrup. This 100% organic achar balances tanginess with sweet indulgence. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "खट्टा मीठा स्वाद जो दिल जीत ले", en: "Sweet & Tangy Taste That Wins Hearts" },
        mainImage: "/images/meetha_mango_traditional.png",
        galleryImages: ["/images/meetha_mango_traditional.png"],
        ingredients: ["Green Mango", "Jaggery (Gud)", "Sugar", "Mustard Oil", "Fennel Seeds", "Yellow Mustard Seeds", "Fenugreek Seeds", "Nigella Seeds", "Turmeric Powder", "Black Salt", "Cardamom", "Asafoetida"],
        isFeatured: false,
        isActive: true,
        variants: [
            { id: "meetha-mango-450", size: "450g", mrp: 270, stock: 20 },
            { id: "meetha-mango-200", size: "200g", mrp: 155, stock: 30 }
        ]
    },
    {
        id: "teekha-meetha-mango-pickle-01",
        category: "Mango",
        name: { hi: "तीखा मीठा आम का अचार", en: "Teekha Meetha Mango Pickle", mr: "तिखट गोड आंब्याचे लोणचे", bn: "ঝাল মিষ্টি আমের আচার", te: "కారం తీపి మామిడికాయ పచ్చడి", ta: "காரம் இனிப்பு மாங்காய் ஊறுகாய்", gu: "તીખી મીઠી કેરીનું અથાણું" },
        description: {
            hi: "तीखे मसालों और मीठे गुड़ का एकदम परफेक्ट मिश्रण। हर निवाले में एक नया स्वाद। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Baba Ji Teekha Meetha Aam Pickle from Bhojnamrit Foods is an exciting Prayagraj famous achar that perfectly combines the fiery heat of traditional spices with the rich sweetness of jaggery syrup. A 100% organic flavor explosion. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "मीठे और तीखे का अनोखा संगम", en: "Unique Blend of Sweet and Spicy" },
        mainImage: "/images/teekha_meetha_mango.png",
        galleryImages: ["/images/teekha_meetha_mango.png"],
        ingredients: ["Green Mango", "Jaggery (Gud)", "Mustard Oil", "Red Chilli Powder", "Fennel Seeds", "Yellow Mustard Seeds", "Fenugreek Seeds", "Nigella Seeds", "Turmeric Powder", "Black Salt", "Asafoetida"],
        isFeatured: false,
        isActive: true,
        variants: [
            { id: "teekha-meetha-mango-450", size: "450g", mrp: 270, stock: 20 },
            { id: "teekha-meetha-mango-200", size: "200g", mrp: 155, stock: 30 }
        ]
    },
    {
        id: "lemon-pickle-01",
        category: "Lemon",
        name: { hi: "नींबू का अचार", en: "Lemon Pickle", mr: "लिंबाचे लोणचे", bn: "লেবুর আচার", te: "నిమ్మకాయ పచ్చడి", ta: "எலுமிச்சை ஊறுகாய்", gu: "લીંબુનું અથાણું" },
        description: {
            hi: "खट्टा-मीठा नींबू का अचार। बिना तेल के तैयार। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Baba Ji Nimbu Pickle from Bhojnamrit Foods is a tangy Prayagraj famous achar made from fresh lemons. This 100% organic achar is oil-free and represents the authentic natural achar tradition of Prayagraj. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "चटपटा और पाचक", en: "Tangy and Digestive" },
        mainImage: "/images/lemon_traditional.png",
        galleryImages: ["/images/lemon_traditional.png", "/images/lemon_update.jpg", "/images/new_lemon.jpg"],
        ingredients: ["Fresh Lemon", "Ajwain (Carom Seeds)", "Black Salt", "Turmeric Powder", "Red Chilli Powder", "Fennel Seeds", "Fenugreek Seeds", "Asafoetida", "Iodized Salt"],
        isFeatured: false,
        isActive: true,
        variants: [
            { id: "lemon-450", size: "450g", mrp: 220, stock: 25 },
            { id: "lemon-200", size: "200g", mrp: 130, stock: 45 }
        ]
    },
    {
        id: "green-chilli-pickle-01",
        category: "Chilli",
        name: { hi: "हरी मिर्च का अचार", en: "Green Chilli Pickle", mr: "हिरवी मिरची लोणचे", bn: "কাঁচা লঙ্কার আচার", te: "పచ్చి మిర్చి పచ్చడి", ta: "பச்சை மிளகாய் ஊறுகாய்", gu: "લીલા મરચાનું અથાણું" },
        description: {
            hi: "तीखी और चटपटी हरी मिर्च का अचार। ताजा हरी मिर्च से बना। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Baba Ji Hari Mirch Pickle from Bhojnamrit Foods is a spicy Prayagraj famous achar prepared using fresh green chillies. This 100% organic achar delivers a strong natural achar flavor inspired by Prayagraj traditions. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "तीखा और लजीज", en: "Spicy and Delicious" },
        mainImage: "/images/green_chilli_traditional.png",
        galleryImages: ["/images/green_chilli_traditional.png", "/images/green_chilli_final.jpg"],
        ingredients: ["Fresh Green Chillies", "Mustard Oil", "Fennel Seeds", "Yellow Mustard Seeds", "Fenugreek Seeds", "Nigella Seeds", "Turmeric Powder", "Red Chilli Powder", "Asafoetida", "Iodized Salt"],
        isFeatured: false,
        isActive: true,
        variants: [
            { id: "green-450", size: "450g", mrp: 280, stock: 20 },
            { id: "green-200", size: "200g", mrp: 160, stock: 30 }
        ]
    },
    {
        id: "karonda-pickle-01",
        category: "Pickle",
        name: { hi: "करौंदा का अचार", en: "Karonda Pickle", mr: "करवंद लोणचे", bn: "করোন্দা আচার", te: "కరోండా పచ్చడి", ta: "கரோண்டா ஊறுகாய்", gu: "કરોંદા અથાણું" },
        description: {
            hi: "भोजनामृत का प्रामाणिक करौंदा अचार। यह प्राकृतिक, खट्टा और तीखा अचार आपके भोजन का स्वाद दोगुना कर देगा। 100% जैविक और बिना किसी कृत्रिम प्रिजर्वेटिव के।",
            en: "Authentic Karonda (Natal Plum) Pickle from Bhojnamrit Foods. This natural, tangy, and spicy pickle enhances the taste of any meal. Made with Pure Desi Ghee & 100% Organic with no artificial preservatives."
        },
        tagline: { hi: "खट्टा और तीखा स्वाद", en: "Tangy & Spicy Flavor" },
        mainImage: "/images/karonda.png",
        galleryImages: ["/images/karonda.png"],
        ingredients: ["Karonda (Natal Plum)", "Mustard Oil", "Fennel Seeds", "Yellow Mustard Seeds", "Fenugreek Seeds", "Turmeric Powder", "Red Chilli Powder", "Iodized Salt"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "karonda-200", size: "200g", mrp: 250, stock: 50 }
        ]
    },
    {
        id: "besan-laddu-01",
        category: "Sweets",
        name: { hi: "बेसन का लड्डू (Besan Laddu)", en: "Besan Laddu", mr: "बेसन लाडू", bn: "বেসনের লাড্ডু", te: "శెనగపిండి లడ్డు", ta: "கடலை மாவு லட்டு", gu: "બેસન લાડુ" },
        description: {
            hi: "शुद्ध बेसन और देसी घी से निर्मित पारंपरिक लड्डू। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Traditional Besan Laddu made with pure gram flour and desi ghee, handcrafted for authentic taste. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "दादी के हाथ का स्वाद", en: "Taste of Homemade Tradition" },
        mainImage: "/images/besan_laddu.png",
        galleryImages: ["/images/besan_laddu.png"],
        ingredients: ["Coarse Gram Flour (Besan)", "Pure Desi Ghee", "Finely Ground Sugar", "Green Cardamom", "Garnished with Pistachios & Almonds"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "besan-250", size: "250g", mrp: 195, stock: 50 },
            { id: "besan-500", size: "500g", mrp: 350, stock: 40 },
            { id: "besan-1kg", size: "1kg", mrp: 700, stock: 20 }
        ]
    },
    {
        id: "gond-meva-laddu-01",
        category: "Sweets",
        name: { hi: "गोंद मेवे का लड्डू (Gond Meva Laddu)", en: "Gond Meva Laddu", mr: "डिंक लाडू", bn: "গোঁদ লাড্ডু", te: "గమ్ లడ్డు", ta: "கோந்து லட்டு", gu: "ગુંદર લાડુ" },
        description: {
            hi: "सेहतमंद गोंद और मेवों का बेहतरीन मिश्रण। सर्दियों के लिए उत्तम। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "A healthy blend of gum (gond) and premium dry fruits. Perfect for energy and wellness. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "सेहत और स्वाद का खजाना", en: "A Treasure of Health and Taste" },
        mainImage: "/images/gond_laddu_v2.png",
        galleryImages: ["/images/gond_laddu_v2.png"],
        ingredients: ["Edible Gum (Gond)", "Premium Cashews", "Almonds", "Walnuts", "Pure Desi Ghee", "Whole Wheat Flour", "Organic Jaggery"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "gond-250", size: "250g", mrp: 270, stock: 40 },
            { id: "gond-500", size: "500g", mrp: 500, stock: 30 },
            { id: "gond-meva-1kg", size: "1kg", mrp: 1000, stock: 15 }
        ]
    },
    {
        id: "nariyal-laddu-01",
        category: "Sweets",
        name: { hi: "नारियल का लड्डू (Coconut Laddu)", en: "Coconut Laddu", mr: "नारळ लाडू", bn: "নারকেল লাড্ডু", te: "కొబ్బరి లడ్డు", ta: "தேங்காய் லட்டு", gu: "નાળિયેર લાડુ" },
        description: {
            hi: "ताजा नारियल की मिठास से भरपूर रसीले लड्डू। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Juicy laddu made with the sweetness of fresh coconut and cardamom. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "नारियल की ताजगी", en: "The Freshness of Coconut" },
        mainImage: "/images/coconut_laddu_v2.png",
        galleryImages: ["/images/coconut_laddu_v2.png"],
        ingredients: ["Freshly Grated Coconut", "Condensed Full Cream Milk", "Pure Cardamom Powder", "Saffron Strands", "Light Sugar"],
        isFeatured: false,
        isActive: true,
        variants: [
            { id: "nariyal-250", size: "250g", mrp: 195, stock: 50 },
            { id: "nariyal-500", size: "500g", mrp: 350, stock: 40 },
            { id: "nariyal-1kg", size: "1kg", mrp: 700, stock: 25 }
        ]
    },
    {
        id: "sonth-laddu-01",
        category: "Sweets",
        name: { hi: "सोंठ के लड्डू (Sonth/Sethoura Laddu)", en: "Sonth Laddu (Sethoura)" },
        description: {
            hi: "अलसी, गोंद और गुड़ के साथ तैयार पारंपरिक सोंठ के लड्डू। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Traditional Sonth Laddu prepared with flaxseeds, gum, and jaggery for ultimate health benefits. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "पारंपरिक स्वास्थ्य रक्षक", en: "Traditional Health Guardian" },
        mainImage: "/images/sonth_laddu.png",
        galleryImages: ["/images/sonth_laddu.png"],
        ingredients: ["Dry Ginger Powder (Sonth)", "Roasted Flaxseeds (Alasi)", "Edible Gum (Gond)", "Organic Jaggery", "Pure Desi Ghee", "Carom Seeds (Ajwain)", "Turmeric"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "sonth-250", size: "250g", mrp: 320, stock: 20 },
            { id: "sonth-500", size: "500g", mrp: 600, stock: 20 },
            { id: "sonth-1kg", size: "1kg", mrp: 1200, stock: 10 }
        ]
    },
    {
        id: "meve-laddu-01",
        category: "Sweets",
        name: { hi: "मेवे का लड्डू (Meva Laddu)", en: "Meva Laddu" },
        description: {
            hi: "विभिन्न प्रकार के मेवों और शुद्ध घी से निर्मित शक्तिवर्धक लड्डू। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Power-packed laddu made with assorted dry fruits and pure desi ghee. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "ऊर्जा का पावरहाउस", en: "Powerhouse of Energy" },
        mainImage: "/images/meve_laddu_v2.png",
        galleryImages: ["/images/meve_laddu_v2.png"],
        ingredients: ["Hand-picked Almonds", "Premium Cashews", "Walnuts", "Pistachios", "Roasted Fox Nuts (Makhana)", "Pure Desi Ghee", "Natural Jaggery/Sweetener"],
        isFeatured: false,
        isActive: true,
        variants: [
            { id: "meve-250", size: "250g", mrp: 295, stock: 30 },
            { id: "meve-500", size: "500g", mrp: 550, stock: 20 },
            { id: "meve-1kg", size: "1kg", mrp: 1100, stock: 15 }
        ]
    },
    {
        id: "moong-dal-laddu-01",
        category: "Sweets",
        name: { hi: "मूंग दाल लड्डू (Moong Dal Laddu)", en: "Moong Dal Laddu", mr: "मुगाचे लाडू", bn: "মুগ ডালের লাড্ডু", te: "పెసరపప్పు లడ్డు", ta: "பாசிப்பருப்பு லட்டு", gu: "મગ દાળ લાડુ" },
        description: {
            hi: "भुनी हुई मूंग दाल और घी का अद्भुत स्वाद। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "The amazing taste of roasted moong dal and desi ghee in a perfectly round laddu. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "हल्की मिठास, बेहतरीन स्वाद", en: "Light Sweetness, Great Taste" },
        mainImage: "/images/moong_dal_laddu.png",
        galleryImages: ["/images/moong_dal_laddu.png"],
        ingredients: ["Slow-roasted Moong Dal Flour", "Pure Desi Ghee", "Finely Sifted Sugar", "Green Cardamom", "Crushed Assorted Nuts"],
        isFeatured: false,
        isActive: true,
        variants: [
            { id: "moong-250", size: "250g", mrp: 245, stock: 40 },
            { id: "moong-500", size: "500g", mrp: 450, stock: 30 },
            { id: "moong-dal-1kg", size: "1kg", mrp: 900, stock: 20 }
        ]
    },
    {
        id: "alasi-laddu-01",
        category: "Sweets",
        name: { hi: "अलसी लड्डू (Alasi Laddu)", en: "Alasi Laddu", mr: "अळशी लाडू", bn: "তিসির লাড্ডু", te: "అవిసె గింజల లడ్డు", ta: "ஆளிவிதை லட்டு", gu: "અળસી લાડુ" },
        description: {
            hi: "गुड़ की मिठास और अलसी के गुणों वाला सेहतमंद विकल्प। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "A healthy alternative featuring the goodness of flaxseeds and the sweetness of jaggery. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "सेहत और गुड़ का साथ", en: "Togetherness of Health and Jaggery" },
        mainImage: "/images/alasi_laddu_v2.png",
        galleryImages: ["/images/alasi_laddu_v2.png"],
        ingredients: ["High-fiber Flaxseeds (Alasi)", "Organic Jaggery", "Roasted Whole Wheat Flour", "Pure Desi Ghee", "Melon Seeds"],
        isFeatured: false,
        isActive: true,
        variants: [
            { id: "alasi-250", size: "250g", mrp: 195, stock: 60 },
            { id: "alasi-500", size: "500g", mrp: 350, stock: 40 },
            { id: "alasi-jaggery-1kg", size: "1kg", mrp: 700, stock: 30 }
        ]
    },
    {
        id: "tikhur-meve-laddu-01",
        category: "Sweets",
        name: { hi: "तिखुर मेवे का लड्डू (Tikhur Meva Laddu)", en: "Tikhur Meva Laddu", mr: "तिखूर लाडू", bn: "তিখুর লাড্ডু", te: "తీఖుర్ లడ్డు", ta: "திகுர் லட்டு", gu: "તિખુર લાડુ" },
        description: {
            hi: "दुर्लभ तिखुर और मेवों से बना पारंपरिक लड्डू। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Traditional laddu made from rare Tikhur and premium dry fruits. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "दुर्लभ और पारंपरिक", en: "Rare and Traditional" },
        mainImage: "/images/tikhur_meva_laddu.png",
        galleryImages: ["/images/tikhur_meva_laddu.png"],
        ingredients: ["Authentic Tikhur (Arrowroot)", "Assorted Mixed Dry Fruits", "Pure Desi Ghee", "Cardamom Powder", "Saffron Threads"],
        isFeatured: false,
        isActive: true,
        variants: [
            { id: "tikhur-250", size: "250g", mrp: 320, stock: 30 },
            { id: "tikhur-500", size: "500g", mrp: 600, stock: 20 },
            { id: "tikhur-1kg", size: "1kg", mrp: 1200, stock: 12 }
        ]
    },
    {
        id: "khajur-meve-sugarfree-01",
        category: "Sweets",
        name: { hi: "मेवे और खजूर का लड्डू (Date Meva Sugar-Free Laddu)", en: "Date Meva Laddu" },
        description: {
            hi: "खजूर की प्राकृतिक मिठास और मेवों का मेल। बिना किसी अतिरिक्त चीनी के। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "The combination of natural date sweetness and dry fruits. Zero added sugar. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "प्राकृतिक मिठास का जादू", en: "The Magic of Natural Sweetness" },
        mainImage: "/images/khajur_barfi_v2.png",
        galleryImages: ["/images/khajur_barfi_v2.png"],
        ingredients: ["Premium Seedless Dates", "Roasted Almonds", "Cashews", "Walnuts", "Green Cardamom"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "date-250", size: "250g", mrp: 345, stock: 40 },
            { id: "date-500", size: "500g", mrp: 650, stock: 30 },
            { id: "date-meva-1kg", size: "1kg", mrp: 1300, stock: 15 }
        ]
    },
    {
        id: "anjeer-meve-barfi-01",
        category: "Sweets",
        name: { hi: "अंजीर मेवे की बर्फी (Anjeer Meva Barfi)", en: "Anjeer Meva Barfi" },
        description: {
            hi: "अंजीर और मेवों से बनी प्रीमियम बर्फी। शुगर-फ्री और बेहद स्वादिष्ट। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Premium barfi made from figs and nuts. Sugar-free and incredibly delicious. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "स्पेशल शुगर-फ्री डिलाइट", en: "Special Sugar-Free Delight" },
        mainImage: "/images/anjeer_meva_barfi.png",
        galleryImages: ["/images/anjeer_meva_barfi.png"],
        ingredients: ["Pure Dried Figs (Anjeer)", "Crushed Almonds", "Cashews", "Pistachios", "Cardamom", "Natural Fig Seeds"],
        isFeatured: true,
        isActive: true,
        variants: [
            { id: "anjeer-250", size: "250g", mrp: 370, stock: 30 },
            { id: "anjeer-500", size: "500g", mrp: 700, stock: 20 },
            { id: "anjeer-barfi-1kg", size: "1kg", mrp: 1400, stock: 10 }
        ]
    },
    {
        id: "til-laddu-01",
        category: "Sweets",
        name: { hi: "तिल का लड्डू (Til Laddu)", en: "Til Laddu" },
        description: {
            hi: "सफेद तिल और गुड़ के मेल से बने पारंपरिक सर्दियों के लड्डू। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Traditional winter laddu made with white sesame seeds and jaggery. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "सर्दियों का असली स्वाद", en: "Real Taste of Winter" },
        mainImage: "/images/til_laddu_v2.png",
        galleryImages: ["/images/til_laddu_v2.png"],
        ingredients: ["Premium White Sesame Seeds (Til)", "Organic Jaggery", "Roasted Peanuts", "Green Cardamom", "Ghee"],
        isFeatured: false,
        isActive: true,
        variants: [
            { id: "til-250", size: "250g", mrp: 153, stock: 80 },
            { id: "til-500", size: "500g", mrp: 265, stock: 60 },
            { id: "til-1kg", size: "1kg", mrp: 530, stock: 40 }
        ]
    },
    {
        id: "awla-murabba-01",
        category: "Sweets",
        name: { hi: "आंवले का मुरब्बा (Amla Murabba)", en: "Amla Murabba" },
        description: {
            hi: "ताजा आंवले से निर्मित रसीला और गुणकारी मुरब्बा। पाचन और इम्यूनिटी के लिए वरदान। यह 100% जैविक और ताजी सामग्री से बना पारंपरिक उत्पाद है, जो आपको असली घर का स्वाद देता है। प्रयागराज की इस प्रसिद्ध सौगात को अपने रोज़मर्रा के भोजन में शामिल करें और एक बेहतरीन, स्वादिष्ट अनुभव का आनंद लें।",
            en: "Sweet and juicy Amla Murabba made from hand-picked fresh amlas. A boon for digestion and immunity by Baba Ji Swaad. Crafted with 100% organic, hand-picked ingredients, this traditional heritage recipe offers authentic homemade flavors. Perfect for your daily meals, it brings the true essence of Prayagraj right to your dining table. A healthy, high-quality delight for everyone."
        },
        tagline: { hi: "दादी माँ के नुस्खे जैसा खरा स्वाद", en: "Authentic Taste Like Grandma's Recipe" },
        mainImage: "/images/awla_murabba_v2.png",
        galleryImages: ["/images/awla_murabba_v2.png"],
        ingredients: ["Fresh Organic Amlas", "Light Sugar/Jaggery Syrup", "Black Salt", "Cardamom", "Black Pepper"],
        isFeatured: false,
        isActive: true,
        variants: [
            { id: "am-500", size: "500g", mrp: 250, stock: 30 },
            { id: "am-1kg", size: "1kg", mrp: 500, stock: 25 }
        ]
    },
    {
        id: "sabudana-namkeen-01",
        category: "Namkeen",
        name: { hi: "साबूदाना मूँगफली नमकीन", en: "Sabudana & Mungfali Namkeen" },
        description: {
            hi: "भोजनामृत फूड्स (बाबाजी अचार) द्वारा व्रत और उपवास के लिए विशेष रूप से तैयार साबूदाना और मूँगफली का नमकीन। शुद्ध देसी घी में बना, कुरकुरा और हल्का — नवरात्रि, एकादशी व सभी उपवासों के लिए शुद्ध सात्विक स्नैक।",
            en: "Bhojnamrit Foods & Babaji Achar's specially crafted Sabudana & Peanut (Mungfali) Namkeen for vrat and fasting. Made in Prayagraj with pure cow desi ghee and Sendha Namak, this crispy and light falahari snack is perfect for Navratri, Ekadashi, and all fasting occasions. A 100% pure satvik treat by Bhojnamrit Foods with the crunch of roasted sabudana and the richness of peanuts."
        },
        tagline: { hi: "व्रत का शुद्ध स्वाद", en: "Pure Fasting Delight" },
        mainImage: "/images/sabudana_namkeen.jpg",
        galleryImages: ["/images/sabudana_namkeen.jpg"],
        ingredients: ["Sabudana (Tapioca Pearls)", "Roasted Peanuts (Mungfali)", "Desi Ghee", "Sendha Namak (Rock Salt)", "Black Pepper", "Curry Leaves"],
        isFeatured: true,
        isActive: true,
        isNew: true,
        seoTitle: "Sabudana Mungfali Namkeen for Vrat | Bhojnamrit Foods & Babaji Achar",
        seoDescription: "Buy Bhojnamrit Foods Sabudana & Mungfali Namkeen online at Babaji Achar. Made with pure desi ghee & sendha namak for Navratri vrat & Ekadashi fasting. Pan-India delivery.",
        variants: [
            { id: "sabudana-250", size: "250g", mrp: 140, stock: 100 }
        ]
    },
    {
        id: "mixed-namkeen-01",
        category: "Namkeen",
        name: { hi: "पारंपरिक मिक्स नमकीन", en: "Traditional Mixed Namkeen" },
        description: {
            hi: "भोजनामृत फूड्स (बाबाजी अचार) का मखाना, मट्ठी, मक्का, मूँगफली और विशेष मसालों का मिश्रण — शुद्ध सरसों के तेल में पारंपरिक तरीके से तैयार। घर जैसा असली स्वाद, चाय के साथ या शाम की भूख मिटाने के लिए एकदम सही।",
            en: "Bhojnamrit Foods & Babaji Achar's homemade-style Traditional Mixed Namkeen prepared in Prayagraj with pure Kachi Ghani mustard oil, featuring a delicious combination of roasted makhana (fox nuts), flaky khasta mathri, corn flakes, roasted peanuts, and traditional Indian spices. 100% palm-oil free snack perfect with evening tea."
        },
        tagline: { hi: "सरसों के तेल का असली स्वाद", en: "Authentic Mustard Oil Crunch" },
        mainImage: "/images/mixed_namkeen.jpg",
        galleryImages: ["/images/mixed_namkeen.jpg"],
        ingredients: ["Makhana (Fox Nuts)", "Mathri", "Corn Flakes", "Roasted Peanuts", "Mustard Oil", "Sev", "Spices", "Salt", "Curry Leaves"],
        isFeatured: true,
        isActive: true,
        isNew: true,
        seoTitle: "Traditional Mixed Namkeen & Khasta Mathri Snack | Bhojnamrit Foods & Babaji Achar",
        seoDescription: "Order Bhojnamrit Foods Traditional Mixed Namkeen online at Babaji Achar — handcrafted with makhana, khasta mathri, corn & peanuts in pure mustard oil. Zero palm oil, pan-India delivery.",
        variants: [
            { id: "mixed-250", size: "250g", mrp: 120, stock: 100 }
        ]
    },
    {
        id: "organic-aloo-papad-01",
        category: "Namkeen",
        name: {
            hi: "जैविक हाथ से बना आलू पापड़",
            en: "Handmade Organic Aloo Papad",
            mr: "सेंद्रिय बटाटा पापड",
            bn: "হাতে তৈরি অর্গানিক আলুর পাঁপড়",
            te: "చేతితో చేసిన సేంద్రీయ బంగాళాదుంప అప్పడాలు",
            ta: "கைவினை இயற்கை உருளைக்கிழங்கு அப்பளம்",
            gu: "હાથથી બનાવેલ ઓર્ગેનિક બટાકા પાપડ"
        },
        description: {
            hi: "भोजनामृत फूड्स और बाबाजी अचार का 100% जैविक, धूप में सूखा हाथ से बना आलू पापड़। प्रयागराज की पारंपरिक पारिवारिक रेसिपी से तैयार — ताजे जैविक आलू, हिमालयन सेंधा नमक, भुना जीरा, कुटी लाल मिर्च और काली मिर्च का अनूठा संगम। बिना किसी प्रिजर्वेटिव या मिलावट के। 200g पैक केवल ₹80 में।",
            en: "Bhojnamrit Foods & Babaji Achar's 100% Organic, rooftop sun-dried Handmade Aloo Papad (Potato Papad) from Prayagraj. Prepared using generational Awadhi culinary recipes with fresh farm potatoes, Himalayan Sendha Namak (rock salt), roasted cumin seeds (jeera), red chili flakes, and crushed black pepper. Free from palm oil and chemical preservatives. Best in India 200g pack at ₹80."
        },
        tagline: {
            hi: "धूप में सूखा पारंपरिक स्वाद • 100% शुद्ध और कुरकुरा",
            en: "Traditional Rooftop Sun-Dried Crunch • 100% Organic"
        },
        mainImage: "/images/aloo_papad_white_cutlery.jpg",
        galleryImages: [
            "/images/aloo_papad_packaged.jpg",
            "/images/aloo_papad_lifestyle.jpg"
        ],
        ingredients: [
            "Organic Farm Potatoes (Aloo)",
            "Himalayan Rock Salt (Sendha Namak)",
            "Cumin Seeds (Jeera)",
            "Red Chili Flakes (Kuti Lal Mirch)",
            "Crushed Black Pepper (Kali Mirch)",
            "Cold-Pressed Kachi Ghani Mustard Oil (Light Brushing)",
            "Zero Preservatives",
            "Zero Palm Oil",
            "Zero Artificial Colors"
        ],
        isFeatured: true,
        isActive: true,
        isNew: true,
        seoTitle: "Organic Aloo Papad Online (200g - ₹80) | Best Handmade Potato Papad in India | Babaji Achar",
        seoDescription: "Buy authentic handmade Organic Aloo Papad online (200g at ₹80) from Babaji Achar & Bhojnamrit Foods. 100% sun-dried in Prayagraj with organic potatoes, rock salt, jeera & spices. Zero preservatives. Express delivery across India!",
        variants: [
            { id: "aloo-papad-200g", size: "200g", mrp: 80, price: 80, stock: 150 }
        ]
    }
  ];

  // Unlaunched / Upcoming Launch items (NOT included in INITIAL_PRODUCTS active store catalog)
  export const UPCOMING_PRODUCTS: Product[] = [
    {
        id: "shuddh-desi-ghee-01",
        category: "Foods",
        name: {
            hi: "100% शुद्ध देसी घी",
            en: "100% Shuddh Desi Ghee",
            mr: "शुद्ध देशी तूप",
            bn: "খাঁটি দেশি ঘি",
            te: "స్వచ్ఛమైన దేశీ నెయ్యి",
            ta: "தூய நாட்டு நெய்",
            gu: "શુદ્ધ દેશી ઘી"
        },
        description: {
            hi: "पारंपरिक वैदिक विधि से तैयार 100% शुद्ध देसी घी। मनमोहक प्राकृतिक सुनहरी सुगंध, दानेदार बनावट और संपूर्ण आयुर्वेदिक पौष्टिकता से भरपूर। बिना किसी रसायन, मिलावट या प्रिजर्वेटिव के शुद्धता की संपूर्ण गारंटी।",
            en: "Handcrafted in small batches using traditional heritage methods. Renowned for its rich golden aroma, authentic granular (danedar) texture, and wholesome Ayurvedic wellness. 100% pure, unadulterated Shuddh Desi Ghee with zero chemicals and zero preservatives. Made using time-honored traditional Vedic slow churning."
        },
        tagline: {
            hi: "पारंपरिक वैदिक विधि • 100% शुद्धता की गारंटी",
            en: "Handcrafted Traditional Recipe • 100% Pure & Authentic"
        },
        mainImage: "/images/shuddh_desi_ghee.jpg",
        galleryImages: ["/images/shuddh_desi_ghee.jpg"],
        ingredients: [
            "100% Pure Cow Milk Fat",
            "Traditional Cultured Curd Butter",
            "Clarified Butterfat",
            "Zero Preservatives",
            "Zero Chemicals",
            "Zero Artificial Flavors"
        ],
        isFeatured: false,
        isActive: false,
        isNew: false,
        seoTitle: "100% Shuddh Desi Ghee Online | Traditional Vedic Cow Ghee | Bhojnamrit Foods",
        seoDescription: "100% pure Shuddh Desi Ghee handcrafted using traditional Vedic method from Prayagraj. Granular texture, divine aroma, unadulterated Ayurvedic wellness.",
        variants: [
            { id: "ghee-500ml", size: "500ml", mrp: 799, stock: 0 },
            { id: "ghee-1000ml", size: "1 Litre", mrp: 1499, stock: 0 }
        ]
    }
  ];

  export const UI_TEXT = {
    hi: {
        home: "होम", shop: "दुकान", cart: "कार्ट", checkout: "चेकआउट", back: "वापस", add: "कार्ट में जोड़ें",
        orderNow: "अभी आर्डर करें", serving: "अब पूरे भारत में डिलीवरी उपलब्ध है", delivery: "डिलीवरी", total: "कुल राशि",
        address: "पता", name: "पूरा नाम", phone: "फोन नंबर", utr: "UTR / ट्रांजैक्शन ID", search: "अचार खोजें...", paymentMethod: "भुगतान का तरीका",
        all: "सभी", mix: "मिश्रित", mango: "आम", aawla: "आंवला", kathal: "कटहल", lemon: "नींबू", chilli: "मिर्च", special: "खास ऑफर",
        login: "लॉगिन", signup: "साइन अप", account: "खाता", logout: "लॉगआउट",
        reviews: "ग्राहक समीक्षा", writeReview: "अपनी समीक्षा लिखें", submitReview: "समीक्षा सबमिट करें", noReviews: "अभी तक कोई समीक्षा नहीं है।", verifiedBuyer: "सत्यापित खरीदार", rating: "रेटिंग", comment: "टिप्पणी",
        trackOrder: "ऑर्डर ट्रैकिंग", adminPanel: "एडमिन डैशबोर्ड", manageOrders: "ऑर्डर प्रबंधित करें", updateStatus: "स्थिति बदलें",
        suran: "सूरन (जिमीकंद)", tomato: "टमाटर", karela: "करेला", namkeen: "नमकीन",
        // Sweets Section
        sweets: "भोजनामृत स्वीट्स", sweetsHeader: "भोजनामृत पारंपरिक मिठाइयाँ",
        sweetsSub: "शुद्ध देसी घी और मेवों से बनी पारंपरिक भारतीय मिठाइयाँ। (शुगर-फ्री विकल्प उपलब्ध)",
        orderSweets: "मिठाइयाँ देखें",
        viewDetails: "विवरण देखें",
        // Checkout & Payment
        scanToPay: "भुगतान करें (Pay Now)", orPayViaApp: "या ऐप से भुगतान करें",
        paymentVerification: "भुगतान सत्यापन", txnId: "UTR / ट्रांजैक्शन ID",
        txnPlaceholder: "जैसे 4352xxxxxxxx", txnRequired: "* ऑटो-वेरिफिकेशन के लिए आवश्यक",
        paytm: "Paytm", phonepe: "PhonePe", gpay: "GPay",
        confirmOrder: "ऑर्डर कन्फर्म करें",
        orderPreview: "ऑर्डर विवरण", subtotal: "उप-योग", deliveryCharges: "डिलीवरी शुल्क",
        bulkSavings: "बचत",
        mobileNo: "मोबाइल नंबर", upiId: "UPI आईडी",
        sendScreenshot: "या स्क्रीनशॉट भेजें",
        screenshotNote: "* अगर UTR उपलब्ध नहीं है तो व्हाट्सएप पर स्क्रीनशॉट भेजें",
        // Cart & Forms
        completeDetails: "अपना विवरण नीचे भरें",
        cityPlaceholder: "शहर / नगर", pincodePlaceholder: "पिन कोड",
        orderSummary: "ऑर्डर का सारांश",
        cartEmpty: "आपकी कार्ट खाली है", startShopping: "खरीदारी शुरू करें",
        tipBulk: "सुझाव: पहले ऑर्डर पर 5% की छूट पाएं!",
        coupon: "कूपन",
        // New Instructions
        paymentInstructionHeader: "भुगतान निर्देश (Payment Instructions)",
        paymentInstructionBody: "कृपया मोबाइल नंबर 7754865997 पर भुगतान करें। भुगतान करने से पहले नाम 'Utkarsh' सत्यापित करें। नीचे दिए गए ऐप लिंक केवल ऐप खोलने के लिए हैं।",
        paymentCheckbox: "मैंने अपना भुगतान पूरा कर लिया है, और मैं भुगतान के प्रमाण के रूप में स्क्रीनशॉट साझा करूंगा।",
    },
    en: {
        home: "Home", shop: "Shop", cart: "Cart", checkout: "Checkout", back: "Back", add: "Add to Cart",
        orderNow: "Order Now", serving: "Now Pan-India Delivery is Available", delivery: "Delivery", total: "Total Amount",
        address: "Address", name: "Full Name", phone: "Phone Number", utr: "UTR / Transaction ID", search: "Search Pickles...", paymentMethod: "Payment Method",
        all: "All", mix: "Mixed", mango: "Mango", aawla: "Aawla", kathal: "Kathal", lemon: "Lemon", chilli: "Chilli", special: "Special Offers",
        login: "Login", signup: "Sign Up", account: "Account", logout: "Logout",
        reviews: "Customer Reviews", writeReview: "Write your review", submitReview: "Submit Review", noReviews: "No reviews yet.", verifiedBuyer: "Verified Buyer", rating: "Rating", comment: "Comment",
        trackOrder: "Order Tracking", adminPanel: "Admin Dashboard", manageOrders: "Manage Orders", updateStatus: "Update Status",
        suran: "Suran (Yam)", tomato: "Tomato", karela: "Karela", namkeen: "Namkeen",
        // Sweets Section
        sweets: "Bhojnamrit Sweets", sweetsHeader: "Bhojnamrit Heritage Sweets",
        sweetsSub: "Authentic Indian sweets handcrafted with pure desi ghee and hand-selected dry fruits. (Sugar-free options available)",
        orderSweets: "View Sweets",
        viewDetails: "View Details",
        // Checkout & Payment
        scanToPay: "Pay Now", orPayViaApp: "Or Pay via App",
        paymentVerification: "Payment Verification", txnId: "Transaction ID / UTR No.",
        txnPlaceholder: "e.g. 4352xxxxxxxx", txnRequired: "* Required for auto-verification",
        paytm: "Paytm", phonepe: "PhonePe", gpay: "GPay",
        confirmOrder: "Confirm & Place Order",
        orderPreview: "Order Preview", subtotal: "Subtotal", deliveryCharges: "Delivery Charges",
        bulkSavings: "Bulk Savings",
        mobileNo: "Mobile No.", upiId: "UPI ID",
        sendScreenshot: "Or Send Screenshot",
        screenshotNote: "* Share proof on WhatsApp if UTR is unavailable",
        // Cart & Forms
        completeDetails: "Complete your order details below",
        cityPlaceholder: "City / Town", pincodePlaceholder: "Pincode",
        orderSummary: "Order Summary",
        cartEmpty: "Your cart is empty", startShopping: "Start Shopping",
        tipBulk: "Tip: Get 5% OFF on your first order!",
        coupon: "Coupon",
        // New Instructions
        paymentInstructionHeader: "Payment Instructions",
        paymentInstructionBody: "Pay on Mobile No: 7754865997. Verify Name: 'Utkarsh' before paying. App links below are for quick launch only.",
        paymentCheckbox: "I have completed my payment, and I will share screenshot as proof of payment.",
    }
};
