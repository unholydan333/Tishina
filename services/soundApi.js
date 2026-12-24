import { table } from '../lib/appwrite';

const toSound = ({ id, data }) => ({ ...JSON.parse(data), id });

export const soundApi = {
  getAll: async () => (await table('sounds').list()).map(toSound),
  getById: async (id) => toSound(await table('sounds').get(id)),
};
