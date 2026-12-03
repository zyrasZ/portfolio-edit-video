import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import {
  YoutubeLogo,
  FacebookLogo,
  TiktokLogo,
  ArrowUpRight,
  Broadcast,
  CheckCircle,
  Sparkle,
} from '@phosphor-icons/react';

/**
 * Danh sách các kênh đã và đang quản lý / đồng hành.
 * Bạn có thể dễ dàng thêm mới hoặc chỉnh sửa thông tin kênh tại mảng này.
 * - status: 'current' (Đang quản lý) | 'past' (Đã quản lý / Đã đồng hành)
 * - platform: 'Facebook' | 'YouTube' | 'TikTok'
 */
const managedChannels = [
  {
    id: 'source-vietnam-fb',
    name: 'Source Việt Nam',
    handle: 'Fanpage Chính thức',
    platform: 'Facebook',
    status: 'current',
    period: 'Đang quản lý',
    role: 'Quản lý Fanpage & Video Content',
    niche: 'Media & Nội dung số',
    desc: 'Trực tiếp quản lý vận hành fanpage Source Việt Nam, xây dựng tuyến nội dung, biên tập video ngắn và tối ưu tương tác cộng đồng trên Facebook.',
    highlights: ['Quản lý Fanpage', 'Facebook Reels', 'Content Strategy'],
    channelUrl: 'https://www.facebook.com/profile.php?id=61558711994198',
    accent: true,
  },
  {
    id: 'source-vietnam-tiktok',
    name: 'Source Việt Nam',
    handle: '@source.vit.nam',
    platform: 'TikTok',
    status: 'current',
    period: 'Đang quản lý',
    role: 'Quản lý Kênh & Video Editor',
    niche: 'Media & Nội dung số',
    desc: 'Vận hành kênh TikTok Source Việt Nam, lên ý tưởng, dựng video ngắn chuẩn nhịp xu hướng và tối ưu tỷ lệ giữ chân người xem trên nền tảng TikTok.',
    highlights: ['TikTok Video', 'Quản lý Kênh', 'Retention & Hook'],
    channelUrl: 'https://www.tiktok.com/@source.vit.nam',
    accent: true,
  },
  {
    id: 'foodsource-fb',
    name: 'FoodSource VN',
    handle: '@Foodsource.vn',
    platform: 'Facebook',
    status: 'past',
    period: 'Đã đồng hành',
    role: 'Video Editor (Reels)',
    niche: 'Ẩm thực & Đời sống',
    desc: 'Sản xuất chuỗi Facebook Reels khám phá văn hóa ẩm thực Việt Nam với nhịp cắt linh hoạt, giữ chân người xem trong 3 giây đầu và màu sắc kích thích vị giác.',
    highlights: ['Facebook Reels', 'Hook 3 giây đầu', 'Food Visuals'],
    channelUrl: 'https://www.facebook.com/Foodsource.vn',
    accent: false,
  },
  {
    id: 'foodsource-yt',
    name: 'FoodSource VN',
    handle: '@Foodsource-vn',
    platform: 'YouTube',
    status: 'past',
    period: 'Đã đồng hành',
    role: 'Short-form Video Editor',
    niche: 'Ẩm thực Đường phố',
    desc: 'Dựng series YouTube Shorts ghi lại nét đẹp ẩm thực địa phương, kết hợp sound design sống động (tiếng xèo xèo, cắt thái) và góc nhìn điện ảnh.',
    highlights: ['YouTube Shorts', 'Sound Design', 'Retention Optimization'],
    channelUrl: 'https://www.youtube.com/@Foodsource-vn/shorts',
    accent: false,
  },
  {
    id: 'metrogo-yt',
    name: 'Metro Go Official',
    handle: '@MetroGoOfficial',
    platform: 'YouTube',
    status: 'past',
    period: 'Đã đồng hành',
    role: 'Editorial Video Editor',
    niche: 'Thương hiệu & Đời sống',
    desc: 'Thực hiện video ngắn cho thương hiệu Metro Go theo phong cách editorial hiện đại, nhịp dựng dứt khoát và đồng bộ cảm xúc theo beat nhạc.',
    highlights: ['YouTube Shorts', 'Editorial Pacing', 'Beat-syncing'],
    channelUrl: 'https://www.youtube.com/@MetroGoOfficial',
    accent: false,
  },
];

const platformConfig = {
  Facebook: {
    icon: <FacebookLogo size={20} weight="fill" />,
    color: '#1877F2',
    softBg: 'rgba(24, 119, 242, 0.1)',
    border: 'rgba(24, 119, 242, 0.22)',
  },
  YouTube: {
    icon: <YoutubeLogo size={20} weight="fill" />,
    color: '#FF0000',
    softBg: 'rgba(255, 0, 0, 0.08)',
    border: 'rgba(255, 0, 0, 0.2)',
  },
  TikTok: {
    icon: <TiktokLogo size={20} weight="fill" />,
    color: '#0c0a09',
    softBg: 'rgba(12, 10, 9, 0.08)',
    border: 'rgba(12, 10, 9, 0.2)',
  },
};

const filterTabs = [
  { key: 'all', label: 'Tất cả' },
  { key: 'current', label: 'Đang quản lý' },
  { key: 'past', label: 'Đã quản lý' },
];

export default function ManagedChannels() {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredChannels = managedChannels.filter((channel) => {
    if (activeFilter === 'all') return true;
    return channel.status === activeFilter;
  });

  const counts = {
    all: managedChannels.length,
    current: managedChannels.filter((c) => c.status === 'current').length,
    past: managedChannels.filter((c) => c.status === 'past').length,
  };

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.fromTo(
            sectionRef.current.querySelectorAll('.channels-header-anim'),
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }
          );
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="channels"
      ref={sectionRef}
      style={{
        backgroundColor: 'var(--color-paper)',
        paddingTop: '96px',
        paddingBottom: '96px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '40px',
          }}
        >
          <span
            className="font-swiss channels-header-anim"
            style={{
              fontSize: '11px',
              fontWeight: '700',
              color: 'var(--color-forest-ink)',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              backgroundColor: 'var(--color-spring-wash)',
              padding: '5px 14px',
              borderRadius: 'var(--radius-pills)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              marginBottom: '16px',
            }}
          >
            <Broadcast size={14} weight="bold" />
            Channel Management
          </span>

          <h2
            className="font-editorial channels-header-anim"
            style={{
              fontSize: 'clamp(30px, 4vw, 44px)',
              lineHeight: '1.08',
              letterSpacing: 'var(--tracking-heading)',
              color: 'var(--color-carbon)',
              margin: '0 0 12px',
            }}
          >
            Các kênh <span style={{ fontStyle: 'italic' }}>đã &amp; đang</span> quản lý
          </h2>

          <p
            className="font-swiss channels-header-anim"
            style={{
              color: 'var(--color-smoke)',
              fontSize: '16px',
              lineHeight: '1.55',
              maxWidth: '580px',
              margin: 0,
            }}
          >
            Tổng hợp các kênh thương hiệu và fanpage mình trực tiếp vận hành, xây dựng nội dung và sản xuất video đa nền tảng.
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '40px',
          }}
        >
          <div className="channels-tabs-track" role="tablist" aria-label="Lọc theo trạng thái kênh">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`font-swiss channels-tab-btn ${isActive ? 'is-active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="channels-active-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 35 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 'var(--radius-pills)',
                        backgroundColor: 'var(--color-carbon)',
                        boxShadow: '0 4px 14px rgba(12, 10, 9, 0.16)',
                        zIndex: 0,
                      }}
                    />
                  )}
                  <span className="channels-tab-content">
                    <span>{tab.label}</span>
                    <span
                      className="channels-tab-count"
                      style={{
                        backgroundColor: isActive
                          ? 'var(--color-lime-spark)'
                          : 'rgba(12, 10, 9, 0.08)',
                        color: isActive ? 'var(--color-forest-ink)' : 'var(--color-charcoal)',
                      }}
                    >
                      {counts[tab.key]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Channels Grid */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeFilter}
            className="channels-grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {filteredChannels.map((channel, index) => {
              const plat = platformConfig[channel.platform] || platformConfig.Facebook;
              const isCurrent = channel.status === 'current';

              return (
                <motion.article
                  key={channel.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.32,
                    delay: index * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -5,
                    transition: { duration: 0.2, ease: 'easeOut' },
                  }}
                  className={`channel-card ${isCurrent ? 'channel-card-current' : ''}`}
                  style={{
                    backgroundColor: isCurrent ? 'var(--color-onyx)' : 'var(--surface-mist)',
                    color: isCurrent ? '#ffffff' : 'var(--color-carbon)',
                    borderRadius: '20px',
                    padding: '28px',
                    border: isCurrent
                      ? '1.5px solid var(--color-lime-spark)'
                      : '1px solid var(--color-fog)',
                    boxShadow: isCurrent
                      ? '0 14px 36px rgba(12, 10, 9, 0.14)'
                      : 'var(--shadow-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '18px',
                    transition: 'box-shadow 0.25s ease, border-color 0.25s ease',
                  }}
                >
                  {/* Top Row: Platform + Status */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '12px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '12px',
                          backgroundColor: isCurrent ? 'rgba(255,255,255,0.08)' : plat.softBg,
                          border: isCurrent
                            ? '1px solid rgba(255,255,255,0.14)'
                            : `1px solid ${plat.border}`,
                          color: isCurrent ? '#ffffff' : plat.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {plat.icon}
                      </div>

                      <div>
                        <h3
                          className="font-swiss"
                          style={{
                            fontSize: '18px',
                            fontWeight: 'var(--font-weight-semibold)',
                            color: isCurrent ? '#ffffff' : 'var(--color-carbon)',
                            margin: 0,
                            lineHeight: 1.25,
                          }}
                        >
                          {channel.name}
                        </h3>
                        <span
                          className="font-swiss"
                          style={{
                            fontSize: '12px',
                            color: isCurrent ? 'rgba(255,255,255,0.58)' : 'var(--color-smoke)',
                            display: 'inline-block',
                            marginTop: '2px',
                          }}
                        >
                          {channel.platform} • {channel.handle}
                        </span>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <span
                      className="font-swiss"
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        padding: '5px 11px',
                        borderRadius: 'var(--radius-pills)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        backgroundColor: isCurrent
                          ? 'var(--color-lime-spark)'
                          : 'var(--color-paper)',
                        color: isCurrent ? 'var(--color-forest-ink)' : 'var(--color-charcoal)',
                        border: isCurrent ? 'none' : '1px solid var(--color-fog)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {isCurrent ? (
                        <>
                          <span className="channel-live-dot" />
                          Đang quản lý
                        </>
                      ) : (
                        <>
                          <CheckCircle size={13} weight="fill" />
                          Đã quản lý
                        </>
                      )}
                    </span>
                  </div>

                  {/* Role & Niche Meta */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '8px',
                      alignItems: 'center',
                      fontSize: '12px',
                    }}
                  >
                    <span
                      className="font-swiss"
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        backgroundColor: isCurrent
                          ? 'rgba(150, 255, 26, 0.14)'
                          : 'var(--color-paper)',
                        color: isCurrent ? 'var(--color-lime-spark)' : 'var(--color-carbon)',
                        fontWeight: 'var(--font-weight-semibold)',
                        border: isCurrent
                          ? '1px solid rgba(150, 255, 26, 0.25)'
                          : '1px solid var(--color-fog)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                      }}
                    >
                      <Sparkle size={12} weight="fill" />
                      {channel.role}
                    </span>

                    <span
                      className="font-swiss"
                      style={{
                        color: isCurrent ? 'rgba(255,255,255,0.62)' : 'var(--color-smoke)',
                        fontWeight: 'var(--font-weight-medium)',
                      }}
                    >
                      Lĩnh vực: {channel.niche}
                    </span>
                  </div>

                  {/* Description */}
                  <p
                    className="font-swiss"
                    style={{
                      fontSize: '14px',
                      lineHeight: '1.6',
                      color: isCurrent ? 'rgba(255,255,255,0.78)' : 'var(--color-charcoal)',
                      margin: 0,
                      flex: 1,
                    }}
                  >
                    {channel.desc}
                  </p>

                  {/* Highlight Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {channel.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="font-swiss"
                        style={{
                          fontSize: '11px',
                          fontWeight: 'var(--font-weight-medium)',
                          padding: '4px 10px',
                          borderRadius: 'var(--radius-pills)',
                          backgroundColor: isCurrent
                            ? 'rgba(255,255,255,0.07)'
                            : 'rgba(12, 10, 9, 0.05)',
                          color: isCurrent ? 'rgba(255,255,255,0.82)' : 'var(--color-slate)',
                        }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer Row */}
                  <div
                    style={{
                      paddingTop: '14px',
                      borderTop: isCurrent
                        ? '1px solid rgba(255,255,255,0.1)'
                        : '1px solid var(--color-fog)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <span
                      className="font-swiss"
                      style={{
                        fontSize: '12px',
                        color: isCurrent ? 'rgba(255,255,255,0.5)' : 'var(--color-smoke)',
                      }}
                    >
                      {channel.period}
                    </span>

                    {channel.channelUrl ? (
                      <a
                        href={channel.channelUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-swiss channel-visit-btn"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontSize: '12px',
                          fontWeight: 'var(--font-weight-semibold)',
                          padding: '7px 14px',
                          borderRadius: 'var(--radius-buttons)',
                          backgroundColor: isCurrent
                            ? 'var(--color-lime-spark)'
                            : 'var(--color-carbon)',
                          color: isCurrent ? 'var(--color-forest-ink)' : 'var(--color-paper)',
                          textDecoration: 'none',
                        }}
                      >
                        Xem kênh <ArrowUpRight size={14} weight="bold" />
                      </a>
                    ) : (
                      <a
                        href="#contact"
                        className="font-swiss channel-visit-btn"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontSize: '12px',
                          fontWeight: 'var(--font-weight-semibold)',
                          padding: '7px 14px',
                          borderRadius: 'var(--radius-buttons)',
                          backgroundColor: 'rgba(255,255,255,0.1)',
                          color: '#ffffff',
                          border: '1px solid rgba(255,255,255,0.16)',
                          textDecoration: 'none',
                        }}
                      >
                        Liên hệ xem case study <ArrowUpRight size={14} weight="bold" />
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .channels-tabs-track {
          display: inline-flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 4px;
          padding: 5px;
          border-radius: var(--radius-pills);
          background-color: var(--surface-mist);
          border: 1px solid var(--color-fog);
          box-shadow: inset 0 1px 2px rgba(12, 10, 9, 0.04);
        }
        .channels-tab-btn {
          position: relative;
          padding: 9px 18px;
          border-radius: var(--radius-pills);
          font-size: 13px;
          font-weight: var(--font-weight-semibold);
          color: var(--color-charcoal);
          background: transparent;
          border: none;
          cursor: pointer;
          transition: color 0.2s ease;
        }
        .channels-tab-btn:hover {
          color: var(--color-carbon);
        }
        .channels-tab-btn.is-active,
        .channels-tab-btn.is-active:hover {
          color: var(--color-paper);
        }
        .channels-tab-content {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .channels-tab-count {
          font-size: 11px;
          font-weight: 700;
          padding: 1px 7px;
          border-radius: var(--radius-pills);
          transition: background-color 0.22s ease, color 0.22s ease;
        }
        .channels-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: stretch;
          gap: 24px;
          max-width: 1080px;
          margin: 0 auto;
        }
        .channel-card {
          width: calc(50% - 12px);
          min-width: 0;
        }
        .channel-card:not(.channel-card-current):hover {
          box-shadow: 0 14px 30px rgba(12, 10, 9, 0.08) !important;
          border-color: rgba(12, 10, 9, 0.16) !important;
        }
        .channel-card-current:hover {
          box-shadow: 0 20px 44px rgba(150, 255, 26, 0.18), 0 8px 24px rgba(0, 0, 0, 0.24) !important;
        }
        .channel-visit-btn:hover {
          opacity: 0.9;
          transform: translateY(-1px);
        }
        .channel-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: var(--color-forest-ink);
          display: inline-block;
          box-shadow: 0 0 0 0 rgba(8, 51, 0, 0.45);
          animation: channelLivePulse 2s infinite;
        }
        @keyframes channelLivePulse {
          0% {
            box-shadow: 0 0 0 0 rgba(8, 51, 0, 0.45);
          }
          70% {
            box-shadow: 0 0 0 6px rgba(8, 51, 0, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(8, 51, 0, 0);
          }
        }
        @media (max-width: 768px) {
          .channel-card {
            width: 100%;
          }
        }
        @media (max-width: 480px) {
          .channels-tabs-track {
            border-radius: 20px;
          }
          .channels-tab-btn {
            padding: 8px 13px;
            font-size: 12px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .channel-live-dot {
            animation: none;
          }
        }
      `}} />
    </section>
  );
}
