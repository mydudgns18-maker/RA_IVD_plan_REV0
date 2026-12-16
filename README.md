# IVD Plan · 체외진단의료기기 인허가 산출기

미국 FDA, 유럽 IVDR, 한국 MFDS, WHO PQ의 신청 경로별 예상 기간과 비용을 검토합니다. dist/index.html을 브라우저에서 열면 설치 없이 실행됩니다. 입력한 값은 서버로 전송하거나 별도로 저장하지 않습니다. 새로고침 전에 각 시장에서 CSV 저장 또는 보고서 인쇄를 이용하세요.

## GitHub 등록

1. ZIP을 해제합니다. GitHub에 비어 있는 Private 저장소를 만듭니다. README 자동 생성은 해제합니다.
2. README.md가 있는 폴더에서 아래 명령을 실행합니다. OWNER와 REPO는 실제 계정과 저장소 이름으로 바꿉니다. GitHub Desktop으로 이 폴더를 새 저장소로 등록해도 됩니다.

```sh
git init -b main
git add .
git commit -m "Add IVD Plan"
git remote add origin https://github.com/OWNER/REPO.git
git push -u origin main
```

3. Actions의 IVD Plan 실행 결과를 확인합니다. main에 push하거나 PR을 열면 계산 테스트만 실행합니다. 로컬에서는 Node.js 24로 `node test.cjs`를 실행합니다.
4. 선택 사항으로 GitHub Pages 배포가 필요하면 Settings → Pages → Source에서 GitHub Actions를 선택합니다. 공개 범위를 확인하고 Actions → IVD Plan → Run workflow에서 main과 publish를 선택합니다. 저장소가 비공개여도 Pages 사이트는 공개될 수 있습니다. 사내 검토는 HTML 파일이나 접근을 제한한 환경을 권장합니다. 기존 ChatGPT Sites와 GitHub 간의 자동 동기화는 없습니다.

## 산출 방식 및 수정 위치

- 품목명은 공통이며 나머지 조건은 탭별로 유지됩니다. WHO는 대상 확인 후 평가 유형을 선택합니다.
- 최소와 최대 각각에 대해 입력한 준비기간에 경로별 기획 기간을 더합니다. 월말은 해당 월의 마지막 날을 적용하고 소수 개월은 30일 기준입니다.
- 신청료 및 선택한 시설등록비에 환율을 적용하고 추가 비용을 더합니다. 고정 수수료는 양쪽에 동일하게 적용합니다. 여러 시장의 비용을 합칠 때 중복된 시험비에 주의하세요.
- 자료 기준일은 2026-12-16입니다. dist/index.html의 data 배열은 미국, 유럽, WHO, 한국 순서입니다. 각 행은 등급, 경로, 최소·최대 개월, 최소·최대 현지 금액, 근거 요약, 선택적 소기업 요금입니다. refs 배열에서 관련 출처를 관리합니다. estimate 함수가 계산을 담당합니다.
- 공식 수수료, 인증기관 요율 및 심사 목표가 변경되면 자료 기준일, 요금, 설명, 테스트 기대값을 함께 갱신하세요. 분류와 적용 경로는 인허가 담당자가 확인해야 합니다.
- 배포 파일은 dist 폴더에만 넣으세요. 입력 데이터가 담긴 보고서나 CSV는 저장소에 올리지 마세요.

[GitHub Pages 배포 문서](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
