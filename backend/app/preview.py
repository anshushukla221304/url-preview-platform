from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/124.0 Safari/537.36"
    )
}


def normalize_url(url: str) -> str:
    url = url.strip()
    if not urlparse(url).scheme:
        url = "https://" + url
    return url


def fetch_preview(url: str) -> dict:
    """
    Fetches a URL and extracts Open Graph / meta tags to build a preview.
    Falls back gracefully if a field isn't found.
    """
    url = normalize_url(url)

    try:
        resp = requests.get(url, headers=HEADERS, timeout=8, allow_redirects=True)
        resp.raise_for_status()
    except requests.RequestException as exc:
        raise ValueError(f"Could not fetch URL: {exc}")

    soup = BeautifulSoup(resp.text, "html.parser")

    def meta(*names):
        for name in names:
            tag = soup.find("meta", attrs={"property": name}) or soup.find(
                "meta", attrs={"name": name}
            )
            if tag and tag.get("content"):
                return tag["content"].strip()
        return None

    title = meta("og:title", "twitter:title")
    if not title and soup.title:
        title = soup.title.get_text(strip=True)

    description = meta("og:description", "twitter:description", "description")

    image = meta("og:image", "twitter:image")
    if image:
        image = urljoin(url, image)

    return {
        "url": url,
        "title": title or url,
        "description": description or "",
        "image": image,
    }
