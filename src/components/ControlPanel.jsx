import React, { useRef } from 'react';
import { 
  Upload, 
  Clock, 
  Sliders, 
  Smartphone, 
  Download, 
  RotateCcw,
  Sparkles,
  Check,
  Image as ImageIcon,
  Palette,
  Save
} from 'lucide-react';

const COLOR_PRESETS = [
  { name: '原图咖啡褐', hex: '#C26747' },
  { name: '珍珠纯白', hex: '#FFFFFF' },
  { name: '深空极简黑', hex: '#11131E' },
  { name: '温暖柔金', hex: '#E3B574' },
  { name: '莫兰迪蓝', hex: '#5E6B7C' },
  { name: '珊瑚粉橘', hex: '#E07A5F' },
];

export default function ControlPanel({
  wallpaper,
  setWallpaper,
  time,
  setTime,
  date,
  setDate,
  textColor,
  setTextColor,
  timeFontSize,
  setTimeFontSize,
  dateFontSize,
  setDateFontSize,
  timeFontWeight,
  setTimeFontWeight,
  bgBlur,
  setBgBlur,
  bgBrightness,
  setBgBrightness,
  bgOverlayOpacity,
  setBgOverlayOpacity,
  phoneCornerRadius,
  setPhoneCornerRadius,
  showIsland,
  setShowIsland,
  showStatusBar,
  setShowStatusBar,
  showBottomButtons,
  setShowBottomButtons,
  phoneWidthPercent,
  setPhoneWidthPercent,
  shadowBlur,
  setShadowBlur,
  shadowOffsetY,
  setShadowOffsetY,
  shadowOpacity,
  setShadowOpacity,
  wallpaperScale,
  setWallpaperScale,
  wallpaperOffsetY,
  setWallpaperOffsetY,
  onAutoMatchColor,
  onSaveSettings,
  onExport,
  onReset,
  isExporting
}) {
  const fileInputRef = useRef(null);

  // File Upload
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setWallpaper(event.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Drag and Drop
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setWallpaper(event.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Synchronize system time
  const handleSyncCurrentTime = () => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    setTime(`${hours}:${minutes}`);

    const month = now.getMonth() + 1;
    const day = now.getDate();
    const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const weekStr = weekDays[now.getDay()];
    setDate(`${month}月${day}日 ${weekStr}`);
  };

  return (
    <div className="panel-scroll-container custom-scrollbar">
      
      {/* Title Panel Header with Save & Reset buttons */}
      <div className="panel-header">
        <div>
          <h2 className="panel-header-title">
            <Sparkles style={{ width: '18px', height: '18px', color: '#6366f1' }} />
            锁屏 Mockup 生成器
          </h2>
          <p className="panel-header-subtitle">自定参数并一键导出 3:4 竖屏 PNG</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button 
            onClick={onSaveSettings}
            className="action-small-btn"
            style={{ color: '#818cf8', borderColor: 'rgba(99, 102, 241, 0.3)', backgroundColor: 'rgba(99, 102, 241, 0.08)' }}
            title="保存当前所有个性化设置"
          >
            <Save style={{ width: '12px', height: '12px' }} />
            保存设置
          </button>
          <button 
            onClick={onReset}
            className="action-small-btn"
            title="重置为默认参数"
          >
            <RotateCcw style={{ width: '12px', height: '12px' }} />
            重置
          </button>
        </div>
      </div>

      {/* Primary Export Action */}
      <div className="panel-export-card">
        <button 
          onClick={onExport}
          disabled={isExporting}
          className="primary-btn"
        >
          <Download style={{ width: '16px', height: '16px' }} />
          {isExporting ? '超清 PNG 生成中...' : '生成并下载 3:4 PNG'}
        </button>
        <div className="export-meta">
          <span>画幅比例: 3:4 竖屏</span>
          <span>高精度 1200x1600 绘制</span>
        </div>
      </div>

      {/* Group 1: Wallpaper File upload */}
      <div className="settings-group">
        <div className="group-title">
          <ImageIcon style={{ width: '14px', height: '14px', color: '#6366f1' }} />
          1. 手机壁纸管理
        </div>

        {/* Dropzone area */}
        <div 
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="dropzone-container"
        >
          <input 
            ref={fileInputRef}
            type="file" 
            accept="image/*" 
            onChange={handleFileUpload} 
            style={{ display: 'none' }}
          />
          <Upload className="dropzone-icon" />
          <p className="dropzone-text">点击上传图片 或 拖入文件</p>
          <p className="dropzone-subtext">支持 JPG, PNG, WEBP 等常见格式</p>
        </div>
      </div>

      {/* Group 2: Clock & Date typography */}
      <div className="settings-group" style={{ paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="group-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Clock style={{ width: '14px', height: '14px', color: '#6366f1' }} />
            2. 锁屏时间与日期
          </span>
          <button 
            onClick={handleSyncCurrentTime}
            style={{ border: 'none', background: 'none', color: '#6366f1', fontSize: '10px', cursor: 'pointer', textDecoration: 'underline' }}
          >
            同步当前系统时间
          </button>
        </div>

        <div className="input-row">
          <div className="input-field-wrap">
            <label className="input-label">日期文本</label>
            <input 
              type="text" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="text-input"
            />
          </div>
          <div className="input-field-wrap">
            <label className="input-label">时间文本</label>
            <input 
              type="text" 
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="text-input"
            />
          </div>
        </div>

        {/* Text color selector with Smart Auto Match Option */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <label className="input-label">文字颜色选择</label>
            <button 
              onClick={onAutoMatchColor}
              className="action-small-btn"
              style={{ padding: '3px 8px', fontSize: '9px', display: 'flex', alignItems: 'center', gap: '3px', color: '#6366f1', borderColor: 'rgba(99, 102, 241, 0.2)' }}
              title="智能分析壁纸色调自动匹配文字最佳颜色"
            >
              <Palette style={{ width: '10px', height: '10px' }} />
              ✨ 自动匹配壁纸
            </button>
          </div>
          
          <div className="swatches-wrap">
            {COLOR_PRESETS.map((color) => (
              <button
                key={color.hex}
                onClick={() => setTextColor(color.hex)}
                className={`color-swatch ${textColor === color.hex ? 'active' : ''}`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              >
                {textColor === color.hex && (
                  <Check style={{ width: '12px', height: '12px', color: color.hex === '#FFFFFF' ? '#000' : '#fff', margin: 'auto' }} />
                )}
              </button>
            ))}
            
            {/* Custom color picker */}
            <div className="custom-color-input-wrap">
              <input 
                type="color" 
                value={textColor} 
                onChange={(e) => setTextColor(e.target.value)}
                className="custom-color-input"
                title="自定颜色"
              />
            </div>
          </div>
        </div>

        {/* FontSize & Font Weight */}
        <div className="input-row">
          <div className="slider-row">
            <div className="slider-info">
              <span>时间字号</span>
              <span>{timeFontSize}px</span>
            </div>
            <input 
              type="range" 
              min="55" 
              max="95" 
              value={timeFontSize} 
              onChange={(e) => setTimeFontSize(Number(e.target.value))}
            />
          </div>
          <div className="slider-row">
            <div className="slider-info">
              <span>日期字号</span>
              <span>{dateFontSize}px</span>
            </div>
            <input 
              type="range" 
              min="11" 
              max="26" 
              value={dateFontSize} 
              onChange={(e) => setDateFontSize(Number(e.target.value))}
            />
          </div>
        </div>

        {/* Font Weight */}
        <div className="input-field-wrap">
          <label className="input-label">文字粗细</label>
          <select
            value={timeFontWeight}
            onChange={(e) => setTimeFontWeight(e.target.value)}
            className="select-input"
          >
            <option value="400">细 (400)</option>
            <option value="500">常规 (500)</option>
            <option value="600">中等 (600)</option>
            <option value="700">粗 (700)</option>
          </select>
        </div>
      </div>

      {/* Group 3: Blur & Overlay settings */}
      <div className="settings-group" style={{ paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="group-title">
          <Sliders style={{ width: '14px', height: '14px', color: '#6366f1' }} />
          3. 背景高斯模糊与调色
        </div>

        {/* Blur slider */}
        <div className="slider-row">
          <div className="slider-info">
            <span>高斯模糊半径</span>
            <span className="slider-val-highlight">{bgBlur}px</span>
          </div>
          <input 
            type="range" 
            min="10" 
            max="80" 
            value={bgBlur} 
            onChange={(e) => setBgBlur(Number(e.target.value))}
          />
        </div>

        {/* Brightness slider */}
        <div className="slider-row">
          <div className="slider-info">
            <span>背景亮度</span>
            <span>{bgBrightness}%</span>
          </div>
          <input 
            type="range" 
            min="70" 
            max="130" 
            value={bgBrightness} 
            onChange={(e) => setBgBrightness(Number(e.target.value))}
          />
        </div>

        {/* Overlay opacity slider */}
        <div className="slider-row">
          <div className="slider-info">
            <span>白润漫反射遮罩</span>
            <span>{Math.round(bgOverlayOpacity * 100)}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="0.4" 
            step="0.01"
            value={bgOverlayOpacity} 
            onChange={(e) => setBgOverlayOpacity(Number(e.target.value))}
          />
        </div>
      </div>

      {/* Group 4: Card properties and indicators toggles */}
      <div className="settings-group" style={{ paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.06)', paddingBottom: '15px' }}>
        <div className="group-title">
          <Smartphone style={{ width: '14px', height: '14px', color: '#6366f1' }} />
          4. 锁屏样机卡片与阴影调整
        </div>

        {/* Phone Width percentage (Card Size) */}
        <div className="slider-row">
          <div className="slider-info">
            <span>样机显示大小占比</span>
            <span className="slider-val-highlight">{phoneWidthPercent}%</span>
          </div>
          <input 
            type="range" 
            min="45" 
            max="75" 
            value={phoneWidthPercent} 
            onChange={(e) => setPhoneWidthPercent(Number(e.target.value))}
          />
        </div>

        {/* Shadow Blur radius */}
        <div className="slider-row">
          <div className="slider-info">
            <span>样机阴影羽化模糊</span>
            <span>{shadowBlur}px</span>
          </div>
          <input 
            type="range" 
            min="20" 
            max="100" 
            value={shadowBlur} 
            onChange={(e) => setShadowBlur(Number(e.target.value))}
          />
        </div>

        {/* Shadow Offset Y */}
        <div className="slider-row">
          <div className="slider-info">
            <span>样机阴影垂直偏移</span>
            <span>{shadowOffsetY}px</span>
          </div>
          <input 
            type="range" 
            min="10" 
            max="70" 
            value={shadowOffsetY} 
            onChange={(e) => setShadowOffsetY(Number(e.target.value))}
          />
        </div>

        {/* Shadow Opacity */}
        <div className="slider-row">
          <div className="slider-info">
            <span>样机阴影浓度</span>
            <span>{Math.round(shadowOpacity * 100)}%</span>
          </div>
          <input 
            type="range" 
            min="0.1" 
            max="0.6" 
            step="0.02"
            value={shadowOpacity} 
            onChange={(e) => setShadowOpacity(Number(e.target.value))}
          />
        </div>

        {/* Corner Radius */}
        <div className="slider-row">
          <div className="slider-info">
            <span>卡片圆角半径</span>
            <span>{phoneCornerRadius}px</span>
          </div>
          <input 
            type="range" 
            min="26" 
            max="48" 
            value={phoneCornerRadius} 
            onChange={(e) => setPhoneCornerRadius(Number(e.target.value))}
          />
        </div>

        {/* Wallpaper Scale inside card */}
        <div className="slider-row">
          <div className="slider-info">
            <span>壁纸缩放大小</span>
            <span>{wallpaperScale.toFixed(1)}x</span>
          </div>
          <input 
            type="range" 
            min="1.0" 
            max="1.8" 
            step="0.05"
            value={wallpaperScale} 
            onChange={(e) => setWallpaperScale(Number(e.target.value))}
          />
        </div>

        {/* Wallpaper Vertical offset */}
        <div className="slider-row">
          <div className="slider-info">
            <span>壁纸垂直位置微调</span>
            <span>{wallpaperOffsetY}px</span>
          </div>
          <input 
            type="range" 
            min="-150" 
            max="150" 
            value={wallpaperOffsetY} 
            onChange={(e) => setWallpaperOffsetY(Number(e.target.value))}
          />
        </div>

        {/* Toggles check row */}
        <div className="toggles-row">
          <label className="toggle-card">
            <input 
              type="checkbox" 
              checked={showIsland} 
              onChange={(e) => setShowIsland(e.target.checked)}
              className="toggle-checkbox"
            />
            <span>灵动岛</span>
          </label>

          <label className="toggle-card">
            <input 
              type="checkbox" 
              checked={showStatusBar} 
              onChange={(e) => setShowStatusBar(e.target.checked)}
              className="toggle-checkbox"
            />
            <span>状态栏</span>
          </label>

          <label className="toggle-card">
            <input 
              type="checkbox" 
              checked={showBottomButtons} 
              onChange={(e) => setShowBottomButtons(e.target.checked)}
              className="toggle-checkbox"
            />
            <span>底部按键</span>
          </label>
        </div>
      </div>

    </div>
  );
}
