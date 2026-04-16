const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 获取当前脚本的文件名，避免把脚本自己也处理了
const SELF = path.basename(__filename);
const CURRENT_DIR = process.cwd();

// 确保创建一个输出目录，防止覆盖原文件导致不可逆的错误
const OUTPUT_DIR = path.join(CURRENT_DIR, 'deobfuscated_results');

if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR);
}

console.log(`🚀 开始扫描目录: ${CURRENT_DIR}`);

// 读取当前目录下所有文件
fs.readdir(CURRENT_DIR, (err, files) => {
    if (err) {
        console.error('无法读取目录:', err);
        return;
    }

    const jsFiles = files.filter(file => {
        return path.extname(file).toLowerCase() === '.js' && file !== SELF;
    });

    if (jsFiles.length === 0) {
        console.log('--- 未找到需要处理的 JS 文件 ---');
        return;
    }

    jsFiles.forEach(file => {
        const inputPath = path.join(CURRENT_DIR, file);
        const outputPath = path.join(OUTPUT_DIR, file);

        console.log(`📦 正在处理: ${file}...`);

        try {
            // 执行 synchrony 命令
            // deobfuscate 是 synchrony 的默认行为
            execSync(`synchrony deobfuscate "${inputPath}" --output "${outputPath}"`, {
                stdio: 'inherit' 
            });
            console.log(`✅ 已完成: ${file} -> ${OUTPUT_DIR}/${file}`);
        } catch (error) {
            console.error(`❌ 处理 ${file} 时出错:`, error.message);
        }
    });

    console.log('\n✨ 所有任务执行完毕！');
    console.log(`📁 还原后的文件存放在: ${OUTPUT_DIR}`);
});
