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
    if (!paperTypeSelect) {
        console.error('找不到paper-type下拉菜单');
        return;
    }
    
    console.log('开始设置纸张类型选项，当前选中值:', paperTypeSelect.value);
    
    // 如果选项已经初始化并且数量正确，则不重新创建
    if (window.optionsInitialized && paperTypeSelect.options.length > 20) {
        console.log('选项已完全初始化，不需要重新设置');
        return;
    }

    // 保存当前选中的值
    const currentValue = paperTypeSelect.value || 'lined';  // 默认选中横线纸
    console.log('保存当前选中值:', currentValue);

    // 清空现有选项
    paperTypeSelect.innerHTML = '';

    // 定义所有纸张类型
    const paperTypes = {
        basic: [
            { value: 'lined', text: '横线纸', i18n: 'paperTypes.lined' },
            { value: 'grid', text: '方格纸', i18n: 'paperTypes.grid' },
            { value: 'dot', text: '点阵纸', i18n: 'paperTypes.dot' },
            { value: 'blank', text: '空白纸', i18n: 'paperTypes.blank' }
        ],
        chinese: [
            { value: 'mizige', text: '米字格', i18n: 'paperTypes.mizige' },
            { value: 'huigongge', text: '回宫格', i18n: 'paperTypes.huigongge' },
            { value: 'jiugongge', text: '九宫格', i18n: 'paperTypes.jiugongge' },
            { value: 'chinesetianzi', text: '田字格', i18n: 'paperTypes.chinesetianzi' }
        ],
        special: [
            { value: 'music', text: '乐谱纸', i18n: 'paperTypes.music' },
            { value: 'isometric', text: '等距网格', i18n: 'paperTypes.isometric' },
            { value: 'hexagonal', text: '六边形网格', i18n: 'paperTypes.hexagonal' },
            { value: 'seyes', text: '法式田字格', i18n: 'paperTypes.seyes' },
            { value: 'crossgrid', text: '交叉网格', i18n: 'paperTypes.crossgrid' }
        ],
        notes: [
            { value: 'cornell', text: '康奈尔笔记', i18n: 'paperTypes.cornell' },
            { value: 'student_note', text: '学生笔记', i18n: 'paperTypes.studentNote' },
            { value: 'meeting_note', text: '会议记录', i18n: 'paperTypes.meetingNote' },
            { value: 'project_planning', text: '项目规划', i18n: 'paperTypes.projectPlanning' }
        ],
        creative: [
            { value: 'storyboard', text: '分镜模板', i18n: 'paperTypes.storyboard' },
            { value: 'sketch', text: '草图设计', i18n: 'paperTypes.sketch' },
            { value: 'creative_log', text: '创意记录', i18n: 'paperTypes.creativeLog' }
        ],
        daily: [
            { value: 'vintage', text: '复古风格', i18n: 'paperTypes.vintageNote' },
            { value: 'minimalist_planner', text: '简约手账', i18n: 'paperTypes.minimalJournal' },
            { value: 'children_template', text: '儿童模板', i18n: 'paperTypes.childrenDrawing' }
        ]
    };

    // 创建所有分组
    const groups = {
        basic: { label: '基础纸张', i18n: 'paperTypes.basic' },
        chinese: { label: '中文练习', i18n: 'paperTypes.chineseExercises' },
        special: { label: '特殊用途', i18n: 'paperTypes.specialPurpose' },
        notes: { label: '学习笔记', i18n: 'paperTypes.learningNotes' },
        creative: { label: '创意设计', i18n: 'paperTypes.creativeDesign' },
        daily: { label: '日常记录', i18n: 'paperTypes.dailyRecord' }
    };

    // 添加所有组和选项
    for (const groupKey in groups) {
        const groupInfo = groups[groupKey];
        const groupElement = document.createElement('optgroup');
        groupElement.label = groupInfo.label;
        groupElement.setAttribute('data-i18n', groupInfo.i18n);
        paperTypeSelect.appendChild(groupElement);

        // 添加该组的所有选项
        if (paperTypes[groupKey]) {
            paperTypes[groupKey].forEach(option => {
                const optElement = document.createElement('option');
                optElement.value = option.value;
                optElement.textContent = option.text;
                optElement.setAttribute('data-i18n', option.i18n);
                
                // 调试：特别关注横线纸选项
                if (option.value === 'lined') {
                    console.log('添加横线纸选项');
                }
                
                groupElement.appendChild(optElement);
            });
        }
    }

    // 恢复之前选中的值
    try {
        console.log('尝试设置选中值为:', currentValue);
        paperTypeSelect.value = currentValue;
        if (paperTypeSelect.value !== currentValue) {
            console.warn('无法恢复之前的选中值，默认选择横线纸');
            // 手动遍历所有选项寻找横线纸
            for (let i = 0; i < paperTypeSelect.options.length; i++) {
                if (paperTypeSelect.options[i].value === 'lined') {
                    paperTypeSelect.selectedIndex = i;
                    break;
                }
            }
        }
    } catch (e) {
        console.error('设置选中值时出错:', e);
    }

    // 标记选项已初始化
    window.optionsInitialized = true;
    console.log('纸张类型选项设置完成，总选项数:', paperTypeSelect.options.length);
}

// 页面加载完成后初始化
window.addEventListener('load', function() {
    console.log('页面完全加载，开始初始化选项');
    
    // 初始化选项
    if (typeof forceDisplayOptions === 'function') {
        forceDisplayOptions();
        console.log('选项初始化完成');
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