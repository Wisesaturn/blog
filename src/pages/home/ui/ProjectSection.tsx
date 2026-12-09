import { motion } from 'motion/react';
import { Link } from 'react-router';

import { ANIMATE_FADE_UP_ITEM } from '@/commons/config/animation';
import convertString from '@/commons/lib/convertString';
import Badge from '@/commons/ui/Badge';

import SectionHeading from './SectionHeading';
import { type HomeProject } from '../model/homeContent';

interface ProjectSectionProps {
  projects: HomeProject[];
}

/* -------------------------------------------------------------------------------------------------
 * ProjectSection
 * 홈의 프로젝트 카드. 썸네일을 왼쪽에, 제목과 주제, 기술 배지를 오른쪽에 둔다. 좁은 화면에서는 위아래로 쌓는다.
 * -----------------------------------------------------------------------------------------------*/
export default function ProjectSection({ projects }: ProjectSectionProps) {
  return (
    <motion.section variants={ANIMATE_FADE_UP_ITEM} className="flex flex-col gap-4">
      <SectionHeading title="프로젝트" more={{ to: '/projects', label: '프로젝트 보기' }} />
      <ul className="flex flex-col gap-4">
        {projects.map((project) => (
          <li key={project.index}>
            <Link
              to={`/projects/${convertString({ str: project.plainTitle, type: 'spaceToDash' })}`}
              className="flex overflow-hidden max-md:flex-col layout-border layout-hover layout-rounded"
            >
              <img
                className="aspect-video w-full object-cover md:w-1/3"
                src={project.thumbnail}
                alt={`${project.title} thumbnail`}
                loading="lazy"
              />
              <div className="flex flex-1 flex-col justify-center gap-1 p-5">
                <h3 className="text-xl max-md:text-lg font-semibold">{project.title}</h3>
                <p className="layout-text text-gray-600 dark:text-gray-300">{project.theme}</p>
                <span className="flex flex-wrap gap-1 pt-2">
                  {project.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
