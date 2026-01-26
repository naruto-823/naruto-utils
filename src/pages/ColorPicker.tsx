import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';

interface RGB {
  r: number;
  g: number;
  b: number;
}

interface ColorFormats {
  hex: string;
  rgb: string;
  hsl: string;
  [key: string]: string;
}

function ColorPicker(): React.JSX.Element {
  const [color, setColor] = useState<string>('#3b82f6');
  const [formats, setFormats] = useState<ColorFormats>({} as ColorFormats);

  useEffect(() => {
    updateFormats(color);
  }, [color]);

  const hexToRgb = (hex: string): RGB | null => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h = (h || 0) / 6;
    }

    return {
      h: Math.round((h || 0) * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  };

  const updateFormats = (hexColor: string): void => {
    const rgb = hexToRgb(hexColor);
    if (!rgb) return;

    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    
    setFormats({
      hex: hexColor.toUpperCase(),
      rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
      rgba: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 1)`,
      hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
      hsla: `hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, 1)`
    });
  };

  const copyToClipboard = async (text: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
      alert('已复制到剪贴板');
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  const presetColors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
    '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
    '#F8C471', '#82E0AA', '#F1948A', '#85C1E9', '#D7BDE2'
  ];

  return (
    <Layout title="颜色选择器" icon="fas fa-palette">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              <i className="fas fa-eye-dropper mr-2"></i>
              颜色选择
            </h3>
            
            <div className="mb-6">
              <div 
                className="w-full h-32 rounded-lg border-2 border-gray-300 mb-4"
                style={{ backgroundColor: color }}
              ></div>
              
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full h-12 rounded-lg border border-gray-300 cursor-pointer"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                手动输入颜色值
              </label>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="#000000"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-3">预设颜色</h4>
              <div className="grid grid-cols-5 gap-2">
                {presetColors.map((presetColor, index) => (
                  <button
                    key={index}
                    onClick={() => setColor(presetColor)}
                    className="w-12 h-12 rounded-lg border-2 border-gray-300 hover:border-gray-400 transition-colors"
                    style={{ backgroundColor: presetColor }}
                    title={presetColor}
                  ></button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              <i className="fas fa-code mr-2"></i>
              颜色格式
            </h3>
            
            <div className="space-y-4">
              {Object.entries(formats).map(([format, value]) => (
                <div key={format} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-800 uppercase">
                      {format}
                    </div>
                    <div className="text-sm text-gray-600 font-mono">
                      {value}
                    </div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(value)}
                    className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm"
                  >
                    <i className="fas fa-copy"></i>
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2">
                <i className="fas fa-info-circle mr-2"></i>
                使用说明
              </h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• HEX: 网页开发中最常用的格式</li>
                <li>• RGB: 红绿蓝三原色值</li>
                <li>• RGBA: 带透明度的RGB</li>
                <li>• HSL: 色相、饱和度、亮度</li>
                <li>• HSLA: 带透明度的HSL</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ColorPicker;
