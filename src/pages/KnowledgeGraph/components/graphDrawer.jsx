import { findNodeByNodeId } from '@/pages/KnowledgeGraph/utils/handleGraph';
import { Card, Drawer, Tag } from 'antd';
import { useEffect, useState } from 'react';

const App = (props) => {
  const [open, setOpen] = useState(false);
  const [graphData, setGraphData] = useState({});
  const [thisNode, setThisNode] = useState();
  /**
   * 切换抽屉是否打开
   */
  const toggleDrawer = () => {
    setOpen(false);
    props.onOpen(false);
  };
  useEffect(() => {
    console.log(props);
    setOpen(props.open);
    setGraphData(props.graphData);
    setThisNode(props.thisNode);
  }, []);
  return (
    <>
      <Drawer
        title={`\`${thisNode?.name}\`节点相关信息`}
        placement="right"
        onClose={toggleDrawer}
        open={open}
        width={500}
      >
        <div>
          <Card>
            <h3>关系链</h3>
            <div
              style={{
                margin: '5px 0',
              }}
            >
              {graphData && !graphData.links && <div>该节点不存在关系链</div>}
              {graphData &&
                graphData.links &&
                graphData.links.linksTarget.length === 0 && (
                  <div>该节点不存在前驱节点</div>
                )}
              {graphData &&
                graphData.links &&
                graphData.links.linksTarget.length !== 0 && (
                  <div>作为后继节点，对应的前驱节点为：</div>
                )}
              {graphData &&
                graphData.links &&
                graphData.links.linksTarget &&
                graphData.links.linksTarget.map((item) => {
                  return (
                    findNodeByNodeId(Number(item.source)) && (
                      <Tag
                        style={{ marginTop: '5px' }}
                        color="magenta"
                        key={item.source}
                      >
                        {findNodeByNodeId(Number(item.source))}
                      </Tag>
                    )
                  );
                })}
            </div>
            <div>
              {graphData &&
                graphData.links &&
                graphData.links.linksSource.length === 0 && (
                  <div>该节点不存在后继节点</div>
                )}
              {graphData &&
                graphData.links &&
                graphData.links.linksSource.length !== 0 && (
                  <div>作为前驱节点，对应的后继节点为：</div>
                )}
              {graphData &&
                graphData.links &&
                graphData.links.linksSource &&
                graphData.links.linksSource.map((item) => {
                  return (
                    findNodeByNodeId(Number(item.target)) && (
                      <Tag
                        style={{ marginTop: '5px' }}
                        color="blue"
                        key={item.target}
                      >
                        {findNodeByNodeId(Number(item.target))}
                      </Tag>
                    )
                  );
                })}
            </div>
          </Card>
          <Card>
            <h3>类似的节点信息</h3>
            {graphData &&
              graphData.nodes &&
              graphData.nodes.map((item) => {
                return (
                  <Tag style={{ marginTop: '5px' }} color="cyan" key={item.id}>
                    {item.name}
                  </Tag>
                );
              })}
          </Card>
        </div>
      </Drawer>
    </>
  );
};
export default App;
