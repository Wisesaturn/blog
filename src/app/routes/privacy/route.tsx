import { type MetaFunction } from 'react-router';

import { PrivacyPage } from '@/pages/privacy';

import formatHeadTags from '../../lib/formatHeadTags';

// meta
export const meta: MetaFunction = (args) => {
  const urlPrefix = 'privacy';
  const title = '개인정보처리방침';
  const description =
    '사툰사툰이 자동으로 수집하는 정보와 쿠키를 쓰는 서비스, 끄는 방법을 안내합니다';
  return formatHeadTags({ urlPrefix, title, description, ...args });
};

export default PrivacyPage;
