import { postAiChatQA, postKnowledgeGraphQA } from '@/api/intelligentQA';
import {
  BookOutlined,
  LoadingOutlined,
  RobotOutlined,
  SendOutlined,
} from '@ant-design/icons';
import { Button, Card, Divider, Input, message, Space, Typography } from 'antd';
import { useState } from 'react';

const { TextArea } = Input;
const { Title, Paragraph } = Typography;

const IntelligentQA = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [answerSource, setAnswerSource] = useState<'kg' | 'ai' | null>(null);

  const handleAskQuestion = async () => {
    if (!question.trim()) {
      message.warning('请输入问题！');
      return;
    }

    setLoading(true);
    setAnswer('');
    setAnswerSource(null);

    try {
      // 1. 请求基于知识图谱的问答接口
      const kgResponse = await postKnowledgeGraphQA({ question });

      // 2. 检查知识图谱问答的响应状态
      if (
        kgResponse.code === 1 &&
        kgResponse.data !== '很抱歉，没有找到您要的答案。'
      ) {
        setAnswer(kgResponse.data);
        setAnswerSource('kg');
      } else {
        // 3. 如果知识图谱问答失败或返回默认答案，直接请求 AI 智能问答接口
        const aiResponse = await postAiChatQA({ question });
        if (aiResponse.code === 1) {
          setAnswer(aiResponse.data);
          setAnswerSource('ai');
        } else {
          message.error('问答失败，请稍后再试！');
        }
      }
    } catch (error) {
      // 4. 捕获错误，直接请求 AI 智能问答接口
      try {
        const aiResponse = await postAiChatQA({ question });
        if (aiResponse.code === 1) {
          setAnswer(aiResponse.data);
          setAnswerSource('ai');
        } else {
          message.error('问答失败，请稍后再试！');
        }
      } catch (aiError) {
        message.error('请求出错，请稍后再试！');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAskQuestion();
    }
  };

  return (
    <div
      className="intelligent-qa-container"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        padding: '24px',
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto',
        gap: '24px',
      }}
    >
      <Card
        title={
          <Space>
            <RobotOutlined style={{ fontSize: '20px', color: '#1890ff' }} />
            <Title level={4} style={{ margin: 0 }}>
              智能问答
            </Title>
          </Space>
        }
        style={{
          flex: '1',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        }}
        bodyStyle={{ padding: '24px' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <TextArea
            rows={4}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="请输入你的问题，按Enter发送，Shift+Enter换行"
            style={{
              borderRadius: '8px',
              resize: 'none',
              fontSize: '16px',
              padding: '12px',
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              type="primary"
              onClick={handleAskQuestion}
              loading={loading}
              icon={loading ? <LoadingOutlined /> : <SendOutlined />}
              style={{
                borderRadius: '8px',
                padding: '0 24px',
                height: '40px',
                fontSize: '16px',
              }}
            >
              {loading ? '思考中...' : '发送问题'}
            </Button>
          </div>
        </div>
      </Card>

      {answer && (
        <Card
          style={{
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
          }}
          bodyStyle={{ padding: '24px' }}
        >
          <Space direction="vertical" style={{ width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {answerSource === 'kg' ? (
                <BookOutlined style={{ fontSize: '20px', color: '#52c41a' }} />
              ) : (
                <RobotOutlined style={{ fontSize: '20px', color: '#1890ff' }} />
              )}
              <Title level={5} style={{ margin: 0 }}>
                {answerSource === 'kg' ? '知识图谱回答' : 'AI 智能回答'}
              </Title>
            </div>
            <Divider style={{ margin: '12px 0' }} />
            <Paragraph
              style={{
                fontSize: '16px',
                lineHeight: '1.8',
                whiteSpace: 'pre-wrap',
                margin: 0,
              }}
            >
              {answer}
            </Paragraph>
          </Space>
        </Card>
      )}
    </div>
  );
};

export default IntelligentQA;
