module.exports = {
  hooks: {
    readPackage(pkg) {
      // 确保组件库能访问到 tailwindcss 和 postcss
      if (pkg.name === "@tlin/components") {
        pkg.dependencies = pkg.dependencies || {};
        // 若组件库需运行时依赖，添加；否则加在 devDependencies
        pkg.dependencies.tailwindcss = "^3.0.0";
        pkg.dependencies.autoprefixer = "^10.0.0";
      }
      return pkg;
    },
  },
};