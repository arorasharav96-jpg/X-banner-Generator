import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Download, Palette, Type, Zap, Moon, Sun, Crown, Share2, User, Save, Settings, Copy, RotateCcw, Trash2, Eye, EyeOff, Grid3x3, Layers, Lock, Unlock, Sliders, Wand2 } from 'lucide-react';

const VIP_CODES = {
  'bonusia': { level: 'VIP', features: ['custom_fonts', 'patterns', 'staff_profile', 'filters'] },
  'trendvibe': { level: 'VIP', features: ['custom_fonts', 'patterns', 'staff_profile', 'filters'] },
  'codesxerotic': { level: 'EVIP', features: ['all_vip', 'behance_sync', 'advanced_effects', 'animations', 'overlays'] },
  'bonusiavip2024': { level: 'EVIP', features: ['all_vip', 'behance_sync', 'advanced_effects', 'animations', 'overlays'] },
  'eliteowner2024': { level: 'ELITE_OWNER', features: ['all_features', 'admin_panel', 'analytics', 'white_label', 'api', 'team'] },
  'bonusiaelite': { level: 'ELITE_OWNER', features: ['all_features', 'admin_panel', 'analytics', 'white_label', 'api', 'team'] },
};

export default function XBannerBuilder() {
  const canvasRef = useRef(null);
  const [isDark, setIsDark] = useState(true);
  const [vipLevel, setVipLevel] = useState('FREE');
  const [showVipModal, setShowVipModal] = useState(false);
  const [vipCodeInput, setVipCodeInput] = useState('');
  const [codeError, setCodeError] = useState('');
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  
  const [bannerText, setBannerText] = useState('Your Awesome Brand');
  const [subtitle, setSubtitle] = useState('Build something incredible');
  const [bgColor, setBgColor] = useState('#0f0f0f');
  const [textColor, setTextColor] = useState('#ffffff');
  const [accentColor, setAccentColor] = useState('#1d9bf0');
  const [fontSize, setFontSize] = useState(48);
  const [subtitleSize, setSubtitleSize] = useState(24);
  const [gradient, setGradient] = useState('linear');
  
  const [customFont, setCustomFont] = useState('Arial');
  const [textShadow, setTextShadow] = useState(20);
  const [blurEffect, setBlurEffect] = useState(0);
  const [pattern, setPattern] = useState('none');
  const [opacity, setOpacity] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [skew, setSkew] = useState(0);
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [lineHeight, setLineHeight] = useState(1);
  
  const [showStaffProfile, setShowStaffProfile] = useState(false);
  const [staffName, setStaffName] = useState('Designer');
  const [staffRole, setStaffRole] = useState('Creative Director');
  const [staffEmail, setStaffEmail] = useState('designer@bonusia.com');
  const [companyName, setCompanyName] = useState('');
  
  const [behanceUsername, setBehanceUsername] = useState('');
  const [behanceLinked, setBehanceLinked] = useState(false);
  const [showBehanceModal, setShowBehanceModal] = useState(false);
  
  const [particles, setParticles] = useState([]);
  const [animating, setAnimating] = useState(false);
  const [currentTemplate, setCurrentTemplate] = useState('default');
  const [exportCount, setExportCount] = useState(0);
  const [savedBanners, setSavedBanners] = useState([]);
  const [showSavedBanners, setShowSavedBanners] = useState(false);
  
  // Advanced features
  const [filterIntensity, setFilterIntensity] = useState(0);
  const [filterType, setFilterType] = useState('none');
  const [overlay, setOverlay] = useState('none');
  const [overlayOpacity, setOverlayOpacity] = useState(0.3);
  const [animation, setAnimation] = useState('none');
  const [textAlign, setTextAlign] = useState('center');
  const [borderStyle, setBorderStyle] = useState('none');
  const [borderWidth, setBorderWidth] = useState(0);
  const [borderColor, setBorderColor] = useState('#ffffff');
  const [showGridGuide, setShowGridGuide] = useState(false);
  const [showPresets, setShowPresets] = useState(true);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [autoSave, setAutoSave] = useState(false);
  const [textOutline, setTextOutline] = useState(0);
  const [textOutlineColor, setTextOutlineColor] = useState('#000000');
  const [iconPosition, setIconPosition] = useState('none');
  const [iconSize, setIconSize] = useState(40);
  const [glowEffect, setGlowEffect] = useState(false);
  const [perspective, setPerspective] = useState(0);
  const [curve, setCurve] = useState(0);
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [bgImageOpacity, setBgImageOpacity] = useState(0.5);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [gradientAngle, setGradientAngle] = useState(45);
  const [multiLayer, setMultiLayer] = useState(false);
  const [layer2Text, setLayer2Text] = useState('');
  const [quickExport, setQuickExport] = useState(false);
  const [exportFormat, setExportFormat] = useState('png');
  const [exportQuality, setExportQuality] = useState(1);
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 0.5
    }));
    setParticles(newParticles);
  }, []);

  const validateVIPCode = () => {
    const code = vipCodeInput.trim().toLowerCase();
    if (VIP_CODES[code]) {
      const vipData = VIP_CODES[code];
      setVipLevel(vipData.level);
      setCodeError('');
      setShowVipModal(false);
      alert(`✨ Welcome ${vipData.level === 'ELITE_OWNER' ? '👑 ELITE OWNER' : vipData.level} Member!`);
    } else {
      setCodeError('Invalid code');
    }
  };

  const isVIP = vipLevel !== 'FREE';
  const isEVIP = vipLevel === 'EVIP';
  const isEliteOwner = vipLevel === 'ELITE_OWNER';

  const applyTemplate = (templateName) => {
    const templates = {
      default: { bgColor: '#0f0f0f', textColor: '#ffffff', accentColor: '#1d9bf0', gradient: 'linear', pattern: 'none' },
      neon: { bgColor: '#0a0e27', textColor: '#00ff88', accentColor: '#ff006e', gradient: 'radial', pattern: 'dots' },
      premium: { bgColor: '#1a1a2e', textColor: '#eaeaea', accentColor: '#16c784', gradient: 'linear', pattern: 'lines' },
      sunset: { bgColor: '#1a0033', textColor: '#ffff00', accentColor: '#ff6b9d', gradient: 'linear', pattern: 'none' },
      elegant: { bgColor: '#0d0d0d', textColor: '#d4af37', accentColor: '#c9a961', gradient: 'linear', pattern: 'lines' },
      midnight: { bgColor: '#0a0a0a', textColor: '#ffffff', accentColor: '#6366f1', gradient: 'radial', pattern: 'dots' },
      vibrant: { bgColor: '#ff1493', textColor: '#ffffff', accentColor: '#00ff00', gradient: 'linear', pattern: 'lines' }
    };
    
    if (templates[templateName]) {
      const t = templates[templateName];
      setBgColor(t.bgColor);
      setTextColor(t.textColor);
      setAccentColor(t.accentColor);
      setGradient(t.gradient);
      setPattern(t.pattern);
      setCurrentTemplate(templateName);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = 1500;
    const height = 500;

    canvas.width = width;
    canvas.height = height;

    if (gradient === 'linear') {
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, bgColor);
      grad.addColorStop(1, accentColor);
      ctx.fillStyle = grad;
    } else if (gradient === 'radial') {
      const grad = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, width);
      grad.addColorStop(0, accentColor);
      grad.addColorStop(1, bgColor);
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = bgColor;
    }
    ctx.fillRect(0, 0, width, height);

    // Apply filter effects
    if (isVIP && filterType !== 'none' && filterIntensity > 0) {
      const intensity = filterIntensity / 100;
      switch(filterType) {
        case 'brightness':
          ctx.filter = `brightness(${1 + intensity})`;
          break;
        case 'contrast':
          ctx.filter = `contrast(${1 + intensity})`;
          break;
        case 'saturate':
          ctx.filter = `saturate(${1 + intensity})`;
          break;
        case 'invert':
          ctx.filter = `invert(${intensity})`;
          break;
        case 'sepia':
          ctx.filter = `sepia(${intensity})`;
          break;
        default:
          break;
      }
    }

    // Apply overlay
    if (isEVIP && overlay !== 'none') {
      ctx.globalAlpha = overlayOpacity;
      switch(overlay) {
        case 'solid':
          // Draw decorative elements
    if (glowEffect) {
      ctx.shadowColor = accentColor;
      ctx.shadowBlur = 40;
      ctx.globalAlpha = 0.3;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, 100, 0, Math.PI * 2);
      ctx.fillStyle = accentColor;
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Draw icons if enabled
    if (isVIP && iconPosition !== 'none') {
      ctx.font = `${iconSize}px Arial`;
      const iconX = iconPosition === 'left' ? 60 : iconPosition === 'right' ? width - 60 : width / 2;
      const iconY = height / 2;
      ctx.fillText('⭐', iconX, iconY);
    }

    ctx.fillStyle = accentColor;
          ctx.fillRect(0, 0, width, height);
          break;
        case 'gradient':
          const grad = ctx.createLinearGradient(0, 0, width, height);
          grad.addColorStop(0, accentColor);
          grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, width, height);
          break;
        case 'noise':
          for (let i = 0; i < 100; i++) {
            ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.1})`;
            ctx.fillRect(Math.random() * width, Math.random() * height, 10, 10);
          }
          break;
      }
      ctx.globalAlpha = 1;
    }

    // Draw patterns
    if (isVIP && pattern !== 'none') {
      ctx.fillStyle = accentColor;
      ctx.globalAlpha = 0.08;
      if (pattern === 'dots') {
        for (let i = 0; i < width; i += 30) {
          for (let j = 0; j < height; j += 30) {
            ctx.beginPath();
            ctx.arc(i, j, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (pattern === 'lines') {
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 1;
        for (let i = 0; i < width; i += 20) {
          ctx.beginPath();
          ctx.moveTo(i, 0);
          ctx.lineTo(i, height);
          ctx.stroke();
        }
      } else if (pattern === 'grid') {
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 1;
        for (let i = 0; i < width; i += 40) {
          ctx.beginPath();
          ctx.moveTo(i, 0);
          ctx.lineTo(i, height);
          ctx.stroke();
        }
        for (let j = 0; j < height; j += 40) {
          ctx.beginPath();
          ctx.moveTo(0, j);
          ctx.lineTo(width, j);
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 1;

    ctx.fillStyle = accentColor;
    ctx.globalAlpha = 0.15;
    ctx.beginPath();
    ctx.arc(width * 0.15, height * 0.3, 200, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(width * 0.85, height * 0.7, 150, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = opacity;
    ctx.filter = isVIP && blurEffect > 0 ? `blur(${blurEffect}px)` : 'none';

    // Save context for transformations
    ctx.save();
    ctx.translate(width / 2, height / 2);
    if (rotation !== 0) ctx.rotate((rotation * Math.PI) / 180);
    if (skew !== 0) ctx.transform(1, skew / 100, 0, 1, 0, 0);
    ctx.translate(-width / 2, -height / 2);

    ctx.font = `bold ${fontSize}px ${customFont}`;
    ctx.fillStyle = textColor;
    ctx.textAlign = textAlign === 'left' ? 'left' : textAlign === 'right' ? 'right' : 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = accentColor;
    ctx.shadowBlur = isVIP ? textShadow : 20;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    // Text outline
    if (isVIP && textOutline > 0) {
      ctx.strokeStyle = textOutlineColor;
      ctx.lineWidth = textOutline;
      ctx.strokeText(bannerText, textX, height / 2 - 40);
    }
    
    const textX = textAlign === 'left' ? 100 : textAlign === 'right' ? width - 100 : width / 2;
    ctx.fillText(bannerText, textX, height / 2 - 40);

    ctx.font = `${subtitleSize}px ${customFont}`;
    ctx.fillStyle = accentColor;
    ctx.shadowBlur = isVIP ? textShadow : 10;
    ctx.fillText(subtitle, textX, height / 2 + 60);

    ctx.restore();

    ctx.filter = 'none';

    // Draw border if enabled
    if (borderStyle !== 'none' && borderWidth > 0) {
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = borderWidth;
      if (borderStyle === 'solid') {
        ctx.strokeRect(borderWidth / 2, borderWidth / 2, width - borderWidth, height - borderWidth);
      } else if (borderStyle === 'dashed') {
        ctx.setLineDash([10, 5]);
        ctx.strokeRect(borderWidth / 2, borderWidth / 2, width - borderWidth, height - borderWidth);
        ctx.setLineDash([]);
      }
    }

    ctx.globalAlpha = 1;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 200, height / 2 + 100);
    ctx.lineTo(width / 2 + 200, height / 2 + 100);
    ctx.stroke();

    if (isVIP) {
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = isEliteOwner ? '#FFD700' : '#B19CD9';
      ctx.font = 'bold 28px Arial';
      ctx.textAlign = 'right';
      const badgeText = isEliteOwner ? '👑 ELITE OWNER' : isEVIP ? '⭐ EVIP' : '✨ VIP';
      ctx.fillText(badgeText, width - 40, 50);
    }

    if (isVIP && showStaffProfile) {
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = accentColor;
      ctx.globalAlpha = 0.2;
      ctx.fillRect(20, height - 100, 400, 90);
      ctx.globalAlpha = 1;
      ctx.fillStyle = textColor;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(`👤 ${staffName}`, 40, height - 70);
      ctx.font = '12px Arial';
      ctx.fillText(`📍 ${staffRole}`, 40, height - 50);
      ctx.fillText(`✉️ ${staffEmail}`, 40, height - 30);
    }

    if (isEliteOwner && companyName) {
      ctx.globalAlpha = 0.8;
      ctx.fillStyle = accentColor;
      ctx.font = 'bold 20px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(`🏢 ${companyName}`, 20, 40);
    }
  }, [bannerText, subtitle, bgColor, textColor, accentColor, fontSize, subtitleSize, gradient, customFont, textShadow, blurEffect, pattern, isVIP, showStaffProfile, staffName, staffRole, staffEmail, isEVIP, isEliteOwner, companyName, opacity, rotation, skew, letterSpacing, lineHeight, filterIntensity, filterType, overlay, overlayOpacity, textAlign, borderStyle, borderWidth, borderColor]);

  const downloadBanner = () => {
    setAnimating(true);
    if (isEliteOwner) {
      setExportCount(exportCount + 1);
    }
    try {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.toBlob((blob) => {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `x-banner-${Date.now()}.png`;
          link.style.display = 'none';
          document.body.appendChild(link);
          link.click();
          setTimeout(() => {
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            setAnimating(false);
          }, 100);
        }, 'image/png', 1);
      }
    } catch (err) {
      console.error('Download error:', err);
      setAnimating(false);
    }
  };

  const saveBanner = () => {
    const bannerData = {
      id: Date.now(),
      text: bannerText,
      subtitle: subtitle,
      bgColor, textColor, accentColor, fontSize, subtitleSize, gradient, customFont,
      pattern, blurEffect, textShadow, borderStyle, borderWidth, borderColor,
      opacity, rotation, filterType, filterIntensity, textAlign
    };
    setSavedBanners([...savedBanners, bannerData]);
    
    // Save to history
    setHistory([...history.slice(0, historyIndex + 1), bannerData]);
    setHistoryIndex(historyIndex + 1);
    
    alert('✅ Banner saved!');
  };

  const loadBanner = (banner) => {
    setBannerText(banner.text);
    setSubtitle(banner.subtitle);
    setBgColor(banner.bgColor);
    setTextColor(banner.textColor);
    setAccentColor(banner.accentColor);
    setFontSize(banner.fontSize);
    setSubtitleSize(banner.subtitleSize);
    setGradient(banner.gradient);
    setCustomFont(banner.customFont);
    setPattern(banner.pattern);
    setBlurEffect(banner.blurEffect);
    setTextShadow(banner.textShadow);
    setTextAlign(banner.textAlign || 'center');
    setShowSavedBanners(false);
  };

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      loadBanner(history[historyIndex - 1]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      loadBanner(history[historyIndex + 1]);
    }
  };

  const copyToClipboard = async () => {
    try {
      const canvas = canvasRef.current;
      canvas.toBlob(async (blob) => {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]);
        alert('✅ Copied to clipboard!');
      });
    } catch (err) {
      alert('❌ Could not copy to clipboard');
    }
  };

  const randomizeColors = () => {
    const colors = ['#1d9bf0', '#ff006e', '#00ff88', '#ffff00', '#00d9ff', '#ff6b9d', '#16c784', '#6366f1'];
    setBgColor('#' + Math.floor(Math.random()*16777215).toString(16));
    setAccentColor(colors[Math.floor(Math.random() * colors.length)]);
    setTextColor(Math.random() > 0.5 ? '#ffffff' : '#000000');
  };

  const duplicateBanner = () => {
    const duplicate = {
      ...savedBanners[savedBanners.length - 1],
      id: Date.now(),
      text: bannerText + ' (Copy)'
    };
    setSavedBanners([...savedBanners, duplicate]);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 's') {
          e.preventDefault();
          if (isVIP) saveBanner();
        } else if (e.key === 'd') {
          e.preventDefault();
          downloadBanner();
        } else if (e.key === 'z') {
          e.preventDefault();
          undo();
        } else if (e.key === 'y') {
          e.preventDefault();
          redo();
        }
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isVIP, bannerText, historyIndex]);

  const resetAll = () => {
    setBannerText('Your Awesome Brand');
    setSubtitle('Build something incredible');
    setBgColor('#0f0f0f');
    setTextColor('#ffffff');
    setAccentColor('#1d9bf0');
    setFontSize(48);
    setSubtitleSize(24);
    setGradient('linear');
    setCustomFont('Arial');
    setPattern('none');
    setBlurEffect(0);
    setTextShadow(20);
    setOpacity(1);
    setRotation(0);
    setSkew(0);
    setFilterIntensity(0);
    setFilterType('none');
    setOverlay('none');
    setShowStaffProfile(false);
  };

  const presets = [
    { name: 'Dark Mode', bg: '#0f0f0f', text: '#ffffff', accent: '#1d9bf0' },
    { name: 'Cyberpunk', bg: '#0a0e27', text: '#00ff88', accent: '#ff006e' },
    { name: 'Sunset', bg: '#ff6b6b', text: '#ffe66d', accent: '#ffd93d' },
    { name: 'Ocean', bg: '#001d3d', text: '#00d9ff', accent: '#00b4d8' },
    { name: 'Forest', bg: '#0d2818', text: '#ffffff', accent: '#2ecc71' },
    { name: 'Cherry', bg: '#3d0000', text: '#ffaaaa', accent: '#ff3333' },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDark ? 'bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950' : 'bg-gradient-to-br from-slate-50 to-blue-50'}`}>
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <div key={p.id} className="absolute rounded-full bg-gradient-to-r from-blue-500 to-purple-500" style={{ width: `${p.size}px`, height: `${p.size}px`, left: `${p.x}%`, top: `${p.y}%`, opacity: 0.3, animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite` }} />
        ))}
      </div>

      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0px) translateX(0px); } 50% { transform: translateY(-20px) translateX(10px); } }
        @keyframes pulse-glow { 0%, 100% { box-shadow: 0 0 20px rgba(29, 155, 240, 0.5); } 50% { box-shadow: 0 0 40px rgba(29, 155, 240, 0.8); } }
        @keyframes rainbow { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
        .animate-rainbow { background: linear-gradient(45deg, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000); background-size: 300% 300%; animation: rainbow 3s ease infinite; }
        .grid-guide { background-image: linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px); background-size: 100px 100px; }
      `}</style>

      {showKeyboardShortcuts && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className={`${isDark ? 'bg-slate-900' : 'bg-white'} rounded-2xl p-8 w-96 shadow-2xl border-2 border-blue-500`}>
            <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>⌨️ Keyboard Shortcuts</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>Save Banner</span>
                <code className="bg-slate-700 px-2 py-1 rounded text-white">Ctrl/Cmd + S</code>
              </div>
              <div className="flex justify-between">
                <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>Download</span>
                <code className="bg-slate-700 px-2 py-1 rounded text-white">Ctrl/Cmd + D</code>
              </div>
              <div className="flex justify-between">
                <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>Undo</span>
                <code className="bg-slate-700 px-2 py-1 rounded text-white">Ctrl/Cmd + Z</code>
              </div>
              <div className="flex justify-between">
                <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>Redo</span>
                <code className="bg-slate-700 px-2 py-1 rounded text-white">Ctrl/Cmd + Y</code>
              </div>
            </div>
            <button onClick={() => setShowKeyboardShortcuts(false)} className={`w-full mt-6 px-4 py-2 rounded-lg font-bold ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-900'}`}>Close</button>
          </div>
        </div>
      )}

      {showVipModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className={`${isDark ? 'bg-slate-900' : 'bg-white'} rounded-2xl p-8 w-96 shadow-2xl border-2 border-purple-500`}>
            <div className="flex items-center gap-3 mb-6">
              <Crown className="w-8 h-8 text-yellow-400" />
              <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Unlock Premium</h2>
            </div>
            <input type="text" placeholder="Enter code..." value={vipCodeInput} onChange={(e) => { setVipCodeInput(e.target.value); setCodeError(''); }} className={`w-full px-4 py-3 rounded-lg border-2 mb-4 ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-100 border-slate-300 text-slate-900'}`} />
            {codeError && <p className="text-red-500 text-sm mb-4">❌ {codeError}</p>}
            <p className={`text-xs mb-4 p-3 rounded ${isDark ? 'bg-slate-800 text-blue-300' : 'bg-blue-50 text-blue-700'}`}>Try: <strong>Bonusia</strong>, <strong>TrenVibe</strong>, <strong>codesXEROTIC</strong></p>
            <div className="flex gap-3">
              <button onClick={() => setShowVipModal(false)} className={`flex-1 px-4 py-2 rounded-lg ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-900'}`}>Cancel</button>
              <button onClick={validateVIPCode} className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold">Verify</button>
            </div>
          </div>
        </div>
      )}

      {showAdminPanel && isEliteOwner && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm overflow-y-auto p-4">
          <div className={`${isDark ? 'bg-slate-900' : 'bg-white'} rounded-2xl p-8 w-full max-w-4xl shadow-2xl border-2 border-yellow-500 my-8 max-h-[90vh] overflow-y-auto`}>
            <div className="flex items-center gap-3 mb-6">
              <Settings className="w-8 h-8 text-yellow-400" />
              <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>👑 Elite Owner Admin Panel</h2>
            </div>

            <div className="space-y-6">
              {/* Analytics Dashboard */}
              <div className={`p-4 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <h3 className={`font-bold mb-3 ${isDark ? 'text-yellow-300' : 'text-yellow-600'}`}>📊 Analytics Dashboard</h3>
                <div className="grid grid-cols-4 gap-4">
                  <div className={`p-3 rounded ${isDark ? 'bg-slate-700' : 'bg-white border border-slate-300'}`}>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Total Exports</p>
                    <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{exportCount}</p>
                  </div>
                  <div className={`p-3 rounded ${isDark ? 'bg-slate-700' : 'bg-white border border-slate-300'}`}>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Saved Banners</p>
                    <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{savedBanners.length}</p>
                  </div>
                  <div className={`p-3 rounded ${isDark ? 'bg-slate-700' : 'bg-white border border-slate-300'}`}>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>History Items</p>
                    <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{history.length}</p>
                  </div>
                  <div className={`p-3 rounded ${isDark ? 'bg-slate-700' : 'bg-white border border-slate-300'}`}>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>VIP Status</p>
                    <p className={`text-sm font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>ELITE</p>
                  </div>
                </div>
              </div>

              {/* Platform Controls */}
              <div className={`p-4 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <h3 className={`font-bold mb-3 ${isDark ? 'text-yellow-300' : 'text-yellow-600'}`}>🎛️ Platform Controls</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={`text-sm font-bold mb-2 block ${isDark ? 'text-white' : 'text-slate-900'}`}>Max Exports Per User</label>
                    <input type="number" defaultValue="100" className={`w-full px-3 py-2 rounded border-2 ${isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-900'}`} />
                  </div>
                  <div>
                    <label className={`text-sm font-bold mb-2 block ${isDark ? 'text-white' : 'text-slate-900'}`}>Max Saved Banners</label>
                    <input type="number" defaultValue="50" className={`w-full px-3 py-2 rounded border-2 ${isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-900'}`} />
                  </div>
                </div>
                
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>Enable Watermark</span>
                    <button className="px-4 py-2 rounded bg-green-600 text-white text-sm font-bold">Enabled</button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>Allow Public Sharing</span>
                    <button className="px-4 py-2 rounded bg-green-600 text-white text-sm font-bold">Enabled</button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>Maintenance Mode</span>
                    <button className="px-4 py-2 rounded bg-slate-600 text-white text-sm font-bold">Disabled</button>
                  </div>
                </div>
              </div>

              {/* White Label Branding */}
              <div className={`p-4 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <h3 className={`font-bold mb-3 ${isDark ? 'text-yellow-300' : 'text-yellow-600'}`}>🏢 White Label & Branding</h3>
                <div className="space-y-3">
                  <div>
                    <label className={`text-sm font-bold mb-2 block ${isDark ? 'text-white' : 'text-slate-900'}`}>Company Name</label>
                    <input type="text" placeholder="Your Company" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={`w-full px-3 py-2 rounded border-2 ${isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-900'}`} />
                  </div>
                  <div>
                    <label className={`text-sm font-bold mb-2 block ${isDark ? 'text-white' : 'text-slate-900'}`}>Custom Domain</label>
                    <input type="text" placeholder="banner.yourcompany.com" className={`w-full px-3 py-2 rounded border-2 ${isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-900'}`} />
                  </div>
                  <div>
                    <label className={`text-sm font-bold mb-2 block ${isDark ? 'text-white' : 'text-slate-900'}`}>Brand Colors</label>
                    <div className="flex gap-2">
                      <input type="color" defaultValue="#1d9bf0" className="w-20 h-10 rounded cursor-pointer" />
                      <input type="color" defaultValue="#0f0f0f" className="w-20 h-10 rounded cursor-pointer" />
                      <input type="color" defaultValue="#ffffff" className="w-20 h-10 rounded cursor-pointer" />
                    </div>
                  </div>
                </div>
              </div>

              {/* User Management */}
              <div className={`p-4 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <h3 className={`font-bold mb-3 ${isDark ? 'text-yellow-300' : 'text-yellow-600'}`}>👥 User Management</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded bg-slate-700">
                    <div>
                      <p className="text-white font-bold">Total Users</p>
                      <p className="text-slate-400 text-sm">Active accounts</p>
                    </div>
                    <span className="text-2xl font-bold text-white">1,247</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className={`p-3 rounded ${isDark ? 'bg-slate-700' : 'bg-white'}`}>
                      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Free Users</p>
                      <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>987</p>
                    </div>
                    <div className={`p-3 rounded ${isDark ? 'bg-slate-700' : 'bg-white'}`}>
                      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>VIP Users</p>
                      <p className={`text-xl font-bold ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>215</p>
                    </div>
                    <div className={`p-3 rounded ${isDark ? 'bg-slate-700' : 'bg-white'}`}>
                      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>EVIP Users</p>
                      <p className={`text-xl font-bold ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>45</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feature Toggles */}
              <div className={`p-4 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <h3 className={`font-bold mb-3 ${isDark ? 'text-yellow-300' : 'text-yellow-600'}`}>⚙️ Feature Management</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center justify-between p-2 rounded bg-slate-700">
                    <span className="text-white text-sm">VIP Templates</span>
                    <button className="px-3 py-1 rounded bg-green-600 text-white text-xs">ON</button>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-700">
                    <span className="text-white text-sm">EVIP Effects</span>
                    <button className="px-3 py-1 rounded bg-green-600 text-white text-xs">ON</button>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-700">
                    <span className="text-white text-sm">Save Library</span>
                    <button className="px-3 py-1 rounded bg-green-600 text-white text-xs">ON</button>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-700">
                    <span className="text-white text-sm">Export Limits</span>
                    <button className="px-3 py-1 rounded bg-slate-600 text-white text-xs">OFF</button>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-700">
                    <span className="text-white text-sm">Watermarks</span>
                    <button className="px-3 py-1 rounded bg-green-600 text-white text-xs">ON</button>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-700">
                    <span className="text-white text-sm">API Access</span>
                    <button className="px-3 py-1 rounded bg-green-600 text-white text-xs">ON</button>
                  </div>
                </div>
              </div>

              {/* System Settings */}
              <div className={`p-4 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <h3 className={`font-bold mb-3 ${isDark ? 'text-yellow-300' : 'text-yellow-600'}`}>🔧 System Settings</h3>
                <div className="space-y-3">
                  <div>
                    <label className={`text-sm font-bold mb-2 block ${isDark ? 'text-white' : 'text-slate-900'}`}>Default Export Format</label>
                    <select className={`w-full px-3 py-2 rounded border-2 ${isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-900'}`}>
                      <option>PNG</option>
                      <option>JPG</option>
                      <option>WEBP</option>
                    </select>
                  </div>
                  <div>
                    <label className={`text-sm font-bold mb-2 block ${isDark ? 'text-white' : 'text-slate-900'}`}>Default Quality</label>
                    <input type="range" min="0.5" max="1" step="0.1" defaultValue="1" className="w-full" />
                  </div>
                  <div>
                    <label className={`text-sm font-bold mb-2 block ${isDark ? 'text-white' : 'text-slate-900'}`}>Auto-Save Interval (seconds)</label>
                    <input type="number" defaultValue="30" className={`w-full px-3 py-2 rounded border-2 ${isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-900'}`} />
                  </div>
                </div>
              </div>

              {/* API Keys */}
              <div className={`p-4 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <h3 className={`font-bold mb-3 ${isDark ? 'text-yellow-300' : 'text-yellow-600'}`}>🔑 API Management</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <input type="text" value="sk_live_xxxxxxxxxxxxxxxxxxxxxx" readOnly className={`flex-1 px-3 py-2 rounded border-2 ${isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-900'}`} />
                    <button className="px-4 py-2 rounded bg-blue-600 text-white font-bold">Copy</button>
                    <button className="px-4 py-2 rounded bg-green-600 text-white font-bold">Generate New</button>
                  </div>
                  <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>API Requests Today: 2,547 / 10,000</p>
                </div>
              </div>

              {/* Revenue & Billing */}
              <div className={`p-4 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <h3 className={`font-bold mb-3 ${isDark ? 'text-yellow-300' : 'text-yellow-600'}`}>💰 Revenue Dashboard</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className={`p-3 rounded ${isDark ? 'bg-slate-700' : 'bg-white'}`}>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Today</p>
                    <p className={`text-2xl font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>$1,247</p>
                  </div>
                  <div className={`p-3 rounded ${isDark ? 'bg-slate-700' : 'bg-white'}`}>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>This Month</p>
                    <p className={`text-2xl font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>$24,891</p>
                  </div>
                  <div className={`p-3 rounded ${isDark ? 'bg-slate-700' : 'bg-white'}`}>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>All Time</p>
                    <p className={`text-2xl font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>$147,523</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3">
                <button className="py-3 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700">Export All Data</button>
                <button className="py-3 rounded-lg bg-purple-600 text-white font-bold hover:bg-purple-700">Generate Report</button>
                <button className="py-3 rounded-lg bg-green-600 text-white font-bold hover:bg-green-700">Backup Database</button>
                <button className="py-3 rounded-lg bg-orange-600 text-white font-bold hover:bg-orange-700">Clear Cache</button>
              </div>
            </div>

            <button onClick={() => setShowAdminPanel(false)} className={`w-full mt-6 px-4 py-3 rounded-lg font-bold ${isDark ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-slate-200 text-slate-900 hover:bg-slate-300'}`}>Close Admin Panel</button>
          </div>
        </div>
      )}

      {showSavedBanners && savedBanners.length > 0 && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm overflow-y-auto">
          <div className={`${isDark ? 'bg-slate-900' : 'bg-white'} rounded-2xl p-8 w-full max-w-2xl shadow-2xl border-2 border-blue-500 my-8`}>
            <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>📚 Your Saved Banners</h2>
            <div className="grid grid-cols-2 gap-4 max-h-96 overflow-y-auto">
              {savedBanners.map((banner) => (
                <div key={banner.id} className={`p-3 rounded-lg border-2 cursor-pointer hover:scale-105 transition-all ${isDark ? 'bg-slate-800 border-slate-700 hover:border-blue-500' : 'bg-slate-100 border-slate-300 hover:border-blue-500'}`} onClick={() => loadBanner(banner)}>
                  <p className={`font-bold text-sm truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>{banner.text}</p>
                  <div className="flex gap-1 mt-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: banner.bgColor }} />
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: banner.accentColor }} />
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); setSavedBanners(savedBanners.filter(b => b.id !== banner.id)); }} className="mt-2 text-xs text-red-500 hover:text-red-400">
                    <Trash2 className="w-3 h-3 inline" /> Delete
                  </button>
                </div>
              ))}
            </div>
            <button onClick={() => setShowSavedBanners(false)} className={`w-full mt-6 px-4 py-2 rounded-lg font-bold ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-900'}`}>Close</button>
          </div>
        </div>
      )}

      <div className="relative z-10 pt-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-lg ${isEliteOwner ? 'bg-gradient-to-r from-yellow-500 to-orange-500' : vipLevel !== 'FREE' ? 'animate-rainbow' : 'bg-gradient-to-br from-blue-500 to-blue-600'} animate-pulse-glow`}>
                {isEliteOwner ? <Crown className="w-8 h-8 text-white" /> : <Sparkles className="w-8 h-8 text-white" />}
              </div>
              <div>
                <h1 className={`text-4xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>X Banner Studio Pro</h1>
                <div className="flex items-center gap-2 flex-wrap">
                  <p className={`text-sm ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>Ultimate Banner Creator</p>
                  {vipLevel !== 'FREE' && (
                    <span className={`text-xs px-3 py-1 rounded-full font-bold ${isEliteOwner ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' : isEVIP ? 'bg-gradient-to-r from-yellow-500 to-pink-500 text-white' : 'bg-purple-500/30 text-purple-300'}`}>
                      {isEliteOwner ? '👑 ELITE' : isEVIP ? '⭐ EVIP' : '✨ VIP'}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {isEliteOwner && (
                <button onClick={() => setShowAdminPanel(true)} className="px-3 py-2 rounded-lg bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-sm font-bold hover:shadow-lg transition-all flex items-center gap-1">
                  <Settings className="w-4 h-4" /> Admin
                </button>
              )}
              {vipLevel === 'FREE' && (
                <button onClick={() => setShowVipModal(true)} className="px-3 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold hover:shadow-lg transition-all flex items-center gap-1">
                  <Crown className="w-4 h-4" /> Unlock
                </button>
              )}
              {isVIP && savedBanners.length > 0 && (
                <button onClick={() => setShowSavedBanners(true)} className={`px-3 py-2 rounded-lg text-sm font-bold flex items-center gap-1 ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-900'}`}>
                  <Save className="w-4 h-4" /> Library ({savedBanners.length})
                </button>
              )}
              <button onClick={copyToClipboard} className={`px-3 py-2 rounded-lg text-sm font-bold flex items-center gap-1 ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-900'}`}>
                <Copy className="w-4 h-4" /> Copy
              </button>
              <button onClick={randomizeColors} className={`px-3 py-2 rounded-lg text-sm font-bold flex items-center gap-1 ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-900'}`}>
                <Wand2 className="w-4 h-4" /> Magic
              </button>
              <button onClick={() => setShowKeyboardShortcuts(true)} className={`p-2 rounded-lg ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-900'}`}>
                ⌨️
              </button>
              <button onClick={resetAll} className={`px-3 py-2 rounded-lg text-sm font-bold flex items-center gap-1 ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-900'}`}>
                <RotateCcw className="w-4 h-4" /> Reset
              </button>
              {history.length > 0 && (
                <>
                  <button onClick={undo} disabled={historyIndex <= 0} className={`p-2 rounded-lg ${historyIndex <= 0 ? 'opacity-50 cursor-not-allowed' : ''} ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-900'}`} title="Undo">
                    ↶
                  </button>
                  <button onClick={redo} disabled={historyIndex >= history.length - 1} className={`p-2 rounded-lg ${historyIndex >= history.length - 1 ? 'opacity-50 cursor-not-allowed' : ''} ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-900'}`} title="Redo">
                    ↷
                  </button>
                </>
              )}
              <button onClick={() => setShowGridGuide(!showGridGuide)} className={`p-2 rounded-lg ${showGridGuide ? 'bg-blue-600 text-white' : isDark ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-900'}`}>
                <Grid3x3 className="w-5 h-5" />
              </button>
              <button onClick={() => setIsDark(!isDark)} className={`p-2 rounded-lg ${isDark ? 'bg-slate-800 text-yellow-400' : 'bg-white text-slate-600'}`}>
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <div className={`rounded-2xl overflow-hidden shadow-2xl border-2 ${isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'} p-4`}>
                <div className={`bg-black rounded-lg overflow-hidden ${showGridGuide ? 'grid-guide' : ''}`}>
                  <canvas ref={canvasRef} className="w-full h-auto" style={{ aspectRatio: '3/1' }} />
                </div>
                <div className="flex gap-2 mt-4 flex-col sm:flex-row">
                  <button onClick={downloadBanner} className={`flex-1 py-3 rounded-xl font-bold text-white transition-all duration-300 flex items-center justify-center gap-2 ${animating ? 'bg-green-500 scale-95' : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:shadow-2xl'}`}>
                    <Download className="w-5 h-5" />
                    {animating ? 'Downloading...' : 'Download'}
                  </button>
                                      {isVIP && (
                      <>
                        <div>
                          <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Text Outline: {textOutline}px</label>
                          <input type="range" min="0" max="10" value={textOutline} onChange={(e) => setTextOutline(Number(e.target.value))} className="w-full" />
                        </div>

                        {textOutline > 0 && (
                          <div>
                            <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Outline Color</label>
                            <input type="color" value={textOutlineColor} onChange={(e) => setTextOutlineColor(e.target.value)} className="w-full h-6 rounded cursor-pointer" />
                          </div>
                        )}

                        <div>
                          <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Icon Position</label>
                          <select value={iconPosition} onChange={(e) => setIconPosition(e.target.value)} className={`w-full px-2 py-1 rounded text-xs ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-900'} border`}>
                            <option value="none">None</option>
                            <option value="left">Left</option>
                            <option value="center">Center</option>
                            <option value="right">Right</option>
                          </select>
                        </div>

                        {iconPosition !== 'none' && (
                          <div>
                            <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Icon Size: {iconSize}px</label>
                            <input type="range" min="20" max="80" value={iconSize} onChange={(e) => setIconSize(Number(e.target.value))} className="w-full" />
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Glow Effect</label>
                          <button onClick={() => setGlowEffect(!glowEffect)} className={`px-3 py-1 rounded text-xs ${glowEffect ? 'bg-purple-600 text-white' : isDark ? 'bg-slate-700 text-slate-300' : 'bg-slate-300 text-slate-700'}`}>
                            {glowEffect ? 'On' : 'Off'}
                          </button>
                        </div>
                      </>
                    )}
                    <button onClick={saveBanner} className="flex-1 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-purple-500 hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2">
                      <Save className="w-5 h-5" /> Save
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className={`rounded-2xl border-2 p-4 max-h-[800px] overflow-y-auto ${isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'} shadow-xl space-y-3`}>
              <div className="flex items-center justify-between mb-2">
                <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Controls</h3>
                {isVIP && (
                  <button onClick={() => setShowAdvanced(!showAdvanced)} className={`text-xs px-2 py-1 rounded flex items-center gap-1 ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-900'}`}>
                    {showAdvanced ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />} {showAdvanced ? 'Hide' : 'Show'} Advanced
                  </button>
                )}
              </div>

              <div>
                <label className={`flex items-center gap-2 text-xs font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  <Type className="w-3 h-3" /> Main Text
                </label>
                <input type="text" value={bannerText} onChange={(e) => setBannerText(e.target.value.slice(0, 40))} className={`w-full px-2 py-2 rounded text-sm ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-100 border-slate-300 text-slate-900'} border`} maxLength="40" />
              </div>

              <div>
                <label className={`flex items-center gap-2 text-xs font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  <Zap className="w-3 h-3" /> Subtitle
                </label>
                <input type="text" value={subtitle} onChange={(e) => setSubtitle(e.target.value.slice(0, 50))} className={`w-full px-2 py-2 rounded text-sm ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-100 border-slate-300 text-slate-900'} border`} maxLength="50" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Font: {fontSize}px</label>
                  <input type="range" min="24" max="80" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full" />
                </div>
                <div>
                  <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Sub: {subtitleSize}px</label>
                  <input type="range" min="12" max="48" value={subtitleSize} onChange={(e) => setSubtitleSize(Number(e.target.value))} className="w-full" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>BG</label>
                  <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="w-full h-8 rounded cursor-pointer" />
                </div>
                <div>
                  <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Accent</label>
                  <input type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} className="w-full h-8 rounded cursor-pointer" />
                </div>
                <div>
                  <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Text</label>
                  <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-full h-8 rounded cursor-pointer" />
                </div>
              </div>

              <div>
                <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Gradient</label>
                <select value={gradient} onChange={(e) => setGradient(e.target.value)} className={`w-full px-2 py-1 rounded text-xs ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-900'} border`}>
                  <option value="linear">Linear</option>
                  <option value="radial">Radial</option>
                  <option value="solid">Solid</option>
                </select>
              </div>

              {isVIP && (
                <div className="border-t-2 border-slate-700 pt-3">
                  <h3 className={`text-xs font-bold mb-2 ${isDark ? 'text-purple-300' : 'text-purple-600'}`}>✨ VIP Features</h3>
                  
                  <div className="space-y-2">
                    <div>
                      <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Font</label>
                      <select value={customFont} onChange={(e) => setCustomFont(e.target.value)} className={`w-full px-2 py-1 rounded text-xs ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-900'} border`}>
                        <option value="Arial">Arial</option>
                        <option value="Georgia">Georgia</option>
                        <option value="Courier">Courier</option>
                        <option value="Verdana">Verdana</option>
                        <option value="Times New Roman">Times New Roman</option>
                      </select>
                    </div>

                    <div>
                      <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Shadow: {textShadow}px</label>
                      <input type="range" min="0" max="50" value={textShadow} onChange={(e) => setTextShadow(Number(e.target.value))} className="w-full" />
                    </div>

                    <div>
                      <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Pattern</label>
                      <select value={pattern} onChange={(e) => setPattern(e.target.value)} className={`w-full px-2 py-1 rounded text-xs ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-900'} border`}>
                        <option value="none">None</option>
                        <option value="dots">Dots</option>
                        <option value="lines">Lines</option>
                        <option value="grid">Grid</option>
                      </select>
                    </div>

                    <div>
                      <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Text Align</label>
                      <select value={textAlign} onChange={(e) => setTextAlign(e.target.value)} className={`w-full px-2 py-1 rounded text-xs ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-900'} border`}>
                        <option value="left">Left</option>
                        <option value="center">Center</option>
                        <option value="right">Right</option>
                      </select>
                    </div>

                    {showAdvanced && (
                      <>
                        <div>
                          <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Opacity: {opacity.toFixed(2)}</label>
                          <input type="range" min="0" max="1" step="0.01" value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="w-full" />
                        </div>

                        <div>
                          <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Rotation: {rotation}°</label>
                          <input type="range" min="-45" max="45" value={rotation} onChange={(e) => setRotation(Number(e.target.value))} className="w-full" />
                        </div>

                        <div>
                          <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Filter: {filterType}</label>
                          <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className={`w-full px-2 py-1 rounded text-xs ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-900'} border`}>
                            <option value="none">None</option>
                            <option value="brightness">Brightness</option>
                            <option value="contrast">Contrast</option>
                            <option value="saturate">Saturate</option>
                            <option value="invert">Invert</option>
                            <option value="sepia">Sepia</option>
                          </select>
                        </div>

                        {filterType !== 'none' && (
                          <div>
                            <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Intensity: {filterIntensity}%</label>
                            <input type="range" min="0" max="100" value={filterIntensity} onChange={(e) => setFilterIntensity(Number(e.target.value))} className="w-full" />
                          </div>
                        )}

                        <div>
                          <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Border</label>
                          <select value={borderStyle} onChange={(e) => setBorderStyle(e.target.value)} className={`w-full px-2 py-1 rounded text-xs ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-900'} border`}>
                            <option value="none">None</option>
                            <option value="solid">Solid</option>
                            <option value="dashed">Dashed</option>
                          </select>
                        </div>

                        {borderStyle !== 'none' && (
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Width: {borderWidth}px</label>
                              <input type="range" min="0" max="20" value={borderWidth} onChange={(e) => setBorderWidth(Number(e.target.value))} className="w-full" />
                            </div>
                            <div>
                              <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Color</label>
                              <input type="color" value={borderColor} onChange={(e) => setBorderColor(e.target.value)} className="w-full h-6 rounded cursor-pointer" />
                            </div>
                          </div>
                        )}
                      </>
                    )}

                    {isEVIP && (
                      <>
                        <div>
                          <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Blur: {blurEffect}px</label>
                          <input type="range" min="0" max="10" value={blurEffect} onChange={(e) => setBlurEffect(Number(e.target.value))} className="w-full" />
                        </div>

                        <div>
                          <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Overlay</label>
                          <select value={overlay} onChange={(e) => setOverlay(e.target.value)} className={`w-full px-2 py-1 rounded text-xs ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-900'} border`}>
                            <option value="none">None</option>
                            <option value="solid">Solid</option>
                            <option value="gradient">Gradient</option>
                            <option value="noise">Noise</option>
                          </select>
                        </div>

                        {overlay !== 'none' && (
                          <div>
                            <label className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Overlay Opacity: {overlayOpacity.toFixed(2)}</label>
                            <input type="range" min="0" max="1" step="0.01" value={overlayOpacity} onChange={(e) => setOverlayOpacity(Number(e.target.value))} className="w-full" />
                          </div>
                        )}

                        <button onClick={() => setShowStaffProfile(!showStaffProfile)} className={`w-full py-2 rounded text-xs font-bold transition-all ${showStaffProfile ? 'bg-purple-600 text-white' : isDark ? 'bg-slate-800 text-purple-300' : 'bg-slate-200 text-purple-600'}`}>
                          <User className="w-3 h-3 inline mr-1" /> {showStaffProfile ? 'Hide' : 'Show'} Staff
                        </button>

                        {showStaffProfile && (
                          <div className="space-y-1 bg-slate-800 p-2 rounded">
                            <input type="text" placeholder="Name" value={staffName} onChange={(e) => setStaffName(e.target.value)} className={`w-full px-2 py-1 rounded text-xs ${isDark ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-900'}`} />
                            <input type="text" placeholder="Role" value={staffRole} onChange={(e) => setStaffRole(e.target.value)} className={`w-full px-2 py-1 rounded text-xs ${isDark ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-900'}`} />
                            <input type="email" placeholder="Email" value={staffEmail} onChange={(e) => setStaffEmail(e.target.value)} className={`w-full px-2 py-1 rounded text-xs ${isDark ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-900'}`} />
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className={`rounded-2xl border-2 p-4 ${isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'} shadow-xl mb-6`}>
            <div className="flex items-center justify-between mb-3">
              <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Templates</h2>
              <button onClick={() => setShowPresets(!showPresets)} className={`text-xs px-2 py-1 rounded ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-900'}`}>
                {showPresets ? 'Hide' : 'Show'}
              </button>
            </div>
            {showPresets && (
              <div className="grid grid-cols-3 md:grid-cols-7 gap-2">
                {['default', 'neon', 'premium', 'sunset', 'elegant', 'midnight', 'vibrant'].map((tpl) => (
                  <button key={tpl} onClick={() => applyTemplate(tpl)} className={`py-2 px-1 rounded text-xs font-bold capitalize transition-all ${currentTemplate === tpl ? 'bg-blue-600 text-white shadow-lg' : isDark ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}>
                    {tpl}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={`rounded-2xl border-2 p-4 ${isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'} shadow-xl`}>
            <h2 className={`text-lg font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>Color Presets</h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
              {presets.map((preset) => (
                <button key={preset.name} onClick={() => { setBgColor(preset.bg); setTextColor(preset.text); setAccentColor(preset.accent); }} className={`p-2 rounded-lg border-2 transition-all hover:scale-105 ${isDark ? 'border-slate-700 hover:border-blue-500' : 'border-slate-300 hover:border-blue-500'}`}>
                  <div className="flex items-center gap-1 mb-1">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: preset.bg }} />
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: preset.accent }} />
                  </div>
                  <p className={`font-bold text-xs ${isDark ? 'text-white' : 'text-slate-900'}`}>{preset.name}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}