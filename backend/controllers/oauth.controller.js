// Arctic handles OAuth authorization URLs, token exchanges, and
// provider-specific(github/google) authentication logic for third-party logins.
const { generateState } = require('arctic');
const github = require('../oauth/github.js');
const { createNewUser, findUserByGithubId } = require('../services/oauth.service.js');
const { generateToken } = require('./../middlewares/jwt.js');


const getGithubLoginPage = async (req, res) => {
    const state = generateState(); // State is a way to protect OAuth flow from CSRF attacks

    const url = github.createAuthorizationURL(state, ["user:email"]);

    const cookieConfig = {
        httpOnly: true,
        secure: false,          // false on localhost
        sameSite: "lax",
        maxAge: 2 * 60 * 1000  // 2 minutes
    };

    // store state
    res.cookie("oauth_state", state, cookieConfig);

    return res.redirect(url.toString());
};

const githubCallback = async (req, res) => {
    const { state, code } = req.query;
    const { oauth_state: storedState } = req.cookies; // storedState is the alias of oauth_state

    function handleFailedLogin() {
        return res.redirect("/signup?error=oauth_login_failed");
    }

    // Compare the state sent by GitHub in the callback URL
    // with the state previously stored in the cookie (CSRF protection)
    if( !state || !code || !storedState ){
        return handleFailedLogin();
    }
    if( state !== storedState ){
        return handleFailedLogin();
    }

    let token;
    try {
        // Sends the code back to github
        // Asks github to exchange it for an access token
        token = await github.validateAuthorizationCode(code);
    } catch (e) {
        return handleFailedLogin();
    }

    const accessToken = token.accessToken();
    const url = "https://api.github.com/user";

    const githubRes = await fetch(url,{
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    });

    if( !githubRes.ok ) return handleFailedLogin();
    const githubUser = await githubRes.json();
    const { id: githubUserId, name } = githubUser;

    const user = await findUserByGithubId(githubUserId);
    if(user){
        // create a jwt payload
        const payload = {
            id:githubUserId,
            email:user.email,
        }
        const jwtToken = generateToken(payload);
        res.clearCookie("oauth_state");
        // return res.redirect("/");
        // return res.status(200).json({token: jwtToken});
        return res.redirect(`http://localhost:5173/auth-success?token=${jwtToken}`);
    }

    const githubEmailUrl = "https://api.github.com/user/emails";
    const githubEmailRes = await fetch(githubEmailUrl, {
        headers:{
            Authorization:`Bearer ${accessToken}`
        }
    })

    if ( !githubEmailRes.ok ) return handleFailedLogin();
    const emails = await githubEmailRes.json();
    const primaryEmail = emails.find(e => e.primary);
    if (!primaryEmail) return handleFailedLogin();

    const email = primaryEmail.email;

    const newUser = await createNewUser(name, email, githubUserId, accessToken);

    // jwt payload
    const payload = {
        id:githubUserId,
        email:email,

    }
    const jwtToken = generateToken(payload);
    res.clearCookie("oauth_state");
    // return res.redirect("/");
    return res.redirect(`http://localhost:5173/auth-success?token=${jwtToken}`);
}

module.exports = { getGithubLoginPage, githubCallback } ;