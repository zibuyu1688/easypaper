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
            chinesetianzi: "田字格",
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
            paperType: "纸张类型",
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
        },
        'paper-background-color': '纸张背景颜色',
        'paper-background-color-desc': '设置纸张的背景颜色',
        'paper-background-color-white': '白色',
        'paper-background-color-cream': '奶油色',
        'paper-background-color-light-blue': '浅蓝色',
        'paper-background-color-light-green': '浅绿色',
        'paper-background-color-light-yellow': '浅黄色',
        'paper-background-color-light-pink': '浅粉色',
        'paper-background-color-light-purple': '浅紫色',
        'paper-background-color-light-gray': '浅灰色',
        'paper-background-color-dark-gray': '深灰色',
        'paper-background-color-black': '黑色',
        'paper-background-color-custom': '自定义颜色'
    },
    en: {
        title: "一页纸EasyPaper",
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
            chinesetianzi: "Tian Zi Ge",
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
            paperType: "Paper Type",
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
        },
        'paper-background-color': 'Paper Background Color',
        'paper-background-color-desc': 'Set the background color of the paper',
        'paper-background-color-white': 'White',
        'paper-background-color-cream': 'Cream',
        'paper-background-color-light-blue': 'Light Blue',
        'paper-background-color-light-green': 'Light Green',
        'paper-background-color-light-yellow': 'Light Yellow',
        'paper-background-color-light-pink': 'Light Pink',
        'paper-background-color-light-purple': 'Light Purple',
        'paper-background-color-light-gray': 'Light Gray',
        'paper-background-color-dark-gray': 'Dark Gray',
        'paper-background-color-black': 'Black',
        'paper-background-color-custom': 'Custom Color'
    }
};

// 确保翻译对象在全局可访问
window.translations = translations;

// 检测用户IP并返回对应的语言代码
async function detectUserLanguage() {
    try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        return data.country_code === 'CN' ? 'zh' : 'en';
    } catch (error) {
        console.error('Error detecting user location:', error);
        return 'zh'; // 默认返回中文
    }
}

// 根据检测到的语言重定向到相应页面
async function redirectBasedOnLanguage() {
    // 如果用户之前已经选择了语言，则使用已保存的语言
    const savedLang = localStorage.getItem('preferred_lang');
    if (savedLang) {
        return;
    }
    
    // 优先设置为中文
    localStorage.setItem('preferred_lang', 'zh');
    
    // 如果当前在英文页面，则重定向到中文页面
    const currentPath = window.location.pathname;
    if (currentPath.includes('/en/')) {
        const chinesePath = getChinesePagePath();
        window.location.href = chinesePath;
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

// 应用语言
function applyLanguage(langCode = null) {
    // 如果没有提供语言代码，则使用当前语言或默认为中文
    const lang = langCode || document.documentElement.lang || 'zh';
    console.log('应用语言:', lang);
    
    // 设置页面语言
    document.documentElement.lang = lang;
    
    // 应用翻译到所有带有data-i18n属性的元素
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key) {
            try {
                const parts = key.split('.');
                let value = translations[lang];
                for (const part of parts) {
                    if (value[part]) {
                        value = value[part];
                    } else {
                        console.warn(`翻译键 ${key} 的部分 ${part} 不存在`);
                        return;
                    }
                }
                
                if (typeof value === 'string') {
                    // 根据元素类型设置文本
                    if (el.tagName === 'INPUT' && el.type !== 'submit' && el.type !== 'button') {
                        el.placeholder = value;
                    } else if (el.tagName === 'OPTGROUP') {
                        el.label = value;
                    } else if (el.tagName === 'IMG') {
                        el.alt = value;
                    } else {
                        el.textContent = value;
                    }
                }
            } catch (e) {
                console.error(`应用翻译时出错 (${key}):`, e);
            }
        }
    });
    
    console.log('语言应用完成:', lang);
    
    // 特别处理纸张类型下拉框
    setTimeout(() => {
        const paperTypeSelect = document.getElementById('paper-type');
        if (paperTypeSelect) {
            console.log('特别处理纸张类型下拉框');
            // 处理optgroup
            paperTypeSelect.querySelectorAll('optgroup').forEach(optgroup => {
                const key = optgroup.getAttribute('data-i18n');
                if (key && translations[lang][key.split('.')[0]]) {
                    try {
                        const parts = key.split('.');
                        let value = translations[lang];
                        for (const part of parts) {
                            if (value[part]) value = value[part];
                        }
                        if (typeof value === 'string') {
                            optgroup.label = value;
                        }
                    } catch (e) {
                        console.error('处理optgroup时出错:', e);
                    }
                }
            });
            
            // 处理option
            paperTypeSelect.querySelectorAll('option').forEach(option => {
                const key = option.getAttribute('data-i18n');
                if (key && translations[lang][key.split('.')[0]]) {
                    try {
                        const parts = key.split('.');
                        let value = translations[lang];
                        for (const part of parts) {
                            if (value[part]) value = value[part];
                        }
                        if (typeof value === 'string') {
                            option.textContent = value;
                        }
                    } catch (e) {
                        console.error('处理option时出错:', e);
                    }
                }
            });
        }
    }, 10);

    // 返回当前语言
    return lang;
}

// 使applyLanguage全局可用
window.applyLanguage = applyLanguage;

// 语言切换函数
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
    // 首先检查是否有保存的语言设置，如果没有则设置为中文
    if (!localStorage.getItem('preferred_lang')) {
        localStorage.setItem('preferred_lang', 'zh');
    }
    
    // 如果在英文页面但没有明确选择英文，重定向到中文页面
    const currentPath = window.location.pathname;
    if (currentPath.includes('/en/') && localStorage.getItem('preferred_lang') === 'zh') {
        const chinesePath = getChinesePagePath();
        window.location.href = chinesePath;
        return;
    }
    
    // 应用当前语言设置
    applyLanguage();
    
    // 调用自动重定向功能
    redirectBasedOnLanguage();
}

// 导出所有需要的函数和对象
export { 
    applyLanguage,
    getTranslation,
    initLanguage,
    switchLanguage,
    translations
}; 

// 将 applyLanguage 暴露到全局作用域，让其他非模块脚本也能使用
window.applyLanguage = applyLanguage;
window.translations = translations; 