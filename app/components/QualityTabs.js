import { useState } from 'react';

export default function QualityTabs({ downloadLinks }) {
  const [activeQuality, setActiveQuality] = useState(Object.keys(downloadLinks)[0]);

  const qualities = {
    '4K': '۴K اولترا اچ دی',
    '1080p': '۱۰۸۰p کیفیت فول اچ دی',
    '720p': '۷۲۰p کیفیت اچ دی',
    '480p': '۴۸۰p کیفیت استاندارد'
  };

  return (
    <div className="quality-tabs">
      <div className="quality-tabs-header">
        {Object.keys(downloadLinks).map(quality => (
          <button
            key={quality}
            className={`quality-tab ${activeQuality === quality ? 'active' : ''}`}
            onClick={() => setActiveQuality(quality)}
          >
            {quality}
            <span className="quality-label">{qualities[quality]}</span>
          </button>
        ))}
      </div>

      <div className="quality-tabs-content">
        {downloadLinks[activeQuality]?.map((link, index) => (
          <div key={index} className="download-link-item">
            <a 
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="download-btn"
            >
              <span className="link-label">{link.label}</span>
              {link.file_size && (
                <span className="file-size">({link.file_size})</span>
              )}
              {link.format && (
                <span className="file-format">- {link.format}</span>
              )}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}