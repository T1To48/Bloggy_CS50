<a id="readme-top"></a>

<br/>

<div align="center">
    <img src="./client/src/assets/logo.png" alt="Logo"  height="100">
  <p align="center">
    <font size=4>
A Full-Stack blog Website built with React and Flask (For desktop and Mobile),
<br />allowing users to create, edit, read, delete and also comment on blog posts.
    <br />
    <br />
</font>
    <font size=5   >
    <a href="https://youtu.be/czHZuR-iutA" style="color:yellow;font-weight:800;text-decoration:underline"> CLICK HERE TO View DEMO VIDEO</a>
    </br>
    <b>Video Demo: https://www.youtube.com/watch?v=czHZuR-iutA</b>
</font>
  </p>
<br>

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E.svg?style=for-the-badge&logo=JavaScript&logoColor=black)

### `Frontend`

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Styled Components](https://img.shields.io/badge/styled%20components-DB7093.svg?style=for-the-badge&logo=styled-components&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![Redux](https://img.shields.io/badge/redux%20toolkit-%23593d88.svg?style=for-the-badge&logo=redux&logoColor=white)

### `Backend`

![Python](https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54)
![Flask](https://img.shields.io/badge/flask-%23000.svg?style=for-the-badge&logo=flask&logoColor=white)
![SQLite](https://img.shields.io/badge/sqlite-%2307405e.svg?style=for-the-badge&logo=sqlite&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)
![Cookies](https://img.shields.io/badge/Cookie-ECD53F.svg?style=for-the-badge&logo=Cookiecutter&logoColor=black)
![ENV](https://img.shields.io/badge/.ENV-ECD53F.svg?style=for-the-badge&logo=dotenv&logoColor=black)

</div>

<font size=4>
<details open>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
    </li>
    <li>
      <a href="#features">Features</a>
      <ul>
        <li><a href="#general">🌐 General</a></li>
        <li><a href="#auth">🔐 Authentication & Authorization</a></li>
        <li><a href="#nav">🧭 Navigation & Layout</a></li>
        <li><a href="#auth-ux">🔑 Authentication UX</a></li>
        <li><a href="#home-page">🏠 Homepage (Posts Feed)</a></li>
        <li><a href="#post-page">📝 Post Page</a></li>
        <li><a href="#user-posts">👤 User Posts</a></li>
      </ul>
    </li>
    <li>
      <a href="#tech-stack">TECH STACK</a>
      <ul>
        <li><a href="#frontend1">Frontend</a></li>
        <li><a href="#backend1">Backend</a></li>
      </ul>
    </li>
     <li>
      <a href="#structure">Folders & Files Structure</a>
    </li>
    <li>
      <a href="#install">Installation & Setup</a>
    </li>
  </ol>
</details>
</font>

  <br>

# About The Project

 <font  size=4  >
<img src="./client/src/assets/logo.png" alt="Logo"  height="18">
 is a full-stack blog post application that allows users to share content and interact with posts created by others in a simple and intuitive way.

Users can register and log in, create new blog posts, view all posts shared across the platform, comments on them, and fully manage their own content by editing or deleting their posts.

Each post supports comments, enabling discussion and interaction between users.

The main posts feed provides multiple sorting options, allowing users to browse posts by most commented, newest, or random, making content discovery more engaging and dynamic.

The application includes proper authentication and authorization to ensure users can only modify their own posts, while still being able to read and comment on any post available on the site.

<span style="color:#E0AA3E; font-weight:500"> <img src="./client/src/assets/logo.png" alt="Logo"  height="18"> is a fully responsive website that is compatible with both mobile and desktop devices,</br> ensuring a smooth user experience across different screen sizes.</span>
</font>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

# Features

<font  size=4 style="color:#D4AF37">
<img src="./client/src/assets/logo.png" alt="Logo"  height="18"> offers a set of core features designed to deliver a complete blogging experience:
</font>

<font size=5 style="font-weight:600; color:#4cc5bf; letter-spacing:2px;" id="general"><u>🌐 General :</u></font>

- <font  size=4>Fully responsive design for both desktop and mobile devices.</font>
  <br>
- <font  size=4>Redirect-based error handling with graceful fallbacks for invalid routes, parameters, and resources.</font>
  <br>
- <font  size=4>Global handling of unknown routes with automatic redirection to the homepage.</font>
  <br>
- <font  size=4>Efficient http-requests caching & recaching mechanism to minimize unnecessary network calls and improve performance.</font>
  <br>

<font size=5 style="font-weight:600; color:#4cc5bf; letter-spacing:2px;" id="auth"><u>🔐 Authentication & Authorization :</u></font>

- <font  size=4>Secure JWT-based authentication using HTTP-only cookies.</font>
  <br>
- <font  size=4>Authentication-aware routing with automatic redirection based on user state (Logged in Or not).</font>
  <br>
- <font  size=4>Backend authorization middleware that validates JWT cookies on every request.</font>
  <br>
- <font  size=4>Automatic logout when authentication tokens are missing, invalid, or expired.</font>
  <br>
- <font  size=4>Sliding-session JWT handling with:</font>
  <br>
  1. <font  size=3>Automatic renewal when tokens are within 1 hour of expiration.</font>
  2. <font  size=3>Token expiration set to 7 days.</font>
     <br>

<font size=5 style="font-weight:600; color:#4cc5bf; letter-spacing:2px;" id="nav" ><u>🧭 Navigation & Layout :</u></font>

- <font  size=4>Responsive navigation system with a sticky desktop navbar.</font>
  <br>
- <font  size=4>Mobile-friendly hamburger menu for authenticated users.</font>
  <br>
- <font  size=4>Reusable modal system with intuitive dismissal behavior.</font>
  <br>

<font size=5 style="font-weight:600; color:#4cc5bf; letter-spacing:2px;" id="auth-ux" ><u>🔑 Authentication UX :</u></font>

- <font  size=4>Strong password validation enforcing length and complexity requirements.</font>
  <br>
- <font  size=4>Password visibility toggle (show/hide) on login and registration forms.</font>
  <br>

<font size=5 style="font-weight:600; color:#4cc5bf; letter-spacing:2px;" id="home-page" ><u>🏠 Homepage (Posts Feed) :</u></font>

- <font  size=4>Dynamic and responsive grid layout for displaying the posts feed.</font>
  <br>
- <font  size=4>Single-column layout optimized for mobile devices.</font>
  <br>
- <font  size=4>Post creation via modal-based interface.</font>
  <br>
- <font  size=4>Dropdown & Route-based posts feed sorting using URL search parameters:</font>
  <br>
  1. <font  size=3>Newest (default)</font>
  2. <font  size=3>Most commented</font>
  3. <font  size=3>Random</font>
     <br>
- <font  size=4>Validation and automatic fallback to default sorting for invalid query values.</font>
  <br>
- <font  size=4>Post navigation via clickable post cards with shareable, ID-based URLs.</font>
  <br>

<font size=5 style="font-weight:600; color:#4cc5bf; letter-spacing:2px;" id="post-page" ><u>📝 Post Page :</u></font>

- <font  size=4>Direct access to post pages via URL using post IDs.</font>
  <br>
- <font  size=4>Automatic redirection to the posts feed for invalid or non-existent post IDs.</font>
  <br>
- <font  size=4>Comment creation via modal-based interface.</font>
  <br>
- <font  size=4>View post's comments.</font>
  <br>

<font size=5 style="font-weight:600; color:#4cc5bf; letter-spacing:2px;" id="user-posts" ><u>👤 User Posts :</u></font>

- <font  size=4>Desktop table view for managing user posts.</font>
  <br>
- <font  size=4>Mobile-optimized single-column card layout.</font>
  <br>
- <font  size=4>Post navigation via clickable entries.</font>
  <br>
- <font  size=4>Modal-based post editing and deletion.</font>
  <br>



# Tech Stack
<font id="frontend1">

### Frontend

</font>
<ul >
<font size=4>
<li><b style="color:yellowgreen">React</b> – UI library for building component-based user interfaces</li>
<li><b style="color:yellowgreen">Vite </b>– Fast development build tool and bundler</li>
<li><b style="color:yellowgreen">Styled Components </b>– Component-level styling with scoped CSS</li>
<li><b style="color:yellowgreen">React Router </b>– Client-side routing and navigation</li>
<li><b style="color:yellowgreen">Redux Toolkit </b>– Predictable state management</li>
<li><b style="color:yellowgreen">RTK Query </b>– Data fetching and caching for HTTP requests</li>
</font>
</ul>
<font id="backend1">

### Backend
</font>
<ul >
<font size=4>
<li><b style="color:#ad5cad">Python</b> – Backend programming language</li>
<li><b style="color:#ad5cad">Flask </b>– Lightweight web framework for RESTful APIs</li>
<li><b style="color:#ad5cad">JWT (JSON Web Tokens) </b>– Authentication and session handling</li>
<li><b style="color:#ad5cad">HTTP-only Cookies </b>– Secure client-side token storage</li>
<li><b style="color:#ad5cad">Flask-CORS </b>– Cross-Origin Resource Sharing configuration</li>
<li><b style="color:#ad5cad">SQLite </b>– Lightweight relational database</li>
</font>
</ul>

</br>
<font id="structure">

# Folders & Files Structure
</font>

```
project/
├─ README.md                       # Project overview, setup & usage
├─ client/                         # Frontend (React + Vite)
│  ├─ .gitignore                    # Files ignored by git
│  ├─ index.html                    # HTML entry
│  ├─ package.json                  # NPM scripts & dependencies
│  ├─ vite.config.js                # Vite config
│  ├─ jsconfig.json                 # JS/TS path config
│  ├─ public/                       # Static public assets
│  └─ src/                          # Application source
│     ├─ App.jsx                    # Root app component
│     ├─ main.jsx                   # App bootstrap (ReactDOM)
│     ├─ appProviders/              # App-level providers (redux, styles)
│     │  ├─ AppProviders.component.jsx
│     │  ├─ Redux.provider.jsx
│     │  └─ Styles.provider.jsx
│     ├─ assets/                    # Asset exports (icons, images)
│     │  └─ index.js
│     ├─ customHooks/               # Reusable hooks
│     │  ├─ index.js
│     │  ├─ useCheckDeviceType.js
│     │  ├─ useIsUserLoggedIn.js
│     │  └─ useModal.js
│     ├─ globalStyles/              # Theme & global styles
│     │  ├─ GlobalStyles.jsx
│     │  ├─ heartBeatAnimation.js
│     │  ├─ index.js
│     │  ├─ theme.js
│     │  └─ underline.js
│     ├─ pages/                     # Page-level components
│     │  ├─ index.js
│     │  ├─ authPages/              # Auth screens (login/register)
│     │  │  ├─ index.js
│     │  │  ├─ authPages.styles.jsx
│     │  │  └─ components/
│     │  │     ├─ AuthDesktopImg.component.jsx
│     │  │     └─ ...
│     │  │  ├─ login/
│     │  │  │  └─ Login.page.jsx
│     │  │  └─ register/
│     │  │     ├─ Register.page.jsx
│     │  │     └─ register.styles.jsx
│     │  ├─ homePage/
│     │  │  ├─ Home.page.jsx
│     │  │  ├─ home.styles.jsx
│     │  │  └─ components/...
│     │  ├─ postPage/
│     │  │  ├─ Post.page.jsx
│     │  │  ├─ post.styles.jsx
│     │  │  └─ components/...
│     │  └─ userPosts/
│     │     ├─ UserPosts.page.jsx
│     │     ├─ userPosts.styles.jsx
│     │     └─ components/
│     │        └─ deletePostModal/
│     ├─ redux/                      # Redux setup & services
│     │  ├─ index.js
│     │  ├─ store.js
│     │  ├─ apiServices/
│     │  │  ├─ apiServices.js
│     │  │  └─ postApiServices.js
│     │  └─ stateManager/
│     │     └─ interface.slice.js
│     ├─ sharedComponents/           # Reusable UI components
│     │  ├─ index.js
│     │  ├─ common/
│     │  │  └─ RedirectUndefinedRoute.component.jsx
│     │  └─ ui/
│     │     ├─ index.js
│     │     ├─ authInput/
│     │     ├─ btnLoader/
│     │     ├─ button/
│     │     ├─ modal/
│     │     ├─ post/
│     │     └─ postModal/
│     ├─ sharedLayouts/              # App layouts & navbar
│     │  ├─ SharedLayouts.component.jsx
│     │  ├─ sharedLayouts.styles.jsx
│     │  ├─ hamburgerMenu/
│     │  │  ├─ HamburgerMenu.component.jsx
│     │  │  ├─ hamburgermenu.styles.jsx
│     │  │  └─ menuItem/
│     │  └─ navbar/
│     │     ├─ Navbar.component.jsx
│     │     ├─ navbar.styles.jsx
│     │     └─ components/
│     └─ utils/                      # Utility functions & constants
│        ├─ constants.js
│        ├─ handleInputChange.js
│        └─ index.js
└─ server/                          # Backend (Flask)
   ├─ .env                          # Environment variables (⚠️ sensitive)
   ├─ .gitignore
   ├─ app.py                        # Flask application entry
   ├─ requirements.txt              # Python dependencies
   ├─ server_architecture.txt       # Architecture notes / diagrams
   └─ src/
      ├─ config/
      │  ├─ __init__.py
      │  ├─ connect_db.py           # DB connection helper
      │  ├─ generate_tables.py      # Schema generation / migrations
      │  └─ jwt_config.py           # JWT keys/config
      ├─ posts/
      │  ├─ __init__.py
      │  ├─ controller.py           # Posts endpoints / handlers
      │  ├─ helpers.py              # Posts business logic helpers
      │  ├─ tables.py               # SQL table definitions
      │  └─ triggers.py             # DB triggers related to posts
      ├─ users/
      │  ├─ __init__.py
      │  ├─ controller.py           # User endpoints / handlers
      │  ├─ helpers.py              # User helpers (auth, hashing)
      │  └─ table.py                # Users table schema
      └─ utils/
         ├─ __init__.py
         ├─ constants.py
         └─ request_helpers.py      # Request validation, parsing helpers
```
<font id="install">

# Installation & Setup
</font>

```
cd client && npm install && npm run dev

cd server && pip install -r requirements.txt && flask run
```