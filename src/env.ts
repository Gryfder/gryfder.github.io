export const APP_ENV: 'dev' | 'prod' = import.meta.env.VITE_APP_ENV;
export const APP_NAME: string = import.meta.env.APP_NAME;
export const APP_VERSION: string = import.meta.env.APP_VERSION;
export const APP_DATE: Date = new Date(import.meta.env.APP_DATE);

// FEATURE

// export const FEATURE_HOME_V2 = APP_ENV === 'dev';
export const FEATURE_HOME_V2 = false;
