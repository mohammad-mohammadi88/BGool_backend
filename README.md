# 🌐 Project

This backend is for a telegram bot.

# 🚀 Routing

In this section I will give you a quick look for available API routes.
You can add this routes to end of the base url

## 🚀 Icons 🚀

### 🚀 GET /icons

To get list of available user icons.

**Response**
It will send a object of available user icons with their online urls.

---

## 🚀 Verify 🚀

### 🚀 POST /verify

To verify your telegram account. You should send request to this endpoint every time you enter the bot. If you don't have account, this endpoint will create a new account for you and send a jwt token for authentication. Save it somewhere and send it for User, Team and also for Tournament endpoints in headers as **varify-token**.

**Headers**
`Content-Type: application/json`

**Body Parameters**
|Value| Type | Required|
| -- | -- | -- |
| id | number | ✔️ |
| first_name | string | ✔️ |
| hash | string | ✔️ |

You can also send other params but these three are enough.

**Response**
It will send a jwt token for authentication.

---

## 🚀 User 🚀

### 🚀 GET /user

To get your account information.

To get your account info you should authenticate and send you auth token as **varify-token** in headers.

**Headers**
`varify-token: your token`

**Response**
It will send your account information.

---

### 🚀 PATCH /user

To update your account info.

To update a listing you should authenticate and send you auth token as **x-auth-token** in headers.
This listing should be your, so you can update it.

**Headers**
`Content-Type: application/json`
`varify-token: your token`

**Body Parameters**
| Value | Type | Required |
|--|--|--|
| name | string | ❌ |
| icon | string | ❌ |
| coin | number | ❌ |
| money | number | ❌ |
| distinction | number | ❌ |

You can send any of them but you should send at least one of them.
name will be your new name.
icon can be one of the icon names you get from /icons endpoint.
coin is your coins count
money is your wallet.
distinction is your teams score which will be used in tournament.

**Response**
It will send your updated account if successful

---

## 🚀 Team 🚀

### 🚀 GET /team

To get a your team's information.

To get your team info you should authenticate and send you auth token as **varify-token** in headers.

**Headers**
`varify-token: your token`

**Response**
It will send your team info if successful

---

### 🚀 POST /team

To create a team to use it in tournaments.

To create a team you should authenticate and send you auth token as **varify-token** in headers.

**Headers**
`varify-token: your token`

**Response**
It will send your created them with no players and default tactic of 4-3-3 if successful

---

### 🚀 PATCH /team

To update your team players and tactic
To update a team you should authenticate and send you auth token as **varify-token** in headers.

**Headers**
`Content-Type: application/json`
`varify-token: your token`

**Body Parameters**
| Value | Type | Required |
|--|--|--|
| tactic | string | ❌ |
| players | array of numbers | ❌ |

You can send any of them but you should send at least one of them.
tactic is your teams tactic
players is your players id.

**Response**
It will send your updated team if successful

---

## 🚀 Tournament 🚀

### 🚀 GET /tournament

To get tournament info.
To get a tournament info you should authenticate and send you auth token as **varify-token** in headers.

**Headers**
`Content-Type: application/json`
`varify-token: your token`

**Body Parameters**
| Value | Type | Required |
|--|--|--|
| tournament | string | ✔️ |

**Response**
It will send tournament info like players and so on if successful

---

### 🚀 POST /tournament

To add you to a special tournament.
To add yourself to a tournament you should authenticate and send you auth token as **varify-token** in headers.

**Headers**
`Content-Type: application/json`
`varify-token: your token`

**Body Parameters**
| Value | Type | Required |
|--|--|--|
| tournament | string | ✔️ |

**Response**
It will send a success massage of your are now on a tournament if successful

---

# ⚙️ Env

You should add this parameters to your .env file in the root of your project. You can also get it from .env.example file which you can get for this repo.

```env
JWT_PRIVATE=
DATABASE_URL=
PORT=
BOT_TOKEN=
```

fill them with your values
JWT_PRIVATE is a random private for generating jwt tokens.
DATABASE_URL is your database connection string
PORT is a number you want your server to serve.
BOT_TOKEN is your bots token

# 🟦 Typescript

I wrote this project in typescript for better type safety, autocomplete and debugging.

# Database

To use database you should use postgresql for default and after you add connection string to .env file just run the command below to generate you database table signeture.

    npx prisma generate

# Tournaments

To create your tournament your should run this commands below one by one.

```sql
insert into "Tournament" (id,time,"entryPrice","firstSpacePrice","secondSpacePrice","thirdSpacePrice") values (0,'3-day',price,price,price,price);
insert into "Tournament" (id,time,"entryPrice","firstSpacePrice","secondSpacePrice","thirdSpacePrice") values (1,'7-day',price,price,price,price);
insert into "Tournament" (id,time,"entryPrice","firstSpacePrice","secondSpacePrice","thirdSpacePrice") values (2,'14-day',price,price,price,price);
```

replace price words with your prices.

# 📦 Dependencies

For development service you should install nodemon and typescript globally.

    npm i -g nodemon typescript

# 🏗️ Build

To build the project, make sure TypeScript is installed globally:

    npm install -g typescript

Then run:

    tsc
