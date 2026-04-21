// 保险助手 - 主入口文件
import './style.css';

console.log('🚀 保险助手前端应用启动...');

// 应用状态
const appState = {
  version: '1.0.0',
  environment: import.meta.env.MODE,
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  initialized: false
};

// 初始化应用
async function initializeApp() {
  console.log('📱 初始化保险助手应用...');
  
  try {
    // 检查API连接
    const healthCheck = await checkApiHealth();
    
    if (healthCheck.healthy) {
      console.log('✅ API连接正常:', healthCheck);
      updateStatus('api', 'success', 'API连接正常');
    } else {
      console.warn('⚠️ API连接异常:', healthCheck);
      updateStatus('api', 'warning', 'API连接异常');
    }
    
    // 检查用户登录状态
    const user = await checkUserSession();
    if (user) {
      console.log('👤 用户已登录:', user.name);
      updateUserUI(user);
    }
    
    appState.initialized = true;
    console.log('🎉 应用初始化完成');
    
  } catch (error) {
    console.error('❌ 应用初始化失败:', error);
    updateStatus('app', 'error', '应用初始化失败');
  }
}

// 检查API健康状态
async function checkApiHealth() {
  try {
    const response = await fetch(`${appState.apiBaseUrl}/health`);
    if (response.ok) {
      return await response.json();
    }
    return { healthy: false, message: 'API响应异常' };
  } catch (error: any) {
    return { healthy: false, message: 'API连接失败', error: error.message };
  }
}

// 检查用户会话
async function checkUserSession() {
  try {
    const token = localStorage.getItem('auth_token');
    if (!token) return null;
    
    const response = await fetch(`${appState.apiBaseUrl}/auth/me`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    if (response.ok) {
      return await response.json();
    }
    return null;
  } catch (error) {
    console.error('用户会话检查失败:', error);
    return null;
  }
}

// 更新状态显示
function updateStatus(component: string, status: 'success' | 'warning' | 'error', message: string) {
  const statusElement = document.getElementById(`${component}Status`);
  if (statusElement) {
    statusElement.textContent = message;
    statusElement.className = `status-${status}`;
  }
}

// 更新用户界面
function updateUserUI(user: any) {
  const userElements = document.querySelectorAll('.user-info');
  userElements.forEach(el => {
    if (el instanceof HTMLElement) {
      el.textContent = user.name || user.email;
    }
  });
}

// 全局工具函数
window.InsuranceAssistant = {
  version: appState.version,
  checkHealth: checkApiHealth,
  getUser: checkUserSession,
  initialize: initializeApp
};

// 导出模块
export { initializeApp, checkApiHealth, checkUserSession };

// 启动应用
if (import.meta.env.PROD) {
  initializeApp();
}