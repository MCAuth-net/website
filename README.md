<div align="center">

<img src="/public/assets/logo.png" width="400">

[![License: MIT](https://img.shields.io/badge/License-MIT-red.svg)](https://mit-license.org)
![Works On](https://img.shields.io/badge/works_on-my_machine-red)

</div>

---

## What is MCAuth?
Wow! It's really convenient that you asked that! MCAuth is basically a project that helps developers authenticate their users' minecraft accounts, without hosting their own server for that.

## Why do/did I make this?
Authenticating your users' Minecraft account is annoying, and expensive. You have to host a Minecraft server, code a plugin for it that manages authentication, and it shouldn't this be hard. That's why MCAuth exists! MCAuth lets you as a developer/server owner create a service, and use our servers to authenticate your users, for free!

## Does the project work?
Nope! It's still under **heavy** development. As of writing this, only a handful of pages work.

## What works currently then?
Currently, registration through a Minecraft account, and logging in with set credentials work, onboarding works (with some bugs I discovered last-minute, but it's probably fixed by the time you read this), almost all account settings work and the services page works partially, but I choose to not make it publicly accessible yet, so people don't get confused why it doesn't work.

## How can I register?
You can register by joining our **authentication server in Minecraft**. You need to navigate to our [Login Page](https://mcauth.net/auth), and click the "Log in with Minecraft" button.

<img src="public/images/login.png" width="300" alt="Login screen">

<p>It'll show a menu like this, you need to click <strong>Copy address</strong>.</p>

<img src="public/images/server-selector.png" width="300" alt="Server selector menu">

<p>Then, you need to join that server in a Minecraft client.</p>

<img src="public/images/join-server.png" width="300" alt="Join server screen">

<p>(You need to click the <strong>Join Server</strong> button.)</p>

<p>It should redirect you to our <strong>Dashboard</strong>, with your account created.</p>

<img src="public/images/dashboard.png" width="300" alt="Dashboard">

## FAQ
You can access our FAQ [here](https://mcauth.net/faq)

## License
This project is licensed under the [MIT License](https://mit-license.org).

## Contribution & Self-Hosting
This project is not designed for self-hosting. Yes, decentralization is an AMAZING thing, but for this project, it's not viable **yet**.
To start up the server, you need to clone the project with `git clone https://github.com/MCAuth-net/website.git`, then install all the packages with `npm i` and finally start up the server by running `npm run dev`.
Contributions that are high-quality, and aren't AI slop are welcome.