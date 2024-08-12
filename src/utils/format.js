// 示例方法，没有实际意义
export function trim(str) {
  return str.trim();
}

/**
 * 将base64转换为svg
 * @param base64Data
 * @param width
 * @param height
 * @returns {string}
 */
export function base64ToSvg(base64Data, width = 800, height = 420) {
  const svgHeader = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`;
  const svgFooter = `</svg>`;
  const imageTag = `<image href="data:image/xml+svg;base64,${base64Data}" width="${width}" height="${height}" />`;

  const svgContent = `${svgHeader}${imageTag}${svgFooter}`;
  return svgContent;
}
