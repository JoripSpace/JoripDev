-- 원래 문구 그대로인 글과 안내만 다듬는다. 직접 고친 내용은 바꾸지 않는다.
UPDATE boards SET description='맨 위 글의 제목은 이름, 요약은 메인 화면의 소개 문장이며 연락처와 함께 홈페이지 전체에 표시됩니다.' WHERE slug='info' AND description='첫 번째 글의 제목은 이름, 요약은 첫 화면의 소개 문장이며 연락처와 함께 홈페이지 전체에 표시됩니다.';
UPDATE post_field_values SET value_text='한 달 만에 8천 명이 내려받음' WHERE post_id=(SELECT id FROM posts WHERE board='works' AND slug='works-1') AND field_id='works-result' AND value_text='첫 달 8천 명이 내려받음';
