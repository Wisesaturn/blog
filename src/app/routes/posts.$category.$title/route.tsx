import {
  HeadersFunction,
  LinksFunction,
  LoaderFunctionArgs,
  MetaFunction,
  data,
  useLoaderData,
} from 'react-router';

import { PostDetailPage } from '@/pages/post-detail';

import { getPost, getPosts } from '@/entities/post/index.server';

import codeStyles from '@/commons/styles/etc/code-theme.css?url';
import formatStyleSheet from '@/commons/lib/formatStyleSheet';
import { DETAIL_CACHE_CONTROL } from '@/commons/config/cache';

import formatHeadTags from '../../lib/formatHeadTags';
import getPostNeighbors from '../../lib/getPostNeighbors';

// meta
export const meta: MetaFunction = (args) => {
  const urlPrefix = 'posts';
  return formatHeadTags({ urlPrefix, ...args });
};

// link
export const links: LinksFunction = () => [formatStyleSheet(codeStyles)];

/**
 * loader 가 `data()` 에 넣은 헤더는 이 export 가 있어야 문서 응답과 `.data` 응답에 실린다.
 * 없으면 `Cache-Control` 이 빠져 CDN 이 캐시하지 않는다.
 */
export const headers: HeadersFunction = ({ loaderHeaders }) => loaderHeaders;

// loader
export async function loader({ params }: LoaderFunctionArgs) {
  const { category, title } = params;
  if (process.env.NODE_ENV !== 'development') {
    if (category === 'LOCAL_TEST' || category === 'LOCAL_WRITING')
      throw new Error('접속할 수 없는 페이지입니다');
  }
  if (!category || !title) throw new Error();

  // 같은 카테고리 글과 앞뒤 글은 전체 목록에서 고른다. 고른 링크만 넘겨 상세 응답에 목록 전체가 실리지 않게 한다
  const [resolvedPost, posts] = await Promise.all([getPost({ category, title }), getPosts()]);
  const neighbors = getPostNeighbors({ posts, current: resolvedPost });

  return data(
    { post: resolvedPost, neighbors },
    {
      headers: {
        'Cache-Control': DETAIL_CACHE_CONTROL,
      },
    },
  );
}

export default function Route() {
  const { post, neighbors } = useLoaderData<typeof loader>();
  // 글 아래의 링크로 다른 글에 가면 같은 라우트라 화면이 그대로 남는다. 글마다 새로 그려야
  // 댓글(giscus 는 처음 그릴 때의 제목으로 글을 찾는다)과 목차가 이전 글 것으로 남지 않는다
  return (
    <PostDetailPage
      key={`${post.category}/${post.plain_title}`}
      post={post}
      neighbors={neighbors}
    />
  );
}
