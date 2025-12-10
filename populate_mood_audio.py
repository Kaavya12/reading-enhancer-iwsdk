"""
Enhanced Mood Audio Downloader
Adds more variety and missing mood categories
"""

import requests
import os
import json
from pathlib import Path

FREESOUND_API_BASE = "https://freesound.org/apiv2"
ACCESS_TOKEN = "k4umZRZc8AgXkQt0xa5QHRnD3SipBn"
BASE_AUDIO_PATH = "public/assets/audio"

# Enhanced mood queries with more variety
MOOD_QUERIES = {
    "tense": [
        {"tags": ["heartbeat", "slow", "pulse"], "count": 1},
        {"tags": ["drone", "ominous", "dark"], "count": 1},
        {"tags": ["suspense", "tension", "ambient"], "count": 1},
        {"tags": ["breathing", "heavy", "stress"], "count": 1},
    ],
    "peaceful": [
        {"tags": ["peaceful", "calm", "ambient"], "count": 2},
        {"tags": ["meditation", "zen", "tranquil"], "count": 1},
        {"tags": ["soft", "gentle", "relaxing"], "count": 1},
        {"tags": ["nature", "peaceful", "serene"], "count": 1},
    ],
    "mysterious": [
        {"tags": ["whispers", "eerie", "voices"], "count": 1},
        {"tags": ["mysterious", "ambient", "spooky"], "count": 1},
        {"tags": ["enigma", "suspense", "mysterious"], "count": 1},
        {"tags": ["strange", "unknown", "mystery"], "count": 1},
    ],
    "adventurous": [
        {"tags": ["adventure", "epic", "heroic"], "count": 2},
        {"tags": ["energetic", "upbeat", "exciting"], "count": 1},
        {"tags": ["action", "dynamic", "adventure"], "count": 1},
        {"tags": ["orchestral", "triumphant", "epic"], "count": 1},
    ],
    "romantic": [
        {"tags": ["romantic", "love", "soft"], "count": 2},
        {"tags": ["gentle", "warm", "tender"], "count": 1},
        {"tags": ["piano", "romantic", "beautiful"], "count": 1},
        {"tags": ["emotional", "heartfelt", "romantic"], "count": 1},
    ],
    "dark": [
        {"tags": ["dark", "ominous", "scary"], "count": 1},
        {"tags": ["horror", "ambient", "drone"], "count": 1},
        {"tags": ["creepy", "haunting", "sinister"], "count": 1},
        {"tags": ["nightmare", "fear", "dark"], "count": 1},
    ],
    "whimsical": [
        {"tags": ["whimsical", "playful", "magical"], "count": 2},
        {"tags": ["fairy", "fantasy", "whimsical"], "count": 1},
        {"tags": ["bells", "sparkle", "magical"], "count": 1},
        {"tags": ["quirky", "fun", "playful"], "count": 1},
    ],
}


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
            "filter": "duration:[5.0 TO 180.0]",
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


def populate_mood_audio():
    """Download enhanced mood audio files."""

    print("\n" + "="*60)
    print("🎭 Enhanced Mood Audio Downloader")
    print("="*60 + "\n")

    # Load existing config
    config_path = os.path.join(BASE_AUDIO_PATH, "audio-config.json")
    with open(config_path, "r") as f:
        config = json.load(f)

    # Process each mood
    for mood, queries in MOOD_QUERIES.items():
        print(f"\n🎯 Mood: {mood}")
        print("-" * 60)

        # Initialize if not exists, otherwise keep existing
        if mood not in config["mood"]:
            config["mood"][mood] = []

        existing_count = len(config["mood"][mood])
        print(f"  Existing files: {existing_count}")

        for query_info in queries:
            tags = query_info["tags"]
            count = query_info["count"]

            print(f"\n  Tags: {', '.join(tags)} (getting {count} files)")

            sounds = search_by_tags(tags, ACCESS_TOKEN, max_pages=2)

            if not sounds:
                print(f"  ⚠️  No results found")
                continue

            downloaded = 0
            for sound in sounds:
                if downloaded >= count:
                    break

                folder = os.path.join(BASE_AUDIO_PATH, "mood-enhancers", mood)
                filename, filepath = download_sound(sound["id"], ACCESS_TOKEN, folder)

                if filename:
                    config["mood"][mood].append({
                        "file": filename,
                        "volume": 0.3,
                        "tags": tags + [f"duration:{sound.get('duration', 0):.0f}s"],
                    })
                    downloaded += 1

    # Save updated config
    with open(config_path, "w") as f:
        json.dump(config, f, indent=2)

    print("\n" + "="*60)
    print("✅ Mood audio download complete!")
    print(f"📄 Config updated: {config_path}")
    print("="*60 + "\n")

    # Print summary
    for mood, files in config["mood"].items():
        print(f"   {mood}: {len(files)} files")
    print()


if __name__ == "__main__":
    populate_mood_audio()
