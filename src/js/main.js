/**
 * 一页纸Easypaper - 主页脚本
 * 负责首页的模板点击事件和页面交互
 */

document.addEventListener('DOMContentLoaded', function() {
  // 获取所有模板卡片
  const templateCards = document.querySelectorAll('.template-card');
  
  // 为每个模板卡片添加点击事件
  templateCards.forEach(card => {
    card.addEventListener('click', function() {
      // 获取模板类型
      const templateType = this.getAttribute('data-template');
      
      // 如果模板类型为空，则返回
      if (!templateType) return;
      
      // 获取模板名称
      const templateName = this.querySelector('h3').textContent.trim();
      
      // 保存模板类型到本地存储以便在编辑器页面使用
      saveTemplateToLocalStorage(templateType, templateName);
      
      // 跳转到编辑器页面
      window.location.href = '/editor.html';
    });
  });
  
  /**
   * 保存模板信息到本地存储
   * @param {string} templateType - 模板类型标识符
   * @param {string} templateName - 模板显示名称
   */
  function saveTemplateToLocalStorage(templateType, templateName) {
    // 创建模板对象
    const templateData = {
      type: templateType,
      name: templateName,
      timestamp: new Date().toISOString()
    };
    
    // 将模板信息保存到本地存储
    localStorage.setItem('selected_template', JSON.stringify(templateData));
    
    // 保存模板到最近使用的模板列表
    addTemplateToHistory(templateData);
  }
  
  /**
   * 将模板添加到历史记录
   * @param {Object} templateData - 模板数据对象
   */
  function addTemplateToHistory(templateData) {
    // 获取现有的历史记录
    let history = JSON.parse(localStorage.getItem('template_history') || '[]');
    
    // 检查是否已存在相同类型的模板
    const existingIndex = history.findIndex(item => item.type === templateData.type);
    
    // 如果存在，则移除旧记录
    if (existingIndex !== -1) {
      history.splice(existingIndex, 1);
    }
    
    // 将新模板添加到历史记录的开头
    history.unshift(templateData);
    
    // 限制历史记录数量为10个
    history = history.slice(0, 10);
    
    // 保存更新后的历史记录
    localStorage.setItem('template_history', JSON.stringify(history));
  }
  
  // 检查是否有通知需要显示
  checkForNotifications();
  
  /**
   * 检查是否有通知需要显示
   */
  function checkForNotifications() {
    // 示例：检查是否是用户首次访问
    const isFirstVisit = !localStorage.getItem('has_visited');
    
    if (isFirstVisit) {
      // 标记用户已访问
      localStorage.setItem('has_visited', 'true');
      
      // 显示欢迎消息
      showWelcomeMessage();
    }
  }
  
  /**
   * 显示欢迎消息
   */
  function showWelcomeMessage() {
    // 检查是否已有通知元素
    if (document.querySelector('.notification')) return;
    
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = 'notification fixed bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg z-50 max-w-md';
    notification.innerHTML = `
      <div class="flex items-start">
        <div class="bg-blue-100 p-2 rounded-full mr-3">
          <i class="fas fa-bell text-blue-500"></i>
        </div>
        <div class="flex-grow">
          <h4 class="font-medium text-gray-800 mb-1">欢迎使用纸由我！</h4>
          <p class="text-gray-600 text-sm mb-3">探索我们的模板，创建专属于您的打印纸张。有任何问题，请查看使用指南或联系我们。</p>
          <button class="notification-close text-sm text-blue-500 hover:text-blue-700">知道了</button>
        </div>
      </div>
    `;
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 添加关闭事件
    notification.querySelector('.notification-close').addEventListener('click', function() {
      notification.classList.add('opacity-0');
      setTimeout(() => {
        notification.remove();
      }, 300);
    });
    
    // 自动关闭通知（8秒后）
    setTimeout(() => {
      if (notification.parentNode) {
        notification.classList.add('opacity-0');
        setTimeout(() => {
          if (notification.parentNode) {
            notification.remove();
          }
        }, 300);
      }
    }, 8000);
    
    // 添加淡入淡出过渡效果
    notification.style.transition = 'opacity 0.3s ease';
  }
}); 