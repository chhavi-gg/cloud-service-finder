// Finds rows that match what someone typed. Every typed word has to match somewhere.
const COMMON = new Set('a an and for i in is it my of on or put the to want where with how do can'.split(' '));
const clean = (text) => text.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\s]/gu, ' ');
const stem = (word) => (word.length > 3 ? word.replace(/(ing|s)$/, '') : word);

export function find(services, query, group = 'All') {
  const wanted = clean(query).split(/\s+/).filter((word) => word && !COMMON.has(word)).map(stem);
  return services
    .filter((service) => group === 'All' || service.group === group)
    .map((service) => {
      const names = clean([...service.aws, ...service.azure, ...service.google].join(' ')).split(/\s+/);
      const about = clean(`${service.job} ${service.words} ${service.group}`).split(/\s+/);
      const points = wanted.map((word) =>
        names.some((w) => w === word) ? 3 : [...names, ...about].some((w) => w.startsWith(word)) ? 1 : 0);
      return { service, score: points.includes(0) ? -1 : points.reduce((a, b) => a + b, 0) };
    })
    .filter(({ score }) => score >= 0)
    .sort((a, b) => b.score - a.score)
    .map(({ service }) => service);
}
