import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';

interface PasswordOptions {
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeSimilar: boolean;
}

interface PasswordStrength {
  score: number;
  text: string;
  color: string;
}

function PasswordGenerator(): React.JSX.Element {
  const [password, setPassword] = useState<string>('');
  const [length, setLength] = useState<number>(12);
  const [options, setOptions] = useState<PasswordOptions>({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: false,
    excludeSimilar: false
  });
  const [strength, setStrength] = useState<PasswordStrength>({ score: 0, text: '', color: '' });

  const characters = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
    similar: 'il1Lo0O'
  };

  useEffect(() => {
    generatePassword();
  }, [length, options]);

  useEffect(() => {
    if (password) {
      calculateStrength(password);
    }
  }, [password]);

  const generatePassword = () => {
    let charset = '';
    
    if (options.uppercase) charset += characters.uppercase;
    if (options.lowercase) charset += characters.lowercase;
    if (options.numbers) charset += characters.numbers;
    if (options.symbols) charset += characters.symbols;

    if (options.excludeSimilar) {
      charset = charset.split('').filter(char => !characters.similar.includes(char)).join('');
    }

    if (!charset) {
      setPassword('请至少选择一种字符类型');
      return;
    }

    let result = '';
    for (let i = 0; i < length; i++) {
      result += charset.charAt(Math.floor(Math.random() * charset.length));
    }

    setPassword(result);
  };

  const calculateStrength = (pwd: string): void => {
    let score = 0;
    let feedback: string[] = [];

    // 长度检查
    if (pwd.length >= 8) score += 1;
    if (pwd.length >= 12) score += 1;
    if (pwd.length >= 16) score += 1;

    // 字符类型检查
    if (/[a-z]/.test(pwd)) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

    // 复杂度检查
    if (pwd.length >= 10 && /(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])/.test(pwd)) score += 1;

    let strengthInfo = { score: 0, text: '很弱', color: 'text-red-600' };
    
    if (score <= 2) {
      strengthInfo = { score: 1, text: '弱', color: 'text-red-500' };
    } else if (score <= 4) {
      strengthInfo = { score: 2, text: '中等', color: 'text-yellow-500' };
    } else if (score <= 6) {
      strengthInfo = { score: 3, text: '强', color: 'text-green-500' };
    } else {
      strengthInfo = { score: 4, text: '很强', color: 'text-green-600' };
    }

    setStrength(strengthInfo);
  };

  const handleOptionChange = (option: keyof PasswordOptions): void => {
    setOptions(prev => ({
      ...prev,
      [option]: !prev[option]
    }));
  };

  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(password);
      alert('密码已复制到剪贴板');
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  const generateMultiple = () => {
    const passwords = [];
    for (let i = 0; i < 5; i++) {
      let charset = '';
      if (options.uppercase) charset += characters.uppercase;
      if (options.lowercase) charset += characters.lowercase;
      if (options.numbers) charset += characters.numbers;
      if (options.symbols) charset += characters.symbols;

      if (options.excludeSimilar) {
        charset = charset.split('').filter(char => !characters.similar.includes(char)).join('');
      }

      let result = '';
      for (let j = 0; j < length; j++) {
        result += charset.charAt(Math.floor(Math.random() * charset.length));
      }
      passwords.push(result);
    }
    return passwords;
  };

  const [multiplePasswords, setMultiplePasswords] = useState<string[]>([]);

  const handleGenerateMultiple = () => {
    const passwords = generateMultiple();
    setMultiplePasswords(passwords);
  };

  return (
    <Layout title="密码生成器" icon="fas fa-key">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                <i className="fas fa-cog mr-2"></i>
                密码设置
              </h3>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  密码长度: {length}
                </label>
                <input
                  type="range"
                  min="4"
                  max="50"
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>4</span>
                  <span>50</span>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-3">字符类型</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={options.uppercase}
                      onChange={() => handleOptionChange('uppercase')}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">大写字母 (A-Z)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={options.lowercase}
                      onChange={() => handleOptionChange('lowercase')}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">小写字母 (a-z)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={options.numbers}
                      onChange={() => handleOptionChange('numbers')}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">数字 (0-9)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={options.symbols}
                      onChange={() => handleOptionChange('symbols')}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">特殊字符 (!@#$%^&*)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={options.excludeSimilar}
                      onChange={() => handleOptionChange('excludeSimilar')}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">排除相似字符 (il1Lo0O)</span>
                  </label>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={generatePassword}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <i className="fas fa-sync-alt mr-2"></i>
                  生成密码
                </button>
                <button
                  onClick={handleGenerateMultiple}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <i className="fas fa-list mr-2"></i>
                  生成多个
                </button>
              </div>
            </div>

            {multiplePasswords.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  <i className="fas fa-list mr-2"></i>
                  多个密码选项
                </h3>
                <div className="space-y-2">
                  {multiplePasswords.map((pwd, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <code className="font-mono text-sm flex-1 mr-3">{pwd}</code>
                      <button
                        onClick={() => navigator.clipboard.writeText(pwd)}
                        className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm"
                      >
                        <i className="fas fa-copy"></i>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                <i className="fas fa-shield-alt mr-2"></i>
                生成的密码
              </h3>
              
              <div className="mb-4">
                <div className="p-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                  <code className="font-mono text-lg break-all">
                    {password || '点击生成密码'}
                  </code>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">密码强度</span>
                  <span className={`text-sm font-medium ${strength.color}`}>
                    {strength.text}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      strength.score === 1 ? 'bg-red-500 w-1/4' :
                      strength.score === 2 ? 'bg-yellow-500 w-2/4' :
                      strength.score === 3 ? 'bg-green-500 w-3/4' :
                      strength.score === 4 ? 'bg-green-600 w-full' : 'bg-gray-300 w-0'
                    }`}
                  ></div>
                </div>
              </div>

              <button
                onClick={copyPassword}
                disabled={!password}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i className="fas fa-copy mr-2"></i>
                复制密码
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                <i className="fas fa-lightbulb mr-2"></i>
                安全建议
              </h3>
              
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-start space-x-2">
                  <i className="fas fa-check text-green-500 mt-0.5"></i>
                  <span>使用至少12位字符</span>
                </div>
                <div className="flex items-start space-x-2">
                  <i className="fas fa-check text-green-500 mt-0.5"></i>
                  <span>包含大小写字母、数字和特殊字符</span>
                </div>
                <div className="flex items-start space-x-2">
                  <i className="fas fa-check text-green-500 mt-0.5"></i>
                  <span>每个账户使用不同的密码</span>
                </div>
                <div className="flex items-start space-x-2">
                  <i className="fas fa-check text-green-500 mt-0.5"></i>
                  <span>定期更换重要账户密码</span>
                </div>
                <div className="flex items-start space-x-2">
                  <i className="fas fa-check text-green-500 mt-0.5"></i>
                  <span>使用密码管理器保存密码</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default PasswordGenerator;
