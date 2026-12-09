import { useState, useEffect, useMemo } from 'react';

// In-memory cache object to avoid redundant network requests across renders
const apiCache = {};

function NewsAggregator() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSource, setSelectedSource] = useState('all');

  useEffect(() => {
    const fetchAllNews = async () => {
      // 1. Caching check: return cached data if available
      const cacheKey = 'aggregated_news';
      if (apiCache[cacheKey]) {
        setArticles(apiCache[cacheKey]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // 2. Fetch from multiple APIs simultaneously using Promise.allSettled for graceful failure
        const [hnRes, devRes] = await Promise.allSettled([
          fetch('https://hacker-news.firebaseio.com/v0/topstories.json'),
          fetch('https://dev.to/api/articles?per_page=15'),
        ]);

        let rawHnArticles = [];
        let rawDevArticles = [];

        // Handle Dev.to Response
        if (devRes.status === 'fulfilled' && devRes.value.ok) {
          rawDevArticles = await devRes.value.json();
        }

        // Handle HackerNews Response (Fetch top 10 item details)
        if (hnRes.status === 'fulfilled' && hnRes.value.ok) {
          const hnIds = await hnRes.value.json();
          const top10Ids = hnIds.slice(0, 10);
          
          const storyPromises = top10Ids.map((id) =>
            fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).then((res) =>
              res.ok ? res.json() : null
            )
          );
          rawHnArticles = (await Promise.all(storyPromises)).filter(Boolean);
        }

        // 3. Normalize different response formats into a standard structure
        const normalizedHn = rawHnArticles.map((item) => ({
          id: `hn-${item.id}`,
          title: item.title,
          url: item.url || `https://news.ycombinator.com/item?id=${item.id}`,
          source: 'HackerNews',
          author: item.by,
        }));

        const normalizedDev = rawDevArticles.map((item) => ({
          id: `dev-${item.id}`,
          title: item.title,
          url: item.url,
          source: 'Dev.to',
          author: item.user?.name || 'Unknown',
        }));

        const combined = [...normalizedHn, ...normalizedDev];

        if (combined.length === 0) {
          throw new Error('Failed to load news from all sources.');
        }

        // Save to cache & state
        apiCache[cacheKey] = combined;
        setArticles(combined);
      } catch (err) {
        // Handle rate limits or general failures gracefully
        setError(err.message || 'An error occurred while fetching news.');
      } finally {
        setLoading(false);
      }
    };

    fetchAllNews();
  }, []);

  // 4. Client-side Search and Filtering (optimized with useMemo)
  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch = article.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesSource =
        selectedSource === 'all' || article.source === selectedSource;
      return matchesSearch && matchesSource;
    });
  }, [articles, searchTerm, selectedSource]);

  return (
    <div style={{ maxWidth: '700px', margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h2>📰 News Aggregator</h2>

      {/* Controls: Search and Filter */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <input
          type="text"
          placeholder="Search articles..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ flex: 1, padding: '8px', fontSize: '1rem' }}
        />

        <select
          value={selectedSource}
          onChange={(e) => setSelectedSource(e.target.value)}
          style={{ padding: '8px', fontSize: '1rem' }}
        >
          <option value="all">All Sources</option>
          <option value="HackerNews">HackerNews</option>
          <option value="Dev.to">Dev.to</option>
        </select>
      </div>

      {/* States */}
      {loading && <p>Loading articles from multiple sources...</p>}
      {error && <p style={{ color: 'red' }}>⚠️ {error}</p>}

      {/* Article List */}
      {!loading && !error && (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {filteredArticles.length === 0 ? (
            <p>No articles match your query.</p>
          ) : (
            filteredArticles.map((article) => (
              <li
                key={article.id}
                style={{
                  padding: '1rem',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  marginBottom: '0.75rem',
                }}
              >
                <a
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontSize: '1.1rem', fontWeight: 'bold', textDecoration: 'none' }}
                >
                  {article.title}
                </a>
                <div style={{ fontSize: '0.85rem', color: '#666', marginTop: '0.5rem' }}>
                  <span>Source: <strong>{article.source}</strong></span> | {' '}
                  <span>By: {article.author}</span>
                </div>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}

export default NewsAggregator;