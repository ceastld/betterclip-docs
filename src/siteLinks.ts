const quickerActionId = '9ec53d43-5539-4571-6886-08d8c752bfcb';
const repository = 'https://github.com/ceastld/eaclip';

export const siteLinks = {
  repository,
  release: `${repository}/releases/latest`,
  quickerAction: `https://getquicker.net/Sharedaction?code=${quickerActionId}`,
  quickerTopics: `https://getquicker.net/Share/Actions/Topics?code=${quickerActionId}`,
  quickerNewTopic: `https://getquicker.net/Common/Topics/New?objectId=${quickerActionId}&objectType=SharedAction`,
  issues: 'https://github.com/QuickerHub/cea-action-issues/issues',
};
