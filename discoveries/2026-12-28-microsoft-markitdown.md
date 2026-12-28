# Day 2 — MarkItDown

**Checked:** 2026-12-28  
**Area:** Python · document processing · LLM tooling

Getting text out of a PDF or spreadsheet is usually the unglamorous first step in a document-search project. MarkItDown is built for that job: it converts files into Markdown so another tool can index, search, or analyse the content.

It handles PDFs, Word and PowerPoint files, Excel workbooks, HTML, CSV/JSON/XML, ZIP archives, EPUBs and YouTube URLs, among other inputs. The interesting detail is what it tries to preserve: headings, lists, tables and links, rather than flattening everything into an undifferentiated block of text.

## The part worth trying

You can use it from a terminal:

```bash
pip install 'markitdown[pdf,docx,xlsx]'
markitdown report.pdf -o report.md
```

Or call it from Python:

```python
from markitdown import MarkItDown

converter = MarkItDown()
result = converter.convert("report.xlsx")
print(result.markdown)
```

The optional extras are a sensible touch. You do not have to install every format-specific dependency if your project only needs PDF, Word and Excel support. There is also a plugin system; plugins are off by default and can be enabled explicitly.

For a document Q&A or RAG pipeline, the practical use is straightforward: convert incoming files to Markdown before splitting and indexing them. That gives the rest of the pipeline one text-oriented format to work with.

## A couple of caveats

MarkItDown is aimed at text analysis, not faithful visual reconstruction. Its own README says the output may not be the best choice when the goal is a high-fidelity document for a person to read. Complex layouts and scanned material may need a different extraction path.

Also, do not treat every feature as offline. The built-in converters are local, but image captioning and speech transcription use hosted services; the Azure Document Intelligence and Content Understanding integrations make cloud calls too. Those Azure calls can be billable.

There is a security warning worth taking seriously: the converter performs I/O with the permissions of the process running it. The maintainers recommend sanitising untrusted inputs and choosing a narrow conversion method rather than handing arbitrary paths or URLs to the most permissive entry point.

One more useful boundary: this repository is a Python library and CLI, not a ready-made web app or hosted conversion service. The maintainers ask people building those interfaces to keep them in separate projects.

## Repository notes

| Field | Checked finding |
|---|---|
| Repository | [microsoft/markitdown](https://github.com/microsoft/markitdown) |
| Visibility | Public; not archived |
| Default branch | `main` |
| Primary language | Python (confirmed by the package metadata and Python API) |
| Topics shown on GitHub | autogen, autogen-extension, langchain, markdown, microsoft-office, openai, pdf |
| License | MIT; verified in `LICENSE` and package metadata |
| Python requirement | `>=3.10,<3.15` |
| Stars | GitHub displayed **204.9k** on 2026-12-28. This is GitHub's rounded page display, not an exact integer count. |
| Recent maintenance signals | A 2026-12-14 commit switched the Office Math (OMML) handling to `defusedxml`. A 2026-12-02 change added configurable resource limits to PDF conversion. These are useful signals, not a full security or maintenance audit. |

## Sources checked

1. [GitHub repository page](https://github.com/microsoft/markitdown) — visibility, topics, rounded star display and repository overview.
2. [Project README](https://github.com/microsoft/markitdown/blob/main/README.md) — supported formats, CLI/Python usage, plugins, service dependencies and security guidance.
3. [Package metadata](https://github.com/microsoft/markitdown/blob/main/packages/markitdown/pyproject.toml) — Python version range, package dependencies and MIT declaration.
4. [2026-12-14 commit: use defusedxml for OMML](https://github.com/microsoft/markitdown/commit/3ad018d01cdd2227f8e0942c18b199df547503b5).
5. [2026-12-02 commit: configurable PDF resource limits](https://github.com/microsoft/markitdown/commit/946451657e8d93bb1fa6dacea90cae47e6a083d3).
6. [MIT license](https://github.com/microsoft/markitdown/blob/main/LICENSE).

---

*Daily GitHub Discoveries · Day 2*
