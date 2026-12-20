#!/usr/bin/env bash
set -euo pipefail

# 重新构建并一键发布静态产物到 gh-pages 分支
pnpm build

TMP_DIR=$(mktemp -d)
cp -R dist/. "$TMP_DIR/"

# 保留已绑定的自定义域名 CNAME（如存在）
if [ -f "public/CNAME" ]; then
  cp public/CNAME "$TMP_DIR/CNAME"
fi

cd "$TMP_DIR"
git init -b gh-pages
git remote add origin https://github.com/Livindesign/Livindesign.github.io.git
git add -A
git commit -m "deploy: update Yang Li portfolio $(date +%Y-%m-%d_%H:%M)"
git push -u origin gh-pages --force
rm -rf "$TMP_DIR"
echo "Published to https://livindesign.github.io/"
