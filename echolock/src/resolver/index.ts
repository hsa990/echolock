/** Forge binding: the only file that touches @forge/api. Read-only, as the current user. */
import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';
import { randomUUID } from 'node:crypto';
import { nodeHasher } from '../adapters/node-hasher';
import type { JiraGateway } from '../adapters/jira';
import type { ResolverRequest } from './common';
import { createReleasesHandler } from './releases';
import { createKitHandler, createSampleHandler } from './sample';
import { createScanHandler } from './scan';

const json = { headers: { Accept: 'application/json' } };

const userGateway = (): JiraGateway => ({
  searchJql: (body) =>
    api.asUser().requestJira(route`/rest/api/3/search/jql`, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }),
  attachmentContent: (attachmentId) =>
    api.asUser().requestJira(route`/rest/api/3/attachment/content/${attachmentId}?redirect=false`, {
      headers: { Accept: 'application/json, */*' },
    }),
  projectVersions: (projectKey, startAt) =>
    api.asUser().requestJira(route`/rest/api/3/project/${projectKey}/version?startAt=${startAt}&maxResults=50&orderBy=-sequence`, json),
  version: (id) => api.asUser().requestJira(route`/rest/api/3/version/${id}`, json),
});

const deps = {
  gatewayFor: () => userGateway(),
  hasher: nodeHasher,
  now: () => new Date(),
  requestId: () => randomUUID(),
};

const handlers = {
  releases: createReleasesHandler(deps),
  scan: createScanHandler(deps),
  sample: createSampleHandler(deps),
  kit: createKitHandler(deps),
};

const resolver = new Resolver();
for (const [name, handle] of Object.entries(handlers)) {
  resolver.define(name, ({ payload, context }) => handle({ payload, context: context as ResolverRequest['context'] }));
}

export const handler = resolver.getDefinitions();
