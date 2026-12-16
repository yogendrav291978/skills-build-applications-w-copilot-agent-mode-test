import { useEffect, useState } from 'react';
import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type Team = { name: string; mascot?: string; members?: string[] };

export default function Teams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    getJson<{ teams: Team[] }>('/api/teams')
      .then((data) => { setTeams(data.teams); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, []);

  return <CapabilityCard title="Teams" description="Manage teams and members.">
    {status === 'loading' && <p role="status">Loading teams...</p>}
    {status === 'error' && <p role="alert">Unable to load teams.</p>}
    {status === 'ready' && teams.length === 0 && <p>No teams found.</p>}
    {status === 'ready' && teams.length > 0 && <ul className="list-group">
      {teams.map((team, index) => <li className="list-group-item" key={`${team.name}-${index}`}>
        {team.name}{team.mascot ? ` - ${team.mascot}` : ''}{team.members?.length ? ` (${team.members.length} members)` : ''}
      </li>)}
    </ul>}
  </CapabilityCard>;
}
