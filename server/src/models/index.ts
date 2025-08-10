import type { Model } from 'mongoose';

import AuthToken, { IAuthToken } from './AuthToken/model';

export type Models = {
  AuthToken: Model<IAuthToken, {}, {}, {}>;
};

const models: Models = {
  AuthToken,
};

export default models;
