export const SendCookie = (res, token, user) => {
  const maxage = 3 * 24 * 60 * 60 * 1000;
  res
    .cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxage,
    })
    .json({ message: "Cookie sent successfully",user }, user);
};
