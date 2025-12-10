# Audio Setup Guide

## Quick Start

You can use **ANY audio files** you find! Just update the config file to point to them.

## Two Ways to Add Audio

### Option 1: Use the Config File (Recommended)

1. **Download any audio files** you like from:
   - [Freesound.org](https://freesound.org)
   - [Zapsplat](https://www.zapsplat.com)
   - [BBC Sound Effects](https://sound-effects.bbcrewind.co.uk)

2. **Place them in the directories**:
   ```
   public/assets/audio/
   ├── ambient/
   │   ├── urban/      (your files here)
   │   ├── forest/     (your files here)
   │   ├── ocean/      (your files here)
   │   ├── indoor/     (your files here)
   │   └── weather/    (your files here)
   └── mood-enhancers/
       ├── tense/      (your files here)
       └── mysterious/ (your files here)
   ```

3. **Update `audio-config.json`** with your actual filenames:
   ```json
   {
     "settings": {
       "urban": [
         {
           "file": "whatever-you-named-it.mp3",
           "volume": 0.6,
           "tags": ["city", "traffic"]
         }
       ]
     }
   }
   ```

### Option 2: Match the Exact Filenames

Place files with these exact names in the correct folders:

**Ambient Sounds:**
- `ambient/urban/city-traffic-distant.mp3`
- `ambient/forest/birds-chirping.mp3`
- `ambient/ocean/waves-crashing.mp3`
- `ambient/indoor/fireplace-crackling.mp3`

**Weather:**
- `ambient/weather/rain-gentle.mp3`
- `ambient/weather/storm.mp3`
- `ambient/weather/wind-howling.mp3`

**Mood Enhancers:**
- `mood-enhancers/tense/heartbeat-slow.mp3`
- `mood-enhancers/mysterious/whispers.mp3`
- `mood-enhancers/tense/ominous-drone.mp3`

## Config File Features

### Tags
Tags help you remember what each file is for. They don't affect functionality, just documentation:
```json
{
  "file": "city-ambience-01.mp3",
  "volume": 0.6,
  "tags": ["city", "traffic", "daytime", "busy"]
}
```

### Volume Control
Adjust the default volume (0.0 to 1.0) for each file:
```json
{
  "file": "thunder.mp3",
  "volume": 0.8,  // Louder
  "tags": ["thunder", "dramatic"]
}
```

### Multiple Options
You can add multiple audio files for the same mood/setting. The system will randomly pick one:
```json
"urban": [
  {
    "file": "city-traffic-01.mp3",
    "volume": 0.6,
    "tags": ["city", "daytime"]
  },
  {
    "file": "city-traffic-night.mp3",
    "volume": 0.5,
    "tags": ["city", "nighttime", "quiet"]
  }
]
```

## Audio File Requirements

- **Format**: MP3 (best web compatibility)
- **Length**: 30 seconds to 2 minutes
- **Loop**: Files should loop seamlessly
- **Sample Rate**: 44.1kHz or 48kHz
- **Bitrate**: 128-192 kbps (good balance)
- **Size**: Keep under 5MB per file

## Finding the Right Audio

### Search Terms to Use

**Urban:**
- "city ambience"
- "street traffic"
- "urban soundscape"
- "city background"

**Forest:**
- "forest ambience"
- "birds chirping"
- "wind through trees"
- "nature sounds"

**Ocean:**
- "ocean waves"
- "beach ambience"
- "seagulls"
- "water sounds"

**Weather:**
- "rain loop"
- "thunder distant"
- "storm ambience"
- "wind howling"

**Mood:**
- "heartbeat slow"
- "ominous drone"
- "whispers horror"
- "tension ambience"

## Testing Your Audio

1. Add your files to the folders
2. Update `audio-config.json` with the filenames
3. Start the app: `npm run dev`
4. Point camera at text
5. Check browser console for any audio errors
6. Adjust volumes in the config as needed

## Troubleshooting

**Audio not playing?**
- Check the filename in config matches the actual file
- Look for 404 errors in browser console
- Make sure files are in MP3 format
- Check file permissions

**Volume too loud/quiet?**
- Edit the `volume` value in `audio-config.json`
- Values range from 0.0 (silent) to 1.0 (max)

**Audio cutting/stuttering?**
- File might be too large (compress it)
- Check that it's looping seamlessly
- Try a lower bitrate (128 kbps)

## Example Config

Here's a complete example with actual files you might find:

```json
{
  "settings": {
    "urban": [
      {
        "file": "city-street-ambience.mp3",
        "volume": 0.6,
        "tags": ["city", "traffic", "ambient"]
      }
    ],
    "forest": [
      {
        "file": "woodland-birds-nature.mp3",
        "volume": 0.6,
        "tags": ["nature", "birds", "peaceful"]
      }
    ]
  },
  "weather": {
    "rainy": [
      {
        "file": "light-rain-loop.mp3",
        "volume": 0.5,
        "tags": ["rain", "gentle"]
      }
    ]
  },
  "mood": {
    "tense": [
      {
        "file": "heartbeat-ambient.mp3",
        "volume": 0.3,
        "tags": ["heartbeat", "tension"]
      }
    ]
  }
}
```

## Pro Tips

1. **Start with free CC0 (public domain) sounds** - no attribution needed
2. **Test volumes together** - multiple sounds will play at once
3. **Use seamless loops** - check that files loop smoothly
4. **Compress large files** - use Audacity or online tools
5. **Keep backups** - save your config file separately

## Still Need Help?

Check the main README.md or open an issue on the project repository!
