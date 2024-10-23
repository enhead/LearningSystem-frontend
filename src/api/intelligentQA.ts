// @ts-ignore
/* eslint-disable */
import { request } from '@umijs/max';

/** 基于知识图谱的问答功能 POST /api/chat */
export async function postKnowledgeGraphQA(
  body: API.KnowledgeGraphQARequest,
  options?: { [key: string]: any },
) {
  return request<API.KnowledgeGraphQAResponse>('/py/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** AI 智能问答 POST /api/ai/chat */
export async function postAiChatQA(
  body: API.AiChatQARequest,
  options?: { [key: string]: any },
) {
  return request<API.AiChatQAResponse>('/api/ai/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}
