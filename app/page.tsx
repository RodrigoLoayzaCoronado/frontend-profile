'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { type GithubProfile, userService } from './services/userService';

const MY_GITHUB_USERNAME = 'RodrigoLoayzaCoronado';

export default function Home() {
  const [username, setUsername] = useState('');
  const [profile, setProfile] = useState<GithubProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchProfile = useCallback(async (usernameToFetch: string) => {
    setLoading(true);
    setError('');

    try {
      const data = await userService.getByUsername(usernameToFetch);
      setProfile(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocurrió un error inesperado');
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      void fetchProfile(MY_GITHUB_USERNAME);
    }, 0);

    return () => window.clearTimeout(timerId);
  }, [fetchProfile]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = username.trim();

    if (!trimmedName) {
      return;
    }

    await fetchProfile(trimmedName);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-amber-100 px-4 py-8">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-2xl backdrop-blur">
        <p className="text-lg font-semibold text-center text-blue-600">
          Perfil de GitHub
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block text-left">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Buscar otro usuario (opcional)
            </span>
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Nombre de usuario de GitHub"
              className="w-full rounded-xl border text-black border-slate-300 px-4 py-3 text-base outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
          >
            {loading ? 'Consultando...' : 'Buscar'}
          </button>
        </form>

        {error ? (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        {profile ? (
          <div className="mt-6 rounded-2xl bg-blue-50 p-4 text-center">
            <Image
              src={profile.avatarUrl}
              alt={profile.name ?? profile.username}
              width={80}
              height={80}
              className="mx-auto mb-3 rounded-full object-cover"
              loading="eager"
            />
            <p className="text-lg font-semibold text-slate-900">{profile.name}</p>
            <p className="text-sm text-slate-500">@{profile.username}</p>
            {profile.bio ? <p className="mt-2 text-sm text-slate-600">{profile.bio}</p> : null}
            {profile.location ? (
              <p className="mt-2 text-sm text-slate-500">📍 {profile.location}</p>
            ) : null}
            {profile.company ? (
              <p className="mt-1 text-sm text-slate-500">🏢 {profile.company}</p>
            ) : null}

            <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-white p-3 text-sm">
              <div>
                <p className="font-semibold text-slate-900">{profile.publicRepos}</p>
                <p className="text-slate-500">Repos</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">{profile.followers}</p>
                <p className="text-slate-500">Followers</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">{profile.following}</p>
                <p className="text-slate-500">Following</p>
              </div>
            </div>

            <a
              href={profile.htmlUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:underline"
            >
              Ver perfil en GitHub →
            </a>
          </div>
        ) : !loading ? (
          <p className="mt-6 text-center text-sm text-slate-500">
            No se encontró información del perfil.
          </p>
        ) : null}
      </section>
    </main>
  );
}