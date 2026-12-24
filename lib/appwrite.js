import 'react-native-url-polyfill/auto';
import { Account, Client, ID, Query, TablesDB } from 'react-native-appwrite';

const client = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT)
  .setProject('6b2d07b100174307ad0b')
  .setPlatform('host.exp.exponent'); // пакет Expo Go

export const account = new Account(client);
const db = new TablesDB(client);
const databaseId = 'tishina';

// Appwrite называет id строки "$id", приложению нужен "id"
const toItem = ({ $id, ...row }) => ({ ...row, id: $id });

export const table = (tableId) => ({
  list: async (queries = []) =>
    (await db.listRows({ databaseId, tableId, queries: [Query.limit(100), ...queries] })).rows.map(toItem),
  get: async (rowId) => toItem(await db.getRow({ databaseId, tableId, rowId })),
  create: (data) => db.createRow({ databaseId, tableId, rowId: ID.unique(), data }),
  update: (rowId, data) => db.updateRow({ databaseId, tableId, rowId, data }),
  remove: (rowId) => db.deleteRow({ databaseId, tableId, rowId }),
});

export { ID, Query };
