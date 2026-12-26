export interface LocalizedString {
    en: string;
    hi: string;
    mr?: string;
    bn?: string;
    te?: string;
    ta?: string;
    gu?: string;
}

export interface Product {
    id: string;
    category: string;
    name: LocalizedString;
    description: LocalizedString;
    tagline: LocalizedString;
    mainImage: string;
    galleryImages: string[];
    ingredients: string[];
    isFeatured: boolean;
    isActive: boolean;
    variants: Variant[];
    reviews?: Review[];
    isSpecialOffer?: boolean;
    isNew?: boolean;
    offerLabel?: {
        hi: string;
        en: string;
    };
    seoTitle?: string;
    seoDescription?: string;
    longDescription?: {
        hi?: string;
        en?: string;
    };
    /** Lowest variant price — used in schema markup and metadata */
    price?: number;
    /** Whether premium packaging (+₹80) is available for this product */
    allowPremiumPackaging?: boolean;
}

export interface Variant {
    id: string;
    size: string;
    mrp: number;
    price?: number;
    originalPrice?: number;
    stock: number;
}

export type ProductVariant = Variant;

export interface CartItem {
    productId: string;
    variantId: string;
    quantity: number;
    productName: string;
    size: string;
    price: number;
    image: string;
    mrp?: number;
    /** Whether the customer chose premium gift packaging for this item */
    isPremiumPackaging?: boolean;
    /** Packaging fee for this item (e.g. ₹80 * quantity) */
    packagingFee?: number;
}

export type OrderStatus = 'Pending' | 'Paid' | 'Pending_Verification' | 'Processing' | 'Shipped' | 'In_Transit' | 'Delivered' | 'Cancelled' | 'Rejected' | 'Pending_Payment' | 'Payment_Received' | 'COD_Confirmed' | 'Packed' | 'Refused' | 'Abandoned' | 'Failed';

export interface TrackingEvent {
    status: string;
    location: string;
    timestamp: string;
    instructions?: string;
}

export interface Order {
    id: string;
    displayId?: string;
    date: string;
    status: OrderStatus;
    items: CartItem[];
    totalAmount: number;
    subtotal?: number;
    itemsSubtotal?: number;
    finalTotal?: number;
    deliveryFee?: number;
    discountAmount?: number;
    /** Total premium gift packaging fee (+₹80 per sweet product/item) */
    packagingFee?: number;
    customerDetails: Address;
    paymentDetails?: { method?: string; [key: string]: any };
    paymentMethod: string;
    paymentStatus: string;
    utrNumber: string;
    razorpayOrderId?: string | null;
    razorpayPaymentId?: string | null;
    marketingConsent?: {
        whatsapp: boolean;
        email: boolean;
        sms: boolean;
    };
    awb_code?: string | null;
    awbNumber?: string | null;
    shipping_provider?: 'delhivery' | null;
    delhivery_waybill?: string | null;
    delhivery_status?: string | null;
    delhivery_last_sync?: string | null;
    delhivery_last_error?: string | null;
    firebaseId?: string;
    /** Delhivery webhook tracking history */
    trackingEvents?: Record<string, TrackingEvent>;
    /** Set to true once a 'Shipped' email has been sent to avoid duplicates */
    shippedEmailSent?: boolean;
    shippedEmailSentAt?: string;
    notified_shipped?: boolean;
    lastShippedEmailSentAt?: string;
    /** Set to true once a 'Delivered' email has been sent to avoid duplicates */
    deliveredEmailSent?: boolean;
    deliveredNotified?: boolean;
    /** Timestamp when order was delivered */
    deliveredAt?: string;
    /** Post-delivery 2-3 day feedback & rating email status */
    feedbackEmailSent?: boolean;
    feedbackEmailSentAt?: string;
    /** Automated WhatsApp order confirmation alert status */
    whatsappConfirmationSent?: boolean;
    whatsappSentAt?: string;
    /** Automated WhatsApp dispatch & delivery alert statuses */
    dispatchedWhatsAppSent?: boolean;
    dispatchedWhatsAppSentAt?: string;
    deliveredWhatsAppSent?: boolean;
    deliveredWhatsAppSentAt?: string;
    paymentFailedWhatsAppSent?: boolean;
    paymentFailedWhatsAppSentAt?: string;
    /** Automated recovery email status for failed/dropped orders */
    recoveryEmailSent?: boolean;
    recoveryEmailSentAt?: string;
    /** Updated timestamp from Delhivery sync */
    updatedAt?: string;
    trackingStatus?: string;
    trackingOnly?: boolean;
    customNote?: string;
    delhivery_edd?: string | null;
    /** Live synced order history timeline */
    liveTimeline?: Array<{
        step: string;
        title: string;
        titleHi?: string;
        description: string;
        timestamp: string;
        location?: string;
        completed: boolean;
        active?: boolean;
    }>;
}

export interface Address {
    fullName: string;
    name?: string;
    phone: string;
    email?: string;
    street?: string;
    address?: string;
    addressLine1?: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
}

export interface UserAddress {
    id: string; // Unique ID for selecting an address
    name: string; // e.g. "Home", "Work"
    house: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    isDefault?: boolean;
}




export interface User {
    id: string;
    name: string;
    role: 'ADMIN' | 'USER';
    phone?: string;
    email?: string;
    gender?: 'male' | 'female' | 'other' | '';
    savedAddresses?: UserAddress[];
    orderCount?: number;
    marketingConsent?: {
        whatsapp: boolean;
        email: boolean;
        sms: boolean;
    };
}


export interface Review {
    id: string;
    userId: string;
    userName: string;
    userPhone?: string;
    userEmail?: string;
    rating: number;
    comment?: string;
    date: string;
    photos?: string[];
    isVerifiedBuyer: boolean;
    productId: string;
    productName?: string;
    orderId?: string;
    isSystemSeed?: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export interface Store {
    id: string;
    name: string;
    address: string;
    city?: string;
    phone?: string;
    type?: string;
    lat: number;
    lng: number;
    isActive: boolean;
    googleMapsUrl?: string;
}

export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    titleHi?: string;
    excerpt: string;
    excerptHi?: string;
    content: string; // HTML or Markdown
    contentHi?: string;
    author: string;
    featuredImage: string;
    publishedDate: string;
    isPublished: boolean;
    seoTitle: string;
    seoDescription: string;
    tags: string[];
    aliases?: string[];
    createdAt?: string;
    updatedAt?: string;
}
