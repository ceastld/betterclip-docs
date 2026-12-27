import {GuideHeading, PracticeQuote, usePreviousGuideLinks} from '@site/src/components/GuideTools';
import {type ReactNode} from 'react';
import {MDXProvider} from '@mdx-js/react';
import MDXComponents from '@theme/MDXComponents';
import type {Props} from '@theme/MDXContent';

const components = {...MDXComponents, h2: GuideHeading, blockquote: PracticeQuote};

export default function MDXContent({children}: Props): ReactNode {
  usePreviousGuideLinks();
  return <MDXProvider components={components}>{children}</MDXProvider>;
}
