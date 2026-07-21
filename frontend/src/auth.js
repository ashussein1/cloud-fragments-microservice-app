// src/auth.js

import { UserManager } from 'oidc-client-ts';

// Configuration for Amazon Cognito Hosted UI (OIDC)
const cognitoAuthConfig = {
  authority: `https://cognito-idp.us-east-1.amazonaws.com/${process.env.AWS_COGNITO_POOL_ID}`,
  client_id: process.env.AWS_COGNITO_CLIENT_ID,
  redirect_uri: process.env.OAUTH_SIGN_IN_REDIRECT_URL,
  response_type: 'code',
  scope: 'phone openid email',

  // Prevent revoke errors
  revokeTokenTypes: ['refresh_token'],

  // Disable silent renew
  automaticSilentRenew: false,
};

// Create the UserManager instance
const userManager = new UserManager({
  ...cognitoAuthConfig,
});

// Redirect user to Cognito Hosted UI
export async function signIn() {
  await userManager.signinRedirect();
}

// Simplify the user object
function formatUser(user) {
  console.log('User authenticated', { user });

  return {
    username: user.profile['cognito:username'],
    email: user.profile.email,
    idToken: user.id_token,
    accessToken: user.access_token,

    authorizationHeaders: (type = 'application/json') => ({
      'Content-Type': type,
      Authorization: `Bearer ${user.id_token}`,
    }),
  };
}

// Get current authenticated user (or handle redirect callback)
export async function getUser() {
  // Handle redirect back from Cognito (?code=...)
  if (window.location.search.includes('code=')) {
    const user = await userManager.signinCallback();

    // Clean URL
    window.history.replaceState({}, document.title, window.location.pathname);

    return formatUser(user);
  }

  // Get existing user session
  const user = await userManager.getUser();
  return user ? formatUser(user) : null;
}
