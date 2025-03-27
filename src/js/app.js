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
  
  // 如果元素存在，则加载选项
  if (paperTypeSelect) {
    // 清空现有选项
    paperTypeSelect.innerHTML = '';
    
    // 添加选项
    paperTypeOptions.forEach(option => {
      const optElement = document.createElement('option');
      optElement.value = option.value;
      optElement.textContent = option.label;
      paperTypeSelect.appendChild(optElement);
    });
    
    // 选择默认值
    paperTypeSelect.value = '';
    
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

// 强制显示所有选项
function forceDisplayOptions() {
    const paperTypeSelect = document.getElementById('paper-type');
    if (!paperTypeSelect) return;

    // 保存当前选中的值
    const currentValue = paperTypeSelect.value;

    // 清空现有选项
    paperTypeSelect.innerHTML = '';

    // 添加基础纸张选项组
    const basicGroup = document.createElement('optgroup');
    basicGroup.label = '基础纸张';
    basicGroup.appendChild(createOption('lined', '横线纸'));
    basicGroup.appendChild(createOption('grid', '方格纸'));
    basicGroup.appendChild(createOption('dot', '点阵纸'));
    basicGroup.appendChild(createOption('blank', '空白纸'));
    paperTypeSelect.appendChild(basicGroup);

    // 添加中文练习选项组
    const chineseGroup = document.createElement('optgroup');
    chineseGroup.label = '中文练习';
    chineseGroup.appendChild(createOption('mizige', '米字格'));
    chineseGroup.appendChild(createOption('huigongge', '回宫格'));
    chineseGroup.appendChild(createOption('jiugongge', '九宫格'));
    chineseGroup.appendChild(createOption('chinesetianzi', '田字格'));
    paperTypeSelect.appendChild(chineseGroup);

    // 添加特殊用途选项组
    const specialGroup = document.createElement('optgroup');
    specialGroup.label = '特殊用途';
    specialGroup.appendChild(createOption('music', '乐谱纸'));
    specialGroup.appendChild(createOption('isometric', '等距网格'));
    specialGroup.appendChild(createOption('hexagonal', '六边形网格'));
    specialGroup.appendChild(createOption('seyes', '法式田字格'));
    specialGroup.appendChild(createOption('crossgrid', '交叉网格'));
    paperTypeSelect.appendChild(specialGroup);

    // 添加学习笔记选项组
    const noteGroup = document.createElement('optgroup');
    noteGroup.label = '学习笔记';
    noteGroup.appendChild(createOption('cornell', '康奈尔笔记'));
    noteGroup.appendChild(createOption('student_note', '学生笔记'));
    noteGroup.appendChild(createOption('meeting_note', '会议记录'));
    noteGroup.appendChild(createOption('project_planning', '项目规划'));
    paperTypeSelect.appendChild(noteGroup);

    // 添加创意设计选项组
    const creativeGroup = document.createElement('optgroup');
    creativeGroup.label = '创意设计';
    creativeGroup.appendChild(createOption('storyboard', '分镜模板'));
    creativeGroup.appendChild(createOption('sketch', '草图设计'));
    creativeGroup.appendChild(createOption('creative_log', '创意记录'));
    paperTypeSelect.appendChild(creativeGroup);

    // 添加日常记录选项组
    const dailyGroup = document.createElement('optgroup');
    dailyGroup.label = '日常记录';
    dailyGroup.appendChild(createOption('vintage', '复古风格'));
    dailyGroup.appendChild(createOption('minimalist_planner', '简约手账'));
    dailyGroup.appendChild(createOption('children_template', '儿童模板'));
    paperTypeSelect.appendChild(dailyGroup);

    // 恢复之前选中的值
    if (currentValue) {
        paperTypeSelect.value = currentValue;
    } else {
        paperTypeSelect.value = 'lined';
    }
}

// 创建选项的辅助函数
function createOption(value, text) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = text;
    return option;
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 初始化选项
    if (typeof forceDisplayOptions === 'function') {
        forceDisplayOptions();
    }
    
    // 绑定纸张类型快速选择按钮
    const typeButtons = document.querySelectorAll('.paper-type-btn');
    if (typeButtons.length > 0) {
        typeButtons.forEach(button => {
            button.addEventListener('click', function() {
                const type = this.getAttribute('data-type');
                const paperTypeSelect = document.getElementById('paper-type');
                if (paperTypeSelect) {
                    paperTypeSelect.value = type;
                    // 触发change事件
                    const event = new Event('change', { bubbles: true });
                    paperTypeSelect.dispatchEvent(event);
                    console.log('快速选择纸张类型:', type);
                }
            });
        });
    }
}); 