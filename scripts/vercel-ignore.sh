#!/usr/bin/env bash
# Vercel ignoreCommand (SPEC 5.15 무료 범위): exit 0 = 이번 배포 건너뜀, exit 1 = 배포
# 앱에 영향 있는 파일이 바뀐 커밋만 배포한다. 비교할 이전 커밋이 없으면 안전하게 배포.

case "$VERCEL_GIT_COMMIT_REF" in
  plan/*|report/*|bank/*) echo "기획·리포트·문구 보충 브랜치 — 미리보기 배포 건너뜀"; exit 0 ;;
esac

PREV="${VERCEL_GIT_PREVIOUS_SHA:-HEAD^}"
if ! git cat-file -e "$PREV^{commit}" 2>/dev/null; then
  echo "이전 커밋($PREV)을 찾을 수 없음 — 배포"; exit 1
fi

if git diff --quiet "$PREV" HEAD -- \
  src public package.json package-lock.json next.config.ts tsconfig.json postcss.config.mjs vercel.json \
  data/bg-cache.json data/benchmark/accounts.json; then
  echo "앱에 영향 없는 변경(데이터·문서·워크플로) — 배포 건너뜀"; exit 0
fi
echo "앱 변경 — 배포"; exit 1
