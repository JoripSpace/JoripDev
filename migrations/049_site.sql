CREATE INDEX idx_public_posts_order ON posts(board,display_order,id) WHERE deleted_at IS NULL AND approval_status='approved' AND visibility='public';
CREATE INDEX idx_consultation_recent ON form_submissions(form_id,created_at DESC,id,status);
UPDATE site_settings SET setting_value='["dashboard","users","posts","media","settings","modules","audit","forms"]' WHERE setting_key='enabled_modules';
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('info','기본 정보','첫 번째 글의 제목은 이름, 요약은 첫 화면의 소개 문장이며 연락처와 함께 홈페이지 전체에 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('info-phone','info','phone','전화번호','text',1,'[]','','010-0000-0000',0,unixepoch()*1000,unixepoch()*1000),
 ('info-email','info','email','이메일','text',1,'[]','','hello@example.com',1,unixepoch()*1000,unixepoch()*1000),
 ('info-place','info','place','일하는 곳','text',0,'[]','','서울, 원격 가능',2,unixepoch()*1000,unixepoch()*1000),
 ('info-open','info','open','새 일을 받는 시기','text',0,'[]','','2027년 2월부터',3,unixepoch()*1000,unixepoch()*1000),
 ('info-github','info','github','GitHub 주소','text',0,'[]','','',4,unixepoch()*1000,unixepoch()*1000),
 ('info-business','info','business','사업자 정보','text',0,'[]','','사업자등록번호 000-00-00000',5,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('info','info-1','한조립','매일 쓰는 도구를 만드는 개발자입니다.','<p>매일 쓰는 도구를 만드는 개발자입니다.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('info-1','info-phone','010-0000-0000'),
 ('info-1','info-email','hello@example.com'),
 ('info-1','info-place','서울 성수동, 원격으로도 일합니다'),
 ('info-1','info-open','2027년 2월부터 새 일을 받습니다'),
 ('info-1','info-github','https://github.com'),
 ('info-1','info-business','사업자등록번호 000-00-00000'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='info' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('works','작업물','앞의 6개 글이 바탕 화면의 아이콘이 되고, 전체가 인쇄된 목록에 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('works-period','works','period','기간','text',1,'[]','','2026.03 - 2026.08',0,unixepoch()*1000,unixepoch()*1000),
 ('works-role','works','role','맡은 일','text',1,'[]','','',1,unixepoch()*1000,unixepoch()*1000),
 ('works-stack','works','stack','사용한 기술','text',1,'[]','','쉼표로 구분',2,unixepoch()*1000,unixepoch()*1000),
 ('works-result','works','result','결과','text',0,'[]','','',3,unixepoch()*1000,unixepoch()*1000),
 ('works-link','works','link','주소','text',0,'[]','','https://',4,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('works','works-1','막차 알리미','집까지 가는 마지막 버스를 거꾸로 계산해, 일어나야 할 시각에 휴대폰을 울립니다. 환승이 끊기는 경우까지 따집니다.','<p>집까지 가는 마지막 버스를 거꾸로 계산해, 일어나야 할 시각에 휴대폰을 울립니다. 환승이 끊기는 경우까지 따집니다.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('works','works-2','영수증 서랍','영수증을 찍으면 날짜와 금액, 가게 이름을 읽어 장부에 넣습니다. 월말에 엑셀 파일로 한 번에 내보냅니다.','<p>영수증을 찍으면 날짜와 금액, 가게 이름을 읽어 장부에 넣습니다. 월말에 엑셀 파일로 한 번에 내보냅니다.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('works','works-3','병원 예약 창구','전화로 받던 예약을 화면 하나로 옮겼습니다. 접수처가 쓰던 종이 달력의 칸과 색을 그대로 따랐습니다.','<p>전화로 받던 예약을 화면 하나로 옮겼습니다. 접수처가 쓰던 종이 달력의 칸과 색을 그대로 따랐습니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('works','works-4','재고 세는 카메라','창고 선반을 찍으면 상자 수를 세어 장부와 다른 칸만 알려 줍니다. 인터넷이 끊겨도 움직입니다.','<p>창고 선반을 찍으면 상자 수를 세어 장부와 다른 칸만 알려 줍니다. 인터넷이 끊겨도 움직입니다.</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('works','works-5','동네 텃밭 지도','빈 텃밭과 씨앗을 나누는 이웃을 지도에서 찾습니다. 주민 스물두 명과 함께 만들었습니다.','<p>빈 텃밭과 씨앗을 나누는 이웃을 지도에서 찾습니다. 주민 스물두 명과 함께 만들었습니다.</p>',4,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('works','works-6','한글 타자 연습','시와 노랫말을 따라 치며 손가락 자리를 익힙니다. 자주 틀리는 글쇠를 골라 다시 내줍니다.','<p>시와 노랫말을 따라 치며 손가락 자리를 익힙니다. 자주 틀리는 글쇠를 골라 다시 내줍니다.</p>',5,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('works-1','works-period','2026.03 - 2026.08'),
 ('works-1','works-role','기획, 앱과 서버 개발'),
 ('works-1','works-stack','Kotlin, Swift, PostgreSQL'),
 ('works-1','works-result','첫 달 8천 명이 내려받음'),
 ('works-2','works-period','2025.06 - 2026.01'),
 ('works-2','works-role','서버와 글자 인식'),
 ('works-2','works-stack','Python, TypeScript, SQLite'),
 ('works-2','works-result','정리 시간이 사흘에서 두 시간으로 줄어듦'),
 ('works-3','works-period','2024.09 - 2025.04'),
 ('works-3','works-role','화면 설계와 개발'),
 ('works-3','works-stack','React, Node.js, PostgreSQL'),
 ('works-3','works-result','예약 전화가 절반으로 줄어듦'),
 ('works-4','works-period','2024.01 - 2024.07'),
 ('works-4','works-role','인식 모델과 현장 설치'),
 ('works-4','works-stack','Python, Rust, ONNX'),
 ('works-4','works-result','재고 조사를 하루 만에 끝냄'),
 ('works-5','works-period','2023.04 - 2023.10'),
 ('works-5','works-role','혼자 만든 공개 프로젝트'),
 ('works-5','works-stack','SvelteKit, MapLibre'),
 ('works-5','works-result','세 동네에서 사용 중'),
 ('works-6','works-period','2022.11 - 2023.02'),
 ('works-6','works-role','혼자 만든 공개 프로젝트'),
 ('works-6','works-stack','TypeScript, Canvas'),
 ('works-6','works-result','초등학교 컴퓨터실에서 사용 중'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='works' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('career','경력','제목은 회사나 활동, 요약은 한 일이며 기간과 직함이 함께 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('career-period','career','period','기간','text',1,'[]','','2023 - 지금',0,unixepoch()*1000,unixepoch()*1000),
 ('career-title','career','title','직함','text',1,'[]','','',1,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('career','career-1','혼자 일합니다','작은 회사의 사내 도구와 앱을 기획부터 운영까지 맡습니다.','<p>작은 회사의 사내 도구와 앱을 기획부터 운영까지 맡습니다.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('career','career-2','조립커머스','주문과 재고 시스템을 새로 짜고, 배포를 주 1회에서 하루 여러 번으로 바꿨습니다.','<p>주문과 재고 시스템을 새로 짜고, 배포를 주 1회에서 하루 여러 번으로 바꿨습니다.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('career','career-3','조립소프트','병원과 약국이 쓰는 접수 프로그램의 화면을 만들었습니다.','<p>병원과 약국이 쓰는 접수 프로그램의 화면을 만들었습니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('career','career-4','컴퓨터공학 전공','졸업 작품으로 점자 키보드 연습기를 만들었습니다.','<p>졸업 작품으로 점자 키보드 연습기를 만들었습니다.</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('career-1','career-period','2024 - 지금'),
 ('career-1','career-title','프리랜서 개발자'),
 ('career-2','career-period','2020 - 2023'),
 ('career-2','career-title','서버 개발자'),
 ('career-3','career-period','2017 - 2020'),
 ('career-3','career-title','화면 개발자'),
 ('career-4','career-period','2013 - 2017'),
 ('career-4','career-title','학사'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='career' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('skills','기술','제목은 기술 이름, 요약은 어디에 쓰는지이며 사용한 햇수만큼 막대가 인쇄됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('skills-years','skills','years','사용한 햇수','number',1,'[]','','5',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('skills','skills-1','TypeScript','화면과 서버를 함께 만들 때','<p>화면과 서버를 함께 만들 때</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('skills','skills-2','PostgreSQL','데이터 구조를 잡고 느린 조회를 고칠 때','<p>데이터 구조를 잡고 느린 조회를 고칠 때</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('skills','skills-3','Python','자료를 정리하고 모델을 붙일 때','<p>자료를 정리하고 모델을 붙일 때</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('skills','skills-4','React','사내 도구와 예약 화면','<p>사내 도구와 예약 화면</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('skills','skills-5','Kotlin','안드로이드 앱','<p>안드로이드 앱</p>',4,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('skills','skills-6','Rust','현장 기기에서 빠르게 돌아야 할 때','<p>현장 기기에서 빠르게 돌아야 할 때</p>',5,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('skills-1','skills-years','8'),
 ('skills-2','skills-years','9'),
 ('skills-3','skills-years','7'),
 ('skills-4','skills-years','7'),
 ('skills-5','skills-years','4'),
 ('skills-6','skills-years','2'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='skills' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('steps','일하는 순서','제목과 요약이 걸리는 기간과 함께 순서대로 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('steps-time','steps','time','걸리는 기간','text',0,'[]','','3일',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('steps','steps-1','무엇이 불편한지 듣습니다','지금 쓰는 엑셀이나 종이를 그대로 보여 주세요.','<p>지금 쓰는 엑셀이나 종이를 그대로 보여 주세요.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('steps','steps-2','범위와 금액을 적어 드립니다','꼭 필요한 것과 나중에 해도 되는 것을 나눕니다.','<p>꼭 필요한 것과 나중에 해도 되는 것을 나눕니다.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('steps','steps-3','매주 움직이는 화면을 보냅니다','직접 눌러 보고 고칠 점을 바로 말씀하실 수 있습니다.','<p>직접 눌러 보고 고칠 점을 바로 말씀하실 수 있습니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('steps','steps-4','넘겨드린 뒤 석 달을 봅니다','오류는 따로 비용 없이 고칩니다.','<p>오류는 따로 비용 없이 고칩니다.</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('steps-1','steps-time','하루'),
 ('steps-2','steps-time','사흘 안'),
 ('steps-3','steps-time','매주 금요일'),
 ('steps-4','steps-time','3개월'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='steps' AND p.slug=v.slug;
INSERT INTO forms(id,slug,title,description,kind,fields_json,consent_text,enabled,created_at,updated_at) VALUES('consultation','consultation','일 의뢰서','이틀 안에 이메일이나 전화로 답장합니다.','consultation','[{"key":"kind","label":"무엇을 만들까요","type":"select","required":true,"options":["웹사이트","앱","사내 도구","기존 서비스 고치기","아직 모르겠어요"]},{"key":"budget","label":"생각하는 예산","type":"select","required":true,"options":["500만 원 아래","500만~1,500만 원","1,500만~4,000만 원","4,000만 원 이상","상담 후 결정"]},{"key":"start","label":"시작하고 싶은 때","type":"select","required":true,"options":["바로","한두 달 안","올해 안"]},{"key":"name","label":"이름","type":"text","required":true},{"key":"phone","label":"전화번호","type":"tel","required":true},{"key":"message","label":"지금 불편한 점","type":"textarea","required":false}]','이름과 연락처, 의뢰 내용을 상담과 견적 안내에 사용하는 데 동의합니다.',1,unixepoch()*1000,unixepoch()*1000);
