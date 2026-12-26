import { apiClient } from '../api/client';
import type { BlogPost, Order, Product, Review, Store } from '../types';

const unwrapList = <T,>(data: any): T[] => {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  return [];
};

export const ProductService = {
  list: async (category?: string, upcoming = false): Promise<Product[]> => {
    const params: Record<string, string> = { upcoming: upcoming ? 'true' : 'false' };
    if (category && category !== 'All') params.category = category;
    const { data } = await apiClient.get('/products/', { params });
    return unwrapList<Product>(data);
  },
  getById: async (id: string): Promise<Product> => {
    const { data } = await apiClient.get<Product>(`/products/${id}/`);
    return data;
  },
};

export const ReviewService = {
  listByProduct: async (productId: string): Promise<Review[]> => {
    const { data } = await apiClient.get('/reviews/', { params: { productId } });
    return unwrapList<Review>(data);
  },
  create: async (payload: Partial<Review>): Promise<Review> => {
    const { data } = await apiClient.post<Review>('/reviews/', payload);
    return data;
  },
};

export const StoreService = {
  list: async (): Promise<Store[]> => {
    const { data } = await apiClient.get('/stores/');
    return unwrapList<Store>(data);
  },
};

export const BlogService = {
  list: async (category?: string, q?: string): Promise<BlogPost[]> => {
    const params: Record<string, string> = {};
    if (category && category !== 'All') params.category = category;
    if (q) params.q = q;
    const { data } = await apiClient.get('/blogs/', { params });
    return unwrapList<BlogPost>(data);
  },
  getBySlug: async (slug: string): Promise<BlogPost> => {
    const { data } = await apiClient.get<BlogPost>(`/blogs/${slug}/`);
    return data;
  },
};

export const OrderService = {
  createOrder: async (payload: Partial<Order>): Promise<Order> => {
    const { data } = await apiClient.post<Order>('/orders/', payload);
    return data;
  },
  listAdminOrders: async (): Promise<Order[]> => {
    const { data } = await apiClient.get('/orders/');
    return unwrapList<Order>(data);
  },
  getCustomerOrders: async (phone?: string, email?: string): Promise<Order[]> => {
    const { data } = await apiClient.get('/customer-orders/', { params: { phone, email } });
    return data.orders || [];
  },
  trackOrder: async (orderId: string): Promise<Order> => {
    const { data } = await apiClient.get<Order>('/orders/track/', { params: { orderId } });
    return data;
  },
  updateStatus: async (id: string, status: string): Promise<Order> => {
    const { data } = await apiClient.patch<Order>(`/orders/${id}/`, { status });
    return data;
  },
  createRazorpayOrder: async (amount: number, receipt?: string) => {
    const { data } = await apiClient.post('/create-order/', { amount, receipt });
    return data;
  },
  verifyRazorpayPayment: async (payload: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
    orderId: string;
  }) => {
    const { data } = await apiClient.post('/verify-payment/', payload);
    return data;
  },
  validateCoupon: async (code: string, subtotal: number) => {
    const { data } = await apiClient.post('/coupons/validate/', { code, subtotal });
    return data;
  },
};

export const DelhiveryService = {
  checkServiceability: async (pincode: string) => {
    const { data } = await apiClient.get('/delhivery/serviceability/', { params: { pincode } });
    return data;
  },
  calculateRate: async (pincode: string, weightGrams = 500, isCod = false) => {
    const { data } = await apiClient.get('/delhivery/rate/', {
      params: { pincode, weight: weightGrams, cod: isCod ? 'true' : 'false' },
    });
    return data;
  },
  createShipment: async (orderId: string) => {
    const { data } = await apiClient.post('/delhivery/order/', { orderId });
    return data;
  },
};

export const NotificationService = {
  subscribeNewsletter: async (email: string, name?: string) => {
    const { data } = await apiClient.post('/newsletter/', { email, name });
    return data;
  },
  askAI: async (message: string): Promise<string> => {
    const { data } = await apiClient.post<{ reply: string }>('/ai/chat/', { message });
    return data.reply;
  },
};
