/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_APP_NAME: string
  readonly VITE_APP_VERSION: string
  readonly VITE_MODE: 'development' | 'production' | 'test'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// 全局类型声明
declare global {
  interface Window {
    InsuranceAssistant: {
      version: string
      checkHealth: () => Promise<any>
      getUser: () => Promise<any>
      initialize: () => Promise<void>
    }
  }
}

export {};