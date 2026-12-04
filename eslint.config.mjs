import js from '@eslint/js'
import globals from 'globals'
import prettier from 'eslint-config-prettier'
import vue from 'eslint-plugin-vue'
import tseslint from 'typescript-eslint'

const nuxtGlobals = Object.fromEntries(
  [
    '$fetch',
    'createError',
    'defineNuxtConfig',
    'navigateTo',
    'NuxtLayout',
    'NuxtLink',
    'NuxtPage',
    'readBody',
    'useHead',
    'useRoute',
    'useRouter',
    'useRuntimeConfig',
    'useSeoMeta'
  ].map((name) => [name, 'readonly'])
)

export default tseslint.config(
  {
    ignores: ['.nuxt/**', '.output/**', 'node_modules/**', 'dist/**', 'coverage/**']
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...vue.configs['flat/recommended'],
  {
    files: ['**/*.{js,mjs,cjs,ts,vue}'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        ...nuxtGlobals
      }
    }
  },
  {
    files: ['**/*.vue'],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser
      }
    }
  },
  prettier
)
