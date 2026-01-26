import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import Layout from '../components/Layout';

type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

function QRCodeTool(): React.JSX.Element {
  const [text, setText] = useState<string>('');
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [size, setSize] = useState<number>(256);
  const [errorLevel, setErrorLevel] = useState<ErrorCorrectionLevel>('M');

  const generateQRCode = async (): Promise<void> => {
    if (!text.trim()) {
      setQrCodeUrl('');
      return;
    }

    try {
      const url = await QRCode.toDataURL(text, {
        width: size,
        errorCorrectionLevel: errorLevel,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });
      setQrCodeUrl(url);
    } catch (error) {
      console.error('生成二维码失败:', error);
    }
  };

  useEffect(() => {
    generateQRCode();
  }, [text, size, errorLevel]);

  const downloadQRCode = () => {
    if (!qrCodeUrl) return;
    
    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = qrCodeUrl;
    link.click();
  };

  const presetTexts = [
    { label: '网站链接', value: 'https://www.example.com' },
    { label: '微信号', value: 'weixin://contacts/profile/your-wechat-id' },
    { label: '邮箱', value: 'mailto:example@email.com' },
    { label: '电话', value: 'tel:+86-138-0000-0000' },
    { label: 'WiFi', value: 'WIFI:T:WPA;S:网络名称;P:密码;;' }
  ];

  return (
    <Layout title="二维码生成器" icon="fas fa-qrcode">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              <i className="fas fa-edit mr-2"></i>
              输入内容
            </h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                要生成二维码的内容
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="请输入文本、链接、邮箱等内容..."
                className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                快速模板
              </label>
              <div className="grid grid-cols-2 gap-2">
                {presetTexts.map((preset, index) => (
                  <button
                    key={index}
                    onClick={() => setText(preset.value)}
                    className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-left"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  尺寸
                </label>
                <select
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value={128}>128x128</option>
                  <option value={256}>256x256</option>
                  <option value={512}>512x512</option>
                  <option value={1024}>1024x1024</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  容错级别
                </label>
                <select
                  value={errorLevel}
                  onChange={(e) => setErrorLevel(e.target.value as ErrorCorrectionLevel)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="L">低 (7%)</option>
                  <option value="M">中 (15%)</option>
                  <option value="Q">较高 (25%)</option>
                  <option value="H">高 (30%)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              <i className="fas fa-qrcode mr-2"></i>
              二维码预览
            </h3>
            
            <div className="text-center">
              {qrCodeUrl ? (
                <div>
                  <img
                    src={qrCodeUrl}
                    alt="Generated QR Code"
                    className="mx-auto mb-4 border border-gray-200 rounded-lg"
                    style={{ maxWidth: '300px', width: '100%' }}
                  />
                  <button
                    onClick={downloadQRCode}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <i className="fas fa-download mr-2"></i>
                    下载二维码
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                  <i className="fas fa-qrcode text-6xl mb-4"></i>
                  <p>请输入内容生成二维码</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default QRCodeTool;
