const users = [
  { id: 0, name: 'Umi', nickName: 'U', gender: 'MALE' },
  { id: 1, name: 'Fish', nickName: 'B', gender: 'FEMALE' },
];

export default {
  'GET /api/v1/queryUserList': (req, res) => {
    res.json({
      success: true,
      data: { list: users },
      errorCode: 0,
    });
  },
  'PUT /api/v1/user/': (req, res) => {
    res.json({
      success: true,
      errorCode: 0,
    });
  },
  'GET /api/student/getHuebCaptcha': (req, res) => {
    res.json({
      code: 1,
      msg: 'success',
      data: {
        captcha:
          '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',
      },
    });
  },
  'POST /api/user/login': (req, res) => {
    res.json({
      code: 1,
      msg: null,
      data: {
        accountId: '202222450342',
        role: '1',
        username: 'wawu',
        token:
          'eyJhbGciOiJIUzI1NiJ9.eyJhY2NvdW50SWQiOiIyMDIyMjI0NTAzNDIiLCJleHAiOjE3MjE1MzcxMzl9.bCuSWTHo2o1qkrong5ZRfg7eaaccaQNJ9JiaeeRsZuA',
      },
    });
  },
  'POST /api/student/huebImport': (req, res) => {
    res.json({
      code: 1,
      msg: null,
      data: {
        huebCookie:
          'webvpn_username=202222450342%7C1722482967%7Cbd755dc39ab21dc4bac1a8d4ac6c136935a6c58b;_webvpn_key=eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiMjAyMjIyNDUwMzQyIiwiZ3JvdXBzIjpbMV0sImlhdCI6MTcyMjQ4Mjk2NywiZXhwIjoxNzIyNTY5MzY3fQ.QnNH_sFoBi_p-6hCCvlvEkYmRwvGwZM6_q7tCAKI2_M;platformMultilingual=zh_CN;SERVERID=Server1;_astraeus_session=OVh0dFlpRzlHdTJ0T0NQV0RLc1N3MGNDUElrSUFQRVlaeWZIa1ZwaFlaYmN2VThxdENyOG1uZ0YvYWRsMDR1ZTZpYVQ3TnF1a2grSEV0RnVvWE5vT2xOZFBjdzJ4aEpTN2MwSEZWMVVqSGVvUFlUSzJ3RG1EZWZkcXR6dEtoQ0RHSmdOZW5reUYrZUhzZEtINks3RzBpWHdaVndObFpLWjRYOXN6a3M2MXgyMjk3YWJ3L256MGhNV050RVlPMG9FdU1OOUFCNEE0d3g4UFFxcDNnOTF5MDViR1JLZnlEMURtV1FpQkJjTndDK3B0WWtIZmpRajRvZnZBVHNYZnMrMlVSWkN3QzFoTjBOb3VTYlltVGZ5QmNPRTBJS3poRDUvMnRGamovMGY2bGxob016WmdPR05PSTVTUXFWeGt5ODUtLVN1K0xBRzVCOGR1bDJSbG8xaG9CVnc9PQ%3D%3D--6c5e0bdcf3f3ec270ab2c79b5e23f370dd852741;',
      },
    });
  },
};
