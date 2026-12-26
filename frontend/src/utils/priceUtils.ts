/**
 * Professional Psychological Pricing Utility
 * 
 * DIRECTIVE:
 * 1. Actual selling price is NEVER modified (customer pays the exact original price).
 * 2. Crossed-out duplicate price (fake MRP) displayed next to selling price:
 *    - Pickles, Spices, Chutneys, Namkeens, Mathri & all regular products: natural realistic variance around +₹100 (e.g. 96, 102, 104, 98, 96, 100, etc.)
 *    - Sweets / Mithai:
 *        - Larger packs (500g, 1kg or price >= ₹350): natural realistic variance around +₹200 (e.g. 202, 198, 206, 197, etc.)
 *        - Smaller packs (250g or price < ₹350): natural realistic variance around +₹150 (e.g. 148, 152, 146, 154, etc.)
 * 3. 100% Deterministic: uses stable string hashing so prices never flicker on client re-renders and match exactly between SSR and client hydration.
 */

const REGULAR_DIFFS = [96, 102, 104, 98, 96, 100, 101, 97, 105, 99, 103, 95, 106, 94, 108, 102, 98];
const SWEETS_LARGE_DIFFS = [202, 198, 206, 197, 204, 201, 199, 205, 196, 208, 200, 203, 198, 202];
const SWEETS_SMALL_DIFFS = [148, 152, 146, 154, 149, 151, 150, 147, 153, 145, 155, 148, 152];

function getDeterministicOffset(seed: string, pool: number[]): number {
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
        hash = ((hash << 5) - hash) + seed.charCodeAt(i);
        hash |= 0;
    }
    const index = Math.abs(hash) % pool.length;
    return pool[index];
}

export function getStrikethroughPrice(
    price: number,
    category?: string,
    size?: string,
    seedOrId?: string
): number {
    if (!price || price <= 0) return 0;
    const cat = (category || '').toLowerCase();
    const isSweet = cat.includes('sweet') || cat.includes('mithai');
    const seed = seedOrId 
        ? `${seedOrId}_${size || ''}_${price}`
        : `${category || 'general'}_${size || 'default'}_${price}`;
    
    if (isSweet) {
        const sz = (size || '').toLowerCase();
        const isLargerSweet = sz.includes('1kg') || sz.includes('500g') || price >= 350;
        const pool = isLargerSweet ? SWEETS_LARGE_DIFFS : SWEETS_SMALL_DIFFS;
        const offset = getDeterministicOffset(seed, pool);
        return price + offset;
    }
    
    // Pickles, Spices, Chutneys, Namkeens, Desi Ghee & others:
    const offset = getDeterministicOffset(seed, REGULAR_DIFFS);
    return price + offset;
}

export function getDiscountPercentage(sellingPrice: number, crossedPrice: number): number {
    if (!sellingPrice || !crossedPrice || crossedPrice <= sellingPrice) return 0;
    return Math.round(((crossedPrice - sellingPrice) / crossedPrice) * 100);
}
