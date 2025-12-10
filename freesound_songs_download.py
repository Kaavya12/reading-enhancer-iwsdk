import requests
import os


# -------------------------
# CONFIG
# -------------------------

FREESOUND_API_BASE = "https://freesound.org/apiv2"


# -------------------------
# SEARCH
# -------------------------

def search_by_tags(tags, access_token, page_size=50, max_pages=1):
    """
    Search Freesound for sounds matching *all* tags.
    Returns a list of sound objects sorted by download count.
    """
    tag_query = " ".join([f"tag:{t}" for t in tags])

    headers = {"Authorization": f"Bearer {access_token}"}

    results = []

    for page in range(1, max_pages + 1):
        params = {
            "query": tag_query,
            "page": page,
            "page_size": page_size,
            "fields": "id,name,previews,download,description,channels,duration,tags,username,num_downloads"
        }

        print(f"Searching page {page} for tags {tags}...")
        r = requests.get(FREESOUND_API_BASE + "/search/text/", headers=headers, params=params)
        r.raise_for_status()

        data = r.json()
        results.extend(data["results"])

        if not data["results"]:
            break

    # Sort by #downloads
    results = sorted(results, key=lambda x: x.get("num_downloads", 0), reverse=True)
    return results


# -------------------------
# DOWNLOAD
# -------------------------

def download_sound(sound_id, access_token, output_folder="downloads"):
    """
    Downloads a sound by ID to a folder.
    """
    url = f"{FREESOUND_API_BASE}/sounds/{sound_id}/download/"
    headers = {"Authorization": f"Bearer {access_token}"}

    if not os.path.exists(output_folder):
        os.makedirs(output_folder)

    print(f"Requesting download for sound ID {sound_id}...")

    r = requests.get(url, headers=headers, stream=True)
    r.raise_for_status()

    # extract filename
    dispo = r.headers.get("Content-Disposition", "")
    filename = f"sound_{sound_id}.wav"
    if "filename=" in dispo:
        filename = dispo.split("filename=")[-1].strip('"')

    filepath = os.path.join(output_folder, filename)

    with open(filepath, "wb") as f:
        for chunk in r.iter_content(chunk_size=8192):
            if chunk:
                f.write(chunk)

    print(f"✔ Downloaded: {filename}")
    return filepath


# -------------------------
# MAIN FUNCTION
# -------------------------

def vibe_download(tags, access_token, top_n=3, pages=1):
    """
    Full pipeline:
    - search by tags
    - sort by most downloaded
    - download top n sounds
    """
    print(f"\n🔍 Searching Freesound for tags: {tags}")
    sounds = search_by_tags(tags, access_token, max_pages=pages)

    if not sounds:
        print("No results found.")
        return []

    print(f"\nTop {top_n} sounds by downloads:")
    for i, s in enumerate(sounds[:top_n], 1):
        print(f"{i}. {s['name']} ({s['num_downloads']} downloads) – ID {s['id']}")

    print("\n⬇ Downloading...")
    downloaded_files = []
    for s in sounds[:top_n]:
        file_path = download_sound(s["id"], access_token)
        downloaded_files.append(file_path)

    print("\n🎉 Done!")
    return downloaded_files


# -------------------------
# EXAMPLE USAGE
# -------------------------

ACCESS_TOKEN = "k4umZRZc8AgXkQt0xa5QHRnD3SipBn"

# Example: grab top 3 "rain + ambient + night" vibes
tags = ["rain", "ambient", "night"]

vibe_download(tags, ACCESS_TOKEN, top_n=3, pages=2)
