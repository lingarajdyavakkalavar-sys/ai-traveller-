import axios from 'axios';

const WIKIPEDIA_API = 'https://en.wikipedia.org/api/rest_v1';

export const searchPlaces = async (query: string) => {
  try {
    const response = await axios.get(
      `${WIKIPEDIA_API}/page/search/title`,
      {
        params: { q: query, limit: 10 },
      }
    );
    return response.data.pages || [];
  } catch (error) {
    console.error('Wikipedia search error:', error);
    return [];
  }
};

export const getPlaceSummary = async (title: string) => {
  try {
    const response = await axios.get(
      `${WIKIPEDIA_API}/page/summary/${encodeURIComponent(title)}`
    );
    return response.data;
  } catch (error) {
    console.error('Wikipedia summary error:', error);
    return null;
  }
};

export const getPlaceImages = async (title: string) => {
  try {
    const response = await axios.get(
      `${WIKIPEDIA_API}/page/media-list/${encodeURIComponent(title)}`,
      {
        params: { limit: 10 },
      }
    );
    return response.data.items || [];
  } catch (error) {
    console.error('Wikipedia images error:', error);
    return [];
  }
};

export const getPlaceDetails = async (title: string) => {
  try {
    const [summary, images] = await Promise.all([
      getPlaceSummary(title),
      getPlaceImages(title),
    ]);
    return { summary, images };
  } catch (error) {
    console.error('Wikipedia details error:', error);
    return null;
  }
};
