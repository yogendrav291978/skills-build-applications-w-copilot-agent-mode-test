import { useEffect, useState } from 'react';
import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type Activity = { type: string; minutes: number; points: number };

export default function Activities() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    getJson<{ activities: Activity[] }>('/api/activities')
      .then((data) => { setActivities(data.activities); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, []);

  return <CapabilityCard title="Activities" description="Track student activity minutes and points.">
    {status === 'loading' && <p role="status">Loading activities...</p>}
    {status === 'error' && <p role="alert">Unable to load activities.</p>}
    {status === 'ready' && activities.length === 0 && <p>No activities found.</p>}
    {status === 'ready' && activities.length > 0 && <ul className="list-group">
      {activities.map((activity, index) => <li className="list-group-item" key={`${activity.type}-${index}`}>
        {activity.type} - {activity.minutes} minutes ({activity.points} points)
      </li>)}
    </ul>}
  </CapabilityCard>;
}
