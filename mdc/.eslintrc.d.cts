export declare namespace env {
    let browser: boolean;
    let es2021: boolean;
}
declare let _extends: string[];
export { _extends as extends };
export declare let overrides: never[];
export declare let parser: string;
export declare namespace parserOptions {
    let ecmaVersion: string;
    let sourceType: string;
    let project: string[];
}
export declare let plugins: string[];
export declare let root: boolean;
export declare let rules: {
    'no-unused-vars': (string | {
        argsIgnorePattern: string;
        varsIgnorePattern: string;
        caughtErrorsIgnorePattern: string;
    })[];
    '@typescript-eslint/no-unused-vars': (string | {
        argsIgnorePattern: string;
        varsIgnorePattern: string;
        caughtErrorsIgnorePattern: string;
    })[];
};
