"""Submit only published, changed canonical pages. The ownership key is public."""
import json
import os
import re
import subprocess
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import Request, urlopen
from xml.etree import ElementTree

HOST = "www.easypaper.me"
BASE = "https://" + HOST + "/"

def pages():
    result = {}
    for loc in ElementTree.parse("sitemap.xml").iterfind(".//{*}loc"):
        url = loc.text
        if not re.fullmatch(re.escape(BASE) + r"[a-z0-9/-]*", url):
            raise ValueError(url)
        path = url[len(BASE):]
        result[url] = {"": "index.html", "en": "en/index.html"}.get(path, path + ".html")
    return result

def select(changed):
    result = {}
    for url, filename in pages().items():
        content = Path(filename).read_text()
        if (changed is None or filename in changed or
            any(p.startswith(("assets/paper/", "src/js/")) and p in content for p in changed)):
            result[url] = filename
    return result

def matches(pair):
    url, filename = pair
    try:
        with urlopen(Request(url, headers={"Cache-Control": "no-cache"}), timeout=8) as response:
            return response.geturl() == url and response.read().strip() == Path(filename).read_bytes().strip()
    except OSError:
        return False

def main():
    before = os.getenv("BEFORE")
    changed = None
    if before and re.fullmatch("[0-9a-f]{40}", before) and int(before, 16):
        changed = set(subprocess.check_output(
            ["git", "diff", "--name-only", before, "HEAD"], text=True).splitlines())
    selected = select(changed)
    if not selected:
        print("No changed pages in sitemap.")
        return
    keyfile, = [p for p in Path(".").glob("*.txt") if re.fullmatch("[a-f0-9]{32}", p.stem)]
    pending = {BASE + keyfile.name: str(keyfile), BASE + "sitemap.xml": "sitemap.xml", **selected}
    with ThreadPoolExecutor(max_workers=4) as pool:
        for attempt in range(15):
            if matches(next(iter(pending.items()))) and all(pool.map(matches, pending.items())):
                break
            time.sleep(20)
        else:
            raise SystemExit("Production differs from this revision. No URLs sent.")
    payload = dict(host=HOST, key=keyfile.stem, keyLocation=BASE+keyfile.name, urlList=list(selected))
    req = Request("https://api.indexnow.org/indexnow", data=json.dumps(payload).encode(),
                  headers={"Content-Type": "application/json; charset=utf-8"})
    with urlopen(req, timeout=30) as reply:
        if reply.status not in (200, 202):
            raise SystemExit(reply.status)
        print("IndexNow", reply.status, list(selected))

if __name__ == "__main__":
    main()
