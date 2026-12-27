import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {windowsDownloads} from './siteLinks';

export function useDownloads() {
  const {siteConfig} = useDocusaurusContext();
  const version = String(siteConfig.customFields?.version ?? '');
  return {version, ...windowsDownloads(version)};
}
