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

            case 'blank': {
                console.log('渲染空白纸'); // 添加日志
                // 空白纸，不添加任何线条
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

    // 绑定事件
    function bindEvents() {
        // 纸张类型切换
        const paperTypeSelect = document.getElementById('paper-type');
        if (paperTypeSelect) {
            paperTypeSelect.addEventListener('change', function() {
                console.log('纸张类型改变:', this.value);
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