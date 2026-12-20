import js from '@eslint/js';
import globals from 'globals';

export default [
    js.configs.recommended,
    {
        ignores: ['dist/**']
    },
    {
        files: ['**/*.js'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.browser,
                ...globals.webextensions,
                __TURN_USERNAME__: 'readonly',
                __TURN_CREDENTIAL__: 'readonly'
            }
        },
        rules: {
            'no-undef': 'error', // catch unresolved functions/variables
            'no-unused-vars': 'warn',
        },
    },
];