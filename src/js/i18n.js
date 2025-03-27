// 语言配置
const translations = {
    zh: {
        title: "一页纸 EasyPaper",
        nav: {
            home: "首页",
            templates: "模板库",
            guide: "使用指南",
            about: "关于我们"
        },
        paperTypes: {
            basic: "基础纸张",
            blank: "空白纸",
            lined: "横线纸",
            grid: "方格纸",
            dot: "点阵纸",
            chinese: "中文练习",
            mizige: "米字格",
            huigongge: "回宫格",
            jiugongge: "九宫格",
            special: "特殊用途",
            music: "乐谱纸",
            isometric: "等距网格",
            hexagonal: "六边形网格",
            seyes: "法式田字格",
            crossgrid: "交叉网格",
            chineseExercises: "中文练习",
            specialPurpose: "特殊用途",
            learningNotes: "学习笔记",
            creativeDesign: "创意设计",
            dailyRecord: "日常记录",
            studentNote: "学生笔记",
            meetingNote: "会议记录",
            projectPlanning: "项目规划",
            storyboard: "分镜模板",
            sketch: "草图设计",
            creativeLog: "创意记录",
            vintageNote: "复古风格",
            minimalJournal: "简约手账",
            childrenDrawing: "儿童模板"
        },
        settings: {
            paperSettings: "纸张设置",
            lineColor: "线条颜色",
            lineStyle: "线条样式",
            lineSpacing: "线条间距",
            lineWidth: "线条宽度",
            margin: "页边距设置",
            backgroundColor: "背景颜色设置",
            paperSize: "纸张尺寸",
            customSize: "自定义尺寸",
            marginTop: "上边距",
            marginRight: "右边距",
            marginBottom: "下边距",
            marginLeft: "左边距"
        },
        buttons: {
            exportPDF: "导出PDF",
            exportPNG: "导出PNG",
            print: "打印",
            switchLang: "切换到英文"
        },
        paperSizes: {
            isoA: "ISO A系列",
            isoB: "ISO B系列",
            northAmerican: "北美标准",
            other: "其他",
            custom: "自定义尺寸",
            a3: "A3 (297 × 420 mm)",
            a4: "A4 (210 × 297 mm)",
            a5: "A5 (148 × 210 mm)",
            b4: "B4 (250 × 353 mm)",
            b5: "B5 (176 × 250 mm)",
            letter: "Letter (215.9 × 279.4 mm)",
            legal: "Legal (215.9 × 355.6 mm)",
            tabloid: "Tabloid (279.4 × 431.8 mm)",
            executive: "Executive (184.2 × 266.7 mm)"
        },
        colors: {
            darkGray: "深灰色",
            pink: "玫红色",
            skyBlue: "天蓝色",
            lightPurple: "淡紫色",
            green: "青绿色",
            darkBlue: "深蓝色",
            lightBlue: "浅蓝色",
            lemon: "柠檬黄",
            brightBlue: "亮蓝色",
            sky: "天际蓝",
            freshGreen: "清新绿",
            white: "纯白色",
            yellow: "米黄色",
            lightGray: "浅灰色",
            mintGreen: "薄荷绿",
            coral: "珊瑚红",
            lightCoral: "浅珊瑚红",
            apricot: "杏色",
            lightGreen: "浅绿色",
            mintBlue: "薄荷蓝"
        },
        lineStyles: {
            solid: "实线",
            dashed: "虚线",
            dotted: "点线"
        },
        guide: {
            title: "使用指南",
            quickStart: {
                title: "快速开始",
                step1: "访问首页或模板库，选择您需要的纸张类型",
                step2: "根据需要调整纸张大小、线条间距、线条粗细等参数",
                step3: "预览效果，确认无误后可以打印或导出PDF"
            }
        },
        specs: {
            lineSpacing: "线条间距",
            lineWidth: "线条粗细"
        }
    },
    en: {
        title: "PaperMe",
        nav: {
            home: "Home",
            templates: "Templates",
            guide: "Guide",
            about: "About"
        },
        paperTypes: {
            basic: "Basic Papers",
            blank: "Blank Paper",
            lined: "Lined Paper",
            grid: "Grid Paper",
            dot: "Dot Grid",
            chinese: "Chinese Practice",
            mizige: "Mi Grid",
            huigongge: "Hui Grid",
            jiugongge: "Nine Grid",
            special: "Special Purpose",
            music: "Music Sheet",
            isometric: "Isometric Grid",
            hexagonal: "Hexagonal Grid",
            seyes: "French Ruled",
            crossgrid: "Cross Grid",
            chineseExercises: "Chinese Exercises",
            specialPurpose: "Special Purpose",
            learningNotes: "Learning Notes",
            creativeDesign: "Creative Design",
            dailyRecord: "Daily Record",
            studentNote: "Student Notes",
            meetingNote: "Meeting Notes",
            projectPlanning: "Project Planning",
            storyboard: "Storyboard",
            sketch: "Sketch Design",
            creativeLog: "Creative Log",
            vintageNote: "Vintage Style",
            minimalJournal: "Minimal Journal",
            childrenDrawing: "Children's Template"
        },
        settings: {
            paperSettings: "Paper Settings",
            lineColor: "Line Color",
            lineStyle: "Line Style",
            lineSpacing: "Line Spacing",
            lineWidth: "Line Width",
            margin: "Margin Settings",
            backgroundColor: "Background Color",
            paperSize: "Paper Size",
            customSize: "Custom Size",
            marginTop: "Top Margin",
            marginRight: "Right Margin",
            marginBottom: "Bottom Margin",
            marginLeft: "Left Margin"
        },
        buttons: {
            exportPDF: "Export PDF",
            exportPNG: "Export PNG",
            print: "Print",
            switchLang: "Switch to Chinese"
        },
        paperSizes: {
            isoA: "ISO A Series",
            isoB: "ISO B Series",
            northAmerican: "North American",
            other: "Others",
            custom: "Custom Size",
            a3: "A3 (297 × 420 mm)",
            a4: "A4 (210 × 297 mm)",
            a5: "A5 (148 × 210 mm)",
            b4: "B4 (250 × 353 mm)",
            b5: "B5 (176 × 250 mm)",
            letter: "Letter (215.9 × 279.4 mm)",
            legal: "Legal (215.9 × 355.6 mm)",
            tabloid: "Tabloid (279.4 × 431.8 mm)",
            executive: "Executive (184.2 × 266.7 mm)"
        },
        colors: {
            darkGray: "Dark Gray",
            pink: "Pink",
            skyBlue: "Sky Blue",
            lightPurple: "Light Purple",
            green: "Green",
            darkBlue: "Dark Blue",
            lightBlue: "Light Blue",
            lemon: "Lemon",
            brightBlue: "Bright Blue",
            sky: "Sky Blue",
            freshGreen: "Fresh Green",
            white: "Pure White",
            yellow: "Light Yellow",
            lightGray: "Light Gray",
            mintGreen: "Mint Green",
            coral: "Coral",
            lightCoral: "Light Coral",
            apricot: "Apricot",
            lightGreen: "Light Green",
            mintBlue: "Mint Blue"
        },
        lineStyles: {
            solid: "Solid",
            dashed: "Dashed",
            dotted: "Dotted"
        },
        guide: {
            title: "User Guide",
            quickStart: {
                title: "Quick Start",
                step1: "Visit homepage or template library to choose your paper type",
                step2: "Adjust parameters like paper size, line spacing, and line width",
                step3: "Preview and export to PDF or print"
            }
        },
        specs: {
            lineSpacing: "Line Spacing",
            lineWidth: "Line Width"
        }
    }
};

// 检测用户IP并返回对应的语言代码
async function detectUserLanguage() {
    try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        return data.country_code === 'CN' ? 'zh' : 'en';
    } catch (error) {
        console.error('Error detecting user location:', error);
        return 'en'; // 默认返回英文
    }
}

// 根据检测到的语言重定向到相应页面
async function redirectBasedOnLanguage() {
    // 如果用户之前已经选择了语言，则使用已保存的语言
    const savedLang = localStorage.getItem('preferred_lang');
    if (savedLang) {
        return;
    }
    
    // 移除自动检测和重定向功能，保持用户选择的当前页面
    return;
    
    // 以下代码被禁用，防止自动跳转
    /*
    const detectedLang = await detectUserLanguage();
    
    // 如果是中文用户且当前在英文页面，则重定向到中文页面
    if (detectedLang === 'zh' && window.location.pathname.includes('/en/')) {
        const currentPath = window.location.pathname;
        const chinesePath = getChinesePagePath();
        window.location.href = chinesePath;
    }
    
    // 如果是英文用户且当前在中文页面，则重定向到英文页面
    if (detectedLang === 'en' && !window.location.pathname.includes('/en/')) {
        const englishPath = getEnglishPagePath();
        window.location.href = englishPath;
    }
    */
}

// 获取当前语言
function getCurrentLang() {
    // 检查URL路径，如果在英文目录下，强制使用英文
    const currentPath = window.location.pathname;
    if (currentPath.includes('/en/')) {
        return 'en';
    }
    
    // 否则按用户偏好设置或默认为中文
    return localStorage.getItem('preferred_lang') || 'zh';
}

// 获取英文页面对应路径
function getEnglishPagePath() {
    const currentPath = window.location.pathname;
    const filename = currentPath.split('/').pop();
    
    // 根据当前页面返回对应的英文页面路径
    if (filename === 'index.html' || filename === '') {
        return 'en/index.html';
    } else if (filename === 'templates.html') {
        return 'en/templates.html';
    } else if (filename === 'guide.html') {
        return 'en/guide.html';
    }
    
    // 默认返回英文首页
    return 'en/index.html';
}

// 获取中文页面对应路径
function getChinesePagePath() {
    const currentPath = window.location.pathname;
    const enMatch = currentPath.match(/\/en\/(.*)/);
    
    // 如果当前在英文页面，返回对应的中文页面
    if (enMatch) {
        const filename = enMatch[1];
        return filename; // 中文页面在根目录
    }
    
    // 默认返回当前页面
    return window.location.pathname.split('/').pop() || 'index.html';
}

// 应用语言设置
function applyLanguage(lang = getCurrentLang()) {
    console.log('应用语言设置:', lang);
    
    document.documentElement.setAttribute('lang', lang);
    
    // 更新所有标记了data-i18n属性的元素
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = getTranslation(key, lang);
        
        if (translation) {
            element.textContent = translation;
            
            // 如果是select中的option元素，同时更新value
            if (element && element.tagName && element.tagName === 'OPTION' && 
                element.parentNode && element.parentNode.tagName === 'SELECT') {
                // 更新option的文本内容
                element.textContent = translation;
            }
        }
    });
    
    // 特别处理select元素中的optgroup和option - 改进版本
    document.querySelectorAll('select').forEach(selectElement => {
        if (!selectElement) return;
        
        // 处理optgroup
        selectElement.querySelectorAll('optgroup[data-i18n]').forEach(optgroup => {
            if (!optgroup) return;
            
            const key = optgroup.getAttribute('data-i18n');
            const translation = getTranslation(key, lang);
            if (translation) {
                console.log(`更新optgroup[${key}]="${translation}"`);
                optgroup.label = translation;
            }
        });
        
        // 处理option
        selectElement.querySelectorAll('option[data-i18n]').forEach(option => {
            if (!option) return;
            
            const key = option.getAttribute('data-i18n');
            const translation = getTranslation(key, lang);
            if (translation) {
                console.log(`更新option[${key}]="${translation}"`);
                option.textContent = translation;
            }
        });
    });
    
    // 更新语言切换按钮样式
    const zhButton = document.getElementById('lang-zh');
    const enButton = document.getElementById('lang-en');
    
    if (zhButton && enButton) {
        if (lang === 'zh') {
            // 中文按钮高亮
            zhButton.className = 'px-3 py-1 rounded-md text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700';
            enButton.className = 'px-3 py-1 rounded-md text-sm font-medium bg-white text-indigo-600 hover:bg-indigo-50';
        } else {
            // 英文按钮高亮
            zhButton.className = 'px-3 py-1 rounded-md text-sm font-medium bg-white text-indigo-600 hover:bg-indigo-50';
            enButton.className = 'px-3 py-1 rounded-md text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700';
        }
    }
    
    // 确保语言切换按钮已绑定事件
    if (zhButton && !zhButton.hasAttribute('onclick')) {
        zhButton.onclick = function() {
            switchLanguage('zh');
        };
    }
    
    if (enButton && !enButton.hasAttribute('onclick')) {
        enButton.onclick = function() {
            switchLanguage('en');
        };
    }
}

// 切换语言的函数
function switchLanguage(lang) {
    // 保存用户的语言偏好
    localStorage.setItem('preferred_lang', lang);
    
    // 获取当前路径
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split('/').pop() || 'index.html';
    
    // 手动触发语言切换时才进行跳转
    if (lang === 'en') {
        // 如果已经在英文页面，不需要跳转
        if (currentPath.includes('/en/')) {
            return;
        }
        // 跳转到英文页面
        window.location.href = 'en/' + currentPage;
    } else {
        // 如果已经在中文页面，不需要跳转
        if (!currentPath.includes('/en/')) {
            return;
        }
        // 跳转到中文页面
        window.location.href = '../' + currentPage;
    }
}

// 根据路径获取页面类型
function getPageType(path) {
    // 获取当前页面名称
    const filename = path.split('/').pop() || 'index.html';
    
    // 如果已经是页面名称，直接返回
    if (filename.endsWith('.html')) {
        return filename;
    }
    
    // 如果是根路径，返回index.html
    return 'index.html';
}

// 获取翻译文本
function getTranslation(key, lang = getCurrentLang()) {
    const keys = key.split('.');
    let value = translations[lang];
    for (const k of keys) {
        if (value && value[k]) {
            value = value[k];
        } else {
            return key;
        }
    }
    return value;
}

// 初始化语言设置
function initLanguage() {
    // 添加小延迟确保DOM已完全加载
    setTimeout(() => {
        try {
            // 先确保translations对象全局可用
            if (typeof window.translations === 'undefined') {
                window.translations = translations;
                console.log('Made translations globally available');
            }
            
            // 首先应用当前语言设置
            applyLanguage();
            console.log('语言初始化完成');
            
            // 强制处理select元素中的optgroup标签
            document.querySelectorAll('select').forEach(select => {
                if(!select) return;
                
                select.querySelectorAll('optgroup').forEach(optgroup => {
                    if(!optgroup) return;
                    
                    // 如果optgroup没有label或label为空
                    if(!optgroup.label || optgroup.label.trim() === '') {
                        const dataI18n = optgroup.getAttribute('data-i18n');
                        if(dataI18n) {
                            const key = dataI18n.split('.');
                            let value = translations[getCurrentLang()];
                            for(const k of key) {
                                if(value && value[k]) {
                                    value = value[k];
                                } else {
                                    value = null;
                                    break;
                                }
                            }
                            
                            if(typeof value === 'string') {
                                optgroup.label = value;
                                console.log(`Fixed optgroup label: ${dataI18n} -> ${value}`);
                            }
                        }
                    }
                });
            });
        } catch (error) {
            console.error('语言初始化出错:', error);
        }
    }, 100);
    
    // 不再调用自动重定向功能
    // redirectBasedOnLanguage();
}

// 导出所有需要的函数和对象
export { 
    applyLanguage,
    getTranslation,
    initLanguage,
    switchLanguage,
    translations
}; 