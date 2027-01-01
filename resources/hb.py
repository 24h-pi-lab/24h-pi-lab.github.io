#!/usr/bin/env python3
"""hb.py — 조용히 멈춘 자동화 감지기(표준 라이브러리만, 파일 1개).
사용:
  python3 hb.py ping <작업이름>          # 작업이 성공할 때마다 끝줄에 호출
  python3 hb.py check [jobs.json]        # 기한을 넘긴 작업 찾기(종료코드 1 = 지연 있음)
  python3 hb.py status [jobs.json]       # 전체 현황
jobs.json 예: {"morning-report": {"every_min": 1440, "grace_min": 60}}
상태 파일: HB_STATE 환경변수(기본 ./hb_state.json). 외부로 아무것도 보내지 않는다."""
import json, os, sys, time
STATE=os.environ.get("HB_STATE","hb_state.json")
def load(p,default):
    try:
        with open(p) as f: return json.load(f)
    except FileNotFoundError: return default
def save(p,d):
    tmp=p+".tmp"
    with open(tmp,"w") as f: json.dump(d,f,ensure_ascii=False,indent=1)
    os.replace(tmp,p)
def fmt(sec):
    m=int(sec//60); return f"{m//60}시간 {m%60}분" if m>=60 else f"{m}분"
def main(a):
    if len(a)<2 or a[1] not in("ping","check","status"): print(__doc__); return 2
    cmd=a[1]; st=load(STATE,{})
    if cmd=="ping":
        if len(a)<3: print("작업 이름이 필요합니다"); return 2
        st[a[2]]=time.time(); save(STATE,st); print("ok",a[2]); return 0
    jobs=load(a[2] if len(a)>2 else "jobs.json",{})
    now=time.time(); late=[]; rows=[]
    for name,cfg in jobs.items():
        limit=(cfg["every_min"]+cfg.get("grace_min",0))*60
        last=st.get(name)
        if last is None: rows.append((name,"기록 없음",True)); late.append(f"{name}: 한 번도 신호가 없었음"); continue
        age=now-last; over=age>limit
        rows.append((name,f"{fmt(age)} 전",over))
        if over: late.append(f"{name}: 마지막 성공 {fmt(age)} 전(허용 {fmt(limit)})")
    if cmd=="status":
        for n,t,o in rows: print(("⚠ " if o else "✓ ")+f"{n} — {t}")
        return 0
    if late: print("지연 작업:"); [print(" -",x) for x in late]; return 1
    print("모두 정상"); return 0
sys.exit(main(sys.argv))
