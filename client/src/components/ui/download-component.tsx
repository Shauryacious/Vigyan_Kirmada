'use client'
import React, { useState, useEffect } from 'react';
import { isWindows, isMacOs } from 'react-device-detect';

const DownloadComponent = () => {
  const [platform, setPlatform] = useState(null);

  useEffect(() => {
    if (isWindows) {
      setPlatform('windows');
    } else if (isMacOs) {
      setPlatform('mac');
    } else {
      setPlatform('unsupported');
    }
  }, []); // Runs only once after component mounts

  return (
    <div>
      {platform === 'windows' && (
        <div>
          <a
            href="https://drive.usercontent.google.com/download?id=1xe1dyDM7b1BhrZl5JP0jNab-MAQ7ezI0&export=download&authuser=0"
            target="_blank"
            style={{ color: 'black' }}
          >
            <i
              className="fa-brands fa-windows"
              style={{ paddingRight: '20px', color: 'black' }}
            ></i>
            Download for Windows
          </a>
        </div>
      )}
      {platform === 'mac' && (
        <div>
          <a
            href="https://drive.usercontent.google.com/download?id=1xe1dyDM7b1BhrZl5JP0jNab-MAQ7ezI0&export=download&authuser=0"
            target="_blank"
            style={{ color: 'black' }}
          >
            <i
              className="fa-brands fa-apple"
              style={{ paddingRight: '20px', color: 'black' }}
            ></i>
            Download for macOS
          </a>
        </div>
      )}
      {platform === 'unsupported' && (
        <div>Sorry, your operating system is not supported for download.</div>
      )}
    </div>
  );
};

export default DownloadComponent;
