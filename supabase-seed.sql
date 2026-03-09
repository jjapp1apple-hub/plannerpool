-- PlannerPool seed data
-- Run this in Supabase SQL Editor after supabase-setup.sql

-- Add reviewer_name column to reviews so seed data can display names
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS reviewer_name text;

-- Make created_by nullable so seed resources don't need a real user
ALTER TABLE resources ALTER COLUMN created_by DROP NOT NULL;

-- ─────────────────────────────────────────────────────────
-- MATHEMATICS RESOURCES
-- ─────────────────────────────────────────────────────────

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'Multiplication Strategies — ×2, ×5 and ×10',
    'A hands-on lesson sequence helping Year 3 students develop fluency with multiplication facts using arrays, skip counting and number lines. Includes warm-up activities, guided practice and independent tasks at three ability levels.',
    (SELECT id FROM subjects WHERE slug = 'mathematics'),
    3, 'Multiplication', 'lesson',
    ARRAY['ACMNA056', 'ACMNA057'],
    true, 1
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Sarah Mitchell', 5, 'Used this with my Year 3 class last week — the array activities were a hit. The differentiated versions saved me hours of planning.'),
  ((SELECT id FROM r), 'James O''Brien', 4, 'Solid resource. The low ability version had great scaffolding. I tweaked the extension task slightly for my top group.'),
  ((SELECT id FROM r), 'Priya Sharma', 5, 'Exactly what I needed. Clear learning intentions and the warm-up games kept the kids engaged the whole lesson.');

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'Understanding Fractions — Parts of a Whole',
    'A comprehensive unit introducing fractions as equal parts of a whole and of a collection. Students explore halves, quarters and eighths through visual models, real-world contexts and hands-on materials.',
    (SELECT id FROM subjects WHERE slug = 'mathematics'),
    4, 'Fractions', 'planner',
    ARRAY['ACMNA077', 'ACMNA078'],
    true, 1
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Tom Nguyen', 5, 'Best fractions unit I''ve found. The visual models really helped my students who struggle with abstract concepts.'),
  ((SELECT id FROM r), 'Kate Williams', 4, 'Well-sequenced and easy to follow. I especially liked the real-world connection activities in lesson 3.');

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'Fractions, Decimals and Percentages — Connecting the Three',
    'This unit builds conceptual understanding of the relationship between fractions, decimals and percentages. Students use number lines, grids and real-life contexts to move fluently between representations.',
    (SELECT id FROM subjects WHERE slug = 'mathematics'),
    5, 'Fractions & Decimals', 'planner',
    ARRAY['ACMNA105', 'ACMNA106', 'ACMNA107'],
    true, 2
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Melissa Crawford', 5, 'This is my go-to unit every year. The three-way connection activities are brilliant — my students finally got it.'),
  ((SELECT id FROM r), 'Dan Hartley', 4, 'Really well designed. The high ability extension pushed my top students without leaving others behind.'),
  ((SELECT id FROM r), 'Amy Tran', 5, 'Clear, engaging and perfectly pitched for Year 5. The percentage activities in lesson 4 were outstanding.');

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'Introduction to Algebra — Patterns and Rules',
    'Students explore algebraic thinking through patterns, function machines and simple equations. This sequence bridges arithmetic and formal algebra, building confidence with variables and generalisation.',
    (SELECT id FROM subjects WHERE slug = 'mathematics'),
    6, 'Algebra', 'lesson',
    ARRAY['ACMNA132', 'ACMNA133'],
    true, 1
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Rachel Burns', 5, 'Algebra is always tricky to introduce but this sequence made it feel natural. The function machine activity was a favourite.'),
  ((SELECT id FROM r), 'Chris Wallis', 4, 'Good progression from concrete to abstract. I used this across two classes with great results.');

-- ─────────────────────────────────────────────────────────
-- ENGLISH RESOURCES
-- ─────────────────────────────────────────────────────────

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'Narrative Writing — Story Structure and Character',
    'A structured lesson sequence guiding Year 3 students through the elements of narrative: orientation, complication and resolution. Students plan, draft and publish their own short stories with scaffolded support.',
    (SELECT id FROM subjects WHERE slug = 'english'),
    3, 'Narrative Writing', 'lesson',
    ARRAY['ACELY1682', 'ACELT1599'],
    true, 1
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Julie Park', 5, 'My class loved the character planning templates. Produced the best writing I''ve seen from this group all year.'),
  ((SELECT id FROM r), 'Mark Stevens', 4, 'Great scaffolding in the low ability version — my students who usually struggle with writing actually completed a full story.'),
  ((SELECT id FROM r), 'Natalie Ross', 5, 'Used the mentor texts provided and the quality of student writing improved dramatically by lesson 3.');

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'Persuasive Writing — Building an Argument',
    'Students learn to write persuasive texts by exploring opinion, evidence and rhetorical devices. The sequence moves from analysing mentor texts to planning and writing their own persuasive pieces on real-world issues.',
    (SELECT id FROM subjects WHERE slug = 'english'),
    5, 'Persuasive Writing', 'planner',
    ARRAY['ACELY1704', 'ACELT1613'],
    true, 2
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Sandra Lee', 5, 'The PEEL paragraph structure guide was incredibly useful. My students used it as a reference all term.'),
  ((SELECT id FROM r), 'Greg Murphy', 5, 'Excellent sequence. The topics were relevant and the kids were genuinely invested in arguing their cases.'),
  ((SELECT id FROM r), 'Fiona Walsh', 4, 'Well structured with good mentor text choices. I adapted the assessment task slightly for my context.');

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'Reading Comprehension Strategies Toolkit',
    'A resource pack covering six key comprehension strategies: predicting, visualising, questioning, inferring, summarising and evaluating. Each strategy includes an explicit teaching lesson and practice activities across three levels.',
    (SELECT id FROM subjects WHERE slug = 'english'),
    4, 'Reading Comprehension', 'resource_pack',
    ARRAY['ACELY1692', 'ACELY1693'],
    true, 1
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Hannah Clarke', 5, 'I use this toolkit every year. The strategy posters are still on my wall from last term — the kids refer to them constantly.'),
  ((SELECT id FROM r), 'Ben Nguyen', 4, 'Really comprehensive. The inferencing lessons were particularly strong and generated great discussion.');

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'Research and Report Writing — Informative Texts',
    'Students learn to research a topic, evaluate sources, take notes and write a structured informative report. Includes a research scaffold, note-taking organiser, writing framework and self-assessment checklist.',
    (SELECT id FROM subjects WHERE slug = 'english'),
    6, 'Report Writing', 'lesson',
    ARRAY['ACELY1714', 'ACELY1715'],
    true, 1
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Laura Chen', 5, 'The note-taking scaffold was a game changer. Students stopped copying and started actually reading for information.'),
  ((SELECT id FROM r), 'Paul Anderson', 4, 'Excellent structure. I paired this with our science unit and the cross-curricular outcomes were fantastic.');

-- ─────────────────────────────────────────────────────────
-- SCIENCE RESOURCES
-- ─────────────────────────────────────────────────────────

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'Living Things and Their Environments',
    'Students investigate the needs of living things and how environmental changes affect survival. Includes hands-on observations, field study activities, and a culminating task asking students to design a habitat.',
    (SELECT id FROM subjects WHERE slug = 'science'),
    3, 'Living Things', 'lesson',
    ARRAY['ACSSU044', 'ACSIS054'],
    true, 1
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Claire Thompson', 5, 'The habitat design task at the end was brilliant — such an authentic assessment. My students were so proud of their work.'),
  ((SELECT id FROM r), 'Mark Davies', 4, 'Great activities. The field study observation sheets were well designed and easy for Year 3s to use independently.');

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'Forces in Action — Push, Pull and Friction',
    'An inquiry-based unit where students investigate contact and non-contact forces through experiments. Students design and carry out investigations, record results and draw evidence-based conclusions.',
    (SELECT id FROM subjects WHERE slug = 'science'),
    5, 'Forces', 'planner',
    ARRAY['ACSSU076', 'ACSIS086'],
    true, 2
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Steve Johnson', 5, 'The friction car experiment was the highlight of my term. Every class I''ve used it with has been completely engaged.'),
  ((SELECT id FROM r), 'Michelle Kim', 5, 'Perfectly aligned to the curriculum and the investigation structure built great scientific literacy skills.'),
  ((SELECT id FROM r), 'Andrew Bell', 4, 'Strong unit. The inquiry scaffolds helped my students who struggle with open-ended tasks stay on track.');

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'Cells — The Building Blocks of Life',
    'Students examine the structure and function of plant and animal cells using diagrams, models and microscope observations. The unit progresses from cell organelles to tissues and organs, building a clear conceptual framework.',
    (SELECT id FROM subjects WHERE slug = 'science'),
    7, 'Cells & Biology', 'planner',
    ARRAY['ACSSU116', 'ACSIS124'],
    true, 1
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Donna White', 5, 'The cell model activity was fantastic — students built models from household materials and could explain every organelle.'),
  ((SELECT id FROM r), 'Tim Gallagher', 4, 'Really well structured. The microscope lesson scaffolds were excellent, especially for students new to lab work.');

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'Chemical Science — States of Matter and Change',
    'Students explore the properties of solids, liquids and gases and investigate changes of state through hands-on experiments. Includes particle model explanations, investigations and a culminating science report.',
    (SELECT id FROM subjects WHERE slug = 'science'),
    8, 'States of Matter', 'lesson',
    ARRAY['ACSSU151', 'ACSIS140'],
    true, 1
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Vicky Patel', 5, 'The particle model cards were brilliant for helping students visualise what''s happening at the molecular level.'),
  ((SELECT id FROM r), 'Liam Scott', 4, 'Engaging experiments and clear explanations. The report scaffold at the end tied everything together nicely.');

-- ─────────────────────────────────────────────────────────
-- HISTORY RESOURCES
-- ─────────────────────────────────────────────────────────

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'First Australians — Aboriginal and Torres Strait Islander Histories',
    'A respectful and curriculum-aligned unit exploring the deep history, culture and connections to Country of Aboriginal and Torres Strait Islander peoples. Includes primary sources, community perspectives and inquiry tasks.',
    (SELECT id FROM subjects WHERE slug = 'history'),
    4, 'First Australians', 'planner',
    ARRAY['ACHHK077', 'ACHHK079'],
    true, 1
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Jenny Morrison', 5, 'Beautifully designed and deeply respectful. I felt confident teaching this content knowing the resource had been so carefully considered.'),
  ((SELECT id FROM r), 'Sam Okafor', 5, 'My students were moved by the primary sources. Sparked incredible discussions about identity and belonging.'),
  ((SELECT id FROM r), 'Trish Connors', 4, 'An excellent resource. I appreciated the community consultation notes and the guidance on how to approach sensitive topics.');

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'Ancient Egypt — Society, Power and Legacy',
    'Students investigate the social structure, beliefs and achievements of ancient Egyptian civilisation. Includes document analysis, artefact study tasks, a structured essay scaffold and a creative assessment option.',
    (SELECT id FROM subjects WHERE slug = 'history'),
    7, 'Ancient Egypt', 'planner',
    ARRAY['ACDSEH031', 'ACDSEH032'],
    true, 2
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Marcus Webb', 5, 'Year 7 history has never been so engaging. The artefact analysis tasks had students genuinely thinking like historians.'),
  ((SELECT id FROM r), 'Alison Gray', 4, 'Great balance between content knowledge and historical thinking skills. The essay scaffold was a real highlight.');

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'World War I — Causes, Experiences and Consequences',
    'A comprehensive unit covering the causes of WWI, the experiences of soldiers and civilians, and the long-term consequences of the war. Uses primary sources, personal testimonies and historiographical perspectives.',
    (SELECT id FROM subjects WHERE slug = 'history'),
    9, 'World War I', 'planner',
    ARRAY['ACDSEH095', 'ACDSEH096', 'ACDSEH097'],
    true, 1
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Brendan Hart', 5, 'The personal testimony analysis was incredibly powerful. Students were genuinely moved and it drove deep historical empathy.'),
  ((SELECT id FROM r), 'Nicole James', 5, 'Best WWI unit I''ve used in 12 years of teaching. The source analysis scaffolds are outstanding.'),
  ((SELECT id FROM r), 'Owen Fletcher', 4, 'Well balanced in terms of perspectives — covers the war from multiple viewpoints including the home front.');

WITH r AS (
  INSERT INTO resources (title, description, subject_id, year_level, topic, resource_type, curriculum_codes, is_published, version_number)
  VALUES (
    'Ancient Rome — Rise, Power and Fall',
    'Students explore the rise of the Roman Republic and Empire, Roman society and culture, and the factors contributing to Rome''s eventual decline. Includes map work, source analysis and a structured historical essay.',
    (SELECT id FROM subjects WHERE slug = 'history'),
    8, 'Ancient Rome', 'lesson',
    ARRAY['ACDSEH066', 'ACDSEH067'],
    true, 1
  ) RETURNING id
)
INSERT INTO reviews (resource_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM r), 'Cathy Price', 4, 'Really engaging content. The map activities helped students understand the scale of the Roman Empire and why it was so hard to manage.'),
  ((SELECT id FROM r), 'Josh Kennedy', 5, 'The essay scaffold transformed the quality of my students'' writing. Clear structure with room for independent thinking.');
