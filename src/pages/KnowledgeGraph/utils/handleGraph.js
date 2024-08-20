import echartsData from '../echarts.json';

/**
 * 根据节点类别id查找该类别节点数组
 * @param categoryId
 * @returns {*[]}
 */
export const findNodeByCategory = (categoryId) => {
  const nodeList = [];
  echartsData.nodes.forEach((node) => {
    if (node.category === categoryId) {
      nodeList.push(node);
    }
  });
  return nodeList;
};

/**
 * 根据节点id查找该节点有关的关系 link
 * @param nodeId
 * @returns {{linksSource: *[], linksTarget: *[]}}
 */
export const findLinksByNodeId = (nodeId) => {
  const linksSource = [];
  const linksTarget = [];
  echartsData.links.forEach((link) => {
    if (Number(link.source) === nodeId) {
      linksSource.push(link);
    }
    if (Number(link.target) === nodeId) {
      linksTarget.push(link);
    }
  });
  return { linksSource, linksTarget };
};

/**
 * 根据节点id查找该节点
 * @param nodeId
 * @returns {*}
 */
export const findNodeByNodeId = (nodeId) => {
  const result = echartsData.nodes.find((node) => node.id === nodeId);
  // console.log("=>(handleGraph.js:44) result", result);
  return result?.name;
};
