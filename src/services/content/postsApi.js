import apiClient, { toAbsoluteUrl } from '../api/client';

const mapPost = data => ({
  postId: data.postId,
  topic: data.prompt,
  postText: data.postText,
  hashtags: data.hashtags || [],
  imageUrl: toAbsoluteUrl(data.imageUrl),
  sources: data.sources || [],
  status: data.status,
  errorMessage: data.errorMessage || null,
  sourcesCount: (data.sources || []).length,
  updatedAt: data.updatedAt,
});

// Research + drafting + image generation can take well over the app's
// default 15s request timeout, so this call gets a longer one of its own.
export const generatePost = async prompt => {
  const response = await apiClient.post(
    '/content/posts/generate',
    { prompt },
    { timeout: 360000 },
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
