import hashlib
import json
import os
import re
import shutil

ORDERED_DOC_FILES = [
    ("Home & Architectural Manifesto", "index.md"),
    ("About Project NANDA", "about/index.md"),
    ("Research Overview", "research/index.md"),
    ("Workshops & Call for Papers", "research/workshops.md"),
    ("Publications & Research Papers", "publication/index.md"),
    ("NANDA Index Architecture", "publication/nanda-index.md"),
    ("Get Involved in Research", "publication/get-involved.md"),
    ("Projects Overview", "projects/index.md"),
    ("Community Overview", "community/index.md"),
    ("Community Events", "community/events.md"),
    ("Global Chapters & Hubs", "community/global-chapters.md"),
    ("SF Bay Area Chapter", "community/global-chapters/sf-bay-area.md"),
    ("Youth Chapter (NANDA Shapers)", "community/youth-chapter.md"),
    ("Developer Hub", "developer/index.md"),
    ("Open Source & Repositories", "developer/open-source.md"),
    ("Reference Implementation", "developer/reference-implementation.md"),
    ("Build with NANDA", "developer/build-with-nanda.md"),
    ("Hackathons & Challenges", "developer/hackathons.md"),
    ("Fellowships & Research Residencies", "developer/fellowships.md"),
    ("Team & Contributors", "people/team.md"),
    ("Advisory Board & Key Voices", "people/advisors.md"),
    ("Frequently Asked Questions", "resources/faq.md"),
    ("Talks & Keynotes Archive", "resources/talks-archive.md"),
    ("Video Vault", "resources/video-vault.md"),
    ("Media & Brand Assets", "resources/media-kit.md"),
    ("Prior Research & Work", "resources/previous-work.md"),
    ("Privacy Policy", "privacy.md"),
]

_HTML_LINK_RE = re.compile(
    r'<a\b[^>]*href=["\']([^"\']+)["\'][^>]*>(.*?)</a>',
    flags=re.IGNORECASE | re.DOTALL,
)
_HTML_IMG_RE = re.compile(
    r'<img\b[^>]*alt=["\']([^"\']*)["\'][^>]*src=["\']([^"\']+)["\'][^>]*/?>',
    flags=re.IGNORECASE | re.DOTALL,
)
_WRAPPER_TAGS_RE = re.compile(
    r"</?(?:div|span|section|article|header|footer|main|figure|figcaption|aside|details|summary|p|br|hr)\b[^>]*>",
    flags=re.IGNORECASE,
)


def _sha256_text(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def _sha256_file(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def clean_markdown(content):
    """Sanitize and normalize Markdown for clean LLM/agent consumption."""
    # 1. Remove YAML frontmatter
    content = re.sub(r"^---[\s\S]*?---\r?\n", "", content)
    # 2. Remove active/executable or embedded HTML blocks (prompt/XSS hygiene)
    for tag in ("script", "style", "iframe", "object", "embed", "noscript", "svg"):
        content = re.sub(
            rf"<{tag}\b[\s\S]*?</{tag}>", "", content, flags=re.IGNORECASE
        )
    # 3. Remove HTML comments
    content = re.sub(r"<!--[\s\S]*?-->", "", content)
    # 4. Neutralize any javascript: or data:text/html URIs
    content = re.sub(r"(?i)(javascript|data:text/html)\s*:", "blocked:", content)
    # 5. Convert inline HTML anchors, headings, inline formatting & images to clean Markdown
    content = _HTML_LINK_RE.sub(
        lambda m: f"[{re.sub(r'<[^>]+>', '', m.group(2)).strip() or m.group(1)}]({m.group(1)})",
        content,
    )
    content = _HTML_IMG_RE.sub(lambda m: f"![{m.group(1)}]({m.group(2)})", content)
    for level in range(1, 7):
        content = re.sub(
            rf"<h{level}\b[^>]*>(.*?)</h{level}>",
            lambda m, lvl=level: f"\n{'#' * lvl} {re.sub(r'<[^>]+>', '', m.group(1)).strip()}\n",
            content,
            flags=re.IGNORECASE | re.DOTALL,
        )
    content = re.sub(
        r"<code\b[^>]*>(.*?)</code>",
        lambda m: f"`{m.group(1).strip()}`",
        content,
        flags=re.IGNORECASE | re.DOTALL,
    )
    content = re.sub(
        r"<(?:strong|b)\b[^>]*>(.*?)</(?:strong|b)>",
        lambda m: f"**{m.group(1).strip()}**",
        content,
        flags=re.IGNORECASE | re.DOTALL,
    )
    content = re.sub(
        r"<(?:em|i)\b[^>]*>(.*?)</(?:em|i)>",
        lambda m: f"*{m.group(1).strip()}*",
        content,
        flags=re.IGNORECASE | re.DOTALL,
    )
    # 6. Strip noisy layout wrapper HTML tags while preserving inner text
    content = _WRAPPER_TAGS_RE.sub("", content)
    # 7. Strip MkDocs attr_list suffixes such as {: .nanda-main-title }
    content = re.sub(r"\{:\s*[^}]+\}", "", content)
    # 8. Trim trailing whitespace per line and collapse excessive blank lines
    lines = [line.rstrip() for line in content.splitlines()]
    content = "\n".join(lines)
    content = re.sub(r"\n{3,}", "\n\n", content)
    return content.strip()


def _build_sections(docs_dir):
    """Return list of (title, rel_path, cleaned_markdown) for existing docs."""
    sections = []
    for title, rel_path in ORDERED_DOC_FILES:
        file_path = os.path.join(docs_dir, rel_path.replace("/", os.sep))
        if not os.path.isfile(file_path):
            continue
        try:
            with open(file_path, "r", encoding="utf-8") as f:
                raw = f.read()
            cleaned = clean_markdown(raw)
            if cleaned:
                sections.append((title, rel_path, cleaned))
        except Exception as e:
            print(f"[NANDA Hook] Warning: could not process {rel_path}: {e}")
    return sections


def on_pre_build(config):
    docs_dir = config["docs_dir"]
    sections = _build_sections(docs_dir)

    body_parts = []
    for title, rel_path, cleaned in sections:
        body_parts.append(f"\n\n## SECTION: {title}\n")
        body_parts.append(f"*Canonical Markdown: https://projectnanda.org/{rel_path}*\n")
        body_parts.append(cleaned)
        body_parts.append("\n\n---\n")

    body_text = "\n".join(body_parts)
    body_sha256 = _sha256_text(body_text)

    header_parts = [
        "# Project NANDA - Complete Documentation & Technical Specifications",
        "",
        "> Networked AI Agents in a Decentralized Architecture (NANDA)",
        "> Authoritative documentation context generated for LLMs, autonomous agents, and RAG systems.",
        "> Canonical Source: https://projectnanda.org",
        "> Ethical Policy: https://projectnanda.org/.well-known/agent-policy.json",
        f"> Corpus-Body-SHA256: {body_sha256}",
        f"> Sections-Included: {len(sections)}",
        "",
        "---",
        "",
    ]

    new_content = "\n".join(header_parts) + body_text
    llms_full_path = os.path.join(docs_dir, "llms-full.txt")

    try:
        if os.path.exists(llms_full_path):
            with open(llms_full_path, "r", encoding="utf-8") as f:
                if f.read() == new_content:
                    return
        with open(llms_full_path, "w", encoding="utf-8", newline="\n") as f:
            f.write(new_content)
    except Exception as e:
        print(f"[NANDA Hook] Warning: could not write llms-full.txt: {e}")


def on_post_build(config):
    docs_dir = config["docs_dir"]
    site_dir = config["site_dir"]

    # 1. Copy .well-known directory
    src_well_known = os.path.join(docs_dir, ".well-known")
    dst_well_known = os.path.join(site_dir, ".well-known")
    if os.path.exists(src_well_known):
        os.makedirs(dst_well_known, exist_ok=True)
        for item in os.listdir(src_well_known):
            s = os.path.join(src_well_known, item)
            d = os.path.join(dst_well_known, item)
            if os.path.isfile(s):
                shutil.copy2(s, d)

    # 2. Copy root crawler, LLM text assets, and edge headers
    for filename in ["robots.txt", "llms.txt", "llms-full.txt", "_headers"]:
        src_file = os.path.join(docs_dir, filename)
        dst_file = os.path.join(site_dir, filename)
        if os.path.exists(src_file):
            shutil.copy2(src_file, dst_file)

    # 3. Emit clean Markdown mirrors at site/<rel_path> so every link in llms.txt resolves 200 OK
    mirrors = {}
    for title, rel_path, cleaned in _build_sections(docs_dir):
        dst_md = os.path.join(site_dir, rel_path.replace("/", os.sep))
        os.makedirs(os.path.dirname(dst_md), exist_ok=True)
        mirror_text = (
            f"<!-- Canonical Source: https://projectnanda.org/{rel_path} -->\n\n"
            f"{cleaned}\n"
        )
        with open(dst_md, "w", encoding="utf-8", newline="\n") as f:
            f.write(mirror_text)
        mirrors[f"/{rel_path}"] = {
            "title": title,
            "sha256": _sha256_text(mirror_text),
        }

    # 4. Write build-time integrity manifest in site/.well-known/llms-integrity.json (never docs/)
    os.makedirs(dst_well_known, exist_ok=True)
    artifacts = {}
    for rel in [
        "/llms.txt",
        "/llms-full.txt",
        "/robots.txt",
        "/.well-known/agentfacts.json",
        "/.well-known/agent-card.json",
        "/.well-known/mcp.json",
        "/.well-known/ai-catalog.json",
        "/.well-known/agent-policy.json",
    ]:
        p = os.path.join(site_dir, rel.lstrip("/").replace("/", os.sep))
        if os.path.isfile(p):
            artifacts[rel] = {"sha256": _sha256_file(p), "bytes": os.path.getsize(p)}

    integrity_doc = {
        "version": "1.0.0",
        "canonical_origin": "https://projectnanda.org",
        "artifacts": artifacts,
        "markdown_mirrors_count": len(mirrors),
        "markdown_mirrors": mirrors,
    }
    with open(
        os.path.join(dst_well_known, "llms-integrity.json"),
        "w",
        encoding="utf-8",
        newline="\n",
    ) as f:
        json.dump(integrity_doc, f, indent=2)
        f.write("\n")
