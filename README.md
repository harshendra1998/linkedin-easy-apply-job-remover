# LinkedIn Easy Apply Remover

A Chrome extension that removes Easy Apply jobs from LinkedIn job search results, helping you focus on jobs that actually interest you.

## Features

- **One-Click Filter**: Instantly hide all Easy Apply jobs from LinkedIn job search
- **Real-Time Stats**: See how many jobs were hidden and how many are showing
- **Toggle On/Off**: Easily enable or disable the filter anytime via the extension popup
- **Auto-Refresh Support**: Automatically filters new jobs as you scroll or when the page updates

## Installation

### Chrome (Developer Mode)

Since this extension is not published on the Chrome Web Store, you'll need to install it manually:

1. **Download or clone** this repository to your computer
2. **Open Chrome** and go to `chrome://extensions/`
3. **Enable Developer mode** - Toggle the switch in the top-right corner
4. **Click "Load unpacked"** - A button that appears in the top-left
5. **Select the extension folder** - Choose the folder where you saved this project
6. **The extension is now installed!** You should see it appear in your extensions list

### Keeping the Extension

After installing, you may want to pin the extension to your browser toolbar for easy access:
- Click the puzzle piece icon in Chrome's toolbar
- Find "LinkedIn Easy Apply Remover" and click the pin icon

### Updates

To update the extension in the future:
1. Go to `chrome://extensions/`
2. Click the refresh icon on the extension card
3. Or remove and re-install following the steps above

### Usage

1. Navigate to [LinkedIn Jobs](https://www.linkedin.com/jobs/)
2. The extension automatically filters Easy Apply jobs
3. Click the extension icon in your browser toolbar to:
   - See how many jobs were hidden/shown
   - Toggle the filter on or off

## Why Remove Easy Apply Jobs?

Many companies post Easy Apply jobs on LinkedIn not to actually hire, but to:

- **Boost engagement**: Increase followers and page traction
- **Build candidate pipelines**: Collect resumes for future openings (or none at all)
- **Fake job growth**: Make their company appear to be hiring rapidly
- **Mass recruitment**: Filter through hundreds of applicants with minimal effort

These spammy Easy Apply listings clutter your job feed and waste your time applying to positions that will never get reviewed.

### What Gets Filtered

The extension currently filters jobs marked with:
- **"Easy Apply"** - The built-in LinkedIn quick-apply option
- **"Promoted" + "Easy Apply"** - Companies paying to boost spam job postings

## How It Works

The extension scans job cards on LinkedIn job search pages and hides those marked with "Easy Apply". It also filters promoted jobs that have Easy Apply (as these are often paid spam listings). The filter runs automatically when you load a job search page and continues to work as you scroll or as new jobs load.

## Permissions

- **activeTab**: Required to communicate with the active LinkedIn tab
- **host_permissions**: `*://*.linkedin.com/jobs/*` - Required to access LinkedIn job pages

## Privacy

This extension:
- Runs entirely locally in your browser
- Does not collect, store, or transmit any personal data
- Does not require any login or authentication

## Tech Stack

- JavaScript (Manifest V3)
- HTML/CSS for the popup interface

## License

MIT License
