const query = `query ($username: String!) {
  matchedUser(username: $username) {
    submitStatsGlobal { acSubmissionNum { difficulty count } }
  }
}`;

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': 'JerrinPortfolio/1.0' },
      body: JSON.stringify({ query, variables: { username: 'antojerrin' } }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error('LeetCode request failed');
    const data = await response.json();
    const entries = data.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum;
    if (!Array.isArray(entries)) throw new Error('LeetCode data unavailable');
    const counts = Object.fromEntries(entries.map(({ difficulty, count }) => [difficulty, count]));
    if (!['All', 'Easy', 'Medium', 'Hard'].every(key => Number.isSafeInteger(counts[key]) && counts[key] >= 0)) {
      throw new Error('Invalid LeetCode data');
    }
    res.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=3600');
    return res.status(200).json({ total: counts.All, easy: counts.Easy, medium: counts.Medium, hard: counts.Hard });
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({ error: 'LeetCode statistics are temporarily unavailable' });
  }
};
