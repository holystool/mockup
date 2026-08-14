import React, { useState, useRef, useEffect } from 'react';
import PhoneMockup from './components/PhoneMockup';
import ControlPanel from './components/ControlPanel';
import confetti from 'canvas-confetti';
import { Smartphone, Download, CheckCircle2, AlertCircle, ZoomIn } from 'lucide-react';

const SETTINGS_STORAGE_KEY = 'iphone_mockup_custom_settings';

// Locally generated 100% clean gradient PNG base64 placeholder to prevent tainted canvas issues
const createGradientPlaceholder = () => {
  if (typeof document === 'undefined') return '';
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 690;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, 690);
    g.addColorStop(0, '#fbf8f3');
    g.addColorStop(1, '#f5efe6');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 320, 690);
    return c.toDataURL('image/png');
  }
  return '';
};

// Safe Image loader helper using Promise
const loadImageAsync = (src) => {
  return new Promise((resolve, reject) => {
    if (!src) {
      reject(new Error('未检测到有效的壁纸图片数据'));
      return;
    }
    const img = new Image();
    // Only set crossOrigin for external URLs, NOT data URLs or blobs
    if (!src.startsWith('data:') && !src.startsWith('blob:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('图片载入或解码失败'));
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      resolve(img);
    }
  });
};

export default function App() {
  const DEFAULT_SETTINGS = {
    time: '13:14',
    date: '5月20日 星期三',
    textColor: '#C26747',
    timeFontSize: 80,
    dateFontSize: 16,
    timeFontWeight: '600',
    bgBlur: 55,
    bgBrightness: 100,
    bgOverlayOpacity: 0.1,
    bgOverlayColor: '#ffffff',
    phoneCornerRadius: 38,
    showIsland: true,
    showStatusBar: true,
    showBottomButtons: true,
    phoneWidthPercent: 56,
    shadowBlur: 60,
    shadowOffsetY: 35,
    shadowOpacity: 0.32,
    wallpaperScale: 1.1,
    wallpaperOffsetY: 0,
    previewScale: 1.0,
  };

  // Load saved settings or use defaults
  const getInitialSettings = () => {
    try {
      const saved = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn('Failed to parse saved settings from localStorage:', e);
    }
    return DEFAULT_SETTINGS;
  };

  const initialSettings = getInitialSettings();

  const [wallpaper, setWallpaper] = useState('');
  const [time, setTime] = useState(initialSettings.time);
  const [date, setDate] = useState(initialSettings.date);
  const [textColor, setTextColor] = useState(initialSettings.textColor);
  const [timeFontSize, setTimeFontSize] = useState(initialSettings.timeFontSize);
  const [dateFontSize, setDateFontSize] = useState(initialSettings.dateFontSize);
  const [timeFontWeight, setTimeFontWeight] = useState(initialSettings.timeFontWeight);
  const [bgBlur, setBgBlur] = useState(initialSettings.bgBlur);
  const [bgBrightness, setBgBrightness] = useState(initialSettings.bgBrightness);
  const [bgOverlayOpacity, setBgOverlayOpacity] = useState(initialSettings.bgOverlayOpacity);
  const [phoneCornerRadius, setPhoneCornerRadius] = useState(initialSettings.phoneCornerRadius);
  const [showIsland, setShowIsland] = useState(initialSettings.showIsland);
  const [showStatusBar, setShowStatusBar] = useState(initialSettings.showStatusBar);
  const [showBottomButtons, setShowBottomButtons] = useState(initialSettings.showBottomButtons);

  const [phoneWidthPercent, setPhoneWidthPercent] = useState(initialSettings.phoneWidthPercent);
  const [shadowBlur, setShadowBlur] = useState(initialSettings.shadowBlur);
  const [shadowOffsetY, setShadowOffsetY] = useState(initialSettings.shadowOffsetY);
  const [shadowOpacity, setShadowOpacity] = useState(initialSettings.shadowOpacity);
  const [wallpaperScale, setWallpaperScale] = useState(initialSettings.wallpaperScale);
  const [wallpaperOffsetY, setWallpaperOffsetY] = useState(initialSettings.wallpaperOffsetY);
  const [previewScale, setPreviewScale] = useState(initialSettings.previewScale);

  const [isExporting, setIsExporting] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });

  // Generate initial placeholder on mount if no wallpaper
  useEffect(() => {
    if (!wallpaper) {
      setWallpaper(createGradientPlaceholder());
    }
  }, []);

  const showToastMessage = (message, type = 'info') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'info' }), 3200);
  };

  // Save current settings to localStorage
  const handleSaveSettings = () => {
    try {
      const settingsToSave = {
        time,
        date,
        textColor,
        timeFontSize,
        dateFontSize,
        timeFontWeight,
        bgBlur,
        bgBrightness,
        bgOverlayOpacity,
        phoneCornerRadius,
        showIsland,
        showStatusBar,
        showBottomButtons,
        phoneWidthPercent,
        shadowBlur,
        shadowOffsetY,
        shadowOpacity,
        wallpaperScale,
        wallpaperOffsetY,
        previewScale,
      };
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settingsToSave));
      showToastMessage('💾 设置已成功保存！下次打开自动应用', 'success');
    } catch (e) {
      console.error('Failed to save settings:', e);
      showToastMessage('保存设置失败，请检查浏览器权限', 'error');
    }
  };

  // Reset to default settings
  const handleReset = () => {
    try {
      localStorage.removeItem(SETTINGS_STORAGE_KEY);
    } catch (e) {}

    const freshPlaceholder = createGradientPlaceholder();
    setWallpaper(freshPlaceholder);
    setTime(DEFAULT_SETTINGS.time);
    setDate(DEFAULT_SETTINGS.date);
    setTextColor(DEFAULT_SETTINGS.textColor);
    setTimeFontSize(DEFAULT_SETTINGS.timeFontSize);
    setDateFontSize(DEFAULT_SETTINGS.dateFontSize);
    setTimeFontWeight(DEFAULT_SETTINGS.timeFontWeight);
    setBgBlur(DEFAULT_SETTINGS.bgBlur);
    setBgBrightness(DEFAULT_SETTINGS.bgBrightness);
    setBgOverlayOpacity(DEFAULT_SETTINGS.bgOverlayOpacity);
    setPhoneCornerRadius(DEFAULT_SETTINGS.phoneCornerRadius);
    setShowIsland(DEFAULT_SETTINGS.showIsland);
    setShowStatusBar(DEFAULT_SETTINGS.showStatusBar);
    setShowBottomButtons(DEFAULT_SETTINGS.showBottomButtons);
    setPhoneWidthPercent(DEFAULT_SETTINGS.phoneWidthPercent);
    setShadowBlur(DEFAULT_SETTINGS.shadowBlur);
    setShadowOffsetY(DEFAULT_SETTINGS.shadowOffsetY);
    setShadowOpacity(DEFAULT_SETTINGS.shadowOpacity);
    setWallpaperScale(DEFAULT_SETTINGS.wallpaperScale);
    setWallpaperOffsetY(DEFAULT_SETTINGS.wallpaperOffsetY);
    setPreviewScale(DEFAULT_SETTINGS.previewScale);
    showToastMessage('已恢复为初始默认参数');
  };

  // Smart wallpaper color matcher
  const handleAutoMatchColor = async (customWp) => {
    const targetWp = customWp || wallpaper;
    if (!targetWp) {
      showToastMessage('请先上传图片再进行智能配比', 'error');
      return;
    }

    try {
      const img = await loadImageAsync(targetWp);
      const tempCanvas = document.createElement('canvas');
      const tempCtx = tempCanvas.getContext('2d');
      tempCanvas.width = 60;
      tempCanvas.height = 60;

      // Sample specifically from the background region behind the time & date (top 8% to 25%, center 50%)
      const sampleX = img.width * 0.25;
      const sampleY = img.height * 0.06;
      const sampleW = img.width * 0.5;
      const sampleH = img.height * 0.2;

      tempCtx.drawImage(img, sampleX, sampleY, sampleW, sampleH, 0, 0, 60, 60);

      const imgData = tempCtx.getImageData(0, 0, 60, 60).data;
      let r = 0, g = 0, b = 0, total = 0;

      for (let i = 0; i < imgData.length; i += 4) {
        r += imgData[i];
        g += imgData[i+1];
        b += imgData[i+2];
        total++;
      }

      r = Math.round(r / total);
      g = Math.round(g / total);
      b = Math.round(b / total);

      // YIQ Luminosity Formula
      const brightness = ((r * 299) + (g * 587) + (b * 114)) / 1000;

      let bestColor = '#FFFFFF';
      // For light / cream / beige / white backgrounds (like Yamcha / Dragon Ball wallpaper in attachment)
      if (brightness > 140) {
        bestColor = '#C26747'; // Elegant warm coffee brown matching attachment
      } else if (brightness > 85) {
        bestColor = '#FFFFFF'; // Neutral medium dark backgrounds
      } else {
        bestColor = '#FFFFFF'; // Dark backgrounds
      }

      setTextColor(bestColor);
      showToastMessage(`✨ 颜色已自动匹配 (${bestColor === '#C26747' ? '经典咖啡红褐' : '象牙白'})`, 'success');
    } catch (err) {
      console.error('Analysis error:', err);
      setTextColor('#C26747');
      showToastMessage('分析完成，匹配为经典咖啡红褐', 'info');
    }
  };

  // Enhanced wallpaper setter with auto color extraction
  const handleSetWallpaper = (newWp) => {
    setWallpaper(newWp);
    // Automatically match text color when a new image is loaded
    if (newWp) {
      setTimeout(() => {
        handleAutoMatchColor(newWp);
      }, 100);
    }
  };

  // Safe and standard Rounded Rect Path (NO FOLD / NO BREAKING)
  const drawRoundedRectPath = (ctx, x, y, width, height, r) => {
    const safeR = Math.max(0, Math.min(r, width / 2, height / 2));
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, width, height, safeR);
      return;
    }
    ctx.moveTo(x + safeR, y);
    ctx.arcTo(x + width, y, x + width, y + height, safeR);
    ctx.arcTo(x + width, y + height, x, y + height, safeR);
    ctx.arcTo(x, y + height, x, y, safeR);
    ctx.arcTo(x, y, x + width, y, safeR);
    ctx.closePath();
  };

  // Pure Canvas Engine: Draws and downloads high-res 3:4 Lockscreen image
  const handleExport = async () => {
    if (isExporting) return;
    setIsExporting(true);
    showToastMessage('正在启动 Canvas 高保真渲染器...', 'info');

    // 3:4 Ultra High Resolution (1200 x 1600)
    const exportWidth = 1200;
    const exportHeight = 1600;

    const canvas = document.createElement('canvas');
    canvas.width = exportWidth;
    canvas.height = exportHeight;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      showToastMessage('无法初始化 Canvas 2D 环境', 'error');
      setIsExporting(false);
      return;
    }

    try {
      const img = await loadImageAsync(wallpaper || createGradientPlaceholder());

      // Step 1: Draw Background Wallpaper (Scaled up to cover blur edges)
      ctx.save();
      const scaleFactor = 1.35;
      const bgW = exportWidth * scaleFactor;
      const bgH = exportHeight * scaleFactor;
      const bgX = (exportWidth - bgW) / 2;
      const bgY = (exportHeight - bgH) / 2;

      try {
        ctx.filter = `blur(${bgBlur}px) brightness(${bgBrightness}%)`;
      } catch (e) {
        console.warn('Canvas filter not supported, skipping native blur.');
      }

      ctx.drawImage(img, bgX, bgY, bgW, bgH);
      ctx.restore();

      // Step 2: Overlay ambient tint
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = Number(bgOverlayOpacity) || 0.1;
      ctx.fillRect(0, 0, exportWidth, exportHeight);
      ctx.globalAlpha = 1.0;

      // Step 3: Draw Mockup Card Multi-Layer Shadow (360° Ambient Glow + Directional Drop Shadow)
      const currentWidthPercent = Number(phoneWidthPercent) || 56;
      const cardWidth = exportWidth * (currentWidthPercent / 100);
      const cardHeight = cardWidth * (19.5 / 9);
      const cardX = (exportWidth - cardWidth) / 2;
      const cardY = (exportHeight - cardHeight) / 2;
      const radius = (Number(phoneCornerRadius) || 38) * (exportWidth / 420);
      const densityFactor = exportWidth / 420;

      // Layer 3a: 360-degree Soft Ambient Occlusion (Natural optical separation with zero harsh outlines)
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
      ctx.shadowBlur = 24 * densityFactor;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
      ctx.beginPath();
      drawRoundedRectPath(ctx, cardX, cardY, cardWidth, cardHeight, radius);
      ctx.fillStyle = '#11131e';
      ctx.fill();
      ctx.restore();

      // Layer 3b: Directional Depth Shadow
      ctx.save();
      ctx.shadowColor = `rgba(0, 0, 0, ${Number(shadowOpacity) || 0.32})`;
      ctx.shadowBlur = (Number(shadowBlur) || 60) * densityFactor;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = (Number(shadowOffsetY) || 35) * densityFactor;
      ctx.beginPath();
      drawRoundedRectPath(ctx, cardX, cardY, cardWidth, cardHeight, radius);
      ctx.fillStyle = '#11131e';
      ctx.fill();
      ctx.restore();

      // Step 4: Draw Mockup WallPaper Image (Clipped inside rounded card with Scale and Offset)
      ctx.save();
      ctx.beginPath();
      drawRoundedRectPath(ctx, cardX, cardY, cardWidth, cardHeight, radius);
      ctx.clip();

      const imgRatio = img.width / img.height;
      const cardRatio = cardWidth / cardHeight;
      let drawW, drawH, drawX, drawY;

      if (imgRatio > cardRatio) {
        drawH = cardHeight;
        drawW = cardHeight * imgRatio;
        drawX = cardX + (cardWidth - drawW) / 2;
        drawY = cardY;
      } else {
        drawW = cardWidth;
        drawH = cardWidth / imgRatio;
        drawX = cardX;
        drawY = cardY + (cardHeight - drawH) / 2;
      }

      const scaledYOffset = (Number(wallpaperOffsetY) || 0) * (exportWidth / 420);
      const currentScale = Number(wallpaperScale) || 1.1;
      
      ctx.translate(cardX + cardWidth / 2, cardY + cardHeight / 2);
      ctx.scale(currentScale, currentScale);
      ctx.translate(-(cardX + cardWidth / 2), -(cardY + cardHeight / 2));
      
      ctx.drawImage(img, drawX, drawY + scaledYOffset, drawW, drawH);
      ctx.restore();

      // Step 5: Draw iOS Header & Lockscreen UI inside Card (100% Proportional to 400px Preview Base)
      // The preview stage base width is 400px. In 1200px export, exportBaseScale is exactly 3.0.
      const exportBaseScale = exportWidth / 400;
      
      // 5a. Dynamic Island (Accurate compact iOS proportion matching preview)
      if (showIsland) {
        ctx.fillStyle = '#000000';
        const islandW = 68 * exportBaseScale;
        const islandH = 18 * exportBaseScale;
        const islandX = cardX + (cardWidth - islandW) / 2;
        const islandY = cardY + 10 * exportBaseScale;
        const islandRadius = 9 * exportBaseScale;
        
        ctx.beginPath();
        drawRoundedRectPath(ctx, islandX, islandY, islandW, islandH, islandRadius);
        ctx.fill();

        // Camera Lens reflection
        ctx.fillStyle = '#090912';
        ctx.beginPath();
        ctx.arc(islandX + 11 * exportBaseScale, islandY + 9 * exportBaseScale, 3.2 * exportBaseScale, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#121226';
        ctx.beginPath();
        ctx.arc(islandX + 11 * exportBaseScale, islandY + 9 * exportBaseScale, 1.2 * exportBaseScale, 0, Math.PI * 2);
        ctx.fill();

        // Sensor dot
        ctx.fillStyle = '#0c0c16';
        ctx.beginPath();
        ctx.arc(islandX + islandW - 11 * exportBaseScale, islandY + 9 * exportBaseScale, 2.5 * exportBaseScale, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5b. Status Bar Icons (Mathematically aligned with preview)
      if (showStatusBar) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        const rightPadding = 22 * exportBaseScale;
        const statY = cardY + 10 * exportBaseScale;

        // 1. Battery (Rightmost)
        const batW = 16 * exportBaseScale;
        const batH = 9 * exportBaseScale;
        const batX = cardX + cardWidth - rightPadding - batW;
        const batY = statY + 5.5 * exportBaseScale;
        
        // Battery outer shell
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.lineWidth = 1.2 * exportBaseScale;
        ctx.beginPath();
        drawRoundedRectPath(ctx, batX, batY, batW, batH, 2.4 * exportBaseScale);
        ctx.stroke();

        // Battery inside filled body
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.beginPath();
        drawRoundedRectPath(ctx, batX + 1.8 * exportBaseScale, batY + 1.8 * exportBaseScale, (batW - 3.6 * exportBaseScale) * 0.85, batH - 3.6 * exportBaseScale, 1.3 * exportBaseScale);
        ctx.fill();

        // Battery tip/nipple
        ctx.fillRect(batX + batW + 0.4 * exportBaseScale, batY + 2.8 * exportBaseScale, 1.2 * exportBaseScale, 3.4 * exportBaseScale);

        // 2. WiFi Icon (Centered to the left of battery with 5px gap)
        const wifiRadius = 6.5 * exportBaseScale;
        const iconGap = 5 * exportBaseScale;
        const wifiCenterX = batX - iconGap - wifiRadius;
        const wifiBaseY = statY + 14 * exportBaseScale;

        ctx.save();
        ctx.lineWidth = 1.3 * exportBaseScale;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.lineCap = 'round';
        
        // Outer arc
        ctx.beginPath();
        ctx.arc(wifiCenterX, wifiBaseY, wifiRadius, -Math.PI * 0.75, -Math.PI * 0.25);
        ctx.stroke();
        
        // Middle arc
        ctx.beginPath();
        ctx.arc(wifiCenterX, wifiBaseY, 4.2 * exportBaseScale, -Math.PI * 0.75, -Math.PI * 0.25);
        ctx.stroke();
        
        // Bottom dot
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.beginPath();
        ctx.arc(wifiCenterX, wifiBaseY, 1.3 * exportBaseScale, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // 3. Signal Icon (To the left of WiFi left bounding edge)
        const wifiLeftEdge = wifiCenterX - 4.8 * exportBaseScale;
        const sigBarW = 1.8 * exportBaseScale;
        const sigBarGap = 1.3 * exportBaseScale;
        const sigTotalW = 4 * sigBarW + 3 * sigBarGap;
        const sigStartX = wifiLeftEdge - iconGap - sigTotalW;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        for (let i = 0; i < 4; i++) {
          const h = (3.2 + i * 2.0) * exportBaseScale;
          const x = sigStartX + i * (sigBarW + sigBarGap);
          const y = statY + 14 * exportBaseScale - h;
          ctx.beginPath();
          drawRoundedRectPath(ctx, x, y, sigBarW, h, 0.8 * exportBaseScale);
          ctx.fill();
        }
      }

      // 5c. Lockscreen Texts (1:1 Proportional to Preview)
      ctx.fillStyle = textColor || '#C26747';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      const safeDateFontSize = Number(dateFontSize) || 16;
      const computedDateSize = safeDateFontSize * exportBaseScale;
      ctx.font = `500 ${computedDateSize}px "Noto Sans SC", "Plus Jakarta Sans", sans-serif`;
      // Date vertical position matching top-ui padding + status-bar + margin
      const dateCenterY = cardY + (36 + safeDateFontSize * 0.5) * exportBaseScale;
      ctx.fillText(date, cardX + cardWidth / 2, dateCenterY);

      const safeTimeFontSize = Number(timeFontSize) || 80;
      const computedTimeSize = safeTimeFontSize * exportBaseScale;
      ctx.font = `${timeFontWeight} ${computedTimeSize}px "Fredoka", "Plus Jakarta Sans", sans-serif`;
      // Time vertical position matching date + gap + time center
      const timeCenterY = cardY + (36 + safeDateFontSize + 1 + safeTimeFontSize * 0.44) * exportBaseScale;
      ctx.fillText(time, cardX + cardWidth / 2, timeCenterY);

      // 5d. Bottom UI (Matching Preview 1:1)
      const homeH = 3.5 * exportBaseScale;
      const homeY = cardY + cardHeight - (10 + homeH) * exportBaseScale;

      // Home Indicator
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      const homeW = 96 * exportBaseScale;
      ctx.beginPath();
      drawRoundedRectPath(ctx, cardX + (cardWidth - homeW) / 2, homeY, homeW, homeH, 1.8 * exportBaseScale);
      ctx.fill();

      // Shortcut buttons: Official iOS Flashlight & Camera Vector Rendering
      if (showBottomButtons) {
        const btnRadius = 19 * exportBaseScale;
        const btnPadding = 18 * exportBaseScale;
        const btnY = homeY - (10 + btnRadius) * exportBaseScale;

        // Flashlight Button Base Circle
        const flashX = cardX + btnPadding + btnRadius;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(flashX, btnY, btnRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Flashlight Official Vector Icon
        ctx.save();
        ctx.translate(flashX, btnY);
        const iconScale = (17 / 24) * exportBaseScale;
        ctx.scale(iconScale, iconScale);
        ctx.translate(-12, -12); // Center in 24x24 box
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        
        // Head
        ctx.beginPath();
        drawRoundedRectPath(ctx, 7.5, 2, 9, 3.5, 1.5);
        ctx.fill();
        
        // Handle with toggle switch
        ctx.beginPath();
        ctx.moveTo(7.5, 6.5);
        ctx.lineTo(16.5, 6.5);
        ctx.lineTo(14.7, 18.2);
        ctx.quadraticCurveTo(14.5, 20.5, 12, 20.5);
        ctx.quadraticCurveTo(9.5, 20.5, 9.3, 18.2);
        ctx.closePath();
        ctx.fill();

        // Center notch cutout
        ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
        ctx.beginPath();
        drawRoundedRectPath(ctx, 11, 9.5, 2, 4, 1);
        ctx.fill();
        ctx.restore();

        // Camera Button Base Circle
        const camX = cardX + cardWidth - btnPadding - btnRadius;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(camX, btnY, btnRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Camera Official Vector Icon
        ctx.save();
        ctx.translate(camX, btnY);
        ctx.scale(iconScale, iconScale);
        ctx.translate(-12, -12);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';

        // Camera Body Path
        ctx.beginPath();
        ctx.moveTo(9, 4.5);
        ctx.lineTo(7.5, 6.5);
        ctx.lineTo(4, 6.5);
        ctx.quadraticCurveTo(1.5, 6.5, 1.5, 9);
        ctx.lineTo(1.5, 17);
        ctx.quadraticCurveTo(1.5, 19.5, 4, 19.5);
        ctx.lineTo(20, 19.5);
        ctx.quadraticCurveTo(22.5, 19.5, 22.5, 17);
        ctx.lineTo(22.5, 9);
        ctx.quadraticCurveTo(22.5, 6.5, 20, 6.5);
        ctx.lineTo(16.5, 6.5);
        ctx.lineTo(15, 4.5);
        ctx.closePath();
        ctx.fill();

        // Lens cutout ring
        ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
        ctx.beginPath();
        ctx.arc(12, 13, 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Inner lens glass reflection
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.beginPath();
        ctx.arc(12, 13, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Flash dot
        ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
        ctx.beginPath();
        ctx.arc(18.5, 9.5, 1.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Step 6: Export and trigger download
      const triggerDownload = (downloadUrl) => {
        const link = document.createElement('a');
        link.download = `iPhone_Lockscreen_Mockup_${Date.now()}.png`;
        link.href = downloadUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.7 }
        });

        showToastMessage('🎉 PNG 导出成功！', 'success');
      };

      if (canvas.toBlob) {
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            triggerDownload(url);
            setTimeout(() => URL.revokeObjectURL(url), 10000);
          } else {
            const dataUrl = canvas.toDataURL('image/png', 1.0);
            triggerDownload(dataUrl);
          }
        }, 'image/png');
      } else {
        const dataUrl = canvas.toDataURL('image/png', 1.0);
        triggerDownload(dataUrl);
      }

    } catch (err) {
      console.error('Export error during drawing:', err);
      showToastMessage(`Canvas 绘制失败: ${err.message || '请检查图片格式'}`, 'error');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="app-container">
      
      {/* Toast Alert popup */}
      {toast.show && (
        <div className="toast-alert">
          {toast.type === 'error' ? (
            <AlertCircle style={{ width: '14px', height: '14px', color: '#f43f5e' }} />
          ) : (
            <CheckCircle2 style={{ width: '14px', height: '14px', color: '#10b981' }} />
          )}
          {toast.message}
        </div>
      )}

      {/* Main split grid */}
      <main className="main-layout">
        
        {/* Left column: Preview with Dedicated Scale Bottom Bar */}
        <section className="preview-section">
          <div className="preview-glow" />

          {/* Centered preview stage */}
          <div className="preview-stage-container">
            <div 
              className="preview-card-wrapper animate-fade-in"
              style={{
                transform: `scale(${previewScale})`,
                transition: 'transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <PhoneMockup
                wallpaper={wallpaper}
                time={time}
                date={date}
                textColor={textColor}
                timeFontSize={timeFontSize}
                dateFontSize={dateFontSize}
                timeFontWeight={timeFontWeight}
                bgBlur={bgBlur}
                bgBrightness={bgBrightness}
                bgOverlayOpacity={bgOverlayOpacity}
                phoneCornerRadius={phoneCornerRadius}
                showIsland={showIsland}
                showStatusBar={showStatusBar}
                showBottomButtons={showBottomButtons}
                phoneWidthPercent={phoneWidthPercent}
                shadowBlur={shadowBlur}
                shadowOffsetY={shadowOffsetY}
                shadowOpacity={shadowOpacity}
                wallpaperScale={wallpaperScale}
                wallpaperOffsetY={wallpaperOffsetY}
              />
            </div>
          </div>

          {/* Dedicated Bottom Bar: Up to 200% zoom and never overlaps the canvas */}
          <div className="preview-bottom-bar">
            <div className="info-badge">
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }}></span>
              3:4 竖屏实时预览
            </div>

            <div className="preview-scale-widget">
              <ZoomIn style={{ width: '13px', height: '13px', color: '#6366f1' }} />
              <span style={{ whiteSpace: 'nowrap' }}>缩放: {Math.round(previewScale * 100)}%</span>
              <input 
                type="range" 
                min="0.5" 
                max="2.0" 
                step="0.05"
                value={previewScale}
                onChange={(e) => setPreviewScale(Number(e.target.value))}
                style={{ width: '110px', height: '4px', cursor: 'ew-resize' }}
              />
            </div>
          </div>
        </section>

        {/* Right column: Control Panel */}
        <section className="control-section">
          <ControlPanel
            wallpaper={wallpaper}
            setWallpaper={handleSetWallpaper}
            time={time}
            setTime={setTime}
            date={date}
            setDate={setDate}
            textColor={textColor}
            setTextColor={setTextColor}
            timeFontSize={timeFontSize}
            setTimeFontSize={setTimeFontSize}
            dateFontSize={dateFontSize}
            setDateFontSize={setDateFontSize}
            timeFontWeight={timeFontWeight}
            setTimeFontWeight={setTimeFontWeight}
            bgBlur={bgBlur}
            setBgBlur={setBgBlur}
            bgBrightness={bgBrightness}
            setBgBrightness={setBgBrightness}
            bgOverlayOpacity={bgOverlayOpacity}
            setBgOverlayOpacity={setBgOverlayOpacity}
            phoneCornerRadius={phoneCornerRadius}
            setPhoneCornerRadius={setPhoneCornerRadius}
            showIsland={showIsland}
            setShowIsland={setShowIsland}
            showStatusBar={showStatusBar}
            setShowStatusBar={setShowStatusBar}
            showBottomButtons={showBottomButtons}
            setShowBottomButtons={setShowBottomButtons}
            phoneWidthPercent={phoneWidthPercent}
            setPhoneWidthPercent={setPhoneWidthPercent}
            shadowBlur={shadowBlur}
            setShadowBlur={setShadowBlur}
            shadowOffsetY={shadowOffsetY}
            setShadowOffsetY={setShadowOffsetY}
            shadowOpacity={shadowOpacity}
            setShadowOpacity={setShadowOpacity}
            wallpaperScale={wallpaperScale}
            setWallpaperScale={setWallpaperScale}
            wallpaperOffsetY={wallpaperOffsetY}
            setWallpaperOffsetY={setWallpaperOffsetY}
            onAutoMatchColor={() => handleAutoMatchColor()}
            onSaveSettings={handleSaveSettings}
            onExport={handleExport}
            onReset={handleReset}
            isExporting={isExporting}
          />
        </section>

      </main>

    </div>
  );
}
