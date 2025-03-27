// 纸张类型选项
const paperTypeOptions = [
  { value: '', label: '空白纸张' },
  { value: 'lined', label: '横线纸' },
  { value: 'grid', label: '方格纸' },
  { value: 'isometric', label: '等距网格纸' },
  { value: 'dot', label: '点状纸' },
  { value: 'hexagon', label: '六边形网格纸' },
  { value: 'cornell', label: '康奈尔笔记纸' },
  { value: 'engineering', label: '工程纸' },
  { value: 'music', label: '五线谱' },
  { value: 'storyboard', label: '分镜纸' },
  { value: 'calligraphy', label: '书法练习纸' },
  { value: 'logarithmic', label: '对数纸' },
  { value: 'polar', label: '极坐标纸' },
  { value: 'mizige', label: '米字格' },
  { value: 'huigongge', label: '回宫格' },
  { value: 'jiugongge', label: '九宫格' },
  { value: 'tianzige', label: '田字格' },
  { value: 'seyes', label: '法式田字格 (Seyes)' },
  { value: 'vintage', label: '复古风格' },
  { value: 'minimalist_planner', label: '简约手账' },
  { value: 'children_template', label: '儿童模板' }
]; 

// 加载纸张类型选项到下拉列表
document.addEventListener('DOMContentLoaded', function() {
  const paperTypeSelect = document.getElementById('paperType');
  
  // 如果元素存在，并且还没有初始化过，则加载选项
  if (paperTypeSelect && !window.optionsInitialized) {
    // 检查是否已经有选项
    if (paperTypeSelect.options.length === 0) {
      // 添加选项
      paperTypeOptions.forEach(option => {
        const optElement = document.createElement('option');
        optElement.value = option.value;
        optElement.textContent = option.label;
        paperTypeSelect.appendChild(optElement);
      });
      
      // 选择默认值
      paperTypeSelect.value = '';
    }
    
    // 添加变更事件监听器
    paperTypeSelect.addEventListener('change', function() {
      // 更新纸张类型设置
      window.paperSettings.type = this.value;
      
      // 重新生成纸张
      if (typeof window.createPaper === 'function') {
        window.createPaper();
      }
    });
  }
}); 