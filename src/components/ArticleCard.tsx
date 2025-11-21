import React from 'react';
import { ExternalLink, Calendar, Users } from 'lucide-react';
import type { Article } from '../services/mockApi';

interface ArticleCardProps {
    article: Article;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
    return (
        <div className="glass-panel article-card" style={{
            padding: '1.5rem',
            textAlign: 'left',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '4px',
                background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))',
                opacity: 0.8
            }} />

            <h3 style={{
                marginTop: '0.5rem',
                marginBottom: '0.5rem',
                fontSize: '1.4rem',
                color: 'var(--color-primary)'
            }}>
                {article.title}
            </h3>

            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Users size={16} /> {article.authors.join(', ')}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Calendar size={16} /> {article.year}
                </span>
            </div>

            <p style={{ lineHeight: '1.6', marginBottom: '1.5rem', color: 'var(--color-text)' }}>
                {article.abstract}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {article.tags.map(tag => (
                        <span key={tag} style={{
                            fontSize: '0.8rem',
                            padding: '0.2rem 0.6rem',
                            borderRadius: '12px',
                            background: 'rgba(255, 255, 255, 0.1)',
                            color: 'var(--color-secondary)',
                            border: '1px solid rgba(188, 19, 254, 0.3)'
                        }}>
                            #{tag}
                        </span>
                    ))}
                </div>

                <a href={article.url} target="_blank" rel="noopener noreferrer" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--color-primary)',
                    textDecoration: 'none',
                    fontWeight: 'bold'
                }}>
                    Read <ExternalLink size={16} />
                </a>
            </div>
        </div>
    );
};
