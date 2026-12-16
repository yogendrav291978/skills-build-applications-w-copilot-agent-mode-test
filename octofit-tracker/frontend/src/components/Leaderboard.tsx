import { useEffect, useState } from 'react';
import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type Entry = { teamName: string; totalPoints: number; rank: number };

export default function Leaderboard() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    getJson<{ leaderboard: Entry[] }>('/api/leaderboard')
      .then((data) => { setEntries(data.leaderboard); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, []);

  return <CapabilityCard title="Leaderboard" description="Compare team point totals.">
    {status === 'loading' && <p role="status">Loading leaderboard...</p>}
    {status === 'error' && <p role="alert">Unable to load leaderboard.</p>}
    {status === 'ready' && entries.length === 0 && <p>No rankings or scores found.</p>}
    {status === 'ready' && entries.length > 0 && <ol className="list-group list-group-numbered">
      {entries.map((entry) => <li className="list-group-item" key={`${entry.teamName}-${entry.rank}`}>
        {entry.teamName}: {entry.totalPoints} points
      </li>)}
    </ol>}
  </CapabilityCard>;
}
