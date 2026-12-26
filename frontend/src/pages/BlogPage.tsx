import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { BookOpen, Search, ArrowLeft } from 'lucide-react';
import { BlogService, ProductService } from '../services/apiServices';
import type { BlogPost, Product } from '../types';
import { ProductCard } from '../components/ProductCard';

export const BlogListPage: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    BlogService.list(category === 'All' ? undefined : category, search || undefined).then(setBlogs);
  }, [category, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-orange-950 flex items-center gap-2">
            <BookOpen size={26} /> Culinary Heritage &amp; Guides
          </h1>
          <p className="text-xs text-stone-500 mt-1">Stories, Ayurvedic benefits &amp; traditional recipes</p>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="pl-8 pr-3 py-2 rounded-xl border border-amber-200 text-xs bg-white"
            />
          </div>
          {['All', 'Pickles', 'Sweets'].map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                category === c ? 'bg-orange-900 text-white border-orange-900' : 'bg-white text-stone-700 border-amber-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.slice(0, 24).map((post) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            className="bg-white rounded-2xl border border-amber-100 overflow-hidden hover:shadow-md transition-all flex flex-col"
          >
            <img src={post.featuredImage || '/images/logo.png'} alt={post.title} className="h-44 w-full object-cover bg-amber-50" loading="lazy" />
            <div className="p-4 flex-1 flex flex-col">
              <h2 className="font-bold text-base text-orange-950 line-clamp-2">{post.title}</h2>
              <p className="text-xs text-stone-600 mt-2 line-clamp-3 flex-1">{post.excerpt}</p>
              <span className="mt-3 text-[11px] font-bold text-amber-700">Read Article →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export const BlogDetailPage: React.FC<{ lang: 'en' | 'hi' }> = ({ lang }) => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<(BlogPost & { category?: string }) | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!slug) return;
    BlogService.getBySlug(slug).then((b: any) => {
      setPost(b);
      // Enforce Category Integrity: Sweets blogs only show Sweets; Pickles blogs only show Pickles
      const prodCat = b.category === 'Sweets' ? 'Sweets' : 'Pickles';
      ProductService.list(prodCat, false).then((prods) => setRelatedProducts(prods.slice(0, 4)));
    });
  }, [slug]);

  if (!post) {
    return <div className="max-w-4xl mx-auto px-4 py-16 text-center text-sm text-stone-500">Loading article...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/blog" className="inline-flex items-center gap-1 text-xs font-bold text-orange-900 hover:underline mb-6">
        <ArrowLeft size={14} /> Back to Blog
      </Link>
      <h1 className="text-3xl font-black text-orange-950 leading-tight">
        {lang === 'hi' && post.titleHi ? post.titleHi : post.title}
      </h1>
      <div className="text-xs text-stone-500 mt-2 mb-6">
        By {post.author} {post.publishedDate ? `• ${post.publishedDate}` : ''}
      </div>
      {post.featuredImage && (
        <img src={post.featuredImage} alt={post.title} className="w-full max-h-96 object-cover rounded-2xl mb-8" />
      )}
      <article className="prose prose-stone max-w-none text-sm leading-relaxed">
        <ReactMarkdown>{lang === 'hi' && post.contentHi ? post.contentHi : post.content}</ReactMarkdown>
      </article>

      {relatedProducts.length > 0 && (
        <div className="mt-12 pt-8 border-t border-amber-100">
          <h2 className="text-xl font-black text-orange-950 mb-4">
            Recommended {post.category === 'Sweets' ? 'Pure Desi Ghee Sweets' : 'Homemade Pickles'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} lang={lang} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
