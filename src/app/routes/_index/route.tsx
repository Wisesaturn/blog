import { useLoaderData } from 'react-router';

import { HomePage } from '@/pages/home';

import { getPosts } from '@/entities/post/index.server';
import { getProjects } from '@/entities/project/index.server';
import { getSnippets } from '@/entities/snippet/index.server';

import buildHomeContent from '../../lib/buildHomeContent';

// loader
// 빌드 때 prerender 로 한 번 돈다. 홈에 그릴 것만 골라 넘기고, 조회수와 좋아요는 싣지 않는다
export async function loader() {
  const [posts, snippets, projects] = await Promise.all([getPosts(), getSnippets(), getProjects()]);

  return { content: buildHomeContent({ posts, snippets, projects }) };
}

export default function Route() {
  const { content } = useLoaderData<typeof loader>();
  return <HomePage content={content} />;
}
