import React, { useState } from 'react';
import Layout from '../components/Layout';

type JSONMode = 'format' | 'minify' | 'compress' | 'validate';

function JSONFormatter(): React.JSX.Element {
  const [input, setInput] = useState<string>('');
  const [output, setOutput] = useState<string>('');
  const [mode, setMode] = useState<JSONMode>('format');
  const [error, setError] = useState<string>('');

  const formatJSON = () => {
    try {
      setError('');
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      setOutput(formatted);
    } catch (err) {
      setError('JSON 格式错误：' + (err instanceof Error ? err.message : String(err)));
      setOutput('');
    }
  };

  const compressJSON = () => {
    try {
      setError('');
      const parsed = JSON.parse(input);
      const compressed = JSON.stringify(parsed);
      setOutput(compressed);
    } catch (err) {
      setError('JSON 格式错误：' + (err instanceof Error ? err.message : String(err)));
      setOutput('');
    }
  };

  const validateJSON = () => {
    try {
      setError('');
      JSON.parse(input);
      setOutput('✅ JSON 格式正确');
    } catch (err) {
      setError('❌ JSON 格式错误：' + (err instanceof Error ? err.message : String(err)));
      setOutput('');
    }
  };

  const handleProcess = () => {
    if (!input.trim()) {
      setError('请输入 JSON 内容');
      return;
    }

    switch (mode) {
      case 'format':
        formatJSON();
        break;
      case 'compress':
        compressJSON();
        break;
      case 'validate':
        validateJSON();
        break;
      default:
        break;
    }
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setError('');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      alert('已复制到剪贴板');
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  const sampleJSON = {
    "name": "张三",
    "age": 30,
    "city": "北京",
    "hobbies": ["读书", "旅行", "编程"],
    "address": {
      "street": "中关村大街",
      "number": 123,
      "zipcode": "100080"
    },
    "isActive": true,
    "balance": null
  };

  const loadSample = () => {
    setInput(JSON.stringify(sampleJSON));
  };

  return (
    <Layout title="JSON 格式化" icon="fas fa-brackets-curly">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="mb-6">
            <div className="flex flex-wrap gap-3 mb-4">
              <button
                onClick={() => setMode('format')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  mode === 'format'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <i className="fas fa-indent mr-2"></i>
                格式化
              </button>
              <button
                onClick={() => setMode('compress')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  mode === 'compress'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <i className="fas fa-compress mr-2"></i>
                压缩
              </button>
              <button
                onClick={() => setMode('validate')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  mode === 'validate'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <i className="fas fa-check-circle mr-2"></i>
                验证
              </button>
              <button
                onClick={loadSample}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <i className="fas fa-file-import mr-2"></i>
                加载示例
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                输入 JSON
              </label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="请输入 JSON 内容..."
                className="w-full h-96 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {mode === 'format' && '格式化结果'}
                {mode === 'compress' && '压缩结果'}
                {mode === 'validate' && '验证结果'}
              </label>
              <textarea
                value={output}
                readOnly
                placeholder="处理结果将显示在这里..."
                className="w-full h-96 p-3 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono text-sm"
              />
            </div>
          </div>

          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm">
                <i className="fas fa-exclamation-triangle mr-2"></i>
                {error}
              </p>
            </div>
          )}

          <div className="flex flex-wrap gap-3 mt-6">
            <button
              onClick={handleProcess}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <i className="fas fa-play mr-2"></i>
              {mode === 'format' && '格式化'}
              {mode === 'compress' && '压缩'}
              {mode === 'validate' && '验证'}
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
            <i className="fas fa-info-circle mr-2"></i>
            功能说明
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-blue-600 text-2xl mb-2">
                <i className="fas fa-indent"></i>
              </div>
              <h4 className="font-medium text-gray-800 mb-2">格式化</h4>
              <p className="text-sm text-gray-600">
                将压缩的 JSON 格式化为易读的缩进格式
              </p>
            </div>
            <div className="text-center">
              <div className="text-green-600 text-2xl mb-2">
                <i className="fas fa-compress"></i>
              </div>
              <h4 className="font-medium text-gray-800 mb-2">压缩</h4>
              <p className="text-sm text-gray-600">
                移除不必要的空格和换行，压缩 JSON 大小
              </p>
            </div>
            <div className="text-center">
              <div className="text-purple-600 text-2xl mb-2">
                <i className="fas fa-check-circle"></i>
              </div>
              <h4 className="font-medium text-gray-800 mb-2">验证</h4>
              <p className="text-sm text-gray-600">
                检查 JSON 格式是否正确，显示错误信息
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default JSONFormatter;
