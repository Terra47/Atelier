#!/usr/bin/env sh
# Installs Atelier as an agent skill (macOS, Linux, Git Bash).
#
# Usage: ./install.sh [--lang en|pt-br|es] [--scope project|user] [--tool claude|agents|all]
#                     [--target DIR] [--dry-run] [--force]
#
# Builds <skills dir>/atelier with SKILL.md and references/ of one language, plus scripts/.
# It never overwrites an existing installation unless you pass --force, uses no network and
# deletes nothing.
#   claude, project  <target>/.claude/skills/atelier     claude, user  ~/.claude/skills/atelier
#   agents, project  <target>/.agents/skills/atelier     agents, user  ~/.agents/skills/atelier

set -eu

here=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
lang=en; scope=project; tool=claude; target=$(pwd); dry=0; force=0

while [ $# -gt 0 ]; do
  case "$1" in
    --lang) lang=$2; shift 2 ;;
    --scope) scope=$2; shift 2 ;;
    --tool) tool=$2; shift 2 ;;
    --target) target=$2; shift 2 ;;
    --dry-run) dry=1; shift ;;
    --force) force=1; shift ;;
    -h|--help) sed -n '2,11p' "$0"; exit 0 ;;
    *) echo "Unknown option: $1" >&2; exit 2 ;;
  esac
done

case "$lang" in en|pt-br|es) ;; *) echo "Unknown language: $lang" >&2; exit 2 ;; esac
case "$scope" in project|user) ;; *) echo "Unknown scope: $scope" >&2; exit 2 ;; esac
case "$tool" in claude) tools="claude" ;; agents) tools="agents" ;; all) tools="claude agents" ;; *) echo "Unknown tool: $tool" >&2; exit 2 ;; esac

src="$here/$lang"
[ -f "$src/SKILL.md" ] || { echo "Language folder not found: $src" >&2; exit 1; }
[ -f "$here/scripts/verify.mjs" ] || { echo "scripts folder not found next to the installer" >&2; exit 1; }
if [ "$scope" = user ]; then base=$HOME; else
  [ -d "$target" ] || { echo "Target folder not found: $target" >&2; exit 1; }
  base=$(CDPATH= cd -- "$target" && pwd)
fi

[ "$dry" = 1 ] && echo "Dry run: nothing will be written."

for t in $tools; do
  dest="$base/.$t/skills/atelier"
  if [ -e "$dest" ] && [ "$force" = 0 ]; then
    echo "$dest already exists and was left as it is (use --force to update it)."
    continue
  fi
  if [ "$dry" = 0 ]; then
    mkdir -p "$dest"
    cp "$src/SKILL.md" "$dest/"
    cp -R "$src/references" "$dest/"
    cp -R "$here/scripts" "$dest/"
  fi
  count=$(( $(find "$src" -type f | wc -l) + $(find "$here/scripts" -maxdepth 1 -type f | wc -l) ))
  echo "Atelier ($lang, $count files) -> $dest"
done

echo
echo "Done. Start a new session in your AI tool and ask for a front-end task, or name the skill: atelier."
echo "The checker needs Node 18 or newer: node <skill folder>/scripts/verify.mjs <file or folder>"
