/**
 * Prettier 配置文件
 * 用于定义代码格式化的规则和选项
 */
export default {
  // 每行代码的最大字符数
  printWidth: 120,
  // 缩进使用的空格数
  tabWidth: 4,
  vueIndentScriptAndStyle: true,
  // 使用空格而不是制表符缩进
  useTabs: false,
  // 在语句末尾添加分号
  semi: true,
  // 使用单引号而不是双引号
  singleQuote: true,
  // 对象属性引号使用策略，仅在需要时添加引号
  quoteProps: 'as-needed',
  // JSX 属性使用单引号
  jsxSingleQuote: true,
  // 在多行逗号分隔的语法结构末尾添加逗号
  trailingComma: 'es5',
  // 对象字面量中的括号之间添加空格
  bracketSpacing: true,
  // 标签闭合括号换行
  bracketSameLine: false,
  // 箭头函数参数只有一个时省略括号
  arrowParens: 'avoid',
  // Vue SFC 中脚本和样式缩进
  vueIndentScriptAndStyle: false,
  embeddedLanguageFormatting: 'auto',
  // 换行符 lf
  endOfLine: 'lf',
};
