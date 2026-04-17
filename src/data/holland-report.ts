/**
 * src/data/holland-report.ts
 * 霍兰德报告图表配置数据
 */

/** 六维标签 */
export const chartLabels = ['现实型(R)', '研究型(I)', '艺术型(A)', '社会型(S)', '企业型(E)', '常规型(C)']

/** 六维分数 */
export const chartScores = [90, 80, 75, 70, 30, 25]

/** 六维颜色 */
export const chartColors = {
  backgrounds: [
    'rgba(16, 185, 129, 0.85)',
    'rgba(99, 102, 241, 0.85)',
    'rgba(236, 72, 153, 0.85)',
    'rgba(249, 115, 22, 0.85)',
    'rgba(239, 68, 68, 0.85)',
    'rgba(107, 114, 128, 0.85)',
  ],
  borders: [
    'rgba(16, 185, 129, 1)',
    'rgba(99, 102, 241, 1)',
    'rgba(236, 72, 153, 1)',
    'rgba(249, 115, 22, 1)',
    'rgba(239, 68, 68, 1)',
    'rgba(107, 114, 128, 1)',
  ],
}

/** 图表配置 */
export function buildChartConfig() {
  return {
    type: 'bar' as const,
    data: {
      labels: chartLabels,
      datasets: [{
        label: '测评分数',
        data: chartScores,
        backgroundColor: chartColors.backgrounds,
        borderColor: chartColors.borders,
        borderWidth: 2,
        borderRadius: 8,
      }],
    },
    options: {
      indexAxis: 'y' as const,
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(17, 24, 39, 0.95)',
          padding: 12,
          cornerRadius: 8,
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 100,
          grid: { color: 'rgba(0, 0, 0, 0.04)' },
          ticks: { font: { size: 11 }, color: '#6B7280' },
        },
        y: {
          grid: { display: false },
          ticks: { font: { size: 12, weight: '500' as const }, color: '#374151' },
        },
      },
    },
  }
}
