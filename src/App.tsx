import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { ArticleCard } from './components/ArticleCard';
import { searchArticles } from './services/mockApi';
import type { Article } from './services/mockApi';
import { Atom, Sparkles, BookOpen } from 'lucide-react';

function App() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [currentQuery, setCurrentQuery] = useState('');

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;
    setLoading(true);
    setHasSearched(true);
    setCurrentQuery(query);
    try {
      const results = await searchArticles(query);
      setArticles(results);
    } catch (error) {
      console.error("Search failed", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTagClick = (tag: string) => {
    handleSearch(tag);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

      {/* Header Section */}
      <header style={{ marginTop: '4rem', marginBottom: '3rem', textAlign: 'center', position: 'relative', zIndex: 10 }}>
        <div style={{
          display: 'inline-flex',
          padding: '1.5rem',
          borderRadius: '50%',
          background: 'rgba(0, 243, 255, 0.05)',
          marginBottom: '1.5rem',
          boxShadow: '0 0 30px rgba(0, 243, 255, 0.15)',
          border: '1px solid rgba(0, 243, 255, 0.2)'
        }}>
          <Atom size={56} color="var(--color-primary)" />
        </div>
        <h1 className="text-glow" style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>
          SciSearch<span style={{ color: 'var(--color-primary)' }}>.io</span>
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.3rem', maxWidth: '600px', margin: '0 auto' }}>
          Access the world's most advanced scientific knowledge base.
        </p>
      </header>

      {/* Search Section */}
      <div style={{ width: '100%', maxWidth: '700px', marginBottom: '2rem', zIndex: 10 }}>
        <SearchBar onSearch={handleSearch} />

        {/* Suggested Topics */}
        {!hasSearched && (
          <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Try searching:</span>
            {['Quantum', 'Neural Networks', 'Bioethics', 'Energy'].map(topic => (
              <button
                key={topic}
                onClick={() => handleSearch(topic)}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '20px',
                  padding: '0.3rem 0.8rem',
                  fontSize: '0.85rem',
                  color: 'var(--color-primary)',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {topic}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results Section */}
      <main style={{ width: '100%', maxWidth: '1200px', padding: '0 2rem 4rem 2rem', zIndex: 10 }}>
        {loading ? (
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <div className="loader" style={{
              width: '50px',
              height: '50px',
              border: '3px solid rgba(255,255,255,0.1)',
              borderTop: '3px solid var(--color-primary)',
              borderRadius: '50%',
              margin: '0 auto',
              animation: 'spin 1s linear infinite'
            }} />
            <p style={{ marginTop: '1.5rem', color: 'var(--color-primary)', letterSpacing: '1px' }}>
              SCANNING DATABASE...
            </p>
            <style>{`
              @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
            `}</style>
          </div>
        ) : (
          <>
            {hasSearched && (
              <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-muted)' }}>
                <Sparkles size={18} color="var(--color-secondary)" />
                <span>
                  Found {articles.length} result{articles.length !== 1 ? 's' : ''} for
                  <span style={{ color: 'var(--color-text)', fontWeight: 'bold', marginLeft: '0.4rem' }}>"{currentQuery}"</span>
                </span>
              </div>
            )}

            {hasSearched && articles.length === 0 ? (
              <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', maxWidth: '500px', margin: '2rem auto' }}>
                <BookOpen size={48} color="var(--color-text-muted)" style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <h3 style={{ color: 'var(--color-text)', marginBottom: '0.5rem' }}>No results found</h3>
                <p style={{ color: 'var(--color-text-muted)' }}>
                  We couldn't find any articles matching your search. Try adjusting your keywords or checking for typos.
                </p>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                gap: '2rem'
              }}>
                {articles.map(article => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {/* Background Elements for "Futuristic" feel */}
      <div style={{
        position: 'fixed',
        top: '20%',
        left: '10%',
        width: '300px',
        height: '300px',
        background: 'var(--color-primary)',
        filter: 'blur(150px)',
        opacity: 0.1,
        zIndex: 0,
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'fixed',
        bottom: '10%',
        right: '10%',
        width: '400px',
        height: '400px',
        background: 'var(--color-secondary)',
        filter: 'blur(180px)',
        opacity: 0.1,
        zIndex: 0,
        pointerEvents: 'none'
      }} />

    </div>
  );
}

export default App;
