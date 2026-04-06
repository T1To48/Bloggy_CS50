export const SORTING_OPTIONS = {
  newest: "newest",
  comments: "comments",
  random: "random",
};

export const SORTING_DROPDOWN = ["newest", ["comments", "random"]];

export const [REGISTER, LOGIN] = ["/register", "/login"];

export const REGISTER_OBJECT = {
  email: "",
  username: "",
  password: "",
};

export const LOGIN_OBJECT = {
  email: "",
  password: "",
};

export const GUEST_NAV_LINKS_ARR = [
  {
    linkTo: LOGIN,
    text: "Login",
  },
  {
    linkTo: REGISTER,
    text: "Register",
  },
];

export const USER_NAV_LINKS_ARR = [
  {
    linkTo: "/",
    text: "Home",
  },
  {
    linkTo: "/user-posts",
    text: "My Posts",
  },
  {
    linkTo: "",
    text: "Logout",
  },
];
