module.exports = function (api) {
  api.cache(true);
  return {
    // babel-preset-expo (SDK 54) already adds the Reanimated/Worklets plugin for us.
    presets: ['babel-preset-expo'],
  };
};
