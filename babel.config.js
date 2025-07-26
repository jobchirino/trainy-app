module.exports = function (api) {
    api.cache(true);
    return {
      presets: [
        ["babel-preset-expo", { jsxImportSource: "nativewind" }],
        "nativewind/babel",
      ],
      plugins: [
        'react-native-reanimated/plugin',
        [
          'module-resolver',
          {
            alias: {
              '@makingExercise': './pages/src/trainer/routines/makeExercise',
            },
            extensions: [
              '.js',
              '.jsx',
            ],
          },
        ],
        // 'expo-router/babel',
      ]
    };
  };