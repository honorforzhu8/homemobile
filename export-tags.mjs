import fs from 'fs';
import path from 'path';

// 读取 tags.ts 文件内容
const tagsFileContent = fs.readFileSync(new URL('./src/data/tags.ts', import.meta.url), 'utf8');

// 解析 TypeScript 代码，提取接口和数据
// 找到 export const allTags 的位置
const allTagsStart = tagsFileContent.indexOf('export const allTags: Tag[] = [');
const allTagsEnd = tagsFileContent.indexOf('];', allTagsStart) + 1;
const allTagsContent = tagsFileContent.substring(allTagsStart, allTagsEnd);

// 找到 export const categories 的位置
const categoriesStart = tagsFileContent.indexOf('export const categories = [');
const categoriesEnd = tagsFileContent.indexOf('];', categoriesStart) + 1;
const categoriesContent = tagsFileContent.substring(categoriesStart, categoriesEnd);

// 简化解析，我们可以使用 eval 来执行这些代码
// 首先创建一个安全的执行环境
const vm = import('vm');

(async () => {
  const sandbox = {
    Tag: function() {},
    categories: null,
    allTags: null
  };

  // 执行类别数据
  vm.createContext(sandbox);
  vm.runInContext(categoriesContent, sandbox);

  // 执行标签数据
  vm.runInContext(allTagsContent, sandbox);

  // 组织导出的数据结构
  const exportData = {
    categories: sandbox.categories,
    tags: sandbox.allTags,
    metadata: {
      totalTags: sandbox.allTags.length,
      totalCategories: sandbox.categories.length,
      exportDate: new Date().toISOString(),
      version: '1.0'
    }
  };

  // 导出为 JSON 文件
  const outputPath = path.join(process.cwd(), 'tags-export.json');
  fs.writeFileSync(outputPath, JSON.stringify(exportData, null, 2));

  console.log(`✅ 标签数据导出成功！`);
  console.log(`📊 数据统计：`);
  console.log(`   - 总标签数量：${exportData.metadata.totalTags}`);
  console.log(`   - 总分类数量：${exportData.metadata.totalCategories}`);
  console.log(`   - 导出文件：${outputPath}`);

  // 按分类统计标签数量
  console.log(`\n📈 分类标签分布：`);
  exportData.categories.forEach(category => {
    const categoryTags = exportData.tags.filter(tag => tag.category === category.key);
    console.log(`   ${category.name} (${category.key}): ${categoryTags.length} 个标签`);
  });

  // 导出为 CSV 文件（可选）
  const csvPath = path.join(process.cwd(), 'tags-export.csv');
  const csvHeaders = ['ID', '名称', '图标', '分类'];
  const csvContent = [
    csvHeaders.join(','),
    ...exportData.tags.map(tag => {
      const categoryName = exportData.categories.find(cat => cat.key === tag.category)?.name || tag.category;
      return [tag.id, `"${tag.name}"`, `"${tag.icon}"`, `"${categoryName}"`].join(',');
    })
  ].join('\n');

  fs.writeFileSync(csvPath, csvContent);

  console.log(`\n✅ CSV 文件导出成功：${csvPath}`);
})();
