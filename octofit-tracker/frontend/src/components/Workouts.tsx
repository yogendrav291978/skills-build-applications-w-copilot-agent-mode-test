import { useEffect, useState } from 'react';
import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type Suggestion = { title: string; focus?: string; reason: string };

export default function Workouts() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    getJson<{ suggestions: Suggestion[] }>('/api/workouts/suggestions/mona%40example.com')
      .then((data) => { setSuggestions(data.suggestions); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, []);

  return <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns.">
    {status === 'loading' && <p role="status">Loading workout suggestions...</p>}
    {status === 'error' && <p role="alert">Unable to load workout suggestions.</p>}
    {status === 'ready' && suggestions.length === 0 && <p>No workout suggestions found.</p>}
    {status === 'ready' && suggestions.length > 0 && <ul className="list-group">
      {suggestions.map((suggestion, index) => <li className="list-group-item" key={`${suggestion.title}-${index}`}>
        <strong>{suggestion.title}</strong>{suggestion.reason ? ` - ${suggestion.reason}` : ''}
      </li>)}
    </ul>}
  </CapabilityCard>;
}
