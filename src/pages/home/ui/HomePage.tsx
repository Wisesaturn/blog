import { motion } from 'motion/react';

import { ANIMATE_FADE_UP_CONTAINER } from '@/commons/config/animation';

import CategorySection from './CategorySection';
import IntroduceSection from './IntroduceSection';
import ProjectSection from './ProjectSection';
import RecentPostsSection from './RecentPostsSection';
import SnippetSection from './SnippetSection';
import { type HomeContent } from '../model/homeContent';

interface HomePageProps {
  content: HomeContent;
}

/* -------------------------------------------------------------------------------------------------
 * HomePage
 * 첫 화면. 인사말 아래에 최근 글, 카테고리, 스니펫, 프로젝트를 차례로 그린다.
 * 조회수와 좋아요는 그리지 않아 통계 요청 없이 prerender 한 HTML 그대로 보인다.
 * 비어 있는 묶음은 섹션째 그리지 않는다.
 * -----------------------------------------------------------------------------------------------*/
export default function HomePage({ content }: HomePageProps) {
  const { posts, postCount, categories, snippets, snippetCount, projects } = content;

  return (
    <motion.main
      initial="hidden"
      animate="show"
      variants={ANIMATE_FADE_UP_CONTAINER}
      className="layout min-h-screen flex flex-col gap-16 max-md:gap-12 pb-10"
    >
      <IntroduceSection />
      {posts.length > 0 && <RecentPostsSection posts={posts} postCount={postCount} />}
      {categories.length > 0 && <CategorySection categories={categories} />}
      {snippets.length > 0 && <SnippetSection snippets={snippets} snippetCount={snippetCount} />}
      {projects.length > 0 && <ProjectSection projects={projects} />}
    </motion.main>
  );
}
