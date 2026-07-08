export type AuthorizationExpectation = 'allow' | 'deny';

export type AuthorizationRule = {
  action: string;
  anonymous: AuthorizationExpectation;
  owner: AuthorizationExpectation;
  otherUser: AuthorizationExpectation;
  expectedDeniedStatuses: number[];
};

export const authorizationMatrix: AuthorizationRule[] = [
  { action: 'create article', anonymous: 'deny', owner: 'allow', otherUser: 'allow', expectedDeniedStatuses: [401, 403] },
  { action: 'edit own article', anonymous: 'deny', owner: 'allow', otherUser: 'deny', expectedDeniedStatuses: [401, 403] },
  { action: 'delete own article', anonymous: 'deny', owner: 'allow', otherUser: 'deny', expectedDeniedStatuses: [401, 403] },
  { action: 'create comment', anonymous: 'deny', owner: 'allow', otherUser: 'allow', expectedDeniedStatuses: [401, 403] },
  { action: 'delete own comment', anonymous: 'deny', owner: 'allow', otherUser: 'deny', expectedDeniedStatuses: [401, 403] },
  { action: 'favorite article', anonymous: 'deny', owner: 'allow', otherUser: 'allow', expectedDeniedStatuses: [401, 403] },
];
