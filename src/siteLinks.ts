const repository = 'https://github.com/ceastld/eaclip';
const community = 'https://alinko.cc/_alinko_chat/community/eaclip';

export const siteLinks = {
  repository,
  release: `${repository}/releases/latest`,
  mirror: 'https://cnb.cool/alinko-downloads/eaclip/-/releases',
  community,
  newTopic: community + '/new',
  issues: `${repository}/issues`,
};

export function windowsDownloads(version: string) {
  const prefix = `${repository}/releases/download/rust-v${version}/eaclip-${version}-windows-x64`;
  return {
    setup: version ? prefix + '-setup.exe' : siteLinks.release,
    portable: version ? prefix + '.zip' : siteLinks.release,
  };
}
