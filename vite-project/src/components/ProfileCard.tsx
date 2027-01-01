import React from 'react';

interface ProfileCardProps {
  bannerUrl: string;
  profileImgUrl: string;
  name: string;
  jobPosition: string;
  location: string;
  companyName: string;
  companyLogoUrl?: string;
}

export function ProfileCard({
  bannerUrl,
  profileImgUrl,
  name,
  jobPosition,
  location,
  companyName,
  companyLogoUrl,
}: ProfileCardProps) {
  return (
    <div
      style={{
        width: '225px', // Standard LinkedIn desktop left sidebar width
        backgroundColor: '#1b1f23',
        borderRadius: '8px',
        border: '1px solid #38434f',
        overflow: 'hidden',
        fontFamily: '-apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        color: '#ffffff',
      }}
    >
      {/* Banner & Overlapping Avatar Container */}
      <div style={{ position: 'relative', height: '58px' }}>
        <img
          src={bannerUrl}
          alt="Profile Banner"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
        <img
          src={profileImgUrl}
          alt={name}
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            border: '2px solid #1b1f23',
            objectFit: 'cover',
            position: 'absolute',
            bottom: '-36px',
            left: '16px', // Left-aligned just like the screenshot
            backgroundColor: '#2c333a',
          }}
        />
      </div>

      {/* User Info Section */}
      <div style={{ padding: '44px 16px 16px 16px', textAlign: 'left' }}>
        <h2
          style={{
            margin: '0 0 4px 0',
            fontSize: '18px',
            fontWeight: 600,
            lineHeight: 1.25,
            color: 'rgba(255, 255, 255, 0.9)',
          }}
        >
          {name}
        </h2>

        <p
          style={{
            margin: '0 0 4px 0',
            fontSize: '12px',
            lineHeight: 1.4,
            color: 'rgba(255, 255, 255, 0.9)',
          }}
        >
          {jobPosition}
        </p>

        <p
          style={{
            margin: '0 0 12px 0',
            fontSize: '12px',
            color: 'rgba(255, 255, 255, 0.6)',
          }}
        >
          {location}
        </p>

        {/* Company Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          {companyLogoUrl && (
            <img
              src={companyLogoUrl}
              alt={companyName}
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '4px',
                objectFit: 'cover',
                backgroundColor: '#ffffff',
              }}
            />
          )}
          <span
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.9)',
              lineHeight: 1.3,
            }}
          >
            {companyName}
          </span>
        </div>
      </div>
    </div>
  );
}
