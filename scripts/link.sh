#!/bin/sh
# Rebuild on change and copy each successful build into another project's
# installed copy of this package. Used by `make link`.
#
# Copying is used instead of a symlink so the target project keeps resolving
# react, next and next-intl from its own node_modules (a symlink would load a
# second copy of them and break React contexts).
set -eu

NAME="@gdcorte/react-core-components"

fail() {
  echo "error: $1" >&2
  exit 1
}

cd "$(dirname "$0")/.."

site="${1:-}"
[ -n "$site" ] || fail "missing target project. Usage: make link SITE=../my-project"

# Not every shell expands ~ in SITE=~/my-project
case "$site" in
  "~/"*) site="$HOME/${site#"~/"}" ;;
esac

[ -f "$site/package.json" ] || fail "no package.json found in '$site'"
[ -f "$site/node_modules/$NAME/package.json" ] ||
  fail "$NAME is not installed in '$site'. Install it there first."

LINK_DEST="$(cd "$site/node_modules/$NAME" && pwd -P)"
export LINK_DEST
[ "$LINK_DEST" != "$(pwd -P)" ] ||
  fail "'$site' already points at this folder through a symlink. Install the package normally first."

echo "Linking $NAME -> $LINK_DEST"
echo "Press Ctrl+C to stop. Reinstall the package in the target project to undo."

# rsync replaces files instead of writing into them, so package manager stores
# that hard link into node_modules are left untouched.
exec ./node_modules/.bin/tsdown --watch \
  --on-success 'rsync -a --delete dist/ "$LINK_DEST/dist/" && rsync -a package.json "$LINK_DEST/package.json" && echo "Synced to $LINK_DEST"'
