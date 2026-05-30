// NBA API Service
// This service can be configured with different NBA API providers
// Currently set up for balldontlie.io (free tier available)

const API_BASE_URL = process.env.NEXT_PUBLIC_NBA_API_URL || 'https://api.balldontlie.io/v1';
const API_KEY = process.env.NEXT_PUBLIC_NBA_API_KEY || '';

interface ApiResponse<T> {
  data: T;
  meta?: {
    total_pages: number;
    current_page: number;
    next_page: number;
    per_page: number;
    total_count: number;
  };
}

// Games
export async function getGames(date?: string) {
  try {
    const url = date 
      ? `${API_BASE_URL}/games?dates[]=${date}&per_page=100`
      : `${API_BASE_URL}/games?per_page=100`;
    
    const headers: HeadersInit = {};
    if (API_KEY) {
      headers['Authorization'] = API_KEY;
    }

    const response = await fetch(url, { headers });
    if (!response.ok) throw new Error('Failed to fetch games');
    
    const data: ApiResponse<any[]> = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching games:', error);
    return [];
  }
}

// Teams
export async function getTeams() {
  try {
    const headers: HeadersInit = {};
    if (API_KEY) {
      headers['Authorization'] = API_KEY;
    }

    const response = await fetch(`${API_BASE_URL}/teams?per_page=100`, { headers });
    if (!response.ok) throw new Error('Failed to fetch teams');
    
    const data: ApiResponse<any[]> = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching teams:', error);
    return [];
  }
}

// Players
export async function getPlayers() {
  try {
    const headers: HeadersInit = {};
    if (API_KEY) {
      headers['Authorization'] = API_KEY;
    }

    const response = await fetch(`${API_BASE_URL}/players?per_page=100`, { headers });
    if (!response.ok) throw new Error('Failed to fetch players');
    
    const data: ApiResponse<any[]> = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching players:', error);
    return [];
  }
}

// Player Stats
export async function getPlayerStats(playerId: number, season: number = 2023) {
  try {
    const headers: HeadersInit = {};
    if (API_KEY) {
      headers['Authorization'] = API_KEY;
    }

    const response = await fetch(
      `${API_BASE_URL}/stats?season=${season}&player_ids[]=${playerId}`,
      { headers }
    );
    if (!response.ok) throw new Error('Failed to fetch player stats');
    
    const data: ApiResponse<any[]> = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching player stats:', error);
    return [];
  }
}

// Standings
export async function getStandings(season: number = 2023) {
  try {
    const headers: HeadersInit = {};
    if (API_KEY) {
      headers['Authorization'] = API_KEY;
    }

    const response = await fetch(`${API_BASE_URL}/standings?season=${season}`, { headers });
    if (!response.ok) throw new Error('Failed to fetch standings');
    
    const data: ApiResponse<any[]> = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching standings:', error);
    return [];
  }
}
