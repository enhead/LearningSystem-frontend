import { postAiChatQA, postKnowledgeGraphQA } from '@/api/intelligentQA'; // 假设你在此路径下封装了请求
import { Button, Card, Input, message } from 'antd';
import { useState } from 'react';

const IntelligentQA = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAskQuestion = async () => {
    if (!question.trim()) {
      message.warning('请输入问题！');
      return;
    }

    setLoading(true);
    setAnswer('');

    try {
      // 1. 请求基于知识图谱的问答接口
      const kgResponse = await postKnowledgeGraphQA({ question });

      // 2. 检查知识图谱问答的响应状态
      if (kgResponse.code === 1) {
        setAnswer(kgResponse.data); // 成功返回
      } else {
        // 3. 如果知识图谱问答失败，转而请求 AI 智能问答接口
        const aiResponse = await postAiChatQA({ question });
        if (aiResponse.code === 1) {
          setAnswer(aiResponse.data); // AI 返回结果
        } else {
          message.error('问答失败，请稍后再试！');
        }
      }
    } catch (error) {
      // 4. 捕获错误，直接请求 AI 智能问答接口
      try {
        const aiResponse = await postAiChatQA({ question });
        if (aiResponse.code === 1) {
          setAnswer(aiResponse.data); // AI 返回结果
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

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        padding: '20px',
        width: '100%',
      }}
    >
      <Card title="智能问答" style={{ flex: '1', marginBottom: '20px' }}>
        <Input.TextArea
          rows={4}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="请输入你的问题"
        />
        <Button
          type="primary"
          onClick={handleAskQuestion}
          loading={loading}
          style={{ marginTop: '10px' }}
        >
          提问
        </Button>
      </Card>

      {answer && (
        <Card title="回答" style={{ marginTop: '20px' }}>
          <p>{answer}</p>
        </Card>
      )}
    </div>
  );
};

export default IntelligentQA;
