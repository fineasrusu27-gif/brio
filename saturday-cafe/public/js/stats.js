import { get, list } from './store.js';
import { method, recipeName } from './shared.js';
const tally = (a, f) => { const m = {}; a.forEach(x => { const k = f(x); if (k) m[k] = (m[k] || 0) + 1; }); return Object.entries(m).sort((x, y) => y[1] - x[1]); };
const best = (a, key) => { const m = {}; a.filter(b => b.rating && b[key]).forEach(b => (m[b[key]] ||= []).push(b.rating)); return Object.entries(m).map(([id, v]) => ({ id, avg: v.reduce((x, y) => x + y, 0) / v.length, n: v.length })).sort((x, y) => y.avg - x.avg || y.n - x.n); };
export function stats(B) {
  const rated = B.filter(b => b.rating), avg = a => a.length ? a.reduce((x, b) => x + b.rating, 0) / a.length : null, T = list('tasting');
  return { total: B.length, avg: avg(rated), week: B.filter(b => b.at > Date.now() - 6048e5).length, methods: tally(B, b => method(b.method).name), origins: tally([...B.map(b => b.country || get('coffee', b.coffeeId)?.country), ...T.map(t => t.country)], x => x),
    coffees: best(B, 'coffeeId').filter(x => get('coffee', x.id)).slice(0, 5), recipes: best(B, 'recipeId').filter(x => get('recipe', x.id)).slice(0, 5), trend: rated.slice(0, 24).reverse().map(b => ({ at: b.at, v: b.rating, id: b.id })), tastings: T.length, tavg: avg(T.filter(t => t.rating)) };
}
