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

// RGB to HSL helper
const rgbToHsl = (r, g, b) => {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
      default: break;
    }
    h /= 6;
  }

  return [h * 360, s, l];
};

// HSL to Hex helper
const hslToHex = (h, s, l) => {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(1, s));
  l = Math.max(0, Math.min(1, l));

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;

  if (h < 60) { r = c; g = x; b = 0; }
  else if (h < 120) { r = x; g = c; b = 0; }
  else if (h < 180) { r = 0; g = c; b = x; }
  else if (h < 240) { r = 0; g = x; b = c; }
  else if (h < 300) { r = x; g = 0; b = c; }
  else { r = c; g = 0; b = x; }

  const toHex = (n) => {
    const hex = Math.round((n + m) * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
};

// Human-friendly color name identifier
const getColorNameFromHsl = (h, s, l) => {
  if (l > 0.90) return '纯净象牙白';
  if (l < 0.16 || s < 0.08) return '深空玄黑';
  if (s < 0.18) return l > 0.6 ? '极简暖灰' : '高级冷灰';

  if (h >= 345 || h < 15) return '胭脂绯红';
  if (h >= 15 && h < 45) return '暖秋焦糖';
  if (h >= 45 && h < 70) return '琥珀明金';
  if (h >= 70 && h < 150) return '森系青绿';
  if (h >= 150 && h < 195) return '薄荷青碧';
  if (h >= 195 && h < 260) return '极光蔚蓝';
  if (h >= 260 && h < 310) return '暮色幽紫';
  return '珊瑚粉黛';
};

  // iOS Lock Screen Intelligent Palette & Contrast Color Matching Algorithm
  const handleAutoMatchColor = async (customWp) => {
    const targetWp = customWp || wallpaper;
    if (!targetWp) {
      showToastMessage('请先上传图片再进行智能配比', 'error');
      return;
    }

    try {
      const img = await loadImageAsync(targetWp);
      
      // 1. Sample Top Text Area (x: 15%~85%, y: 5%~30%)
      const topCanvas = document.createElement('canvas');
      topCanvas.width = 64;
      topCanvas.height = 64;
      const topCtx = topCanvas.getContext('2d');
      topCtx.drawImage(
        img,
        img.width * 0.15,
        img.height * 0.05,
        img.width * 0.70,
        img.height * 0.25,
        0, 0, 64, 64
      );
      const topImgData = topCtx.getImageData(0, 0, 64, 64).data;

      // 2. Sample Overall Image (for global chromatic theme detection)
      const fullCanvas = document.createElement('canvas');
      fullCanvas.width = 64;
      fullCanvas.height = 64;
      const fullCtx = fullCanvas.getContext('2d');
      fullCtx.drawImage(img, 0, 0, 64, 64);
      const fullImgData = fullCtx.getImageData(0, 0, 64, 64).data;

      // 3. Compute Top Text Area Average Luminance and Hue distribution
      let topLuminanceSum = 0;
      let topPixelCount = 0;

      // 12 Hue Bins (30 degrees each)
      const hueBins = new Array(12).fill(0);
      const hueWeights = new Array(12).fill(0);
      const hueSatSums = new Array(12).fill(0);

      const processPixel = (r, g, b, weight = 1.0) => {
        const [h, s, l] = rgbToHsl(r, g, b);

        // Track chromatic information (pixels with noticeable saturation)
        if (s > 0.12 && l > 0.12 && l < 0.90) {
          const binIndex = Math.floor(((h % 360) + 360) % 360 / 30) % 12;
          const score = s * weight * (1 - Math.abs(l - 0.5));
          hueBins[binIndex] += score;
          hueWeights[binIndex] += score;
          hueSatSums[binIndex] += s * score;
        }
      };

      // Process Top Area (Given 2.5x priority weight)
      for (let i = 0; i < topImgData.length; i += 4) {
        const r = topImgData[i];
        const g = topImgData[i + 1];
        const b = topImgData[i + 2];
        const lum = (0.299 * r + 0.587 * g + 0.114 * b);
        topLuminanceSum += lum;
        topPixelCount++;
        processPixel(r, g, b, 2.5);
      }

      // Process Full Image
      for (let i = 0; i < fullImgData.length; i += 4) {
        const r = fullImgData[i];
        const g = fullImgData[i + 1];
        const b = fullImgData[i + 2];
        processPixel(r, g, b, 1.0);
      }

      const avgTopLuminance = topLuminanceSum / (topPixelCount || 1);

      // Find Dominant Hue Bin
      let maxScore = 0;
      let dominantBin = -1;
      for (let i = 0; i < 12; i++) {
        if (hueBins[i] > maxScore) {
          maxScore = hueBins[i];
          dominantBin = i;
        }
      }

      let bestColor = '#FFFFFF';
      let chosenH = 0, chosenS = 0, chosenL = 1.0;

      // Has meaningful chromatic color theme
      const hasChromaticTheme = dominantBin !== -1 && maxScore > 20;

      if (hasChromaticTheme) {
        chosenH = dominantBin * 30 + 15;
        const avgSat = hueSatSums[dominantBin] / (hueWeights[dominantBin] || 1);
        chosenS = Math.max(0.35, Math.min(0.85, avgSat));
      }

      // iOS Rule Set:
      // Condition 1: Dark Background (Luminance < 115) -> Light/Pastel tint or Crisp White
      if (avgTopLuminance < 115) {
        if (hasChromaticTheme && chosenS > 0.3) {
          // iOS high-key luminous tint
          chosenL = 0.94;
          chosenS = Math.min(chosenS * 0.45, 0.35);
          bestColor = hslToHex(chosenH, chosenS, chosenL);
        } else {
          bestColor = '#FFFFFF';
          chosenL = 1.0; chosenS = 0;
        }
      }
      // Condition 2: Mid-tone Background (115 <= Luminance < 160) -> Contrast Decision
      else if (avgTopLuminance < 160) {
        if (hasChromaticTheme) {
          // If background is cooler/darker midtone, push to high contrast dark rich hue
          chosenL = 0.24;
          chosenS = Math.max(0.55, chosenS);
          bestColor = hslToHex(chosenH, chosenS, chosenL);
        } else {
          bestColor = avgTopLuminance > 135 ? '#1C1C1E' : '#FFFFFF';
          chosenL = avgTopLuminance > 135 ? 0.12 : 1.0;
        }
      }
      // Condition 3: Light Background (Luminance >= 160, e.g. white, cream, sky, light pastel)
      else {
        if (hasChromaticTheme) {
          // Deep, rich, high-contrast chromatic tone matching wallpaper
          chosenL = 0.26;
          chosenS = Math.max(0.50, Math.min(0.88, chosenS * 1.1));
          bestColor = hslToHex(chosenH, chosenS, chosenL);
        } else {
          // Neutral light background -> Deep Obsidian Black
          bestColor = '#1C1C1E';
          chosenL = 0.12; chosenS = 0;
        }
      }

      const colorDesc = getColorNameFromHsl(chosenH, chosenS, chosenL);
      setTextColor(bestColor);
      showToastMessage(`✨ 智能匹配: ${colorDesc} (${bestColor})`, 'success');
    } catch (err) {
      console.error('Analysis error:', err);
      setTextColor('#FFFFFF');
      showToastMessage('分析失败，默认使用纯白', 'info');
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

      // Step 5: Draw iOS Header & Lockscreen UI inside Card (100% Proportional to Card Dimensions)
      // Top UI Bar: Dynamic Island
      if (showIsland) {
        ctx.fillStyle = '#000000';
        const islandW = cardWidth * 0.30;
        const islandH = cardWidth * 0.08;
        const islandX = cardX + (cardWidth - islandW) / 2;
        const islandY = cardY + cardHeight * 0.022;
        const islandRadius = islandH / 2;
        
        ctx.beginPath();
        drawRoundedRectPath(ctx, islandX, islandY, islandW, islandH, islandRadius);
        ctx.fill();

        // Camera Lens reflection
        ctx.fillStyle = '#090912';
        ctx.beginPath();
        ctx.arc(islandX + islandW * 0.16, islandY + islandH * 0.5, islandH * 0.18, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#121226';
        ctx.beginPath();
        ctx.arc(islandX + islandW * 0.16, islandY + islandH * 0.5, islandH * 0.07, 0, Math.PI * 2);
        ctx.fill();

        // Sensor dot
        ctx.fillStyle = '#0c0c16';
        ctx.beginPath();
        ctx.arc(islandX + islandW * 0.84, islandY + islandH * 0.5, islandH * 0.14, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5b. Status Bar Icons (Mathematically aligned with card geometry)
      if (showStatusBar) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        const rightPadding = cardWidth * 0.098;
        const statY = cardY + cardHeight * 0.022;

        // 1. Battery (Rightmost)
        const batW = cardWidth * 0.072;
        const batH = cardWidth * 0.040;
        const batX = cardX + cardWidth - rightPadding - batW;
        const batY = statY + cardWidth * 0.022;
        
        // Battery outer shell
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.lineWidth = cardWidth * 0.0055;
        ctx.beginPath();
        drawRoundedRectPath(ctx, batX, batY, batW, batH, cardWidth * 0.010);
        ctx.stroke();

        // Battery inside filled body
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.beginPath();
        drawRoundedRectPath(ctx, batX + cardWidth * 0.0075, batY + cardWidth * 0.0075, (batW - cardWidth * 0.015) * 0.85, batH - cardWidth * 0.015, cardWidth * 0.006);
        ctx.fill();

        // Battery tip/nipple
        ctx.fillRect(batX + batW + cardWidth * 0.002, batY + batH * 0.28, cardWidth * 0.005, batH * 0.44);

        // 2. WiFi Icon (Centered to the left of battery with proper gap)
        const wifiRadius = cardWidth * 0.029;
        const iconGap = cardWidth * 0.022;
        const wifiCenterX = batX - iconGap - wifiRadius;
        const wifiBaseY = statY + cardWidth * 0.058;

        ctx.save();
        ctx.lineWidth = cardWidth * 0.0055;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.lineCap = 'round';
        
        // Outer arc
        ctx.beginPath();
        ctx.arc(wifiCenterX, wifiBaseY, wifiRadius, -Math.PI * 0.75, -Math.PI * 0.25);
        ctx.stroke();
        
        // Middle arc
        ctx.beginPath();
        ctx.arc(wifiCenterX, wifiBaseY, wifiRadius * 0.65, -Math.PI * 0.75, -Math.PI * 0.25);
        ctx.stroke();
        
        // Bottom dot
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.beginPath();
        ctx.arc(wifiCenterX, wifiBaseY, cardWidth * 0.006, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // 3. Signal Icon (To the left of WiFi left bounding edge)
        const wifiLeftEdge = wifiCenterX - wifiRadius * 0.72;
        const sigBarW = cardWidth * 0.008;
        const sigBarGap = cardWidth * 0.006;
        const sigTotalW = 4 * sigBarW + 3 * sigBarGap;
        const sigStartX = wifiLeftEdge - iconGap - sigTotalW;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        for (let i = 0; i < 4; i++) {
          const h = (cardWidth * 0.014) + i * (cardWidth * 0.009);
          const x = sigStartX + i * (sigBarW + sigBarGap);
          const y = statY + cardWidth * 0.058 - h;
          ctx.beginPath();
          drawRoundedRectPath(ctx, x, y, sigBarW, h, cardWidth * 0.0035);
          ctx.fill();
        }
      }

      // 5c. Lockscreen Texts (Exact Proportional Vertical Spacing Matching Reference Image)
      ctx.fillStyle = textColor || '#C26747';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      const safeDateFontSize = Number(dateFontSize) || 16;
      const computedDateSize = (safeDateFontSize / 224) * cardWidth;
      ctx.font = `500 ${computedDateSize}px "Noto Sans SC", "Plus Jakarta Sans", sans-serif`;
      // Date center Y position (leaving elegant breathing room below Dynamic Island)
      const dateCenterY = cardY + cardHeight * 0.118;
      ctx.fillText(date, cardX + cardWidth / 2, dateCenterY);

      const safeTimeFontSize = Number(timeFontSize) || 80;
      const computedTimeSize = (safeTimeFontSize / 224) * cardWidth;
      ctx.font = `${timeFontWeight} ${computedTimeSize}px "Fredoka", "Plus Jakarta Sans", sans-serif`;
      // Time center Y position (comfortably spaced below Date matching reference image)
      const timeCenterY = cardY + cardHeight * 0.208;
      ctx.fillText(time, cardX + cardWidth / 2, timeCenterY);

      // 5d. Bottom UI (Matching Preview Bottom Alignment 1:1)
      const homeH = cardHeight * 0.007;
      const homeY = cardY + cardHeight - (cardHeight * 0.024 + homeH);

      // Home Indicator
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      const homeW = cardWidth * 0.43;
      ctx.beginPath();
      drawRoundedRectPath(ctx, cardX + (cardWidth - homeW) / 2, homeY, homeW, homeH, homeH / 2);
      ctx.fill();

      // Shortcut buttons: Official iOS Flashlight & Camera Vector Rendering
      if (showBottomButtons) {
        const btnRadius = cardWidth * 0.085;
        // Accurate side margin matching real iPhone screenshot (more distance from sides)
        const btnPadding = cardWidth * 0.108;
        // Positioned cleanly down near bottom corners matching preview
        const btnY = cardY + cardHeight - (cardHeight * 0.052 + btnRadius);

        // Flashlight Button Base Circle (Increased transparency / glassy)
        const flashX = cardX + btnPadding + btnRadius;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.20)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(flashX, btnY, btnRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Flashlight Official Vector Icon (Matching authentic iOS SF Symbol)
        ctx.save();
        ctx.translate(flashX, btnY);
        const iconScale = (17 / 24) * (btnRadius / 19);
        ctx.scale(iconScale, iconScale);
        ctx.translate(-12, -12); // Center in 24x24 box
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        
        // Head Rim
        ctx.beginPath();
        drawRoundedRectPath(ctx, 7, 1.5, 10, 2.4, 0.8);
        ctx.fill();
        
        // Flared Cone & Cylinder Handle
        ctx.beginPath();
        ctx.moveTo(7.2, 4.8);
        ctx.lineTo(16.8, 4.8);
        ctx.lineTo(15.3, 9.4);
        ctx.lineTo(15.2, 19.2);
        ctx.quadraticCurveTo(15.2, 22, 12, 22);
        ctx.quadraticCurveTo(8.8, 22, 8.8, 19.2);
        ctx.lineTo(8.7, 9.4);
        ctx.closePath();
        ctx.fill();

        // Center notch toggle cutout
        ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
        ctx.beginPath();
        drawRoundedRectPath(ctx, 10.8, 11.2, 2.4, 4.8, 1.2);
        ctx.fill();
        ctx.restore();

        // Camera Button Base Circle (Increased transparency / glassy)
        const camX = cardX + cardWidth - btnPadding - btnRadius;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.20)';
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
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';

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
