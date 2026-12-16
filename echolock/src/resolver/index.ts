/** Forge binding: the only file that touches @forge/api. Read-only, as the current user. */
import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';
import { randomUUID } from 'node:crypto';
import { nodeHasher } from '../adapters/node-hasher';
import type { JiraGateway } from '../adapters/jira';
import { createScanHandler } from './scan';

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
});

const scan = createScanHandler({
  gatewayFor: () => userGateway(),
  hasher: nodeHasher,
  now: () => new Date(),
  requestId: () => randomUUID(),
});

const resolver = new Resolver();
resolver.define('scan', ({ payload, context }) => scan({ payload, context: context as never }));

export const handler = resolver.getDefinitions();
