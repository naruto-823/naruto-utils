import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';

interface TextStats {
  characters: number;
  charactersNoSpaces: number;
  words: number;
  lines: number;
  paragraphs: number;
  sentences: number;
}

function TextCounter(): React.JSX.Element {
  const [text, setText] = useState<string>('');
  const [stats, setStats] = useState<TextStats>({
    characters: 0,
    charactersNoSpaces: 0,
    words: 0,
    lines: 0,
    paragraphs: 0,
    sentences: 0
  });

  useEffect(() => {
    calculateStats(text);
  }, [text]);

  const calculateStats = (inputText: string): void => {
    const characters = inputText.length;
    const charactersNoSpaces = inputText.replace(/\s/g, '').length;
    const words = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;
    const lines = inputText ? inputText.split('\n').length : 0;
    const paragraphs = inputText.trim() ? inputText.trim().split(/\n\s*\n/).length : 0;
    const sentences = inputText.trim() ? (inputText.match(/[.!?]+/g) || []).length : 0;

    setStats({
      characters,
      charactersNoSpaces,
      words,
      lines,
      paragraphs,
      sentences
    });
  };

  const clearText = () => {
    setText('');
  };

  const copyStats = async () => {
    const statsText = `文本统计结果：
字符数：${stats.characters}
字符数（不含空格）：${stats.charactersNoSpaces}
单词数：${stats.words}
行数：${stats.lines}
段落数：${stats.paragraphs}
句子数：${stats.sentences}`;

    try {
      await navigator.clipboard.writeText(statsText);
      alert('统计结果已复制到剪贴板');
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  const statItems = [
    { label: '字符数', value: stats.characters, icon: 'fas fa-font', color: 'text-blue-600' },
    { label: '字符数（不含空格）', value: stats.charactersNoSpaces, icon: 'fas fa-compress-alt', color: 'text-green-600' },
    { label: '单词数', value: stats.words, icon: 'fas fa-spell-check', color: 'text-purple-600' },
    { label: '行数', value: stats.lines, icon: 'fas fa-list-ol', color: 'text-orange-600' },
    { label: '段落数', value: stats.paragraphs, icon: 'fas fa-paragraph', color: 'text-pink-600' },
    { label: '句子数', value: stats.sentences, icon: 'fas fa-quote-right', color: 'text-indigo-600' }
  ];

  return (
    <Layout title="文本统计" icon="fas fa-file-alt">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                <i className="fas fa-edit mr-2"></i>
                输入文本
              </h3>
              
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="请输入要统计的文本内容..."
                className="w-full h-96 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              
              <div className="flex space-x-3 mt-4">
                <button
                  onClick={clearText}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <i className="fas fa-eraser mr-2"></i>
                  清空
                </button>
                <button
                  onClick={copyStats}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <i className="fas fa-copy mr-2"></i>
                  复制统计
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                <i className="fas fa-chart-bar mr-2"></i>
                统计结果
              </h3>
              
              <div className="space-y-4">
                {statItems.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <i className={`${item.icon} ${item.color}`}></i>
                      <span className="text-sm font-medium text-gray-700">
                        {item.label}
                      </span>
                    </div>
                    <span className="text-lg font-bold text-gray-800">
                      {item.value.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                <i className="fas fa-info-circle mr-2"></i>
                统计说明
              </h3>
              
              <div className="space-y-3 text-sm text-gray-600">
                <div>
                  <strong>字符数：</strong>包含所有字符（含空格、标点）
                </div>
                <div>
                  <strong>单词数：</strong>以空格分隔的词语数量
                </div>
                <div>
                  <strong>行数：</strong>文本的行数
                </div>
                <div>
                  <strong>段落数：</strong>以空行分隔的段落数
                </div>
                <div>
                  <strong>句子数：</strong>以句号、感叹号、问号结尾的句子数
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default TextCounter;
