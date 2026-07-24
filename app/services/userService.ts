export type GithubProfile = {
  username: string;
  name: string;
  bio: string | null;
  avatarUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  location: string | null;
  company: string | null;
  blog: string | null;
  createdAt: string;
  htmlUrl: string;
};

export const userService = {
  getByUsername: async (username: string): Promise<GithubProfile> => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';
    const response = await fetch(`${apiUrl}/user/${encodeURIComponent(username)}`);

    if (!response.ok) {
      throw new Error('No se pudo obtener el perfil del usuario');
    }

    return response.json();
  },
};
