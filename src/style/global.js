import { createGlobalStyle } from 'styled-components';

export const Globalstyle = createGlobalStyle`
  html, body, div, span, applet, object, iframe,
  h1, h2, h3, h4, h5, h6, p, blockquote, pre,
  a, abbr, acronym, address, big, cite, code,
  del, dfn, em, img, ins, kbd, q, s, samp,
  small, strike, strong, sub, sup, tt, var,
  b, u, i, center,
  dl, dt, dd, ol, ul, li,
  fieldset, form, label, legend,
  table, caption, tbody, tfoot, thead, tr, th, td,
  article, aside, canvas, details, embed, 
  figure, figcaption, footer, header, hgroup, 
  menu, nav, output, ruby, section, summary,
  time, mark, audio, video {
    margin: 0;
    padding: 0;
    border: 0;
    font-size: 100%;
    font: inherit;
    vertical-align: baseline;
    box-sizing: border-box;
  }
  article, aside, details, figcaption, figure, 
  footer, header, hgroup, menu, nav, section {
    display: block;
  }
  body {
    line-height: 1;
  }
  ol, ul {
    list-style: none;
  }
  blockquote, q {
    quotes: none;
  }
  blockquote:before, blockquote:after,
  q:before, q:after {
    content: '';
    content: none;
  }
  table {
    border-collapse: collapse;
    border-spacing: 0;
  }

  .textOverHandle{
    text-overflow: -o-ellipsis-lastline;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  // 自定义模块
  .default-chart{
    width: 100%;
    height: 100%;
  }

  /* 侧边栏整体 */
  .ant-layout-sider {
    background: linear-gradient(135deg, #f8fafc 60%, #e0e7ff 100%) !important;
    border-right: 1px solid #e0e7ff !important;
    box-shadow: 2px 0 12px #e0e7ff44;
    border-radius: 18px 0 0 18px;
  }

  /* 菜单项 */
  .ant-menu-item, .ant-menu-submenu-title {
    margin: 8px 0 !important;
    border-radius: 8px !important;
    font-size: 16px;
    transition: background 0.2s;
  }
  .ant-menu-item-selected, .ant-menu-item-active, .ant-menu-submenu-title-active {
    background: linear-gradient(90deg, #6366f1 0%, #60a5fa 100%) !important;
    color: #fff !important;
  }

  /* 菜单icon和文字对齐 */
  .ant-menu-item .anticon, .ant-menu-submenu-title .anticon {
    font-size: 20px;
    margin-right: 10px;
    vertical-align: middle;
  }

  /* 底部个人中心 */
  .sider-user-center {
    display: flex;
    align-items: center;
    margin: 24px 0 12px 0;
    padding: 8px 16px;
    border-radius: 12px;
    background: #f3f6fd;
    cursor: pointer;
    transition: background 0.2s;
  }
  .sider-user-center:hover {
    background: #e0e7ff;
  }
  .sider-user-center img {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    margin-right: 12px;
    border: 2px solid #e0e7ff;
  }
  .sider-user-center span {
    color: #666;
    font-size: 15px;
    font-weight: 500;
  }
`;
