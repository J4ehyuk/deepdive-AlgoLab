# Todo App - Frontend (React)

React로 구현된 Todo 프론트엔드입니다.

## 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

프론트엔드는 `http://localhost:3000`에서 실행됩니다.

## 백엔드 API

이 애플리케이션은 `http://localhost:8080/api/todo`에서 실행되는 백엔드 서버와 통신합니다.

### API 엔드포인트

- **GET** `/api/todo` - 모든 할 일 목록 조회
- **POST** `/api/todo` - 새로운 할 일 생성
- **PATCH** `/api/todo/{id}` - 할 일 수정
- **DELETE** `/api/todo/{id}` - 할 일 삭제

## 주요 기능

- ✅ 할 일 추가
- ✅ 할 일 완료/미완료 토글
- ✅ 할 일 수정
- ✅ 할 일 삭제
- ✅ 필터링 (기본, 완료만, 미완료만, 이름 오름차순/내림차순, 중요도순)
- ✅ 중요도 설정 (High, Mid, Low)
- ✅ 빈 내용 입력 방지 및 경고 표시 (임시 항목 입력 완료 후 저장)

## 중요도 매핑

- High -> 1
- Mid -> 2
- Low -> 3

## 사용 팁

- 새 TODO는 입력 후 아이템 영역 밖을 클릭하면 저장됩니다.
- 내용이 비어 있으면 포커스가 유지되며 경고가 표시됩니다.
