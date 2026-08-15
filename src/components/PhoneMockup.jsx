import React, { forwardRef } from 'react';
import { Wifi, Signal, Battery } from 'lucide-react';

const PhoneMockup = forwardRef(({ 
  wallpaper, 
  time = '13:14', 
  date = '5月20日 星期三', 
  textColor = '#C26747',
  timeFontSize = 80,
  dateFontSize = 16,
  timeFontWeight = '600',
  bgBlur = 55,
  bgBrightness = 100,
  bgOverlayOpacity = 0.1,
  bgOverlayColor = '#ffffff',
  phoneCornerRadius = 38,
  showIsland = true,
  showStatusBar = true,
  showBottomButtons = true,
  phoneWidthPercent = 56,
  shadowBlur = 60,
  shadowOffsetY = 35,
  shadowOpacity = 0.32,
  wallpaperScale = 1.1,
  wallpaperOffsetY = 0,
}, ref) => {

  return (
    <div 
      ref={ref}
      className="mockup-stage animate-fade-in"
    >
      {/* 1. Background Layer: Blurred and Tinted */}
      <div className="mockup-bg-layer">
        {wallpaper ? (
          <img 
            src={wallpaper} 
            alt="Blurred Background"
            className="mockup-bg-img"
            style={{
              filter: `blur(${bgBlur}px) brightness(${bgBrightness}%)`,
            }}
          />
        ) : (
          <div className="mockup-bg-img" style={{ backgroundColor: '#090b16' }} />
        )}
        
        {/* Soft Background Tint Overlay */}
        <div 
          className="mockup-bg-overlay"
          style={{
            backgroundColor: bgOverlayColor,
            opacity: bgOverlayOpacity,
          }}
        />
      </div>

      {/* 2. iPhone Mockup Container (Pure Borderless Card with Adjustable Soft Shadow) */}
      <div 
        className="mockup-card"
        style={{
          width: `${phoneWidthPercent}%`,
          borderRadius: `${phoneCornerRadius}px`,
          boxShadow: `
            0 ${shadowOffsetY}px ${shadowBlur}px rgba(0, 0, 0, ${shadowOpacity}),
            0 ${shadowOffsetY * 1.5}px ${shadowBlur * 1.5}px rgba(0, 0, 0, ${shadowOpacity - 0.05}),
            0 0 40px rgba(0, 0, 0, 0.15)
          `,
        }}
      >
        {/* Card Inside Wallpaper */}
        <div className="mockup-inner-wp">
          {wallpaper ? (
            <img 
              src={wallpaper} 
              alt="Phone Wallpaper"
              className="mockup-wp-img"
              style={{
                transform: `scale(${wallpaperScale}) translateY(${wallpaperOffsetY}px)`,
                transformOrigin: 'center center',
                transition: 'transform 0.1s ease-out',
              }}
            />
          ) : (
            <div className="mockup-wp-img" style={{ backgroundColor: '#11131e' }} />
          )}
        </div>

        {/* Top UI Bar: Island & Status Icons (Real Proportions) */}
        <div className="mockup-top-ui" style={{ paddingTop: '10px', paddingLeft: '14px', paddingRight: '22px' }}>
          <div className="status-bar" style={{ height: '20px' }}>
            {/* Left blank carrier space */}
            <div style={{ width: '40px' }}></div>

            {/* Dynamic Island Pill (Real Proportion: ~28% width, delicate compact pill) */}
            {showIsland && (
              <div 
                className="dynamic-island"
                style={{
                  width: '68px',
                  height: '18px',
                  borderRadius: '999px',
                  top: '0px',
                  padding: '0 7px'
                }}
              >
                {/* Camera reflection details */}
                <div className="island-camera" style={{ width: '7px', height: '7px' }}>
                  <div className="island-lens-reflection" style={{ width: '2px', height: '2px' }}></div>
                </div>
                {/* Sensor dot */}
                <div className="island-sensor" style={{ width: '5px', height: '5px' }}></div>
              </div>
            )}

            {/* Status Icons */}
            {showStatusBar && (
              <div className="status-icons" style={{ gap: '4px', marginLeft: 'auto' }}>
                <Signal style={{ width: '11px', height: '11px', strokeWidth: 2.6 }} />
                <Wifi style={{ width: '11px', height: '11px', strokeWidth: 2.6 }} />
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Battery style={{ width: '13px', height: '13px', strokeWidth: 2.2, fill: '#fff' }} />
                </div>
              </div>
            )}
          </div>

          {/* Date & Time Text Box */}
          <div className="date-time-block" style={{ marginTop: '18px' }}>
            {/* Lockscreen Date */}
            <div 
              className="lockscreen-date"
              style={{
                color: textColor,
                fontSize: `${dateFontSize}px`,
              }}
            >
              {date}
            </div>

            {/* Lockscreen Big Time */}
            <div 
              className="lockscreen-time"
              style={{
                color: textColor,
                fontSize: `${timeFontSize}px`,
                fontWeight: timeFontWeight,
                marginTop: '5px'
              }}
            >
              {time}
            </div>
          </div>
        </div>

        {/* Bottom Actions: Apple SF Symbols Official-Grade Flashlight & Camera */}
        <div className="mockup-bottom-ui" style={{ paddingBottom: '8px', paddingLeft: '24px', paddingRight: '24px' }}>
          {showBottomButtons && (
            <div className="bottom-buttons" style={{ marginBottom: '8px' }}>
              {/* Official-Grade iOS Flashlight Button */}
              <div 
                className="shortcut-btn"
                style={{
                  width: '38px',
                  height: '38px',
                  backgroundColor: 'rgba(0, 0, 0, 0.16)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                }}
              >
                <svg viewBox="0 0 24 24" width="17" height="17" fill="white" style={{ opacity: 0.95 }}>
                  <path d="M7 2.2C7 1.8 7.3 1.5 7.7 1.5H16.3C16.7 1.5 17 1.8 17 2.2V3.2C17 3.6 16.7 3.9 16.3 3.9H7.7C7.3 3.9 7 3.6 7 3.2V2.2Z" />
                  <path fillRule="evenodd" clipRule="evenodd" d="M7.2 4.8H16.8L15.3 9.4C15.1 9.9 15.2 10.4 15.2 10.8V19.2C15.2 20.75 13.95 22 12.4 22H11.6C10.05 22 8.8 20.75 8.8 19.2V10.8C8.8 10.4 8.9 9.9 8.7 9.4L7.2 4.8ZM12 11.2C11.35 11.2 10.8 11.75 10.8 12.4V14.8C10.8 15.45 11.35 16 12 16C12.65 16 13.2 15.45 13.2 14.8V12.4C13.2 11.75 12.65 11.2 12 11.2Z" />
                </svg>
              </div>

              {/* Official-Grade iOS Camera Button */}
              <div 
                className="shortcut-btn"
                style={{
                  width: '38px',
                  height: '38px',
                  backgroundColor: 'rgba(0, 0, 0, 0.16)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                }}
              >
                <svg viewBox="0 0 24 24" width="17" height="17" fill="white" style={{ opacity: 0.95 }}>
                  <path d="M9 4.5L7.5 6.5H4C2.62 6.5 1.5 7.62 1.5 9V17C1.5 18.38 2.62 19.5 4 19.5H20C21.38 19.5 22.5 18.38 22.5 17V9C22.5 7.62 21.38 6.5 20 6.5H16.5L15 4.5H9ZM12 17.5C9.51 17.5 7.5 15.49 7.5 13C7.5 10.51 9.51 8.5 12 8.5C14.49 8.5 16.5 10.51 16.5 13C16.5 15.49 14.49 17.5 12 17.5ZM12 15.5C13.38 15.5 14.5 14.38 14.5 13C14.5 11.62 13.38 10.5 12 10.5C10.62 10.5 9.5 11.62 9.5 13C9.5 14.38 10.62 15.5 12 15.5ZM18.5 10C17.95 10 17.5 9.55 17.5 9C17.5 8.45 17.95 8 18.5 8C19.05 8 19.5 8.45 19.5 9C19.5 9.55 19.05 10 18.5 10Z" />
                </svg>
              </div>
            </div>
          )}

          {/* Home indicator bar */}
          <div className="home-indicator" style={{ width: '96px', height: '3.5px' }} />
        </div>
      </div>
    </div>
  );
});

export default PhoneMockup;
