

const settings = {

  prod: {
    SENDGRID_API_KEY: process.env.EXPO_PUBLIC_SENDGRID_API_KEY,
  },
};

const getCurrentSettings = () => {
  return settings.prod;
};
export default getCurrentSettings();
