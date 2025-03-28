/**
 * 一页纸Easypaper - 主页入口文件
 * 简化版 - 只保留纸张预览核心功能
 */

// 立即执行函数
(function() {
    // 毫米转像素的转换比例
    const MM_TO_PX = 3.78;

    // 恢复纸张类型选择框功能
    window.resetPaperTypeSelect = function resetPaperTypeSelect() {
        console.log('开始重建纸张类型选择框...');
        const paperTypeSelect = document.getElementById('paper-type');
        if (!paperTypeSelect) {
            console.error('找不到纸张类型选择框元素');
            return;
        }

        // 检查是否有缺失选项组
        const requiredGroups = ['basic', 'chineseExercises', 'specialPurpose', 'learningNotes', 'creativeDesign', 'dailyRecord'];
        const existingGroups = Array.from(paperTypeSelect.querySelectorAll('optgroup')).map(group => 
            group.getAttribute('data-i18n')?.replace('paperTypes.', '') || ''
        );
        
        // 记录当前选中的值
        const currentValue = paperTypeSelect.value;
        
        // 检查是否所有必需的组都存在
        const missingGroups = requiredGroups.filter(group => !existingGroups.includes(group));
        if (missingGroups.length > 0) {
            console.warn('检测到缺失的选项组:', missingGroups);
            
            // 定义所有纸张类型选项
            const allPaperTypes = [
                // 基础纸张
                { value: 'blank', i18nKey: 'paperTypes.blank', group: 'basic', isDefault: false },
                { value: 'lined', i18nKey: 'paperTypes.lined', group: 'basic', isDefault: true },
                { value: 'grid', i18nKey: 'paperTypes.grid', group: 'basic', isDefault: false },
                { value: 'dot', i18nKey: 'paperTypes.dot', group: 'basic', isDefault: false },
                
                // 中文练习
                { value: 'mizige', i18nKey: 'paperTypes.mizige', group: 'chineseExercises', isDefault: false },
                { value: 'huigongge', i18nKey: 'paperTypes.huigongge', group: 'chineseExercises', isDefault: false },
                { value: 'jiugongge', i18nKey: 'paperTypes.jiugongge', group: 'chineseExercises', isDefault: false },
                { value: 'chinesetianzi', i18nKey: 'paperTypes.chinesetianzi', group: 'chineseExercises', isDefault: false },
                
                // 特殊用途
                { value: 'music', i18nKey: 'paperTypes.music', group: 'specialPurpose', isDefault: false },
                { value: 'isometric', i18nKey: 'paperTypes.isometric', group: 'specialPurpose', isDefault: false },
                { value: 'hexagonal', i18nKey: 'paperTypes.hexagonal', group: 'specialPurpose', isDefault: false },
                { value: 'seyes', i18nKey: 'paperTypes.seyes', group: 'specialPurpose', isDefault: false },
                { value: 'crossgrid', i18nKey: 'paperTypes.crossgrid', group: 'specialPurpose', isDefault: false },
                
                // 学习笔记
                { value: 'cornell', i18nKey: 'paperTypes.cornell', group: 'learningNotes', isDefault: false },
                { value: 'student_note', i18nKey: 'paperTypes.studentNote', group: 'learningNotes', isDefault: false },
                { value: 'meeting_note', i18nKey: 'paperTypes.meetingNote', group: 'learningNotes', isDefault: false },
                { value: 'project_planning', i18nKey: 'paperTypes.projectPlanning', group: 'learningNotes', isDefault: false },
                
                // 创意设计
                { value: 'storyboard', i18nKey: 'paperTypes.storyboard', group: 'creativeDesign', isDefault: false },
                { value: 'sketch', i18nKey: 'paperTypes.sketch', group: 'creativeDesign', isDefault: false },
                { value: 'creative_log', i18nKey: 'paperTypes.creativeLog', group: 'creativeDesign', isDefault: false },
                
                // 日常记录
                { value: 'vintage', i18nKey: 'paperTypes.vintageNote', group: 'dailyRecord', isDefault: false },
                { value: 'minimalist_planner', i18nKey: 'paperTypes.minimalJournal', group: 'dailyRecord', isDefault: false },
                { value: 'children_template', i18nKey: 'paperTypes.childrenDrawing', group: 'dailyRecord', isDefault: false }
            ];
            
            // 清空现有选项 
            paperTypeSelect.innerHTML = '';
            
            // 根据组创建选项
            const groupLabels = {
                'basic': 'Basic Papers',
                'chineseExercises': 'Chinese Exercises',
                'specialPurpose': 'Special Purpose',
                'learningNotes': 'Learning Notes',
                'creativeDesign': 'Creative Design',
                'dailyRecord': 'Daily Record'
            };
            
            // 检查当前语言
            const currentLang = document.documentElement.lang || 'zh';
            
            // 创建分组和选项
            requiredGroups.forEach(groupKey => {
                const optgroup = document.createElement('optgroup');
                optgroup.setAttribute('label', groupLabels[groupKey] || groupKey);
                optgroup.setAttribute('data-i18n', `paperTypes.${groupKey}`);
                
                // 添加该组的选项
                const groupOptions = allPaperTypes.filter(type => type.group === groupKey);
                groupOptions.forEach(option => {
                    const optElement = document.createElement('option');
                    optElement.value = option.value;
                    optElement.setAttribute('data-i18n', option.i18nKey);
                    
                    // 根据当前语言设置文本
                    if (currentLang === 'en') {
                        // 英文名称
                        const englishTexts = {
                            'blank': 'Blank Paper',
                            'lined': 'Lined Paper',
                            'grid': 'Grid Paper',
                            'dot': 'Dot Grid',
                            'mizige': 'Mi Zi Ge',
                            'huigongge': 'Hui Gong Ge',
                            'jiugongge': 'Jiu Gong Ge',
                            'chinesetianzi': 'Tian Zi Ge',
                            'music': 'Music Sheet',
                            'isometric': 'Isometric Grid',
                            'hexagonal': 'Hexagonal Grid',
                            'seyes': 'French Ruled',
                            'crossgrid': 'Cross Grid',
                            'cornell': 'Cornell Notes',
                            'student_note': 'Student Notes',
                            'meeting_note': 'Meeting Notes',
                            'project_planning': 'Project Planning',
                            'storyboard': 'Storyboard',
                            'sketch': 'Sketch Design',
                            'creative_log': 'Creative Log',
                            'vintage': 'Vintage Style',
                            'minimalist_planner': 'Minimal Journal',
                            'children_template': 'Children\'s Template'
                        };
                        optElement.textContent = englishTexts[option.value] || option.value;
                    } else {
                        // 中文名称
                        const chineseTexts = {
                            'blank': '空白纸',
                            'lined': '横线纸',
                            'grid': '方格纸',
                            'dot': '点阵纸',
                            'mizige': '米字格',
                            'huigongge': '回宫格',
                            'jiugongge': '九宫格',
                            'chinesetianzi': '田字格',
                            'music': '乐谱纸',
                            'isometric': '等距网格',
                            'hexagonal': '六边形网格',
                            'seyes': '法式田字格',
                            'crossgrid': '交叉网格',
                            'cornell': '康奈尔笔记',
                            'student_note': '学生笔记',
                            'meeting_note': '会议记录',
                            'project_planning': '项目规划',
                            'storyboard': '分镜模板',
                            'sketch': '草图设计',
                            'creative_log': '创意记录',
                            'vintage': '复古风格',
                            'minimalist_planner': '简约手账',
                            'children_template': '儿童模板'
                        };
                        optElement.textContent = chineseTexts[option.value] || option.value;
                    }
                    
                    // 设置默认选中状态
                    if (option.isDefault) {
                        optElement.selected = true;
                    }
                    
                    optgroup.appendChild(optElement);
                });
                
                paperTypeSelect.appendChild(optgroup);
            });
            
            // 恢复之前的选择
            if (currentValue) {
                paperTypeSelect.value = currentValue;
            } else {
                // 如果没有之前的选择，默认选择lined
                paperTypeSelect.value = 'lined';
            }
            
            console.log('纸张类型选择框重建完成');
        } else {
            console.log('所有选项组已存在，无需重建');
        }
    };

    // 获取纸张尺寸（毫米）
    function getPaperDimensions(paperSize) {
        switch(paperSize) {
            case 'a3':
                return { width: 297, height: 420 };
            case 'a4':
                return { width: 210, height: 297 };
            case 'a5':
                return { width: 148, height: 210 };
            case 'b4':
                return { width: 250, height: 353 };
            case 'b5':
                return { width: 176, height: 250 };
            case 'letter':
                return { width: 216, height: 279 };
            case 'legal':
                return { width: 216, height: 356 };
            case 'tabloid':
                return { width: 279, height: 432 };
            case 'executive':
                return { width: 184, height: 267 };
            default:
                return { width: 210, height: 297 }; // 默认A4尺寸
        }
    }

    // 获取当前设置
    function getSettings() {
        const paperTypeSelect = document.getElementById('paper-type');
        const paperSizeSelect = document.getElementById('paper-size');
        
        if (!paperTypeSelect || !paperSizeSelect) {
            console.error('找不到必要的设置元素');
            return null;
        }

        // 检查基础纸张组是否有选项
        const basicGroup = paperTypeSelect.querySelector('optgroup[data-i18n="paperTypes.basic"]');
        if (basicGroup && basicGroup.querySelectorAll('option').length === 0) {
            console.warn('检测到基础纸张选项丢失，尝试恢复');
            
            // 使用resetPaperTypeSelect函数恢复
            if (typeof window.resetPaperTypeSelect === 'function') {
                console.log('通过resetPaperTypeSelect函数恢复');
                window.resetPaperTypeSelect();
            }
        }

        // 安全获取选中值
        let paperType = 'lined'; // 默认值
        try {
            paperType = paperTypeSelect.value || 'lined';
            console.log('获取到纸张类型:', paperType);
        } catch (e) {
            console.error('获取纸张类型出错:', e);
        }

        const paperSize = paperSizeSelect.value;
        const dimensions = getPaperDimensions(paperSize);
        
        // 获取其他设置元素的值
        const lineColor = document.getElementById('line-color')?.value || '#000000';
        const lineStyle = document.getElementById('line-style')?.value || 'solid';
        const lineSpacing = parseFloat(document.getElementById('line-spacing')?.value) || 10;
        const lineWidth = parseFloat(document.getElementById('line-width')?.value) || 0.5;
        const marginTop = parseFloat(document.getElementById('margin-top')?.value) || 20;
        const marginRight = parseFloat(document.getElementById('margin-right')?.value) || 20;
        const marginBottom = parseFloat(document.getElementById('margin-bottom')?.value) || 20;
        const marginLeft = parseFloat(document.getElementById('margin-left')?.value) || 20;
        const backgroundColor = document.getElementById('background-color')?.value || '#ffffff';
        
        const settings = {
            paperType: paperType,
            paperSize: paperSize,
            width: dimensions.width,
            height: dimensions.height,
            lineColor: lineColor,
            lineStyle: lineStyle,
            lineSpacing: lineSpacing,
            lineWidth: lineWidth,
            marginTop: marginTop,
            marginRight: marginRight,
            marginBottom: marginBottom,
            marginLeft: marginLeft,
            backgroundColor: backgroundColor,
        };
        
        console.log('获取设置完成, 纸张类型:', settings.paperType); 
        return settings;
    }

    // 获取线条样式
    function getLineStyle(style, width) {
        console.log('获取线条样式:', style, '线宽:', width);
        switch(style) {
            case 'dashed':
                // 增强虚线效果 - 使用更明显的间距
                const dashLength = Math.max(width * 6, 3);
                const dashGap = Math.max(width * 3, 2);
                console.log('应用虚线样式:', `${dashLength},${dashGap}`);
                return `${dashLength},${dashGap}`;
            case 'dotted':
                // 增强点线效果 - 减小点的长度，增加间距
                const dotLength = Math.max(width, 1);
                const dotGap = Math.max(width * 3, 2);
                console.log('应用点线样式:', `${dotLength},${dotGap}`);
                return `${dotLength},${dotGap}`;
            default:
                console.log('应用实线样式');
                return ''; // solid
        }
    }

    // 计算完整格子数量
    function calculateGridCount(totalSpace, gridSize) {
        return Math.floor(totalSpace / gridSize);
    }

    // 渲染纸张
    function renderPaper() {
        const container = document.getElementById('paper-preview');
        if (!container) {
            console.error('找不到预览容器');
            return;
        }

        const settings = getSettings();
        if (!settings) {
            console.error('无法获取设置');
            return;
        }

        // 添加更详细的日志
        console.log('开始渲染纸张：', {
            类型: settings.paperType,
            尺寸: settings.paperSize,
            宽度: settings.width,
            高度: settings.height,
            线条颜色: settings.lineColor,
            线条样式: settings.lineStyle,
            线条宽度: settings.lineWidth,
            背景颜色: settings.backgroundColor, // 特别强调背景颜色
            上边距: settings.marginTop,
            右边距: settings.marginRight,
            下边距: settings.marginBottom,
            左边距: settings.marginLeft,
            当前语言: document.documentElement.lang || 'zh'
        });

        const width = Math.round(settings.width * MM_TO_PX);
        const height = Math.round(settings.height * MM_TO_PX);
        const marginTop = Math.round(settings.marginTop * MM_TO_PX);
        const marginRight = Math.round(settings.marginRight * MM_TO_PX);
        const marginBottom = Math.round(settings.marginBottom * MM_TO_PX);
        const marginLeft = Math.round(settings.marginLeft * MM_TO_PX);
        const lineSpacing = Math.round(settings.lineSpacing * MM_TO_PX);

        // 计算可用空间中完整格子数量
        const horizontalGrids = calculateGridCount(width - marginLeft - marginRight, lineSpacing);
        const verticalGrids = calculateGridCount(height - marginTop - marginBottom, lineSpacing);

        // 记录生成SVG的参数
        console.log('SVG参数：', {
            宽度像素: width,
            高度像素: height,
            背景颜色: settings.backgroundColor,
            边距像素: {
                上: marginTop,
                右: marginRight,
                下: marginBottom,
                左: marginLeft
            }
        });

        // 创建SVG基础结构
        let svgContent = `
            <svg class="transform-none" 
                 style="transform:none;display:block" 
                 width="${width}" 
                 height="${height}" 
                 viewBox="0 0 ${width} ${height}">
                
                <!-- 背景 -->
                <rect x="0" y="0" width="${width}" height="${height}" fill="${settings.backgroundColor}"></rect>
                
                <!-- 边距指示线 -->
                <g stroke="#cccccc" stroke-width="0.5" stroke-dasharray="5,5">
                    <line x1="0" y1="${marginTop}" x2="${width}" y2="${marginTop}"></line>
                    <line x1="${width - marginRight}" y1="0" x2="${width - marginRight}" y2="${height}"></line>
                    <line x1="0" y1="${height - marginBottom}" x2="${width}" y2="${height - marginBottom}"></line>
                    <line x1="${marginLeft}" y1="0" x2="${marginLeft}" y2="${height}"></line>
                </g>`;

        const strokeDasharray = getLineStyle(settings.lineStyle, settings.lineWidth);
        const strokeAttrs = `stroke="${settings.lineColor}" stroke-width="${settings.lineWidth}" ${strokeDasharray ? `stroke-dasharray="${strokeDasharray}"` : ''}`;
        
        // 记录线条样式属性
        console.log('线条样式属性:', {
            颜色: settings.lineColor,
            宽度: settings.lineWidth,
            样式: settings.lineStyle,
            SVG属性: strokeAttrs
        });

        // 根据纸张类型添加不同的线条
        console.log('渲染纸张类型:', settings.paperType);

        switch (settings.paperType) {
            case 'lined': {
                console.log('渲染横线纸'); // 添加日志
                svgContent += `<g ${strokeAttrs}>`;
                // 绘制水平横线
                for (let i = 0; i <= verticalGrids; i++) {
                    const y = marginTop + i * lineSpacing;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                }
                svgContent += `</g>`;
                break;
            }
            
            case 'blank': {
                console.log('渲染空白纸'); // 添加日志
                // 空白纸不需要添加线条
                break;
            }
            
            case 'grid': {
                console.log('渲染方格纸'); // 添加日志
                svgContent += `<g ${strokeAttrs}>`;
                // 垂直线
                for (let i = 0; i <= horizontalGrids; i++) {
                    const x = marginLeft + i * lineSpacing;
                    svgContent += `<line x1="${x}" y1="${marginTop}" x2="${x}" y2="${marginTop + verticalGrids * lineSpacing}"></line>`;
                }
                // 水平线
                for (let i = 0; i <= verticalGrids; i++) {
                    const y = marginTop + i * lineSpacing;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${marginLeft + horizontalGrids * lineSpacing}" y2="${y}"></line>`;
                }
                svgContent += `</g>`;
                break;
            }

            case 'dot': {
                console.log('渲染点阵纸'); // 添加日志
                svgContent += `<g fill="${settings.lineColor}">`;
                for (let i = 0; i <= horizontalGrids; i++) {
                    for (let j = 0; j <= verticalGrids; j++) {
                        const x = marginLeft + i * lineSpacing;
                        const y = marginTop + j * lineSpacing;
                        svgContent += `<circle cx="${x}" cy="${y}" r="${settings.lineWidth}"></circle>`;
                    }
                }
                svgContent += `</g>`;
                break;
            }

            case 'mizige': {
                console.log('渲染米字格'); // 添加日志
                const miziSize = lineSpacing * 3;
                const miziHCount = calculateGridCount(width - marginLeft - marginRight, miziSize);
                const miziVCount = calculateGridCount(height - marginTop - marginBottom, miziSize);
                
                svgContent += `<g ${strokeAttrs}>`;
                for (let i = 0; i < miziHCount; i++) {
                    for (let j = 0; j < miziVCount; j++) {
                        const x = marginLeft + i * miziSize;
                        const y = marginTop + j * miziSize;
                        // 外框
                        svgContent += `<rect x="${x}" y="${y}" width="${miziSize}" height="${miziSize}" fill="none"/>`;
                        // 对角线
                        svgContent += `
                            <line x1="${x}" y1="${y}" x2="${x + miziSize}" y2="${y + miziSize}"/>
                            <line x1="${x + miziSize}" y1="${y}" x2="${x}" y2="${y + miziSize}"/>
                        `;
                        // 十字线
                        svgContent += `
                            <line x1="${x + miziSize/2}" y1="${y}" x2="${x + miziSize/2}" y2="${y + miziSize}"/>
                            <line x1="${x}" y1="${y + miziSize/2}" x2="${x + miziSize}" y2="${y + miziSize/2}"/>
                        `;
                    }
                }
                svgContent += `</g>`;
                break;
            }

            case 'huigongge': {
                console.log('渲染回宫格'); // 添加日志
                const cellSize = lineSpacing * 3;
                const hCount = calculateGridCount(width - marginLeft - marginRight, cellSize);
                const vCount = calculateGridCount(height - marginTop - marginBottom, cellSize);
                
                svgContent += `<g ${strokeAttrs}>`;
                for (let i = 0; i < hCount; i++) {
                    for (let j = 0; j < vCount; j++) {
                        const x = marginLeft + i * cellSize;
                        const y = marginTop + j * cellSize;
                        // 外框
                        svgContent += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" fill="none"/>`;
                        // 内框
                        const innerMargin = cellSize / 6;
                        svgContent += `<rect x="${x + innerMargin}" y="${y + innerMargin}" 
                                       width="${cellSize - 2 * innerMargin}" height="${cellSize - 2 * innerMargin}" 
                                       fill="none"/>`;
                    }
                }
                svgContent += `</g>`;
                break;
            }

            case 'jiugongge': {
                console.log('渲染九宫格'); // 添加日志
                const cellSize = lineSpacing * 3;
                const hCount = calculateGridCount(width - marginLeft - marginRight, cellSize);
                const vCount = calculateGridCount(height - marginTop - marginBottom, cellSize);
                
                svgContent += `<g ${strokeAttrs}>`;
                for (let i = 0; i < hCount; i++) {
                    for (let j = 0; j < vCount; j++) {
                        const x = marginLeft + i * cellSize;
                        const y = marginTop + j * cellSize;
                        // 外框
                        svgContent += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" fill="none"/>`;
                        // 内部九宫格线
                        const cellThird = cellSize / 3;
                        // 水平分隔线
                        svgContent += `
                            <line x1="${x}" y1="${y + cellThird}" x2="${x + cellSize}" y2="${y + cellThird}"/>
                            <line x1="${x}" y1="${y + 2 * cellThird}" x2="${x + cellSize}" y2="${y + 2 * cellThird}"/>
                        `;
                        // 垂直分隔线
                        svgContent += `
                            <line x1="${x + cellThird}" y1="${y}" x2="${x + cellThird}" y2="${y + cellSize}"/>
                            <line x1="${x + 2 * cellThird}" y1="${y}" x2="${x + 2 * cellThird}" y2="${y + cellSize}"/>
                        `;
                    }
                }
                svgContent += `</g>`;
                break;
            }

            case 'chinesetianzi': {
                console.log('渲染田字格'); // 添加日志
                const cellSize = lineSpacing * 3;
                const hCount = calculateGridCount(width - marginLeft - marginRight, cellSize);
                const vCount = calculateGridCount(height - marginTop - marginBottom, cellSize);
                
                svgContent += `<g ${strokeAttrs}>`;
                for (let i = 0; i < hCount; i++) {
                    for (let j = 0; j < vCount; j++) {
                        const x = marginLeft + i * cellSize;
                        const y = marginTop + j * cellSize;
                        // 外框
                        svgContent += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" fill="none"/>`;
                        // 十字线
                        svgContent += `
                            <line x1="${x + cellSize/2}" y1="${y}" x2="${x + cellSize/2}" y2="${y + cellSize}"/>
                            <line x1="${x}" y1="${y + cellSize/2}" x2="${x + cellSize}" y2="${y + cellSize/2}"/>
                        `;
                    }
                }
                svgContent += `</g>`;
                break;
            }

            case 'music': {
                console.log('渲染乐谱纸'); // 添加日志
                const staffHeight = lineSpacing * 5; // 五线谱高度
                const staffSpacing = lineSpacing * 2; // 五线谱之间的间距
                const staffCount = Math.floor((height - marginTop - marginBottom) / (staffHeight + staffSpacing));
                
                svgContent += `<g ${strokeAttrs}>`;
                for (let i = 0; i < staffCount; i++) {
                    const staffY = marginTop + i * (staffHeight + staffSpacing);
                    // 绘制五条水平线
                    for (let j = 0; j < 5; j++) {
                        const y = staffY + j * lineSpacing;
                        svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                    }
                }
                svgContent += `</g>`;
                break;
            }
            
            case 'isometric': {
                console.log('渲染等距网格'); // 添加日志
                const gridSize = lineSpacing * 1.5;
                const sqrt3 = Math.sqrt(3);
                const height30 = gridSize * 0.5; // sin(30) * hypotenuse
                const width30 = gridSize * sqrt3 * 0.5; // cos(30) * hypotenuse
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 水平线
                for (let y = marginTop; y <= height - marginBottom; y += height30) {
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                }
                
                // 60度角线
                for (let x = marginLeft; x <= width - marginRight; x += width30) {
                    svgContent += `<line x1="${x}" y1="${marginTop}" x2="${x - (height - marginTop - marginBottom) / Math.tan(Math.PI/3)}" y2="${height - marginBottom}"></line>`;
                }
                
                // -60度角线
                for (let x = marginLeft; x <= width - marginRight + (height - marginTop - marginBottom) / Math.tan(Math.PI/3); x += width30) {
                    svgContent += `<line x1="${x}" y1="${marginTop}" x2="${x + (height - marginTop - marginBottom) / Math.tan(Math.PI/3)}" y2="${height - marginBottom}"></line>`;
                }
                
                svgContent += `</g>`;
                break;
            }
            
            case 'hexagonal': {
                console.log('渲染六边形网格'); // 添加日志
                const hexSize = lineSpacing * 2; // 六边形边长
                const hexHeight = hexSize * Math.sqrt(3); 
                const hexWidth = hexSize * 2;
                
                svgContent += `<g ${strokeAttrs}>`;
                
                const cols = Math.ceil((width - marginLeft - marginRight) / (hexWidth * 0.75));
                const rows = Math.ceil((height - marginTop - marginBottom) / hexHeight);
                
                for (let row = 0; row < rows; row++) {
                    for (let col = 0; col < cols; col++) {
                        const offset = (row % 2) * (hexWidth * 0.5);
                        const cx = marginLeft + offset + col * (hexWidth * 0.75);
                        const cy = marginTop + row * hexHeight;
                        
                        // 绘制六边形
                        let points = '';
                        for (let i = 0; i < 6; i++) {
                            const angle = (Math.PI / 3) * i;
                            const px = cx + hexSize * Math.cos(angle);
                            const py = cy + hexSize * Math.sin(angle);
                            points += `${px},${py} `;
                        }
                        svgContent += `<polygon points="${points.trim()}" fill="none" />`;
                    }
                }
                
                svgContent += `</g>`;
                break;
            }
            
            case 'seyes': {
                console.log('渲染法式田字格'); // 添加日志
                const mainSpacing = lineSpacing * 2; // 主要横线间距
                const subSpacing = lineSpacing * 0.5; // 次要线间距
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 主要横线 (粗线)
                for (let y = marginTop; y <= height - marginBottom; y += mainSpacing) {
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}" stroke-width="${settings.lineWidth * 1.5}"></line>`;
                }
                
                // 次要横线 (细线)
                for (let y = marginTop + subSpacing; y <= height - marginBottom; y += subSpacing) {
                    if ((y - marginTop) % mainSpacing !== 0) { // 不与主要线重叠
                        svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}" stroke-width="${settings.lineWidth * 0.7}"></line>`;
                    }
                }
                
                // 垂直线
                const verticalSpacing = mainSpacing;
                for (let x = marginLeft + verticalSpacing; x <= width - marginRight; x += verticalSpacing) {
                    svgContent += `<line x1="${x}" y1="${marginTop}" x2="${x}" y2="${height - marginBottom}" stroke-width="${settings.lineWidth * 0.7}"></line>`;
                }
                
                svgContent += `</g>`;
                break;
            }
            
            case 'crossgrid': {
                console.log('渲染交叉网格'); // 添加日志
                svgContent += `<g ${strokeAttrs}>`;
                // 水平线
                for (let i = 0; i <= verticalGrids; i += 2) {
                    const y = marginTop + i * lineSpacing;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                }
                // 垂直线
                for (let i = 0; i <= horizontalGrids; i += 2) {
                    const x = marginLeft + i * lineSpacing;
                    svgContent += `<line x1="${x}" y1="${marginTop}" x2="${x}" y2="${height - marginBottom}"></line>`;
                }
                svgContent += `</g>`;
                break;
            }

            case 'cornell': {
                console.log('渲染康奈尔笔记'); // 添加日志
                // 左侧区域宽度（约占页面三分之一）
                const leftWidth = (width - marginLeft - marginRight) * 0.3;
                // 底部总结区域高度
                const summaryHeight = (height - marginTop - marginBottom) * 0.2;
                
                svgContent += `<g ${strokeAttrs}>`;
                // 左侧线
                svgContent += `<line x1="${marginLeft + leftWidth}" y1="${marginTop}" x2="${marginLeft + leftWidth}" y2="${height - marginBottom - summaryHeight}"></line>`;
                // 底部线
                svgContent += `<line x1="${marginLeft}" y1="${height - marginBottom - summaryHeight}" x2="${width - marginRight}" y2="${height - marginBottom - summaryHeight}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 右侧区域横线
                const rightStart = marginLeft + leftWidth;
                const linesCount = Math.floor((height - marginTop - marginBottom - summaryHeight) / lineSpacing);
                for (let i = 0; i < linesCount; i++) {
                    const y = marginTop + i * lineSpacing;
                    svgContent += `<line x1="${rightStart}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                }
                
                // 底部总结区域横线
                const summaryLinesCount = Math.floor(summaryHeight / lineSpacing);
                for (let i = 0; i < summaryLinesCount; i++) {
                    const y = height - marginBottom - summaryHeight + i * lineSpacing;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                }
                
                svgContent += `</g>`;
                break;
            }
            
            case 'student_note': {
                console.log('渲染学生笔记'); // 添加日志
                // 顶部标题区域
                const titleHeight = lineSpacing * 2;
                
                svgContent += `<g ${strokeAttrs}>`;
                // 标题下划线
                svgContent += `<line x1="${marginLeft}" y1="${marginTop + titleHeight}" x2="${width - marginRight}" y2="${marginTop + titleHeight}" stroke-width="${settings.lineWidth * 1.5}"></line>`;
                
                // 页面横线
                const linesCount = Math.floor((height - marginTop - marginBottom - titleHeight) / lineSpacing);
                for (let i = 0; i < linesCount; i++) {
                    const y = marginTop + titleHeight + i * lineSpacing;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                }
                
                // 左侧边界垂直线
                svgContent += `<line x1="${marginLeft + lineSpacing}" y1="${marginTop + titleHeight}" x2="${marginLeft + lineSpacing}" y2="${height - marginBottom}" stroke-width="${settings.lineWidth * 0.7}"></line>`;
                
                svgContent += `</g>`;
                break;
            }
            
            case 'meeting_note': {
                console.log('渲染会议记录'); // 添加日志
                // 顶部信息区高度
                const infoHeight = lineSpacing * 4;
                // 底部总结区高度
                const summaryHeight = lineSpacing * 4;
                
                svgContent += `<g ${strokeAttrs}>`;
                // 信息区域分隔线
                svgContent += `<line x1="${marginLeft}" y1="${marginTop + infoHeight}" x2="${width - marginRight}" y2="${marginTop + infoHeight}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 信息区域内部分隔线
                svgContent += `<line x1="${marginLeft + (width - marginLeft - marginRight) * 0.5}" y1="${marginTop}" x2="${marginLeft + (width - marginLeft - marginRight) * 0.5}" y2="${marginTop + infoHeight}" stroke-width="${settings.lineWidth * 0.7}"></line>`;
                svgContent += `<line x1="${marginLeft}" y1="${marginTop + infoHeight/2}" x2="${width - marginRight}" y2="${marginTop + infoHeight/2}" stroke-width="${settings.lineWidth * 0.7}"></line>`;
                
                // 总结区域分隔线
                svgContent += `<line x1="${marginLeft}" y1="${height - marginBottom - summaryHeight}" x2="${width - marginRight}" y2="${height - marginBottom - summaryHeight}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 内容区域横线
                const contentStartY = marginTop + infoHeight;
                const contentEndY = height - marginBottom - summaryHeight;
                const contentLinesCount = Math.floor((contentEndY - contentStartY) / lineSpacing);
                for (let i = 0; i <= contentLinesCount; i++) {
                    const y = contentStartY + i * lineSpacing;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                }
                
                // 总结区域横线
                const summaryLinesCount = Math.floor(summaryHeight / lineSpacing);
                for (let i = 0; i <= summaryLinesCount; i++) {
                    const y = height - marginBottom - summaryHeight + i * lineSpacing;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                }
                
                svgContent += `</g>`;
                break;
            }
            
            case 'project_planning': {
                console.log('渲染项目规划'); // 添加日志
                // 顶部标题区高度
                const titleHeight = lineSpacing * 2;
                // 左侧任务列表宽度
                const taskWidth = (width - marginLeft - marginRight) * 0.3;
                // 任务区域行高
                const taskRowHeight = lineSpacing * 1.5;
                
                svgContent += `<g ${strokeAttrs}>`;
                // 标题分隔线
                svgContent += `<line x1="${marginLeft}" y1="${marginTop + titleHeight}" x2="${width - marginRight}" y2="${marginTop + titleHeight}" stroke-width="${settings.lineWidth * 1.5}"></line>`;
                
                // 垂直分隔线
                svgContent += `<line x1="${marginLeft + taskWidth}" y1="${marginTop + titleHeight}" x2="${marginLeft + taskWidth}" y2="${height - marginBottom}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 任务行横线
                const maxRows = Math.floor((height - marginTop - marginBottom - titleHeight) / taskRowHeight);
                for (let i = 0; i <= maxRows; i++) {
                    const y = marginTop + titleHeight + i * taskRowHeight;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                }
                
                // 时间列垂直线
                const timeColumns = 6; // 例如6天或6周
                const timeColWidth = (width - marginLeft - marginRight - taskWidth) / timeColumns;
                for (let i = 1; i <= timeColumns; i++) {
                    const x = marginLeft + taskWidth + i * timeColWidth;
                    svgContent += `<line x1="${x}" y1="${marginTop + titleHeight}" x2="${x}" y2="${height - marginBottom}" stroke-width="${settings.lineWidth * 0.7}"></line>`;
                }
                
                svgContent += `</g>`;
                break;
            }
            
            case 'storyboard': {
                console.log('渲染分镜模板'); // 添加日志
                // 每行场景数
                const scenesPerRow = 2;
                // 场景比例（宽高比16:9）
                const sceneRatio = 16/9;
                // 场景间距
                const sceneGap = lineSpacing * 2;
                // 场景下方注释区高度
                const noteHeight = lineSpacing * 3;
                
                // 计算场景尺寸
                const availableWidth = width - marginLeft - marginRight - (scenesPerRow - 1) * sceneGap;
                const sceneWidth = availableWidth / scenesPerRow;
                const sceneHeight = sceneWidth / sceneRatio;
                
                // 计算可容纳的行数
                const rowHeight = sceneHeight + noteHeight + sceneGap;
                const maxRows = Math.floor((height - marginTop - marginBottom + sceneGap) / rowHeight);
                
                svgContent += `<g ${strokeAttrs}>`;
                // 绘制场景框
                for (let row = 0; row < maxRows; row++) {
                    for (let col = 0; col < scenesPerRow; col++) {
                        const x = marginLeft + col * (sceneWidth + sceneGap);
                        const y = marginTop + row * rowHeight;
                        
                        // 场景框
                        svgContent += `<rect x="${x}" y="${y}" width="${sceneWidth}" height="${sceneHeight}" fill="none"/>`;
                        
                        // 注释区域
                        const noteY = y + sceneHeight;
                        svgContent += `<rect x="${x}" y="${noteY}" width="${sceneWidth}" height="${noteHeight}" fill="none"/>`;
                        
                        // 注释区横线
                        for (let i = 1; i < 3; i++) {
                            const lineY = noteY + i * (noteHeight / 3);
                            svgContent += `<line x1="${x}" y1="${lineY}" x2="${x + sceneWidth}" y2="${lineY}" stroke-width="${settings.lineWidth * 0.7}"/>`;
                        }
                    }
                }
                
                svgContent += `</g>`;
                break;
            }
            
            case 'sketch': {
                console.log('渲染草图设计'); // 添加日志
                // 上半部分图像区域
                const drawingHeight = (height - marginTop - marginBottom) * 0.6;
                // 下半部分注释区域
                const noteStartY = marginTop + drawingHeight;
                
                svgContent += `<g ${strokeAttrs}>`;
                // 图像区域边框
                svgContent += `<rect x="${marginLeft}" y="${marginTop}" width="${width - marginLeft - marginRight}" height="${drawingHeight}" fill="none"/>`;
                
                // 图像区域内部网格（较淡）
                const gridSpacing = lineSpacing * 2;
                svgContent += `<g stroke="${settings.lineColor}" stroke-width="${settings.lineWidth * 0.5}" opacity="0.5">`;
                
                // 水平网格线
                for (let y = marginTop + gridSpacing; y < marginTop + drawingHeight; y += gridSpacing) {
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"/>`;
                }
                
                // 垂直网格线
                for (let x = marginLeft + gridSpacing; x < width - marginRight; x += gridSpacing) {
                    svgContent += `<line x1="${x}" y1="${marginTop}" x2="${x}" y2="${marginTop + drawingHeight}"/>`;
                }
                
                svgContent += `</g>`;
                
                // 分隔线
                svgContent += `<line x1="${marginLeft}" y1="${noteStartY}" x2="${width - marginRight}" y2="${noteStartY}" stroke-width="${settings.lineWidth * 1.2}"/>`;
                
                // 注释区域横线
                for (let y = noteStartY + lineSpacing; y < height - marginBottom; y += lineSpacing) {
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"/>`;
                }
                
                svgContent += `</g>`;
                break;
            }
            
            case 'creative_log': {
                console.log('渲染创意记录'); // 添加日志
                // 左侧时间轴宽度
                const timelineWidth = lineSpacing * 3;
                // 时间节点间距
                const eventSpacing = lineSpacing * 5;
                
                svgContent += `<g ${strokeAttrs}>`;
                // 时间轴垂直线
                const timelineX = marginLeft + timelineWidth / 2;
                svgContent += `<line x1="${timelineX}" y1="${marginTop}" x2="${timelineX}" y2="${height - marginBottom}" stroke-width="${settings.lineWidth * 1.2}"/>`;
                
                // 时间节点和横线
                const maxEvents = Math.floor((height - marginTop - marginBottom) / eventSpacing);
                for (let i = 0; i < maxEvents; i++) {
                    const y = marginTop + i * eventSpacing + eventSpacing / 2;
                    
                    // 时间节点圆圈
                    svgContent += `<circle cx="${timelineX}" cy="${y}" r="${lineSpacing * 0.8}" fill="none" stroke-width="${settings.lineWidth * 1.2}"/>`;
                    
                    // 横线（从时间轴到右边缘）
                    const lineY = y + lineSpacing * 1.5;
                    if (lineY < height - marginBottom) {
                        svgContent += `<line x1="${marginLeft + timelineWidth}" y1="${lineY}" x2="${width - marginRight}" y2="${lineY}"/>`;
                    }
                }
                
                svgContent += `</g>`;
                break;
            }
            
            case 'vintage': {
                console.log('渲染复古风格'); // 添加日志
                // 页面边框
                const borderWidth = lineSpacing * 0.5;
                
                svgContent += `<g ${strokeAttrs}>`;
                // 外框装饰边框
                svgContent += `<rect x="${marginLeft + borderWidth}" y="${marginTop + borderWidth}" 
                               width="${width - marginLeft - marginRight - 2*borderWidth}" 
                               height="${height - marginTop - marginBottom - 2*borderWidth}" 
                               fill="none" stroke-width="${settings.lineWidth * 1.2}"/>`;
                
                // 内框
                svgContent += `<rect x="${marginLeft + 3*borderWidth}" y="${marginTop + 3*borderWidth}" 
                               width="${width - marginLeft - marginRight - 6*borderWidth}" 
                               height="${height - marginTop - marginBottom - 6*borderWidth}" 
                               fill="none" stroke-dasharray="${borderWidth},${borderWidth}"/>`;
                
                // 标题区域
                const titleHeight = lineSpacing * 3;
                svgContent += `<line x1="${marginLeft + 2*borderWidth}" y1="${marginTop + titleHeight}" 
                              x2="${width - marginRight - 2*borderWidth}" y2="${marginTop + titleHeight}"/>`;
                
                // 内容区横线
                const contentStartY = marginTop + titleHeight + borderWidth;
                const linesCount = Math.floor((height - contentStartY - marginBottom - 2*borderWidth) / lineSpacing);
                for (let i = 0; i < linesCount; i++) {
                    const y = contentStartY + i * lineSpacing;
                    svgContent += `<line x1="${marginLeft + 4*borderWidth}" y1="${y}" 
                                  x2="${width - marginRight - 4*borderWidth}" y2="${y}" 
                                  stroke-width="${settings.lineWidth * 0.8}" stroke-opacity="0.7"/>`;
                }
                
                // 角落装饰
                const cornerSize = lineSpacing * 1.5;
                // 左上角
                svgContent += `<path d="M${marginLeft + borderWidth} ${marginTop + cornerSize} 
                              Q${marginLeft + borderWidth} ${marginTop + borderWidth} 
                              ${marginLeft + cornerSize} ${marginTop + borderWidth}" 
                              fill="none" stroke-width="${settings.lineWidth * 1.2}"/>`;
                
                // 右上角
                svgContent += `<path d="M${width - marginRight - cornerSize} ${marginTop + borderWidth} 
                              Q${width - marginRight - borderWidth} ${marginTop + borderWidth} 
                              ${width - marginRight - borderWidth} ${marginTop + cornerSize}" 
                              fill="none" stroke-width="${settings.lineWidth * 1.2}"/>`;
                
                // 左下角
                svgContent += `<path d="M${marginLeft + borderWidth} ${height - marginBottom - cornerSize} 
                              Q${marginLeft + borderWidth} ${height - marginBottom - borderWidth} 
                              ${marginLeft + cornerSize} ${height - marginBottom - borderWidth}" 
                              fill="none" stroke-width="${settings.lineWidth * 1.2}"/>`;
                
                // 右下角
                svgContent += `<path d="M${width - marginRight - cornerSize} ${height - marginBottom - borderWidth} 
                              Q${width - marginRight - borderWidth} ${height - marginBottom - borderWidth} 
                              ${width - marginRight - borderWidth} ${height - marginBottom - cornerSize}" 
                              fill="none" stroke-width="${settings.lineWidth * 1.2}"/>`;
                
                svgContent += `</g>`;
                break;
            }
            
            case 'minimalist_planner': {
                console.log('渲染简约手账'); // 添加日志
                // 顶部日期区高度
                const dateHeight = lineSpacing * 3;
                // 任务项行高
                const taskHeight = lineSpacing * 1.5;
                // 左侧时间轴宽度
                const timeWidth = lineSpacing * 5;
                
                svgContent += `<g ${strokeAttrs}>`;
                // 日期区分隔线
                svgContent += `<line x1="${marginLeft}" y1="${marginTop + dateHeight}" 
                              x2="${width - marginRight}" y2="${marginTop + dateHeight}" 
                              stroke-width="${settings.lineWidth * 1.2}"/>`;
                
                // 时间轴垂直线
                svgContent += `<line x1="${marginLeft + timeWidth}" y1="${marginTop + dateHeight}" 
                              x2="${marginLeft + timeWidth}" y2="${height - marginBottom}" 
                              stroke-width="${settings.lineWidth * 0.8}"/>`;
                
                // 任务行横线
                const taskStartY = marginTop + dateHeight;
                const taskRows = Math.floor((height - taskStartY - marginBottom) / taskHeight);
                for (let i = 1; i <= taskRows; i++) {
                    const y = taskStartY + i * taskHeight;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}" 
                                  stroke-width="${settings.lineWidth * 0.6}" stroke-opacity="0.8"/>`;
                }
                
                // 圆点任务标记
                const bulletSize = lineSpacing * 0.3;
                const bulletX = marginLeft + timeWidth + lineSpacing;
                for (let i = 0; i < taskRows; i++) {
                    const bulletY = taskStartY + (i + 0.5) * taskHeight;
                    svgContent += `<circle cx="${bulletX}" cy="${bulletY}" r="${bulletSize}" fill="none"/>`;
                }
                
                svgContent += `</g>`;
                break;
            }
            
            case 'children_template': {
                console.log('渲染儿童模板'); // 添加日志
                // 上半部分绘图区域
                const drawingHeight = (height - marginTop - marginBottom) * 0.6;
                // 下半部分书写区域
                const writingStartY = marginTop + drawingHeight;
                
                svgContent += `<g ${strokeAttrs}>`;
                // 绘图区域边框（圆角矩形）
                const cornerRadius = lineSpacing;
                svgContent += `<rect x="${marginLeft}" y="${marginTop}" 
                               width="${width - marginLeft - marginRight}" 
                               height="${drawingHeight}" rx="${cornerRadius}" ry="${cornerRadius}" 
                               fill="none" stroke-width="${settings.lineWidth * 1.2}"/>`;
                
                // 分隔线
                svgContent += `<line x1="${marginLeft}" y1="${writingStartY + lineSpacing}" 
                              x2="${width - marginRight}" y2="${writingStartY + lineSpacing}" 
                              stroke-width="${settings.lineWidth * 1.2}"/>`;
                
                // 书写区横线（大间距，适合儿童书写）
                const writingLinesSpacing = lineSpacing * 2;
                const linesCount = Math.floor((height - writingStartY - marginBottom - lineSpacing) / writingLinesSpacing);
                for (let i = 0; i < linesCount; i++) {
                    const y = writingStartY + lineSpacing + (i + 1) * writingLinesSpacing;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"/>`;
                }
                
                // 绘图区域装饰
                // 四角小星星或圆点装饰
                const decorSize = lineSpacing * 0.6;
                const decorDist = lineSpacing * 2;
                
                // 左上装饰
                svgContent += `<circle cx="${marginLeft + decorDist}" cy="${marginTop + decorDist}" 
                               r="${decorSize}" fill="none"/>`;
                
                // 右上装饰
                svgContent += `<circle cx="${width - marginRight - decorDist}" cy="${marginTop + decorDist}" 
                               r="${decorSize}" fill="none"/>`;
                
                // 左下装饰
                svgContent += `<circle cx="${marginLeft + decorDist}" cy="${writingStartY - decorDist}" 
                               r="${decorSize}" fill="none"/>`;
                
                // 右下装饰
                svgContent += `<circle cx="${width - marginRight - decorDist}" cy="${writingStartY - decorDist}" 
                               r="${decorSize}" fill="none"/>`;
                
                svgContent += `</g>`;
                break;
            }

            default: {
                console.log(`未知纸张类型: ${settings.paperType}，默认使用横线纸`); // 添加日志
                svgContent += `<g ${strokeAttrs}>`;
                // 默认使用横线纸的渲染逻辑
                for (let i = 0; i <= verticalGrids; i++) {
                    const y = marginTop + i * lineSpacing;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                }
                svgContent += `</g>`;
                break;
            }
        }

        // 完成SVG内容
        svgContent += '</svg>';
        
        // 更新预览容器
        container.innerHTML = svgContent;
        console.log('纸张渲染完成');
    }

    // 专门的打印功能
    function printPaper() {
        console.log('开始打印功能');
        // 获取SVG内容
        const svgElement = document.querySelector('#paper-preview svg');
        
        if (!svgElement) {
            console.error('找不到SVG元素');
            return;
        }
        
        // 克隆SVG元素，确保原始元素不受影响
        const svgClone = svgElement.cloneNode(true);
        
        // 创建新的打印窗口
        const printWindow = window.open('', '_blank', 'width=800,height=600');
        if (!printWindow) {
            console.error('无法打开打印窗口，请检查浏览器设置');
            return;
        }
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>打印预览</title>
                <style>
                    body, html {
                        margin: 0;
                        padding: 0;
                        width: 100%;
                        height: 100%;
                        overflow: hidden;
                        background: white;
                    }
                    svg {
                        width: 100%;
                        height: 100%;
                        display: block;
                    }
                    @media print {
                        @page {
                            size: auto;
                            margin: 0;
                        }
                        body {
                            margin: 0;
                        }
                    }
                </style>
            </head>
            <body>
                <div id="print-container">
                    ${svgClone.outerHTML}
                </div>
                <script>
                    window.onload = function() {
                        console.log('打印窗口加载完成');
                        setTimeout(function() {
                            window.print();
                            setTimeout(function() {
                                window.close();
                            }, 500);
                        }, 300);
                    };
                </script>
            </body>
            </html>
        `);
        printWindow.document.close();
        console.log('打印窗口已创建');
    }

    // 暴露renderPaper函数到全局作用域
    window.renderPaper = renderPaper;
    window.printPaper = printPaper;
    window.exportAsPng = exportAsPng;
    window.exportAsPdf = exportAsPdf;

    // 应用URL中的参数设置
    function applyURLSettings() {
        const urlParams = new URLSearchParams(window.location.search);
        const paperType = urlParams.get('type');
        const paperSize = urlParams.get('size');
        
        if (paperType) {
            const paperTypeSelect = document.getElementById('paper-type');
            if (paperTypeSelect) {
                // 检查该值是否存在于选项中
                const typeOption = paperTypeSelect.querySelector(`option[value="${paperType}"]`);
                if (typeOption) {
                    paperTypeSelect.value = paperType;
                }
            }
        }
        
        if (paperSize) {
            const paperSizeSelect = document.getElementById('paper-size');
            if (paperSizeSelect) {
                // 检查该值是否存在于选项中
                const sizeOption = paperSizeSelect.querySelector(`option[value="${paperSize}"]`);
                if (sizeOption) {
                    paperSizeSelect.value = paperSize;
                }
            }
        }
    }
    
    // 绑定事件处理函数
    function bindEvents() {
        // 纸张类型变更事件
        const paperTypeSelect = document.getElementById('paper-type');
        if (paperTypeSelect) {
            console.log('绑定纸张类型变更事件');
            paperTypeSelect.addEventListener('change', function() {
                console.log('纸张类型已变更为:', this.value);
                renderPaper();
            });
        } else {
            console.error('无法找到纸张类型选择框');
        }
        
        // 纸张大小变更事件 - 强化版
        const paperSizeSelect = document.getElementById('paper-size');
        if (paperSizeSelect) {
            console.log('绑定纸张大小变更事件（强化版）');
            
            // 移除可能存在的事件监听器
            const clonedSelect = paperSizeSelect.cloneNode(true);
            if (paperSizeSelect.parentNode) {
                paperSizeSelect.parentNode.replaceChild(clonedSelect, paperSizeSelect);
            }
            
            // 添加新的事件监听
            clonedSelect.addEventListener('change', function(e) {
                console.log('纸张大小已变更为:', this.value, '(强化事件)');
                // 确保当前值已更新
                setTimeout(() => {
                    console.log('触发尺寸变更渲染');
                    renderPaper();
                }, 10);
            });
            
            // 添加输入事件，以捕获所有可能的变更
            clonedSelect.addEventListener('input', function() {
                console.log('纸张大小输入事件触发:', this.value);
                renderPaper();
            });
        } else {
            console.error('无法找到纸张大小选择框');
        }
        
        // 线条间距滑块事件 - 强化版
        const lineSpacingSlider = document.getElementById('line-spacing');
        const lineSpacingValue = document.getElementById('line-spacing-value');
        if (lineSpacingSlider && lineSpacingValue) {
            console.log('绑定线条间距滑块事件（强化版）');
            
            // 移除可能存在的事件监听器
            const clonedSpacingSlider = lineSpacingSlider.cloneNode(true);
            if (lineSpacingSlider.parentNode) {
                lineSpacingSlider.parentNode.replaceChild(clonedSpacingSlider, lineSpacingSlider);
            }
            
            // 添加多个事件监听
            // input事件 - 用于实时响应拖动
            clonedSpacingSlider.addEventListener('input', function() {
                console.log('线条间距实时变更为:', this.value);
                // 更新显示值
                lineSpacingValue.textContent = this.value + 'mm';
                // 实时渲染
                renderPaper();
            });
            
            // change事件 - 用于松开鼠标后确认
            clonedSpacingSlider.addEventListener('change', function() {
                console.log('线条间距最终变更为:', this.value);
                lineSpacingValue.textContent = this.value + 'mm';
                renderPaper();
            });
            
            // 鼠标移动事件 - 额外保障
            clonedSpacingSlider.addEventListener('mousemove', function(e) {
                if (e.buttons === 1) { // 鼠标左键按下并移动
                    console.log('线条间距拖动中:', this.value);
                    lineSpacingValue.textContent = this.value + 'mm';
                }
            });
            
            // 鼠标抬起事件 - 确保值更新并渲染
            clonedSpacingSlider.addEventListener('mouseup', function() {
                console.log('线条间距设置完成:', this.value);
                setTimeout(() => renderPaper(), 10);
            });
            
            // 初始化数值显示
            lineSpacingValue.textContent = clonedSpacingSlider.value + 'mm';
        } else {
            console.error('无法找到线条间距滑块或显示元素');
        }
        
        // 线条宽度滑块事件 - 强化版
        const lineWidthSlider = document.getElementById('line-width');
        const lineWidthValue = document.getElementById('line-width-value');
        if (lineWidthSlider && lineWidthValue) {
            console.log('绑定线条宽度滑块事件（强化版）');
            
            // 移除可能存在的事件监听器
            const clonedWidthSlider = lineWidthSlider.cloneNode(true);
            if (lineWidthSlider.parentNode) {
                lineWidthSlider.parentNode.replaceChild(clonedWidthSlider, lineWidthSlider);
            }
            
            // 添加多个事件监听
            // input事件 - 用于实时响应拖动
            clonedWidthSlider.addEventListener('input', function() {
                console.log('线条宽度实时变更为:', this.value);
                // 更新显示值
                lineWidthValue.textContent = this.value + 'px';
                // 实时渲染
                renderPaper();
            });
            
            // change事件 - 用于松开鼠标后确认
            clonedWidthSlider.addEventListener('change', function() {
                console.log('线条宽度最终变更为:', this.value);
                lineWidthValue.textContent = this.value + 'px';
                renderPaper();
            });
            
            // 鼠标移动事件 - 额外保障
            clonedWidthSlider.addEventListener('mousemove', function(e) {
                if (e.buttons === 1) { // 鼠标左键按下并移动
                    console.log('线条宽度拖动中:', this.value);
                    lineWidthValue.textContent = this.value + 'px';
                }
            });
            
            // 鼠标抬起事件 - 确保值更新并渲染
            clonedWidthSlider.addEventListener('mouseup', function() {
                console.log('线条宽度设置完成:', this.value);
                setTimeout(() => renderPaper(), 10);
            });
            
            // 初始化数值显示
            lineWidthValue.textContent = clonedWidthSlider.value + 'px';
        } else {
            console.error('无法找到线条宽度滑块或显示元素');
        }
        
        // 页边距设置事件 - 强化版
        const marginInputs = [
            { id: 'margin-top', label: '上边距' },
            { id: 'margin-right', label: '右边距' },
            { id: 'margin-bottom', label: '下边距' },
            { id: 'margin-left', label: '左边距' }
        ];
        
        marginInputs.forEach(margin => {
            const marginInput = document.getElementById(margin.id);
            if (marginInput) {
                console.log(`绑定${margin.label}输入事件（强化版）`);
                
                // 移除可能存在的事件监听器
                const clonedMarginInput = marginInput.cloneNode(true);
                if (marginInput.parentNode) {
                    marginInput.parentNode.replaceChild(clonedMarginInput, marginInput);
                }
                
                // input事件 - 实时响应输入变化
                clonedMarginInput.addEventListener('input', function() {
                    console.log(`${margin.label}实时变更为:`, this.value);
                    renderPaper();
                });
                
                // change事件 - 失去焦点时触发
                clonedMarginInput.addEventListener('change', function() {
                    console.log(`${margin.label}变更为:`, this.value);
                    renderPaper();
                });
                
                // 按键事件 - 确保按回车或上下键时更新
                clonedMarginInput.addEventListener('keyup', function(e) {
                    if (e.key === 'Enter' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                        console.log(`${margin.label}通过键盘变更为:`, this.value);
                        renderPaper();
                    }
                });
                
                // 确保边距值有效（不小于0）
                clonedMarginInput.addEventListener('blur', function() {
                    const value = parseFloat(this.value);
                    if (isNaN(value) || value < 0) {
                        console.log(`${margin.label}值无效，设置为0`);
                        this.value = 0;
                        renderPaper();
                    }
                });
            } else {
                console.error(`无法找到${margin.label}输入框`);
            }
        });
        
        // 线条颜色变更事件 - 强化版
        const lineColorSelect = document.getElementById('line-color');
        if (lineColorSelect) {
            console.log('绑定线条颜色变更事件（强化版）');
            
            // 移除可能存在的事件监听器
            const clonedColorSelect = lineColorSelect.cloneNode(true);
            if (lineColorSelect.parentNode) {
                lineColorSelect.parentNode.replaceChild(clonedColorSelect, lineColorSelect);
            }
            
            // 添加直接事件监听
            clonedColorSelect.addEventListener('change', function() {
                console.log('线条颜色变更为:', this.value, '(直接事件)');
                // 强制延迟渲染，确保值已更新
                setTimeout(() => {
                    console.log('触发线条颜色变更渲染');
                    renderPaper();
                }, 0);
            });
            
            // 添加点击和焦点事件，捕获所有可能的交互
            clonedColorSelect.addEventListener('click', function() {
                console.log('线条颜色元素被点击');
            });
            
            clonedColorSelect.addEventListener('focus', function() {
                console.log('线条颜色元素获得焦点');
            });
            
            // 添加额外的输入事件
            clonedColorSelect.addEventListener('input', function() {
                console.log('线条颜色输入事件:', this.value);
                renderPaper();
            });
        } else {
            console.error('无法找到线条颜色选择框');
        }
        
        // 线条样式变更事件 - 强化版
        const lineStyleSelect = document.getElementById('line-style');
        if (lineStyleSelect) {
            console.log('绑定线条样式变更事件（强化版）');
            
            // 移除可能存在的事件监听器
            const clonedStyleSelect = lineStyleSelect.cloneNode(true);
            if (lineStyleSelect.parentNode) {
                lineStyleSelect.parentNode.replaceChild(clonedStyleSelect, lineStyleSelect);
            }
            
            // 添加直接事件监听
            clonedStyleSelect.addEventListener('change', function() {
                console.log('线条样式变更为:', this.value, '(直接事件)');
                // 强制延迟渲染，确保值已更新
                setTimeout(() => {
                    console.log('触发线条样式变更渲染');
                    renderPaper();
                }, 0);
            });
            
            // 添加额外的输入事件
            clonedStyleSelect.addEventListener('input', function() {
                console.log('线条样式输入事件:', this.value);
                renderPaper();
            });
            
            // 给每个选项添加点击事件
            clonedStyleSelect.querySelectorAll('option').forEach(option => {
                option.addEventListener('click', function() {
                    console.log('点击了线条样式选项:', option.value);
                    setTimeout(() => renderPaper(), 10);
                });
            });
            
            console.log('线条样式选择器绑定完成，选项数量:', clonedStyleSelect.options.length);
        } else {
            console.error('无法找到线条样式选择框');
        }
        
        // 背景颜色变更事件 - 强化版
        const backgroundColorSelect = document.getElementById('background-color');
        if (backgroundColorSelect) {
            console.log('绑定背景颜色变更事件（强化版）');
            
            // 移除可能存在的事件监听器
            const clonedBgColorSelect = backgroundColorSelect.cloneNode(true);
            if (backgroundColorSelect.parentNode) {
                backgroundColorSelect.parentNode.replaceChild(clonedBgColorSelect, backgroundColorSelect);
            }
            
            // 添加直接事件监听
            clonedBgColorSelect.addEventListener('change', function() {
                console.log('背景颜色变更为:', this.value, '(直接事件)');
                // 强制立即渲染，确保值已更新
                setTimeout(() => {
                    console.log('触发背景颜色变更渲染');
                    renderPaper();
                }, 0);
            });
            
            // 添加额外的输入事件
            clonedBgColorSelect.addEventListener('input', function() {
                console.log('背景颜色输入事件:', this.value);
                renderPaper();
            });
            
            // 每个选项添加点击事件，确保在选择后立即渲染
            clonedBgColorSelect.querySelectorAll('option').forEach(option => {
                option.addEventListener('click', function() {
                    console.log('点击了背景颜色选项:', option.value);
                    
                    // 设置select的值为点击的选项值
                    clonedBgColorSelect.value = option.value;
                    
                    // 立即触发渲染
                    setTimeout(() => renderPaper(), 10);
                });
            });
            
            // 焦点事件，确保在用户交互时也能触发渲染
            clonedBgColorSelect.addEventListener('focus', function() {
                console.log('背景颜色选择器获得焦点');
            });
            
            clonedBgColorSelect.addEventListener('blur', function() {
                console.log('背景颜色选择器失去焦点，当前值:', this.value);
                renderPaper();
            });
            
            console.log('背景颜色选择器绑定完成，选项数量:', clonedBgColorSelect.options.length);
        } else {
            console.error('无法找到背景颜色选择框');
        }
        
        // 额外添加对所有select元素的监控
        document.querySelectorAll('select').forEach(select => {
            console.log('监控select元素:', select.id);
            select.addEventListener('change', function() {
                console.log(`Select ${this.id || '未知'} 已变更为: ${this.value}`);
                if (this.id === 'paper-size') {
                    console.log('纸张大小变更，强制渲染');
                    renderPaper();
                } else if (this.id === 'line-color') {
                    console.log('线条颜色变更，强制渲染');
                    renderPaper();
                } else if (this.id === 'line-style') {
                    console.log('线条样式变更，强制渲染');
                    renderPaper();
                }
            });
        });
        
        // 其他设置变更事件
        const settingInputs = document.querySelectorAll('input[type="range"], input[type="color"], select');
        settingInputs.forEach(input => {
            if (input.id !== 'paper-type' && input.id !== 'paper-size') {
                input.addEventListener('change', function() {
                    console.log(`设置 ${this.id} 已变更为:`, this.value);
                    renderPaper();
                });
            }
        });
        
        // 绑定打印按钮事件
        const printButton = document.getElementById('print-paper');
        if (printButton) {
            printButton.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('点击打印按钮');
                printPaper();
            });
        }
        
        // 绑定导出PDF按钮事件
        const exportPdfButton = document.getElementById('export-pdf');
        if (exportPdfButton) {
            exportPdfButton.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('点击导出PDF按钮');
                exportAsPdf();
            });
        }
        
        // 绑定导出PNG按钮事件
        const exportPngButton = document.getElementById('export-png');
        if (exportPngButton) {
            exportPngButton.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('点击导出PNG按钮');
                exportAsPng();
            });
        }
        
        console.log('所有事件绑定完成');
    }

    // 导出PNG功能
    function exportAsPng() {
        const svgElement = document.querySelector('#paper-preview svg');
        if (!svgElement) {
            console.error('找不到SVG元素');
            return;
        }
        
        // 创建一个新的Image对象
        const img = new Image();
        // 将SVG转换为Base64字符串
        const svgData = new XMLSerializer().serializeToString(svgElement);
        const svgBlob = new Blob([svgData], {type: 'image/svg+xml;charset=utf-8'});
        const url = URL.createObjectURL(svgBlob);
        
        img.onload = function() {
            // 创建canvas
            const canvas = document.createElement('canvas');
            canvas.width = svgElement.width.baseVal.value;
            canvas.height = svgElement.height.baseVal.value;
            
            // 获取canvas的2D上下文
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // 在canvas上绘制图像
            ctx.drawImage(img, 0, 0);
            
            // 导出canvas为PNG
            try {
                // 转换为数据URL
                const imgURL = canvas.toDataURL('image/png');
                
                // 创建下载链接
                const downloadLink = document.createElement('a');
                const fileName = `EasyPaper_${new Date().toISOString().slice(0, 10)}.png`;
                
                downloadLink.setAttribute('download', fileName);
                downloadLink.setAttribute('href', imgURL);
                downloadLink.style.display = 'none';
                document.body.appendChild(downloadLink);
                
                // 模拟点击下载
                downloadLink.click();
                
                // 清理
                document.body.removeChild(downloadLink);
                URL.revokeObjectURL(url);
                console.log('PNG导出成功');
            } catch (error) {
                console.error('PNG导出失败:', error);
                alert('导出PNG失败，请重试');
            }
        };
        
        // 设置图像源为SVG的URL
        img.src = url;
        console.log('开始PNG导出流程');
    }

    // 导出PDF功能 - 直接使用最新版本的jsPDF直接导出SVG
    function exportAsPdf() {
        console.log('开始导出PDF');
        const svgElement = document.querySelector('#paper-preview svg');
        if (!svgElement) {
            console.error('找不到SVG元素');
            alert('无法找到预览SVG元素，请刷新页面重试');
            return;
        }
        
        // 获取纸张尺寸
        const settings = getSettings();
        if (!settings) {
            console.error('无法获取设置');
            alert('无法获取纸张设置，请刷新页面重试');
            return;
        }
        
        try {
            // 获取jsPDF构造函数
            let jsPDFConstructor;
            if (typeof window.jspdf !== 'undefined' && typeof window.jspdf.jsPDF === 'function') {
                jsPDFConstructor = window.jspdf.jsPDF;
            } else if (typeof window.jsPDF === 'function') {
                jsPDFConstructor = window.jsPDF;
            } else {
                throw new Error('jsPDF库未加载，请刷新页面重试');
            }
            
            // 获取SVG数据
            const svgString = new XMLSerializer().serializeToString(svgElement);
            const svgWidth = svgElement.width.baseVal.value;
            const svgHeight = svgElement.height.baseVal.value;
            
            // 确定PDF的方向和尺寸
            const orientation = settings.width > settings.height ? 'landscape' : 'portrait';
            
            // 创建新的jsPDF实例
            const pdf = new jsPDFConstructor({
                orientation: orientation,
                unit: 'mm',
                format: [settings.width, settings.height],
                compress: true
            });
            
            // 创建临时SVG图像
            const svgBlob = new Blob([svgString], {type: 'image/svg+xml;charset=utf-8'});
            const svgUrl = URL.createObjectURL(svgBlob);
            
            // 加载SVG图像并添加到PDF
            const image = new Image();
            image.onload = function() {
                // 创建临时canvas
                const canvas = document.createElement('canvas');
                canvas.width = svgWidth;
                canvas.height = svgHeight;
                
                // 在canvas上绘制SVG
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = settings.backgroundColor || '#ffffff';  // 使用设置的背景色
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(image, 0, 0, svgWidth, svgHeight);
                
                // 将canvas转换为图像数据
                const imgData = canvas.toDataURL('image/png', 1.0);
                
                // 添加图像到PDF
                pdf.addImage(imgData, 'PNG', 0, 0, settings.width, settings.height);
                
                // 下载PDF
                try {
                    const fileName = `EasyPaper_${settings.paperType}_${new Date().toISOString().slice(0, 10)}.pdf`;
                    pdf.save(fileName);
                    console.log('PDF导出成功:', fileName);
                } catch (saveError) {
                    console.error('PDF保存失败:', saveError);
                    alert('PDF保存失败，请重试');
                    
                    // 尝试备用下载方法
                    try {
                        const pdfOutput = pdf.output('blob');
                        const blobUrl = URL.createObjectURL(pdfOutput);
                        const downloadLink = document.createElement('a');
                        downloadLink.href = blobUrl;
                        downloadLink.download = `EasyPaper_${settings.paperType}_${new Date().toISOString().slice(0, 10)}.pdf`;
                        document.body.appendChild(downloadLink);
                        downloadLink.click();
                        document.body.removeChild(downloadLink);
                        URL.revokeObjectURL(blobUrl);
                        console.log('使用备用方法导出PDF成功');
                    } catch (backupError) {
                        console.error('备用导出方法失败:', backupError);
                        alert('PDF导出失败，请重试或者使用PNG格式');
                    }
                }
                
                // 清理资源
                URL.revokeObjectURL(svgUrl);
            };
            
            // 处理图像加载错误
            image.onerror = function(error) {
                console.error('SVG图像加载失败:', error);
                URL.revokeObjectURL(svgUrl);
                alert('SVG处理失败，请重试');
                
                // 尝试导出PNG
                exportAsPng();
            };
            
            // 开始加载SVG图像
            image.src = svgUrl;
            console.log('开始SVG图像加载');
            
        } catch (error) {
            console.error('PDF导出过程中发生错误:', error);
            alert('PDF导出失败，将尝试导出PNG格式');
            
            // 尝试导出PNG作为备选
            try {
                exportAsPng();
                console.log('已切换到PNG导出');
            } catch (pngError) {
                console.error('PNG导出也失败:', pngError);
                alert('导出失败，请重试');
            }
        }
    }

    // 强化背景颜色选择事件处理
    function enhanceBackgroundColor() {
        const backgroundColorSelect = document.getElementById('background-color');
        if (!backgroundColorSelect) return;

        // 定义所有可用的背景颜色
        const backgroundColors = [
            { value: 'white', label: 'colors.white', color: '#FFFFFF' },
            { value: 'yellow', label: 'colors.yellow', color: '#FFF8DC' },
            { value: 'lightGray', label: 'colors.lightGray', color: '#F5F5F5' },
            { value: 'skyBlue', label: 'colors.skyBlue', color: '#F0F8FF' },
            { value: 'lightGreen', label: 'colors.lightGreen', color: '#F0FFF0' },
            { value: 'pink', label: 'colors.pink', color: '#FFF0F5' },
            { value: 'lightPurple', label: 'colors.lightPurple', color: '#F8F4FF' },
            { value: 'mintGreen', label: 'colors.mintGreen', color: '#F5FFFA' },
            { value: 'coral', label: 'colors.coral', color: '#FFF5EE' },
            { value: 'mintBlue', label: 'colors.mintBlue', color: '#F0FFFF' }
        ];

        // 清空现有选项
        backgroundColorSelect.innerHTML = '';

        // 添加颜色选项
        backgroundColors.forEach(color => {
            const option = document.createElement('option');
            option.value = color.value;
            option.setAttribute('data-i18n', color.label);
            option.setAttribute('data-color', color.color);
            option.style.backgroundColor = color.color;
            
            // 获取当前语言的翻译
            const currentLang = document.documentElement.lang || 'zh';
            const translation = window.translations[currentLang]?.colors?.[color.value] || color.value;
            option.textContent = translation;
            
            backgroundColorSelect.appendChild(option);
        });

        // 设置默认选中值
        backgroundColorSelect.value = 'white';

        // 添加change事件监听器
        backgroundColorSelect.addEventListener('change', function() {
            const selectedOption = this.options[this.selectedIndex];
            const color = selectedOption.getAttribute('data-color');
            if (color) {
                const paperPreview = document.getElementById('paper-preview');
                if (paperPreview) {
                    const svg = paperPreview.querySelector('svg');
                    if (svg) {
                        svg.style.backgroundColor = color;
                    }
                }
            }
        });
    }

    // 初始化代码
    document.addEventListener('DOMContentLoaded', function() {
        console.log('DOM内容已加载 - 初始化编辑器');
        
        // 延迟初始化，确保所有脚本都已加载
        setTimeout(function() {
            console.log('开始初始化编辑器');
            
            // 检查页面元素是否准备好
            const paperTypeSelect = document.getElementById('paper-type');
            if (!paperTypeSelect) {
                console.error('找不到paper-type选择元素，无法初始化');
                return;
            }
            
            // 检查是否存在基础纸张选项
            const basicGroup = paperTypeSelect.querySelector('optgroup[data-i18n="paperTypes.basic"]');
            if (basicGroup) {
                const options = basicGroup.querySelectorAll('option');
                console.log(`初始化时基础纸张选项数量: ${options.length}`);
                
                // 如果基础纸张选项丢失，从备份恢复
                if (options.length === 0) {
                    console.warn('基础纸张选项丢失，尝试从paper-type-fixed恢复');
                    const fixedSelect = document.getElementById('paper-type-fixed');
                    if (fixedSelect) {
                        const fixedBasicGroup = fixedSelect.querySelector('optgroup[data-i18n="paperTypes.basic"]');
                        if (fixedBasicGroup && fixedBasicGroup.querySelectorAll('option').length > 0) {
                            console.log('从备份中恢复基础纸张选项');
                            basicGroup.innerHTML = fixedBasicGroup.innerHTML;
                            console.log('恢复完成，当前选项数量:', basicGroup.querySelectorAll('option').length);
                        }
                    }
                }
            }
            
            // 强化背景颜色事件处理
            enhanceBackgroundColor();
            
            // 应用URL中的设置
            applyURLSettings();
            
            // 绑定事件处理函数
            bindEvents();
            
            // 渲染纸张预览
            renderPaper();
            
            console.log('编辑器初始化完成');
        }, 500);
    });
})(); 