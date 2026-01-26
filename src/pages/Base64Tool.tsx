import React, { useState } from 'react';
import Layout from '../components/Layout';

type ConvertMode = 'encode' | 'decode';

function Base64Tool(): React.JSX.Element {
  const [input, setInput] = useState<string>('');
  const [output, setOutput] = useState<string>('');
  const [mode, setMode] = useState<ConvertMode>('encode');

  const handleConvert = (): void => {
    try {
      if (mode === 'encode') {
        // Properly encode non-ASCII characters to Base64
        const encoded = btoa(
          encodeURIComponent(input).replace(/%([0-9A-F]{2})/g,
            function toSolidBytes(match: string, p1: string): string {
              return String.fromCharCode(parseInt(p1, 16));
            })
        );
        setOutput(encoded);
      } else {
        // Properly decode Base64 to non-ASCII characters
        const decoded = decodeURIComponent(
          atob(input)
            .split('')
            .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        );
        setOutput(decoded);
      }
    } catch (error) {
      setOutput('转换失败：输入格式不正确');
    }
  };

  const handleClear = (): void => {
    setInput('');
    setOutput('');
  };

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(output);
      alert('已复制到剪贴板');
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  return (
    <Layout title="Base64 编解码" icon="fas fa-code">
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
                {mode === 'encode' ? '原始文本' : 'Base64 文本'}
              </label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={mode === 'encode' ? '请输入要编码的文本...' : '请输入要解码的Base64文本...'}
                className="w-full h-40 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {mode === 'encode' ? 'Base64 结果' : '解码结果'}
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
      </div>
    </Layout>
  );
}

export default Base64Tool;
