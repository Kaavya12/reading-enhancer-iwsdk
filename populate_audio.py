"""
Comprehensive Audio Downloader for AR Reading Enhancement
Downloads audio from Freesound and populates audio-config.json
"""

import requests
import os
import json
from pathlib import Path

# -------------------------
# CONFIG
# -------------------------

FREESOUND_API_BASE = "https://freesound.org/apiv2"
ACCESS_TOKEN = "k4umZRZc8AgXkQt0xa5QHRnD3SipBn"

BASE_AUDIO_PATH = "public/assets/audio"

# Define all our audio needs with search tags
AUDIO_QUERIES = {
    "settings": {
        "urban": [
            {"tags": ["city", "traffic", "ambient"], "count": 2},
            {"tags": ["urban", "street", "background"], "count": 1},
        ],
        "forest": [
            {"tags": ["birds", "chirping", "nature"], "count": 2},
            {"tags": ["wind", "trees", "forest"], "count": 2},
        ],
        "ocean": [
            {"tags": ["ocean", "waves", "beach"], "count": 2},
            {"tags": ["seagulls", "birds", "coast"], "count": 1},
        ],
        "indoor": [
            {"tags": ["fireplace", "fire", "crackling"], "count": 1},
            {"tags": ["clock", "ticking", "tick-tock"], "count": 1},
            {"tags": ["room", "tone", "ambient"], "count": 1},
        ],
        "space": [
            {"tags": ["space", "ambient", "sci-fi"], "count": 2},
            {"tags": ["drone", "deep", "ambient"], "count": 1},
        ],
        "fantasy": [
            {"tags": ["wind", "magical", "ethereal"], "count": 1},
            {"tags": ["fantasy", "ambient", "mystical"], "count": 1},
        ],
        "historical": [
            {"tags": ["clock", "old", "antique"], "count": 1},
            {"tags": ["crowd", "murmur", "voices"], "count": 1},
        ],
    },
    "weather": {
        "rainy": [
            {"tags": ["rain", "gentle", "light"], "count": 2},
        ],
        "stormy": [
            {"tags": ["rain", "heavy", "storm"], "count": 1},
            {"tags": ["thunder", "distant", "rumble"], "count": 1},
            {"tags": ["storm", "wind", "intense"], "count": 1},
        ],
        "snowy": [
            {"tags": ["wind", "howling", "cold"], "count": 2},
        ],
        "foggy": [
            {"tags": ["wind", "eerie", "subtle"], "count": 1},
        ],
    },
    "mood": {
        "tense": [
            {"tags": ["heartbeat", "slow", "pulse"], "count": 1},
            {"tags": ["drone", "ominous", "dark"], "count": 1},
        ],
        "mysterious": [
            {"tags": ["whispers", "eerie", "voices"], "count": 1},
            {"tags": ["mysterious", "ambient", "spooky"], "count": 1},
        ],
        "dark": [
            {"tags": ["dark", "ominous", "scary"], "count": 1},
            {"tags": ["horror", "ambient", "drone"], "count": 1},
        ],
    },
}


# -------------------------
# SEARCH & DOWNLOAD
# -------------------------

def search_by_tags(tags, access_token, page_size=50, max_pages=2):
    """Search Freesound for sounds matching all tags."""
    tag_query = " ".join([f"tag:{t}" for t in tags])
    headers = {"Authorization": f"Bearer {access_token}"}
    results = []

    for page in range(1, max_pages + 1):
        params = {
            "query": tag_query,
            "page": page,
            "page_size": page_size,
            "fields": "id,name,previews,download,description,channels,duration,tags,username,num_downloads",
            "filter": "duration:[5.0 TO 180.0]",  # 5 seconds to 3 minutes
        }

        print(f"  Searching page {page} for tags: {tags}...")
        try:
            r = requests.get(FREESOUND_API_BASE + "/search/text/", headers=headers, params=params)
            r.raise_for_status()
            data = r.json()
            results.extend(data["results"])

            if not data["results"]:
                break
        except Exception as e:
            print(f"  ⚠️  Search failed: {e}")
            break

    # Sort by downloads (most popular first)
    results = sorted(results, key=lambda x: x.get("num_downloads", 0), reverse=True)
    return results


def download_sound(sound_id, access_token, output_folder):
    """Download a sound file to specified folder."""
    url = f"{FREESOUND_API_BASE}/sounds/{sound_id}/download/"
    headers = {"Authorization": f"Bearer {access_token}"}

    os.makedirs(output_folder, exist_ok=True)

    try:
        r = requests.get(url, headers=headers, stream=True)
        r.raise_for_status()

        # Extract filename
        dispo = r.headers.get("Content-Disposition", "")
        filename = f"sound_{sound_id}.wav"
        if "filename=" in dispo:
            filename = dispo.split("filename=")[-1].strip('"')

        filepath = os.path.join(output_folder, filename)

        with open(filepath, "wb") as f:
            for chunk in r.iter_content(chunk_size=8192):
                if chunk:
                    f.write(chunk)

        print(f"  ✔ Downloaded: {filename}")
        return filename, filepath
    except Exception as e:
        print(f"  ⚠️  Download failed for sound {sound_id}: {e}")
        return None, None


# -------------------------
# MAIN PIPELINE
# -------------------------

def populate_all_audio():
    """Main function to download all audio and generate config."""

    print("\n" + "="*60)
    print("🎵 AR Reading Enhancement - Audio Downloader")
    print("="*60 + "\n")

    config = {
        "settings": {},
        "weather": {},
        "mood": {},
    }

    # Process each category
    for category, subcategories in AUDIO_QUERIES.items():
        print(f"\n📁 Processing category: {category.upper()}")
        print("-" * 60)

        for subcategory, queries in subcategories.items():
            print(f"\n🎯 Subcategory: {subcategory}")
            config[category][subcategory] = []

            for query_info in queries:
                tags = query_info["tags"]
                count = query_info["count"]

                print(f"\n  Tags: {', '.join(tags)} (getting {count} files)")

                # Search for sounds
                sounds = search_by_tags(tags, ACCESS_TOKEN, max_pages=2)

                if not sounds:
                    print(f"  ⚠️  No results found")
                    continue

                # Download top N sounds
                downloaded = 0
                for sound in sounds:
                    if downloaded >= count:
                        break

                    # Determine output folder
                    if category == "settings":
                        folder = os.path.join(BASE_AUDIO_PATH, "ambient", subcategory)
                    elif category == "weather":
                        folder = os.path.join(BASE_AUDIO_PATH, "ambient", "weather")
                    else:  # mood
                        folder = os.path.join(BASE_AUDIO_PATH, "mood-enhancers", subcategory)

                    filename, filepath = download_sound(sound["id"], ACCESS_TOKEN, folder)

                    if filename:
                        # Add to config
                        config[category][subcategory].append({
                            "file": filename,
                            "volume": 0.6 if category == "settings" else (0.5 if category == "weather" else 0.3),
                            "tags": tags + [f"duration:{sound.get('duration', 0):.0f}s"],
                        })
                        downloaded += 1

    # Save config file
    config_path = os.path.join(BASE_AUDIO_PATH, "audio-config.json")
    with open(config_path, "w") as f:
        json.dump(config, f, indent=2)

    print("\n" + "="*60)
    print("✅ Audio download complete!")
    print(f"📄 Config saved to: {config_path}")
    print("="*60 + "\n")

    # Print summary
    total_files = sum(
        len(files)
        for category in config.values()
        for files in category.values()
    )
    print(f"📊 Summary: Downloaded {total_files} audio files")
    print(f"   - Settings: {sum(len(v) for v in config['settings'].values())} files")
    print(f"   - Weather: {sum(len(v) for v in config['weather'].values())} files")
    print(f"   - Mood: {sum(len(v) for v in config['mood'].values())} files")
    print()


# -------------------------
# RUN IT
# -------------------------

if __name__ == "__main__":
    populate_all_audio()
