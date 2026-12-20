import apiClient from '../api/client';

// The backend returns image URLs as a path (e.g. "/media/posts/xyz.jpg") since
// its own externally-reachable host/port varies (emulator alias, LAN IP, adb
// reverse tunnel). Join it with the API's own origin, derived from the
// configured API base URL by stripping the "/api/v1" suffix.
const API_ORIGIN = apiClient.defaults.baseURL.replace(/\/api\/v1\/?$/, '');

const toAbsoluteImageUrl = path => {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_ORIGIN}${path}`;
};

const mapPost = data => ({
  postId: data.postId,
  topic: data.prompt,
  postText: data.postText,
  hashtags: data.hashtags || [],
  imageUrl: toAbsoluteImageUrl(data.imageUrl),
  sources: data.sources || [],
  status: data.status,
  errorMessage: data.errorMessage || null,
  version: 1,
  sourcesCount: (data.sources || []).length,
  updatedAt: data.updatedAt,
});

// Research + drafting + image generation can take well over the app's
// default 15s request timeout, so this call gets a longer one of its own.
export const generatePost = async prompt => {
  const response = await apiClient.post(
    '/content/posts/generate',
    { prompt },
    { timeout: 120000 },
  );
  return mapPost(response.data);
};

export const listPosts = async () => {
  const response = await apiClient.get('/content/posts');
  return response.data.map(mapPost);
};

export const updatePostStatus = async (postId, status) => {
  const response = await apiClient.patch(`/content/posts/${postId}/status`, {
    status,
  });
  return mapPost(response.data);
};
