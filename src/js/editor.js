/**
 * 纸由我 PaperMe - 主页入口文件
 * 简化版 - 只保留纸张预览核心功能
 */

// 立即执行函数
(function() {
    // 毫米转像素的转换比例
    const MM_TO_PX = 3.78;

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

        const paperSize = paperSizeSelect.value;
        const dimensions = getPaperDimensions(paperSize);
        
        const settings = {
            paperType: paperTypeSelect.value,
            paperSize: paperSize,
            width: dimensions.width,
            height: dimensions.height,
            lineColor: document.getElementById('line-color')?.value || '#000000',
            lineStyle: document.getElementById('line-style')?.value || 'solid',
            lineSpacing: parseFloat(document.getElementById('line-spacing')?.value) || 10,
            lineWidth: parseFloat(document.getElementById('line-width')?.value) || 0.5,
            marginTop: parseFloat(document.getElementById('margin-top')?.value) || 20,
            marginRight: parseFloat(document.getElementById('margin-right')?.value) || 20,
            marginBottom: parseFloat(document.getElementById('margin-bottom')?.value) || 20,
            marginLeft: parseFloat(document.getElementById('margin-left')?.value) || 20,
            backgroundColor: document.getElementById('background-color')?.value || '#ffffff',
        };
        
        console.log('获取设置:', settings); // 添加日志
        return settings;
    }

    // 获取线条样式
    function getLineStyle(style, width) {
        switch(style) {
            case 'dashed':
                return `${width * 4},${width * 2}`;
            case 'dotted':
                return `${width},${width * 2}`;
            default:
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

        console.log('开始渲染纸张，类型:', settings.paperType); // 添加日志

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

        // 根据纸张类型添加不同的线条
        switch (settings.paperType) {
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
                const huigongSize = lineSpacing * 3;
                const huigongHCount = calculateGridCount(width - marginLeft - marginRight, huigongSize);
                const huigongVCount = calculateGridCount(height - marginTop - marginBottom, huigongSize);
                
                svgContent += `<g ${strokeAttrs}>`;
                for (let i = 0; i < huigongHCount; i++) {
                    for (let j = 0; j < huigongVCount; j++) {
                        const x = marginLeft + i * huigongSize;
                        const y = marginTop + j * huigongSize;
                        // 外框
                        svgContent += `<rect x="${x}" y="${y}" width="${huigongSize}" height="${huigongSize}" fill="none"/>`;
                        // 内框
                        const innerSize = huigongSize * 0.6;
                        const offset = (huigongSize - innerSize) / 2;
                        svgContent += `<rect x="${x + offset}" y="${y + offset}" width="${innerSize}" height="${innerSize}" fill="none"/>`;
                    }
                }
                svgContent += `</g>`;
                break;
            }

            case 'jiugongge': {
                console.log('渲染九宫格'); // 添加日志
                const jiugongSize = lineSpacing * 4;
                const jiugongHCount = calculateGridCount(width - marginLeft - marginRight, jiugongSize);
                const jiugongVCount = calculateGridCount(height - marginTop - marginBottom, jiugongSize);
                
                svgContent += `<g ${strokeAttrs}>`;
                for (let i = 0; i < jiugongHCount; i++) {
                    for (let j = 0; j < jiugongVCount; j++) {
                        const x = marginLeft + i * jiugongSize;
                        const y = marginTop + j * jiugongSize;
                        // 外框
                        svgContent += `<rect x="${x}" y="${y}" width="${jiugongSize}" height="${jiugongSize}" fill="none"/>`;
                        // 内部分隔线
                        for (let k = 1; k < 3; k++) {
                            // 垂直线
                            svgContent += `<line x1="${x + k * jiugongSize/3}" y1="${y}" x2="${x + k * jiugongSize/3}" y2="${y + jiugongSize}"/>`;
                            // 水平线
                            svgContent += `<line x1="${x}" y1="${y + k * jiugongSize/3}" x2="${x + jiugongSize}" y2="${y + k * jiugongSize/3}"/>`;
                        }
                    }
                }
                svgContent += `</g>`;
                break;
            }

            case 'isometric': {
                console.log('渲染等距网格'); // 添加日志
                
                // 使用线条间距作为三角形网格的基础尺寸
                const gridSize = lineSpacing;
                
                // 等边三角形的高度和宽度
                const triangleHeight = gridSize;
                const triangleWidth = gridSize * Math.sqrt(3);
                
                // 计算可用区域大小
                const availableWidth = width - marginLeft - marginRight;
                const availableHeight = height - marginTop - marginBottom;
                
                // 计算需要的网格线数量并添加额外的线确保覆盖整个区域
                const hLineCount = Math.ceil(availableHeight / triangleHeight) + 4;
                const dLineCount = Math.ceil((availableWidth + availableHeight) / (triangleWidth/2)) + 12;
                
                // 为了让等边三角形的网格更加匹配图片中的效果，调整起始偏移量
                const xOffset = -triangleWidth / 4;
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 1. 绘制水平线
                for (let i = -2; i <= hLineCount; i++) {
                    const y = marginTop + i * triangleHeight;
                    svgContent += `<line x1="${marginLeft - triangleWidth}" y1="${y}" x2="${width - marginRight + triangleWidth}" y2="${y}"></line>`;
                }
                
                // 2. 绘制左上到右下的60°斜线
                for (let i = -dLineCount; i <= dLineCount; i++) {
                    const startX = marginLeft + i * (triangleWidth/2) + xOffset;
                    const startY = marginTop - availableHeight; // 起点在画布上方
                    
                    // 计算线段长度以确保覆盖整个区域
                    const lineLength = availableHeight + availableWidth * 2;
                    
                    // 计算终点 (60度角)
                    const endX = startX + lineLength * Math.cos(Math.PI/3);
                    const endY = startY + lineLength * Math.sin(Math.PI/3);
                    
                    svgContent += `<line x1="${startX}" y1="${startY}" x2="${endX}" y2="${endY}"></line>`;
                }
                
                // 3. 绘制右上到左下的120°斜线
                for (let i = -dLineCount; i <= dLineCount; i++) {
                    const startX = marginLeft + i * (triangleWidth/2) + xOffset;
                    const startY = marginTop - availableHeight; // 起点在画布上方
                    
                    // 计算线段长度以确保覆盖整个区域
                    const lineLength = availableHeight + availableWidth * 2;
                    
                    // 计算终点 (120度角)
                    const endX = startX - lineLength * Math.cos(Math.PI/3);
                    const endY = startY + lineLength * Math.sin(Math.PI/3);
                    
                    svgContent += `<line x1="${startX}" y1="${startY}" x2="${endX}" y2="${endY}"></line>`;
                }
                
                svgContent += `</g>`;
                break;
            }

            case 'hexagonal': {
                console.log('渲染六边形网格'); // 添加日志
                
                // 使用线条间距作为六边形网格的基础尺寸
                const hexSize = lineSpacing;
                
                // 计算六边形几何属性
                // 从边到对边的距离(内径的两倍)
                const hexInnerDiameter = hexSize * 2;
                // 从顶点到对顶点的距离
                const hexOuterDiameter = hexInnerDiameter / Math.cos(Math.PI/6);
                // 六边形的半径(中心到顶点)
                const hexRadius = hexOuterDiameter / 2;
                
                // 计算六边形的水平和垂直间距 - 紧密排列
                const hexWidth = hexRadius * Math.sin(Math.PI/3) * 2; // 六边形宽度
                const hexHeight = hexRadius * 2; // 六边形高度
                
                // 水平间距等于六边形宽度，形成紧密排列
                const hexHorizontalSpacing = hexWidth;
                // 垂直间距为高度的3/4，形成蜂窝状紧密排列
                const hexVerticalSpacing = hexHeight * 0.75;
                
                // 计算可用区域尺寸（减去六边形半径以确保完整显示）
                const availableWidth = width - marginLeft - marginRight;
                const availableHeight = height - marginTop - marginBottom;
                
                // 计算完整可见六边形的数量
                // 保守估计，确保即使是最边缘的六边形也完全可见
                const colCount = Math.floor((availableWidth) / hexHorizontalSpacing);
                const rowCount = Math.floor((availableHeight) / hexVerticalSpacing);
                
                // 计算居中偏移
                const centerOffsetX = (availableWidth - colCount * hexHorizontalSpacing) / 2;
                const centerOffsetY = (availableHeight - rowCount * hexVerticalSpacing) / 2;
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 渲染六边形网格
                for (let row = 0; row < rowCount; row++) {
                    // 偶数行和奇数行的水平偏移
                    const isEvenRow = row % 2 === 0;
                    const rowOffset = isEvenRow ? 0 : hexHorizontalSpacing / 2;
                    
                    // 对于奇数行，如果最右侧六边形会超出范围，则减少一列
                    const effectiveColCount = isEvenRow ? colCount : 
                        ((rowOffset + colCount * hexHorizontalSpacing) > availableWidth ? colCount - 1 : colCount);
                    
                    for (let col = 0; col < effectiveColCount; col++) {
                        // 计算六边形中心点位置
                        const centerX = marginLeft + centerOffsetX + col * hexHorizontalSpacing + rowOffset;
                        const centerY = marginTop + centerOffsetY + row * hexVerticalSpacing;
                        
                        // 检查六边形是否完全在可用区域内
                        const leftBound = marginLeft;
                        const rightBound = width - marginRight;
                        const topBound = marginTop;
                        const bottomBound = height - marginBottom;
                        
                        // 计算六边形的极端点
                        const leftmostX = centerX - hexRadius;
                        const rightmostX = centerX + hexRadius;
                        const topmostY = centerY - hexRadius;
                        const bottommostY = centerY + hexRadius;
                        
                        // 如果六边形的任何部分超出边界，则跳过
                        if (leftmostX < leftBound || rightmostX > rightBound || 
                            topmostY < topBound || bottommostY > bottomBound) {
                            continue;
                        }
                        
                        // 生成六边形顶点
                        const points = [];
                        for (let i = 0; i < 6; i++) {
                            // 从正上方(0度)开始，顺时针旋转
                            const angle = (Math.PI / 3) * i + Math.PI/6;
                            const x = centerX + hexRadius * Math.cos(angle);
                            const y = centerY + hexRadius * Math.sin(angle);
                            points.push(`${x},${y}`);
                        }
                        
                        // 创建六边形路径
                        svgContent += `<polygon points="${points.join(' ')}" fill="none" />`;
                    }
                }
                
                svgContent += `</g>`;
                break;
            }

            case 'seyes': {
                console.log('渲染法式田字格'); // 添加日志
                // 法式田字格特点：主要水平线间距8mm，之间有3条辅助线，形成2mm间距
                // 垂直线间距8mm
                
                // 计算主要水平线数量和垂直线数量
                const mainLineSpacing = lineSpacing * 4; // 主线间距是基本间距的4倍
                const mainHCount = calculateGridCount(width - marginLeft - marginRight, mainLineSpacing);
                const mainVCount = calculateGridCount(height - marginTop - marginBottom, mainLineSpacing);
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 绘制主要水平线（较粗）
                for (let i = 0; i <= mainVCount; i++) {
                    const y = marginTop + i * mainLineSpacing;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}" stroke-width="${settings.lineWidth * 1.5}"></line>`;
                    
                    // 在每个主要水平线之间添加3条辅助线
                    if (i < mainVCount) {
                        for (let j = 1; j <= 3; j++) {
                            const subY = y + j * (mainLineSpacing / 4);
                            svgContent += `<line x1="${marginLeft}" y1="${subY}" x2="${width - marginRight}" y2="${subY}" stroke-width="${settings.lineWidth * 0.7}"></line>`;
                        }
                    }
                }
                
                // 绘制垂直线
                for (let i = 0; i <= mainHCount; i++) {
                    const x = marginLeft + i * mainLineSpacing;
                    svgContent += `<line x1="${x}" y1="${marginTop}" x2="${x}" y2="${height - marginBottom}" stroke-width="${settings.lineWidth * 0.7}"></line>`;
                }
                
                svgContent += `</g>`;
                break;
            }

            case 'crossgrid': {
                console.log('渲染交叉网格'); // 添加日志
                // 根据图片修改为方格网格的实现
                
                const gridSize = lineSpacing;
                const hCount = calculateGridCount(width - marginLeft - marginRight, gridSize);
                const vCount = calculateGridCount(height - marginTop - marginBottom, gridSize);
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 绘制水平线
                for (let j = 0; j <= vCount; j++) {
                    const y = marginTop + j * gridSize;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                }
                
                // 绘制垂直线
                for (let i = 0; i <= hCount; i++) {
                    const x = marginLeft + i * gridSize;
                    svgContent += `<line x1="${x}" y1="${marginTop}" x2="${x}" y2="${height - marginBottom}"></line>`;
                }
                
                svgContent += `</g>`;
                break;
            }

            case 'chinesetianzi': {
                console.log('渲染田字格'); // 添加日志
                const tianziSize = lineSpacing * 2; // 使用线条间距的2倍作为田字格大小
                const tianziHCount = calculateGridCount(width - marginLeft - marginRight, tianziSize);
                const tianziVCount = calculateGridCount(height - marginTop - marginBottom, tianziSize);
                
                svgContent += `<g ${strokeAttrs}>`;
                for (let i = 0; i < tianziHCount; i++) {
                    for (let j = 0; j < tianziVCount; j++) {
                        const x = marginLeft + i * tianziSize;
                        const y = marginTop + j * tianziSize;
                        // 外框
                        svgContent += `<rect x="${x}" y="${y}" width="${tianziSize}" height="${tianziSize}" fill="none"/>`;
                        // 十字线（田字格特征）
                        svgContent += `
                            <line x1="${x + tianziSize/2}" y1="${y}" x2="${x + tianziSize/2}" y2="${y + tianziSize}"/>
                            <line x1="${x}" y1="${y + tianziSize/2}" x2="${x + tianziSize}" y2="${y + tianziSize/2}"/>
                        `;
                    }
                }
                svgContent += `</g>`;
                break;
            }

            case 'music': {
                console.log('渲染乐谱纸（五线谱）'); // 添加日志
                
                // 五线谱的特性：5条紧密相连的横线组成一个五线谱组，组与组之间有较大间距
                const staffLineSpacing = Math.max(2, Math.round(lineSpacing * 0.3)); // 五线谱内部线间距
                const staffHeight = staffLineSpacing * 4; // 五线谱的总高度（5条线，4个间距）
                const staffGroupSpacing = Math.round(lineSpacing * 2); // 五线谱组之间的间距
                
                // 计算页面上可容纳的五线谱组数量
                const staffGroupHeight = staffHeight + staffGroupSpacing;
                const staffGroupCount = Math.floor((height - marginTop - marginBottom) / staffGroupHeight);
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 渲染每个五线谱组
                for (let group = 0; group < staffGroupCount; group++) {
                    const groupY = marginTop + group * staffGroupHeight;
                    
                    // 绘制每组中的5条线
                    for (let line = 0; line < 5; line++) {
                        const y = groupY + line * staffLineSpacing;
                        svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                    }
                    
                    // 可选：在每组开头添加高音谱号指示线（垂直线）
                    svgContent += `<line x1="${marginLeft + 30}" y1="${groupY}" x2="${marginLeft + 30}" y2="${groupY + staffHeight}"></line>`;
                }
                
                svgContent += `</g>`;
                break;
            }

            case 'blank': {
                console.log('渲染空白纸'); // 添加日志
                // 空白纸，不添加任何线条
                break;
            }

            case 'cornell': {
                console.log('渲染康奈尔笔记'); // 添加日志
                // 康奈尔笔记的特点：左侧线索区域，底部总结区域，右侧笔记区域
                
                // 计算各区域尺寸（基于比例）
                const cueWidth = (width - marginLeft - marginRight) * 0.25; // 线索区占25%宽度
                const summaryHeight = (height - marginTop - marginBottom) * 0.15; // 总结区占15%高度
                
                // 分隔线位置
                const cueLineX = marginLeft + cueWidth;
                const summaryLineY = height - marginBottom - summaryHeight;
                
                // 计算笔记区域的行数
                const noteAreaHeight = summaryLineY - marginTop;
                const lineCount = Math.floor(noteAreaHeight / lineSpacing);
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 1. 绘制左侧线索区和底部总结区的分隔线
                // 垂直分隔线（区分线索区和笔记区）
                svgContent += `<line x1="${cueLineX}" y1="${marginTop}" x2="${cueLineX}" y2="${summaryLineY}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 水平分隔线（区分笔记区和总结区）
                svgContent += `<line x1="${marginLeft}" y1="${summaryLineY}" x2="${width - marginRight}" y2="${summaryLineY}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 2. 线索区（左侧）横线
                for (let i = 0; i <= lineCount; i++) {
                    const y = marginTop + i * lineSpacing;
                    if (y < summaryLineY) {
                        svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${cueLineX}" y2="${y}"></line>`;
                    }
                }
                
                // 3. 笔记区（右侧）横线
                for (let i = 0; i <= lineCount; i++) {
                    const y = marginTop + i * lineSpacing;
                    if (y < summaryLineY) {
                        svgContent += `<line x1="${cueLineX}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                    }
                }
                
                // 4. 总结区（底部）横线
                const summaryLineCount = Math.floor(summaryHeight / lineSpacing);
                for (let i = 0; i <= summaryLineCount; i++) {
                    const y = summaryLineY + i * lineSpacing;
                    if (y <= height - marginBottom) {
                        svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                    }
                }
                
                // 5. 添加标题
                svgContent += `<text x="${marginLeft + 5}" y="${marginTop - 10}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">线索区 Clue area</text>`;
                svgContent += `<text x="${cueLineX + 5}" y="${marginTop - 10}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">笔记区 Note Area</text>`;
                svgContent += `<text x="${marginLeft + 5}" y="${summaryLineY + 15}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">总结区 Summary</text>`;
                
                svgContent += `</g>`;
                break;
            }
            
            case 'student_note': {
                console.log('渲染学生笔记'); // 添加日志
                // 学生笔记的特点：顶部标题区域，左侧宽边距可添加标记或重点，右侧主要笔记区域
                
                // 计算各区域尺寸
                const titleHeight = Math.round(lineSpacing * 3); // 标题区高度
                const leftMarginWidth = Math.round(lineSpacing * 3); // 左侧边距宽度
                
                // 标题区底部位置
                const titleBottomY = marginTop + titleHeight;
                // 左侧边距右侧位置
                const leftMarginRightX = marginLeft + leftMarginWidth;
                
                // 计算主笔记区域的行数
                const noteAreaHeight = height - marginBottom - titleBottomY;
                const lineCount = Math.floor(noteAreaHeight / lineSpacing);
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 1. 绘制标题区域底部边界线
                svgContent += `<line x1="${marginLeft}" y1="${titleBottomY}" x2="${width - marginRight}" y2="${titleBottomY}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 2. 绘制左侧边距右侧边界线
                svgContent += `<line x1="${leftMarginRightX}" y1="${titleBottomY}" x2="${leftMarginRightX}" y2="${height - marginBottom}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 3. 标题区域横线
                // 标题和日期行
                svgContent += `<line x1="${marginLeft}" y1="${marginTop + lineSpacing}" x2="${width - marginRight}" y2="${marginTop + lineSpacing}"></line>`;
                
                // 4. 笔记区域横线
                for (let i = 0; i <= lineCount; i++) {
                    const y = titleBottomY + i * lineSpacing;
                    if (y <= height - marginBottom) {
                        svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                    }
                }
                
                // 5. 添加标题和日期标记
                svgContent += `<text x="${marginLeft + 5}" y="${marginTop + lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">标题 Title
                                :</text>`;
                svgContent += `<text x="${width - marginRight - 100}" y="${marginTop + lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">日期 Date:</text>`;
                
                svgContent += `</g>`;
                break;
            }
            
            case 'meeting_note': {
                console.log('渲染会议记录'); // 添加日志
                // 会议记录的特点：顶部会议信息区，右侧动作项栏，主要记录区
                
                // 计算各区域尺寸
                const headerHeight = Math.round(lineSpacing * 5); // 会议信息区高度
                const actionColumnWidth = Math.round(lineSpacing * 5); // 动作项栏宽度
                
                // 会议信息区底部位置
                const headerBottomY = marginTop + headerHeight;
                // 动作项栏左侧位置
                const actionColumnLeftX = width - marginRight - actionColumnWidth;
                
                // 计算主记录区域的行数
                const noteAreaHeight = height - marginBottom - headerBottomY;
                const lineCount = Math.floor(noteAreaHeight / lineSpacing);
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 1. 绘制会议信息区底部边界线
                svgContent += `<line x1="${marginLeft}" y1="${headerBottomY}" x2="${width - marginRight}" y2="${headerBottomY}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 2. 绘制动作项栏左侧边界线
                svgContent += `<line x1="${actionColumnLeftX}" y1="${headerBottomY}" x2="${actionColumnLeftX}" y2="${height - marginBottom}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 3. 会议信息区横线
                for (let i = 1; i < 5; i++) {
                    const y = marginTop + i * lineSpacing;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                }
                
                // 4. 主记录区域横线
                for (let i = 0; i <= lineCount; i++) {
                    const y = headerBottomY + i * lineSpacing;
                    if (y <= height - marginBottom) {
                        svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                    }
                }
                
                // 5. 添加会议信息标签
                svgContent += `<text x="${marginLeft + 5}" y="${marginTop + lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">会议主题:</text>`;
                svgContent += `<text x="${marginLeft + 5}" y="${marginTop + 2 * lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">日期时间:</text>`;
                svgContent += `<text x="${marginLeft + 5}" y="${marginTop + 3 * lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">参会人员:</text>`;
                svgContent += `<text x="${marginLeft + 5}" y="${marginTop + 4 * lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">会议目标:</text>`;
                
                // 6. 添加动作项标签
                svgContent += `<text x="${actionColumnLeftX + 5}" y="${headerBottomY + lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">动作项</text>`;
                
                svgContent += `</g>`;
                break;
            }
            
            case 'project_planning': {
                console.log('渲染项目规划'); // 添加日志
                // 项目规划的特点：顶部项目信息，中间甘特图区域，底部注释区域
                
                // 计算各区域尺寸
                const headerHeight = Math.round(lineSpacing * 4); // 项目信息区高度
                const ganttHeight = Math.round((height - marginTop - marginBottom) * 0.6); // 甘特图区高度
                const notesHeight = height - marginBottom - marginTop - headerHeight - ganttHeight; // 注释区高度
                
                // 区域边界位置
                const headerBottomY = marginTop + headerHeight;
                const ganttBottomY = headerBottomY + ganttHeight;
                
                // 甘特图列宽
                const columnCount = 8; // 8列，用于表示时间段或任务阶段
                const columnWidth = (width - marginLeft - marginRight) / columnCount;
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 1. 项目信息区域
                for (let i = 1; i <= 3; i++) {
                    const y = marginTop + i * lineSpacing;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                }
                
                // 分隔线
                svgContent += `<line x1="${marginLeft}" y1="${headerBottomY}" x2="${width - marginRight}" y2="${headerBottomY}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 2. 甘特图区域
                // 水平任务行
                const taskRowHeight = Math.round(lineSpacing * 1.5);
                const taskRowCount = Math.floor(ganttHeight / taskRowHeight);
                
                for (let i = 0; i <= taskRowCount; i++) {
                    const y = headerBottomY + i * taskRowHeight;
                    if (y <= ganttBottomY) {
                        svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                    }
                }
                
                // 垂直时间列
                for (let i = 0; i <= columnCount; i++) {
                    const x = marginLeft + i * columnWidth;
                    svgContent += `<line x1="${x}" y1="${headerBottomY}" x2="${x}" y2="${ganttBottomY}"></line>`;
                }
                
                // 分隔线
                svgContent += `<line x1="${marginLeft}" y1="${ganttBottomY}" x2="${width - marginRight}" y2="${ganttBottomY}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 3. 注释区域
                const notesLineCount = Math.floor(notesHeight / lineSpacing);
                for (let i = 0; i <= notesLineCount; i++) {
                    const y = ganttBottomY + i * lineSpacing;
                    if (y <= height - marginBottom) {
                        svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                    }
                }
                
                // 4. 添加标签
                svgContent += `<text x="${marginLeft + 5}" y="${marginTop + lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">项目名称:</text>`;
                svgContent += `<text x="${marginLeft + 5}" y="${marginTop + 2 * lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">日期范围:</text>`;
                svgContent += `<text x="${marginLeft + 5}" y="${marginTop + 3 * lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">项目负责人:</text>`;
                
                // 添加甘特图标题行
                for (let i = 0; i < columnCount; i++) {
                    const x = marginLeft + i * columnWidth + 5;
                    svgContent += `<text x="${x}" y="${headerBottomY + taskRowHeight - 5}" 
                                    fill="${settings.lineColor}" font-size="10" opacity="0.7">第${i+1}阶段</text>`;
                }
                
                // 添加任务行标签
                for (let i = 1; i < taskRowCount; i++) {
                    const y = headerBottomY + i * taskRowHeight + taskRowHeight / 2;
                    svgContent += `<text x="${marginLeft + 5}" y="${y}" 
                                    fill="${settings.lineColor}" font-size="10" opacity="0.7">任务${i}</text>`;
                }
                
                // 添加注释区标签
                svgContent += `<text x="${marginLeft + 5}" y="${ganttBottomY + lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">注释与说明:</text>`;
                
                svgContent += `</g>`;
                break;
            }

            case 'storyboard': {
                console.log('渲染分镜模板'); // 添加日志
                
                // 计算分镜格子大小和数量
                const frameMargin = Math.round(lineSpacing * 0.8); // 帧之间的间距
                const framesPerRow = 2; // 每行显示2个分镜
                
                // 计算可用空间
                const availableWidth = width - marginLeft - marginRight;
                const availableHeight = height - marginTop - marginBottom;
                
                // 计算每个分镜的宽度和高度（保持16:9的宽高比）
                const frameWidth = (availableWidth - (framesPerRow - 1) * frameMargin) / framesPerRow;
                const frameHeight = frameWidth * 9 / 16; // 16:9比例
                
                // 计算可以放多少行分镜
                const rowsCount = Math.floor((availableHeight) / (frameHeight + frameMargin));
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 绘制每个分镜格
                for (let row = 0; row < rowsCount; row++) {
                    const rowY = marginTop + row * (frameHeight + frameMargin);
                    
                    for (let col = 0; col < framesPerRow; col++) {
                        const colX = marginLeft + col * (frameWidth + frameMargin);
                        
                        // 绘制分镜边框
                        svgContent += `<rect x="${colX}" y="${rowY}" width="${frameWidth}" height="${frameHeight}" fill="none"></rect>`;
                        
                        // 添加分镜序号
                        const frameNumber = row * framesPerRow + col + 1;
                        svgContent += `<text x="${colX + 5}" y="${rowY + 15}" 
                                        fill="${settings.lineColor}" font-size="10" opacity="0.7">场景 ${frameNumber}</text>`;
                        
                        // 添加画面描述区域横线
                        const descriptionAreaY = rowY + frameHeight - 30;
                        svgContent += `<line x1="${colX}" y1="${descriptionAreaY}" x2="${colX + frameWidth}" y2="${descriptionAreaY}"></line>`;
                        
                        // 添加对话/动作区域横线（比画面描述区域高一些）
                        const dialogAreaY = rowY + frameHeight - 15;
                        svgContent += `<line x1="${colX}" y1="${dialogAreaY}" x2="${colX + frameWidth}" y2="${dialogAreaY}"></line>`;
                        
                        // 添加分镜线（构图辅助线）
                        // 中心十字线
                        const centerX = colX + frameWidth / 2;
                        const centerY = rowY + (frameHeight - 30) / 2; // 不包括底部区域
                        svgContent += `<line x1="${centerX}" y1="${rowY}" x2="${centerX}" y2="${descriptionAreaY}" stroke-dasharray="2,2" opacity="0.3"></line>`;
                        svgContent += `<line x1="${colX}" y1="${centerY}" x2="${colX + frameWidth}" y2="${centerY}" stroke-dasharray="2,2" opacity="0.3"></line>`;
                        
                        // 三分法辅助线（垂直）
                        const thirdX1 = colX + frameWidth / 3;
                        const thirdX2 = colX + (frameWidth / 3) * 2;
                        svgContent += `<line x1="${thirdX1}" y1="${rowY}" x2="${thirdX1}" y2="${descriptionAreaY}" stroke-dasharray="2,2" opacity="0.3"></line>`;
                        svgContent += `<line x1="${thirdX2}" y1="${rowY}" x2="${thirdX2}" y2="${descriptionAreaY}" stroke-dasharray="2,2" opacity="0.3"></line>`;
                        
                        // 三分法辅助线（水平）
                        const thirdY1 = rowY + (descriptionAreaY - rowY) / 3;
                        const thirdY2 = rowY + ((descriptionAreaY - rowY) / 3) * 2;
                        svgContent += `<line x1="${colX}" y1="${thirdY1}" x2="${colX + frameWidth}" y2="${thirdY1}" stroke-dasharray="2,2" opacity="0.3"></line>`;
                        svgContent += `<line x1="${colX}" y1="${thirdY2}" x2="${colX + frameWidth}" y2="${thirdY2}" stroke-dasharray="2,2" opacity="0.3"></line>`;
                    }
                }
                
                svgContent += `</g>`;
                break;
            }

            case 'sketch': {
                console.log('渲染草图设计'); // 添加日志
                
                // 计算网格大小
                const gridSize = lineSpacing; // 基本网格大小
                
                // 计算可用空间中的网格数量
                const horizontalGrids = calculateGridCount(width - marginLeft - marginRight, gridSize);
                const verticalGrids = calculateGridCount(height - marginTop - marginBottom, gridSize);
                
                // 标题区域高度
                const titleHeight = Math.round(lineSpacing * 2);
                const titleBottomY = marginTop + titleHeight;
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 1. 添加标题区域
                svgContent += `<rect x="${marginLeft}" y="${marginTop}" width="${width - marginLeft - marginRight}" height="${titleHeight}" fill="none"></rect>`;
                svgContent += `<text x="${marginLeft + 5}" y="${marginTop + lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">草图设计</text>`;
                svgContent += `<text x="${marginLeft + width/2 - 50}" y="${marginTop + lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">日期:</text>`;
                svgContent += `<text x="${width - marginRight - 100}" y="${marginTop + lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">设计师:</text>`;
                
                // 标题底部边界线
                svgContent += `<line x1="${marginLeft}" y1="${titleBottomY}" x2="${width - marginRight}" y2="${titleBottomY}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 2. 主网格
                // 垂直线
                for (let i = 0; i <= horizontalGrids; i++) {
                    const x = marginLeft + i * gridSize;
                    svgContent += `<line x1="${x}" y1="${titleBottomY}" x2="${x}" y2="${height - marginBottom}" opacity="0.3"></line>`;
                }
                
                // 水平线
                for (let i = 0; i <= verticalGrids; i++) {
                    const y = titleBottomY + i * gridSize;
                    if (y <= height - marginBottom) {
                        svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}" opacity="0.3"></line>`;
                    }
                }
                
                // 3. 添加尺寸参考
                // 沿底部边缘添加厘米刻度
                const cmInPixels = 37.8; // 1厘米约等于37.8像素
                const maxCm = Math.floor((width - marginLeft - marginRight) / cmInPixels);
                
                for (let i = 0; i <= maxCm; i++) {
                    const x = marginLeft + i * cmInPixels;
                    // 添加垂直刻度线
                    const tickHeight = i % 5 === 0 ? 10 : 5; // 每5厘米一个长刻度
                    svgContent += `<line x1="${x}" y1="${height - marginBottom}" x2="${x}" y2="${height - marginBottom + tickHeight}" stroke-width="${settings.lineWidth * 0.8}"></line>`;
                    
                    // 每5厘米添加数字标记
                    if (i % 5 === 0 && i > 0) {
                        svgContent += `<text x="${x - 3}" y="${height - marginBottom + 20}" 
                                        fill="${settings.lineColor}" font-size="8" opacity="0.7">${i}</text>`;
                    }
                }
                
                // 在左边添加垂直刻度
                const maxCmVertical = Math.floor((height - marginTop - marginBottom - titleHeight) / cmInPixels);
                
                for (let i = 0; i <= maxCmVertical; i++) {
                    const y = titleBottomY + i * cmInPixels;
                    // 添加水平刻度线
                    const tickWidth = i % 5 === 0 ? 10 : 5;
                    svgContent += `<line x1="${marginLeft - tickWidth}" y1="${y}" x2="${marginLeft}" y2="${y}" stroke-width="${settings.lineWidth * 0.8}"></line>`;
                    
                    // 每5厘米添加数字标记
                    if (i % 5 === 0 && i > 0) {
                        svgContent += `<text x="${marginLeft - 15}" y="${y + 3}" 
                                        fill="${settings.lineColor}" font-size="8" opacity="0.7">${i}</text>`;
                    }
                }
                
                // 4. 添加透视辅助线（可选）
                // 中心点
                const centerX = marginLeft + (width - marginLeft - marginRight) / 2;
                const centerY = titleBottomY + (height - titleBottomY - marginBottom) / 2;
                
                // 从中心点辐射的消失点线
                const vanishingPointRadius = 3;
                svgContent += `<circle cx="${centerX}" cy="${centerY}" r="${vanishingPointRadius}" fill="${settings.lineColor}" opacity="0.5"></circle>`;
                
                // 从消失点辐射的线
                const steps = 12; // 每30度一条线
                for (let i = 0; i < steps; i++) {
                    const angle = (i * 2 * Math.PI) / steps;
                    const length = Math.max(width, height); // 确保线足够长
                    
                    const endX = centerX + length * Math.cos(angle);
                    const endY = centerY + length * Math.sin(angle);
                    
                    svgContent += `<line x1="${centerX}" y1="${centerY}" x2="${endX}" y2="${endY}" 
                                    stroke-dasharray="5,5" opacity="0.2"></line>`;
                }
                
                svgContent += `</g>`;
                break;
            }
            
            case 'creative_log': {
                console.log('渲染创意记录'); // 添加日志
                
                // 计算各区域尺寸
                const headerHeight = Math.round(lineSpacing * 3); // 头部区域高度
                const headerBottomY = marginTop + headerHeight;
                
                // 分区设计：左侧创意笔记区，右侧行动计划区
                const dividerX = marginLeft + (width - marginLeft - marginRight) * 0.7; // 左侧占70%
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 1. 添加头部信息区域
                // 标题行
                svgContent += `<line x1="${marginLeft}" y1="${marginTop + lineSpacing}" x2="${width - marginRight}" y2="${marginTop + lineSpacing}"></line>`;
                // 日期和分类行
                svgContent += `<line x1="${marginLeft}" y1="${marginTop + lineSpacing * 2}" x2="${width - marginRight}" y2="${marginTop + lineSpacing * 2}"></line>`;
                
                // 头部底部边界线
                svgContent += `<line x1="${marginLeft}" y1="${headerBottomY}" x2="${width - marginRight}" y2="${headerBottomY}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 2. 添加垂直分隔线 - 区分创意笔记和行动计划
                svgContent += `<line x1="${dividerX}" y1="${headerBottomY}" x2="${dividerX}" y2="${height - marginBottom}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 3. 创意笔记区横线
                const notesLineCount = Math.floor((height - headerBottomY - marginBottom) / lineSpacing);
                for (let i = 0; i <= notesLineCount; i++) {
                    const y = headerBottomY + i * lineSpacing;
                    if (y <= height - marginBottom) {
                        // 只画到分隔线
                        svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${dividerX}" y2="${y}"></line>`;
                    }
                }
                
                // 4. 行动计划区域
                // 添加横向分隔线，每3行一组
                const actionRowHeight = lineSpacing * 3;
                const actionRowCount = Math.floor((height - headerBottomY - marginBottom) / actionRowHeight);
                
                for (let i = 0; i <= actionRowCount; i++) {
                    const y = headerBottomY + i * actionRowHeight;
                    if (y <= height - marginBottom) {
                        // 行分隔线
                        svgContent += `<line x1="${dividerX}" y1="${y}" x2="${width - marginRight}" y2="${y}" stroke-width="${settings.lineWidth * 1.2}"></line>`;
                        
                        // 内部横线（每组2行内部线）
                        for (let j = 1; j < 3; j++) {
                            const innerY = y + j * lineSpacing;
                            if (innerY <= height - marginBottom) {
                                svgContent += `<line x1="${dividerX}" y1="${innerY}" x2="${width - marginRight}" y2="${innerY}"></line>`;
                            }
                        }
                    }
                }
                
                // 5. 添加勾选框到行动计划区域
                for (let i = 0; i < actionRowCount; i++) {
                    const y = headerBottomY + i * actionRowHeight + lineSpacing * 0.5;
                    const checkboxSize = lineSpacing * 0.7;
                    if (y + checkboxSize <= height - marginBottom) {
                        svgContent += `<rect x="${dividerX + 10}" y="${y}" width="${checkboxSize}" height="${checkboxSize}" fill="none"></rect>`;
                    }
                }
                
                // 6. 添加标签
                svgContent += `<text x="${marginLeft + 5}" y="${marginTop + lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">创意标题:</text>`;
                svgContent += `<text x="${marginLeft + 5}" y="${marginTop + lineSpacing * 2 - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">日期:</text>`;
                svgContent += `<text x="${width - marginRight - 100}" y="${marginTop + lineSpacing * 2 - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">分类:</text>`;
                svgContent += `<text x="${marginLeft + 5}" y="${headerBottomY + lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">笔记区</text>`;
                svgContent += `<text x="${dividerX + 30}" y="${headerBottomY + lineSpacing - 5}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7">行动计划</text>`;
                
                svgContent += `</g>`;
                break;
            }

            case 'vintage': {
                console.log('渲染复古风格'); // 添加日志
                
                // 计算横线间距和数量
                const headerHeight = Math.round(lineSpacing * 2.5); // 头部区域高度
                const headerBottomY = marginTop + headerHeight;
                
                // 计算可绘制的横线数量
                const contentHeight = height - headerBottomY - marginBottom;
                const lineCount = Math.floor(contentHeight / lineSpacing);
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 1. 添加装饰性边框
                // 外框
                svgContent += `<rect x="${marginLeft}" y="${marginTop}" width="${width - marginLeft - marginRight}" 
                                height="${height - marginTop - marginBottom}" fill="none" stroke-width="${settings.lineWidth * 1.2}"></rect>`;
                
                // 内框（双线装饰效果）
                const innerBorderOffset = Math.round(lineSpacing * 0.4);
                svgContent += `<rect x="${marginLeft + innerBorderOffset}" y="${marginTop + innerBorderOffset}" 
                                width="${width - marginLeft - marginRight - innerBorderOffset * 2}" 
                                height="${height - marginTop - marginBottom - innerBorderOffset * 2}" 
                                fill="none" stroke-width="${settings.lineWidth * 0.8}" stroke-dasharray=""></rect>`;
                
                // 2. 添加标题区域
                // 标题区域分隔线
                svgContent += `<line x1="${marginLeft}" y1="${headerBottomY}" x2="${width - marginRight}" y2="${headerBottomY}" 
                                stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 3. 添加装饰性角花
                const cornerSize = lineSpacing * 2;
                // 左上角花
                svgContent += `
                    <path d="M${marginLeft + innerBorderOffset} ${marginTop + cornerSize} 
                             Q${marginLeft + innerBorderOffset + cornerSize/2} ${marginTop + innerBorderOffset + cornerSize/2}, 
                             ${marginLeft + cornerSize} ${marginTop + innerBorderOffset}" 
                          fill="none" stroke="${settings.lineColor}" stroke-width="${settings.lineWidth * 0.8}" />
                `;
                // 右上角花
                svgContent += `
                    <path d="M${width - marginRight - cornerSize} ${marginTop + innerBorderOffset} 
                             Q${width - marginRight - innerBorderOffset - cornerSize/2} ${marginTop + innerBorderOffset + cornerSize/2}, 
                             ${width - marginRight - innerBorderOffset} ${marginTop + cornerSize}" 
                          fill="none" stroke="${settings.lineColor}" stroke-width="${settings.lineWidth * 0.8}" />
                `;
                // 左下角花
                svgContent += `
                    <path d="M${marginLeft + innerBorderOffset} ${height - marginBottom - cornerSize} 
                             Q${marginLeft + innerBorderOffset + cornerSize/2} ${height - marginBottom - innerBorderOffset - cornerSize/2}, 
                             ${marginLeft + cornerSize} ${height - marginBottom - innerBorderOffset}" 
                          fill="none" stroke="${settings.lineColor}" stroke-width="${settings.lineWidth * 0.8}" />
                `;
                // 右下角花
                svgContent += `
                    <path d="M${width - marginRight - cornerSize} ${height - marginBottom - innerBorderOffset} 
                             Q${width - marginRight - innerBorderOffset - cornerSize/2} ${height - marginBottom - innerBorderOffset - cornerSize/2}, 
                             ${width - marginRight - innerBorderOffset} ${height - marginBottom - cornerSize}" 
                          fill="none" stroke="${settings.lineColor}" stroke-width="${settings.lineWidth * 0.8}" />
                `;
                
                // 4. 添加标题区域文本
                svgContent += `<text x="${marginLeft + (width - marginLeft - marginRight) / 2}" y="${marginTop + lineSpacing}" 
                                text-anchor="middle" fill="${settings.lineColor}" font-size="14" opacity="0.8" 
                                font-family="serif">复古笔记</text>`;
                
                svgContent += `<text x="${marginLeft + lineSpacing}" y="${marginTop + headerHeight - 10}" 
                                fill="${settings.lineColor}" font-size="12" opacity="0.7" 
                                font-family="serif">日期: ________________</text>`;
                
                // 5. 添加内容区横线
                for (let i = 0; i <= lineCount; i++) {
                    const y = headerBottomY + i * lineSpacing;
                    if (y <= height - marginBottom) {
                        svgContent += `<line x1="${marginLeft + innerBorderOffset * 2}" y1="${y}" 
                                        x2="${width - marginRight - innerBorderOffset * 2}" y2="${y}"></line>`;
                    }
                }
                
                // 6. 添加页码标记
                svgContent += `<text x="${width - marginRight - 50}" y="${height - marginBottom - 10}" 
                                fill="${settings.lineColor}" font-size="10" opacity="0.7" 
                                font-family="serif">- 页码 -</text>`;
                
                svgContent += `</g>`;
                break;
            }
            
            case 'minimalist_planner': {
                console.log('渲染简约手账'); // 添加日志
                
                // 计算布局尺寸
                const headerHeight = Math.round(lineSpacing * 3); // 头部区域高度
                const headerBottomY = marginTop + headerHeight;
                
                // 左侧日期/时间栏宽度
                const timeColumnWidth = Math.round(lineSpacing * 3);
                const timeColumnRightX = marginLeft + timeColumnWidth;
                
                // 内容区域
                const contentWidth = width - marginLeft - marginRight - timeColumnWidth;
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 1. 添加标题区域
                // 标题横线
                svgContent += `<line x1="${marginLeft}" y1="${marginTop + lineSpacing}" 
                                x2="${width - marginRight}" y2="${marginTop + lineSpacing}"></line>`;
                // 日期横线
                svgContent += `<line x1="${marginLeft}" y1="${marginTop + lineSpacing * 2}" 
                                x2="${width - marginRight}" y2="${marginTop + lineSpacing * 2}"></line>`;
                // 底部分隔线
                svgContent += `<line x1="${marginLeft}" y1="${headerBottomY}" 
                                x2="${width - marginRight}" y2="${headerBottomY}" 
                                stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 2. 添加左侧时间栏分隔线
                svgContent += `<line x1="${timeColumnRightX}" y1="${headerBottomY}" 
                                x2="${timeColumnRightX}" y2="${height - marginBottom}" 
                                stroke-width="${settings.lineWidth * 1.2}"></line>`;
                
                // 3. 添加水平时间分隔线（每隔1小时）
                const timeSlotHeight = lineSpacing * 2; // 每小时两行
                const timeSlots = Math.floor((height - headerBottomY - marginBottom) / timeSlotHeight);
                
                for (let i = 0; i <= timeSlots; i++) {
                    const y = headerBottomY + i * timeSlotHeight;
                    if (y <= height - marginBottom) {
                        // 每小时的粗分隔线
                        svgContent += `<line x1="${marginLeft}" y1="${y}" 
                                        x2="${width - marginRight}" y2="${y}" 
                                        stroke-width="${settings.lineWidth * 1.2}"></line>`;
                        
                        // 每小时内的半小时细分隔线
                        const halfHourY = y + timeSlotHeight / 2;
                        if (halfHourY <= height - marginBottom) {
                            svgContent += `<line x1="${timeColumnRightX}" y1="${halfHourY}" 
                                            x2="${width - marginRight}" y2="${halfHourY}" 
                                            stroke-width="${settings.lineWidth * 0.8}" 
                                            stroke-dasharray="2,2"></line>`;
                        }
                    }
                }
                
                // 4. 添加标题和标签
                svgContent += `<text x="${marginLeft + contentWidth/2 + timeColumnWidth}" y="${marginTop + lineSpacing - 5}" 
                                text-anchor="middle" fill="${settings.lineColor}" font-size="12" opacity="0.8">每日计划</text>`;
                
                svgContent += `<text x="${marginLeft + 5}" y="${marginTop + lineSpacing * 2 - 5}" 
                                fill="${settings.lineColor}" font-size="10" opacity="0.7">日期:</text>`;
                
                svgContent += `<text x="${width - marginRight - 100}" y="${marginTop + lineSpacing * 2 - 5}" 
                                fill="${settings.lineColor}" font-size="10" opacity="0.7">重要事项:</text>`;
                
                // 5. 添加时间标记
                let startHour = 6; // 从早上6点开始
                for (let i = 0; i <= timeSlots; i++) {
                    const hour = (startHour + i) % 24;
                    const hourText = hour < 10 ? `0${hour}:00` : `${hour}:00`;
                    const y = headerBottomY + i * timeSlotHeight + 15;
                    
                    if (y <= height - marginBottom) {
                        svgContent += `<text x="${marginLeft + 5}" y="${y}" 
                                        fill="${settings.lineColor}" font-size="9" opacity="0.7">${hourText}</text>`;
                    }
                }
                
                // 6. 添加简约图标区域
                // 优先级标记
                const iconAreaX = width - marginRight - lineSpacing * 5;
                const iconSize = lineSpacing * 0.7;
                
                // 添加三个优先级图标区（低、中、高）
                svgContent += `<rect x="${iconAreaX}" y="${marginTop + 5}" width="${iconSize}" height="${iconSize}" fill="none" rx="2"></rect>`;
                svgContent += `<text x="${iconAreaX + iconSize + 5}" y="${marginTop + 5 + iconSize - 2}" 
                                fill="${settings.lineColor}" font-size="8" opacity="0.7">低优先级</text>`;
                
                svgContent += `<rect x="${iconAreaX + 80}" y="${marginTop + 5}" width="${iconSize}" height="${iconSize}" fill="none" rx="2"></rect>`;
                svgContent += `<text x="${iconAreaX + 80 + iconSize + 5}" y="${marginTop + 5 + iconSize - 2}" 
                                fill="${settings.lineColor}" font-size="8" opacity="0.7">中优先级</text>`;
                
                svgContent += `<rect x="${iconAreaX + 160}" y="${marginTop + 5}" width="${iconSize}" height="${iconSize}" fill="none" rx="2"></rect>`;
                svgContent += `<text x="${iconAreaX + 160 + iconSize + 5}" y="${marginTop + 5 + iconSize - 2}" 
                                fill="${settings.lineColor}" font-size="8" opacity="0.7">高优先级</text>`;
                
                svgContent += `</g>`;
                break;
            }
            
            case 'children_template': {
                console.log('渲染儿童模板'); // 添加日志
                
                // 设置儿童友好的布局
                const headerHeight = Math.round(lineSpacing * 3); // 标题区域高度
                const headerBottomY = marginTop + headerHeight;
                
                svgContent += `<g ${strokeAttrs}>`;
                
                // 1. 创建快乐的标题区域
                // 标题区背景边框 - 使用圆角边框
                svgContent += `<rect x="${marginLeft}" y="${marginTop}" 
                                width="${width - marginLeft - marginRight}" height="${headerHeight}" 
                                fill="none" rx="${lineSpacing}" ry="${lineSpacing}"></rect>`;
                
                // 2. 添加标题标签
                svgContent += `<text x="${marginLeft + (width - marginLeft - marginRight)/2}" y="${marginTop + headerHeight/2}" 
                                text-anchor="middle" dominant-baseline="middle"
                                fill="${settings.lineColor}" font-size="14" opacity="0.8">我的创意日记</text>`;
                
                // 3. 添加装饰性元素 - 太阳图案
                const sunRadius = lineSpacing;
                const sunX = marginLeft + sunRadius * 2;
                const sunY = marginTop + headerHeight/2;
                
                // 太阳圆圈
                svgContent += `<circle cx="${sunX}" cy="${sunY}" r="${sunRadius}" fill="none"></circle>`;
                
                // 太阳光芒
                for (let i = 0; i < 8; i++) {
                    const angle = (i * Math.PI) / 4;
                    const rayLength = sunRadius * 0.7;
                    const startX = sunX + sunRadius * Math.cos(angle);
                    const startY = sunY + sunRadius * Math.sin(angle);
                    const endX = sunX + (sunRadius + rayLength) * Math.cos(angle);
                    const endY = sunY + (sunRadius + rayLength) * Math.sin(angle);
                    
                    svgContent += `<line x1="${startX}" y1="${startY}" x2="${endX}" y2="${endY}"></line>`;
                }
                
                // 右侧装饰 - 简笔画星星
                const starX = width - marginRight - sunRadius * 2;
                const starY = marginTop + headerHeight/2;
                const starPoints = 5; // 五角星
                const outerRadius = sunRadius;
                const innerRadius = sunRadius * 0.4;
                
                let starPath = `M${starX + outerRadius * Math.cos(0)},${starY + outerRadius * Math.sin(0)}`;
                for (let i = 1; i <= 2 * starPoints; i++) {
                    const radius = i % 2 === 0 ? outerRadius : innerRadius;
                    const angle = (i * Math.PI) / starPoints;
                    const x = starX + radius * Math.cos(angle);
                    const y = starY + radius * Math.sin(angle);
                    starPath += ` L${x},${y}`;
                }
                starPath += ' Z'; // 闭合路径
                
                svgContent += `<path d="${starPath}" fill="none"></path>`;
                
                // 4. 添加内容区横线 - 使用比正常稍微宽一点的行距，适合儿童书写
                const contentHeight = height - headerBottomY - marginBottom;
                const lineCount = Math.floor(contentHeight / lineSpacing);
                
                for (let i = 0; i <= lineCount; i++) {
                    const y = headerBottomY + i * lineSpacing;
                    if (y <= height - marginBottom) {
                        svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                    }
                }
                
                // 5. 在底部添加小装饰 - 铅笔或者彩虹图案
                // 简单的铅笔图案
                const pencilLength = lineSpacing * 4;
                const pencilWidth = lineSpacing * 0.6;
                const pencilX = marginLeft + lineSpacing;
                const pencilY = height - marginBottom - lineSpacing * 1.5;
                
                // 铅笔主体
                svgContent += `<rect x="${pencilX}" y="${pencilY - pencilWidth/2}" 
                                width="${pencilLength - pencilWidth}" height="${pencilWidth}" 
                                fill="none"></rect>`;
                
                // 铅笔尖
                svgContent += `<polygon points="${pencilX + pencilLength - pencilWidth},${pencilY - pencilWidth/2} 
                                        ${pencilX + pencilLength},${pencilY} 
                                        ${pencilX + pencilLength - pencilWidth},${pencilY + pencilWidth/2}" 
                                fill="none"></polygon>`;
                
                // 橡皮擦端
                svgContent += `<rect x="${pencilX - pencilWidth}" y="${pencilY - pencilWidth/2}" 
                                width="${pencilWidth}" height="${pencilWidth}" 
                                fill="none"></rect>`;
                
                // 底部页码和鼓励语
                svgContent += `<text x="${width - marginRight - 100}" y="${height - marginBottom - 10}" 
                                fill="${settings.lineColor}" font-size="10" opacity="0.7">今天真棒!</text>`;
                
                svgContent += `</g>`;
                break;
            }

            case 'lined':
            default: {
                console.log('渲染横线纸'); // 添加日志
                // 横线纸 - 只绘制完整行数
                const lineCount = calculateGridCount(height - marginTop - marginBottom, lineSpacing);
                svgContent += `<g ${strokeAttrs}>`;
                for (let i = 0; i <= lineCount; i++) {
                    const y = marginTop + i * lineSpacing;
                    svgContent += `<line x1="${marginLeft}" y1="${y}" x2="${width - marginRight}" y2="${y}"></line>`;
                }
                svgContent += `</g>`;
                break;
            }
        }

        svgContent += `</svg>`;
        container.innerHTML = svgContent;
        console.log('渲染完成'); // 添加日志
    }

    // 导出PDF
    async function exportToPDF() {
        const settings = getSettings();
        const paperSize = settings.paperSize.toUpperCase();
        
        try {
            // 获取SVG元素
            const svgElement = document.querySelector('#paper-preview svg');
            if (!svgElement) {
                console.error('找不到SVG元素');
                return;
            }

            // 创建PDF文档
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: paperSize
            });

            // 克隆SVG以避免修改原始SVG
            const clonedSvg = svgElement.cloneNode(true);
            
            // 设置SVG的尺寸
            clonedSvg.setAttribute('width', settings.width + 'mm');
            clonedSvg.setAttribute('height', settings.height + 'mm');
            
            // 使用svg2pdf.js将SVG转换为PDF
            const svg2pdf = window.svg2pdf.svg2pdf;
            await svg2pdf(clonedSvg, pdf, {
                width: settings.width,
                height: settings.height,
                x: 0,
                y: 0
            });

            // 保存PDF
            pdf.save('easypaper.pdf');

        } catch (error) {
            console.error('导出PDF时发生错误:', error);
            alert('导出PDF时发生错误，请稍后重试');
        }
    }

    // 导出PNG
    async function exportToPNG() {
        try {
            // 获取SVG元素
            const svgElement = document.querySelector('#paper-preview svg');
            if (!svgElement) {
                console.error('找不到SVG元素');
                return;
            }

            // 克隆SVG以避免修改原始SVG
            const clonedSvg = svgElement.cloneNode(true);
            
            // 获取SVG的尺寸
            const settings = getSettings();
            const width = settings.width;
            const height = settings.height;
            
            // 设置SVG的背景颜色为当前背景色
            clonedSvg.style.backgroundColor = settings.backgroundColor;
            
            // 将SVG转换为blob URL
            const svgData = new XMLSerializer().serializeToString(clonedSvg);
            const svgBlob = new Blob([svgData], {type: 'image/svg+xml;charset=utf-8'});
            const svgUrl = URL.createObjectURL(svgBlob);
            
            // 创建Image对象加载SVG
            const img = new Image();
            img.onload = function() {
                // 创建Canvas
                const canvas = document.createElement('canvas');
                
                // 设置Canvas尺寸（将毫米转换为像素，假设96dpi）
                const pxPerMm = 96 / 25.4; // 1英寸=25.4毫米，96dpi
                canvas.width = Math.round(width * pxPerMm);
                canvas.height = Math.round(height * pxPerMm);
                
                // 获取Canvas上下文并绘制图像
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = settings.backgroundColor;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                
                // 转换为PNG并下载
                const pngUrl = canvas.toDataURL('image/png');
                
                // 创建下载链接
                const a = document.createElement('a');
                a.href = pngUrl;
                a.download = 'easypaper.png';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                
                // 释放Blob URL
                URL.revokeObjectURL(svgUrl);
            };
            
            img.onerror = function() {
                console.error('加载SVG时发生错误');
                URL.revokeObjectURL(svgUrl);
                alert('导出PNG时发生错误，请稍后重试');
            };
            
            // 加载SVG
            img.src = svgUrl;
        } catch (error) {
            console.error('导出PNG时发生错误:', error);
            alert('导出PNG时发生错误，请稍后重试');
        }
    }

    // 绑定事件
    function bindEvents() {
        // 纸张类型切换
        const paperTypeSelect = document.getElementById('paper-type');
        if (paperTypeSelect) {
            paperTypeSelect.addEventListener('change', function() {
                console.log('纸张类型改变:', this.value);
                
                // 对特定纸张类型设置默认值
                if (this.value === 'chinesetianzi') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为田字格设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为乐谱纸（五线谱）设置合适的线条间距
                else if (this.value === 'music') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 7; // 为乐谱纸设置默认间距为7mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '7mm';
                        }
                    }
                    
                    // 设置细一点的线条
                    const lineWidth = document.getElementById('line-width');
                    const lineWidthValue = document.getElementById('line-width-value');
                    if (lineWidth) {
                        lineWidth.value = 0.3; // 为乐谱纸设置细线条
                        if (lineWidthValue) {
                            lineWidthValue.textContent = '0.3px';
                        }
                    }
                }
                // 为点阵纸设置合适的默认间距
                else if (this.value === 'dot') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 5; // 为点阵纸设置默认间距为5mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '5mm';
                        }
                    }
                }
                // 为方格纸设置合适的默认间距
                else if (this.value === 'grid') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为方格纸设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为横线纸设置合适的默认间距
                else if (this.value === 'lined') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为横线纸设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为米字格设置合适的默认间距
                else if (this.value === 'mizige') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为米字格设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为等距网格设置合适的默认间距
                else if (this.value === 'isometric') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为等距网格设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为六边形网格设置合适的默认间距
                else if (this.value === 'hexagonal') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为六边形网格设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为法式田字格设置合适的默认间距
                else if (this.value === 'seyes') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 5; // 为法式田字格设置默认间距为2mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '5mm';
                        }
                    }
                }
                // 为交叉网格设置合适的默认间距
                else if (this.value === 'crossgrid') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为交叉网格设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为康奈尔笔记设置合适的默认间距
                else if (this.value === 'cornell') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 8; // 为康奈尔笔记设置默认间距为8mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '8mm';
                        }
                    }
                }
                // 为学生笔记设置合适的默认间距
                else if (this.value === 'student_note') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 8; // 为学生笔记设置默认间距为8mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '8mm';
                        }
                    }
                }
                // 为会议记录设置合适的默认间距
                else if (this.value === 'meeting_note') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 7; // 为会议记录设置默认间距为7mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '7mm';
                        }
                    }
                }
                // 为项目规划设置合适的默认间距
                else if (this.value === 'project_planning') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 6; // 为项目规划设置默认间距为6mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '6mm';
                        }
                    }
                }
                // 为分镜模板设置合适的默认间距
                else if (this.value === 'storyboard') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为分镜模板设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为草图设计设置合适的默认间距
                else if (this.value === 'sketch') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 5; // 为草图设计设置默认间距为5mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '5mm';
                        }
                    }
                }
                // 为创意记录设置合适的默认间距
                else if (this.value === 'creative_log') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 7; // 为创意记录设置默认间距为7mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '7mm';
                        }
                    }
                }
                // 为复古风格设置合适的默认间距
                else if (this.value === 'vintage') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 8; // 为复古风格设置默认间距为8mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '8mm';
                        }
                    }
                }
                // 为简约手账设置合适的默认间距
                else if (this.value === 'minimalist_planner') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 6; // 为简约手账设置默认间距为6mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '6mm';
                        }
                    }
                }
                // 为儿童模板设置合适的默认间距
                else if (this.value === 'children_template') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为儿童模板设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                
                renderPaper();
            });
        }

        // 纸张尺寸切换
        const paperSizeSelect = document.getElementById('paper-size');
        if (paperSizeSelect) {
            paperSizeSelect.addEventListener('change', renderPaper);
        }
        
        // 纸张类型快速选择按钮
        const paperTypeButtons = document.querySelectorAll('.paper-type-btn');
        paperTypeButtons.forEach(button => {
            button.addEventListener('click', function() {
                const type = this.getAttribute('data-type');
                console.log('点击纸张类型按钮:', type);
                if (paperTypeSelect && type) {
                    paperTypeSelect.value = type;
                    // 手动触发change事件
                    const event = new Event('change');
                    paperTypeSelect.dispatchEvent(event);
                }
            });
        });

        // 监听所有设置变化
        const settingInputs = [
            'line-color',
            'background-color',
            'line-width',
            'line-spacing',
            'line-style',
            'margin-top',
            'margin-right',
            'margin-bottom',
            'margin-left'
        ];
        
        settingInputs.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                // 对于数值类型的输入，同时监听input事件以实时更新
                if (element.type === 'range' || element.type === 'number') {
                    element.addEventListener('input', function(e) {
                        // 更新显示的值（如果有对应的显示元素）
                        const valueDisplay = document.getElementById(`${id}-value`);
                        if (valueDisplay) {
                            const unit = id.includes('width') ? 'px' : 'mm';
                            valueDisplay.textContent = `${e.target.value}${unit}`;
                        }
                        renderPaper();
                    });
                }
                element.addEventListener('change', renderPaper);
            }
        });

        // 导出PDF按钮
        const exportButton = document.getElementById('export-pdf');
        if (exportButton) {
            exportButton.addEventListener('click', exportToPDF);
        }

        // 导出PNG按钮
        const exportPNGButton = document.getElementById('export-png');
        if (exportPNGButton) {
            exportPNGButton.addEventListener('click', exportToPNG);
        }
    }

    // 从URL参数中获取设置
    function getSettingsFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        const settings = {};
        
        // 获取纸张类型
        if (urlParams.has('type')) {
            settings.type = urlParams.get('type');
        }
        
        // 获取线条间距
        if (urlParams.has('spacing')) {
            settings.spacing = urlParams.get('spacing');
        }
        
        // 获取线条粗细
        if (urlParams.has('width')) {
            settings.width = urlParams.get('width');
        }
        
        return settings;
    }

    // 应用URL参数设置
    function applyURLSettings() {
        const settings = getSettingsFromURL();
        
        // 设置纸张类型
        if (settings.type) {
            const paperTypeSelect = document.getElementById('paper-type');
            if (paperTypeSelect) {
                paperTypeSelect.value = settings.type;
                
                // 对特定纸张类型设置默认值
                if (settings.type === 'chinesetianzi') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为田字格设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为乐谱纸（五线谱）设置合适的默认值
                else if (settings.type === 'music') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 7; // 为乐谱纸设置默认间距为7mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '7mm';
                        }
                    }
                    
                    // 设置细一点的线条
                    const lineWidth = document.getElementById('line-width');
                    const lineWidthValue = document.getElementById('line-width-value');
                    if (lineWidth) {
                        lineWidth.value = 0.3; // 为乐谱纸设置细线条
                        if (lineWidthValue) {
                            lineWidthValue.textContent = '0.3px';
                        }
                    }
                }
                // 为点阵纸设置合适的默认间距
                else if (settings.type === 'dot') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 5; // 为点阵纸设置默认间距为5mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '5mm';
                        }
                    }
                }
                // 为方格纸设置合适的默认间距
                else if (settings.type === 'grid') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为方格纸设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为横线纸设置合适的默认间距
                else if (settings.type === 'lined') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为横线纸设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为米字格设置合适的默认间距
                else if (settings.type === 'mizige') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为米字格设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为等距网格设置合适的默认间距
                else if (settings.type === 'isometric') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为等距网格设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为六边形网格设置合适的默认间距
                else if (settings.type === 'hexagonal') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为六边形网格设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为法式田字格设置合适的默认间距
                else if (settings.type === 'seyes') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 2; // 为法式田字格设置默认间距为2mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '2mm';
                        }
                    }
                }
                // 为交叉网格设置合适的默认间距
                else if (settings.type === 'crossgrid') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为交叉网格设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为康奈尔笔记设置合适的默认间距
                else if (settings.type === 'cornell') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 8; // 为康奈尔笔记设置默认间距为8mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '8mm';
                        }
                    }
                }
                // 为学生笔记设置合适的默认间距
                else if (settings.type === 'student_note') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 8; // 为学生笔记设置默认间距为8mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '8mm';
                        }
                    }
                }
                // 为会议记录设置合适的默认间距
                else if (settings.type === 'meeting_note') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 7; // 为会议记录设置默认间距为7mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '7mm';
                        }
                    }
                }
                // 为项目规划设置合适的默认间距
                else if (settings.type === 'project_planning') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 6; // 为项目规划设置默认间距为6mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '6mm';
                        }
                    }
                }
                // 为分镜模板设置合适的默认间距
                else if (settings.type === 'storyboard') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为分镜模板设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
                // 为草图设计设置合适的默认间距
                else if (settings.type === 'sketch') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 5; // 为草图设计设置默认间距为5mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '5mm';
                        }
                    }
                }
                // 为创意记录设置合适的默认间距
                else if (settings.type === 'creative_log') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 7; // 为创意记录设置默认间距为7mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '7mm';
                        }
                    }
                }
                // 为复古风格设置合适的默认间距
                else if (settings.type === 'vintage') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 8; // 为复古风格设置默认间距为8mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '8mm';
                        }
                    }
                }
                // 为简约手账设置合适的默认间距
                else if (settings.type === 'minimalist_planner') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 6; // 为简约手账设置默认间距为6mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '6mm';
                        }
                    }
                }
                // 为儿童模板设置合适的默认间距
                else if (settings.type === 'children_template') {
                    const lineSpacing = document.getElementById('line-spacing');
                    const lineSpacingValue = document.getElementById('line-spacing-value');
                    if (lineSpacing) {
                        lineSpacing.value = 10; // 为儿童模板设置默认间距为10mm
                        if (lineSpacingValue) {
                            lineSpacingValue.textContent = '10mm';
                        }
                    }
                }
            }
        }
        
        // 设置线条间距
        if (settings.spacing) {
            const lineSpacing = document.getElementById('line-spacing');
            const lineSpacingValue = document.getElementById('line-spacing-value');
            if (lineSpacing) {
                lineSpacing.value = settings.spacing;
                if (lineSpacingValue) {
                    lineSpacingValue.textContent = settings.spacing + 'mm';
                }
            }
        }
        
        // 设置线条粗细
        if (settings.width) {
            const lineWidth = document.getElementById('line-width');
            const lineWidthValue = document.getElementById('line-width-value');
            if (lineWidth) {
                lineWidth.value = settings.width;
                if (lineWidthValue) {
                    lineWidthValue.textContent = settings.width + 'px';
                }
            }
        }
    }

    // 当页面加载完成时初始化
    document.addEventListener('DOMContentLoaded', function() {
        console.log('页面加载完成，开始初始化...');
        
        // 首先应用URL参数设置
        applyURLSettings();
        
        // 然后绑定事件和渲染纸张
        bindEvents();
        renderPaper();
        
        // 绑定打印按钮事件
        const printButton = document.getElementById('print-paper');
        if (printButton) {
            printButton.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('点击打印按钮');
                printPaper();
            });
        }
    });
})();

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