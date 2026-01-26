import React from 'react';
import { useNavigate } from 'react-router-dom';

interface Tool {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
  type?: 'internal' | 'external';  // 新增：区分内部/外部工具
  url?: string;                    // 新增：外部链接URL
}

const tools: Tool[] = [
  {
    id: 'base64',
    name: 'Base64 编解码',
    icon: 'fas fa-code',
    description: '文本与Base64互相转换',
    color: 'text-blue-600'
  },
  {
    id: 'qrcode',
    name: '二维码生成',
    icon: 'fas fa-qrcode',
    description: '生成各种内容的二维码',
    color: 'text-green-600'
  },
  {
    id: 'todo',
    name: '待办清单',
    icon: 'fas fa-tasks',
    description: '管理你的日常任务',
    color: 'text-purple-600'
  },
  {
    id: 'url',
    name: 'URL 编解码',
    icon: 'fas fa-link',
    description: 'URL编码解码工具',
    color: 'text-orange-600'
  },
  {
    id: 'color',
    name: '颜色选择器',
    icon: 'fas fa-palette',
    description: '颜色选择和格式转换',
    color: 'text-pink-600'
  },
  {
    id: 'text',
    name: '文本统计',
    icon: 'fas fa-file-alt',
    description: '统计文本字数、行数等',
    color: 'text-indigo-600'
  },
  {
    id: 'json',
    name: 'JSON 格式化',
    icon: 'fas fa-brackets-curly',
    description: 'JSON美化和压缩',
    color: 'text-teal-600'
  },
  {
    id: 'password',
    name: '密码生成器',
    icon: 'fas fa-key',
    description: '生成安全密码',
    color: 'text-red-600'
  },
  {
    id: 'google-translate',
    name: '谷歌翻译',
    icon: 'fas fa-language',
    description: '快速跳转到谷歌翻译',
    color: 'text-cyan-600',
    type: 'external',
    url: 'https://translate.google.com/?sl=auto&tl=zh-CN&op=translate'
  }
];

function Home(): React.JSX.Element {
  const navigate = useNavigate();

  const handleToolClick = (tool: Tool): void => {
    if (tool.type === 'external' && tool.url) {
      window.open(tool.url, '_blank', 'noopener,noreferrer');
    } else {
      navigate(`/${tool.id}`);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">
          <i className="fas fa-toolbox mr-3"></i>
          提效工具箱
        </h1>
        <p className="text-white text-opacity-80 text-lg">
          集合多种实用工具，提升你的工作效率
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {tools.map((tool) => (
          <div
            key={tool.id}
            className="tool-card p-6 text-center"
            onClick={() => handleToolClick(tool)}
          >
            <div className={`tool-icon ${tool.color}`}>
              <i className={tool.icon}></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {tool.name}
            </h3>
            <p className="text-gray-600 text-sm">
              {tool.description}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <div className="glass-effect rounded-lg p-6 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-4">
            <i className="fas fa-rocket mr-2"></i>
            更多功能持续更新
          </h2>
          <p className="text-white text-opacity-90">
            我们会持续添加更多实用工具，让你的工作更加高效便捷
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
