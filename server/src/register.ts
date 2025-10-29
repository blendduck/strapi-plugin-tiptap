import type { Core } from '@strapi/strapi';

const register = ({ strapi }: { strapi: Core.Strapi }) => {
  // 注册 tiptap 类型
  strapi.customFields.register({
    name: 'tiptap',
    plugin: "tiptap",
    type: 'richtext',
    inputSize: {
      default: 12,
      isResizable: false,
    }
  });
};

export default register;
