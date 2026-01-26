import React, { useState } from 'react';
import Layout from '../components/Layout';

type URLMode = 'encode' | 'decode';

function URLTool(): React.JSX.Element {
  const [input, setInput] = useState<string>('');
  const [output, setOutput] = useState<string>('');
  const [mode, setMode] = useState<URLMode>('encode');

  const handleConvert = () => {
    try {
      if (mode === 'encode') {
        setOutput(encodeURIComponent(input));
      } else {
        setOutput(decodeURIComponent(input));
      }
    } catch (error) {
      setOutput('转换失败：输入格式不正确');
    }
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      alert('已复制到剪贴板');
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  const examples = [
    {
      name: '中文参数',
      original: 'https://example.com?name=张三&city=北京',
      encoded: 'https://example.com?name=%E5%BC%A0%E4%B8%89&city=%E5%8C%97%E4%BA%AC'
    },
    {
      name: '特殊字符',
      original: 'hello world!@#$%^&*()',
      encoded: 'hello%20world!%40%23%24%25%5E%26*()' 
    }
  ];

  return (
    <Layout title="URL 编解码" icon="fas fa-link">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="mb-6">
            <div className="flex space-x-4 mb-4">
              <button
                onClick={() => setMode('encode')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  mode === 'encode'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <i className="fas fa-arrow-right mr-2"></i>
                编码
              </button>
              <button
                onClick={() => setMode('decode')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  mode === 'decode'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <i className="fas fa-arrow-left mr-2"></i>
                解码
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {mode === 'encode' ? '原始URL' : '编码后的URL'}
              </label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={mode === 'encode' ? '请输入要编码的URL...' : '请输入要解码的URL...'}
                className="w-full h-40 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {mode === 'encode' ? '编码结果' : '解码结果'}
              </label>
              <textarea
                value={output}
                readOnly
                placeholder="转换结果将显示在这里..."
                className="w-full h-40 p-3 border border-gray-300 rounded-lg bg-gray-50 resize-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            <button
              onClick={handleConvert}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <i className="fas fa-exchange-alt mr-2"></i>
              转换
            </button>
            <button
              onClick={handleClear}
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <i className="fas fa-eraser mr-2"></i>
              清空
            </button>
            <button
              onClick={handleCopy}
              disabled={!output}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <i className="fas fa-copy mr-2"></i>
              复制结果
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            <i className="fas fa-lightbulb mr-2"></i>
            示例参考
          </h3>
          <div className="space-y-4">
            {examples.map((example, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-800 mb-2">{example.name}</h4>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-600">原始：</span>
                    <code className="bg-gray-100 px-2 py-1 rounded ml-2 break-all">
                      {example.original}
                    </code>
                  </div>
                  <div>
                    <span className="text-gray-600">编码：</span>
                    <code className="bg-gray-100 px-2 py-1 rounded ml-2 break-all">
                      {example.encoded}
                    </code>
                  </div>
                </div>
                <div className="flex space-x-2 mt-3">
                  <button
                    onClick={() => setInput(example.original)}
                    className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                  >
                    使用原始
                  </button>
                  <button
                    onClick={() => setInput(example.encoded)}
                    className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors"
                  >
                    使用编码
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default URLTool;
