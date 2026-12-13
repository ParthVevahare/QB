import { mapQuestion, type Question, type Status } from "./questions";

import { maths } from "./maths";
import { physics } from "./physics";

type Pyq = (typeof maths)[number] & { attempt?: string };

export const subjects: { path: string; name: string; rows: Pyq[] | null }[] = [
  { path: "/", name: "Engineering Drawing", rows: null },
  { path: "/maths", name: "Applied Maths - I", rows: maths },
  { path: "/physics", name: "Engineering Physics", rows: physics },
];

export function subjectForQuestion(id: string) {
  return subjects.find(subject => subject.rows?.some(row => row.id === id)) ?? subjects[0];
}

const papers = [
  {
    "source_tag": "A-Q1-A",
    "title": "Line PQ is 70 mm long. Its front view measures 55 mm and is inclined at 40° to XY. P is 10 mm above HP and 15 mm in front of VP. Q also lies in the first quadrant. Draw the projections and find the inclinations with HP and VP.",
    "sheet_number": 5,
    "question_number": 1,
    "course_outcome": "CO 2",
    "topics": [
      "Exam Set A",
      "Projection of lines"
    ],
    "question_image_url": null,
    "answer_image_url": null,
    "year": 2025
  },
  {
    "source_tag": "A-Q1-B",
    "title": "A pentagonal plate of side 40 mm has one edge in VP. Its surface is inclined at 50° to VP. Draw its projections.",
    "sheet_number": 5,
    "question_number": 2,
    "course_outcome": "CO 2",
    "topics": [
      "Exam Set A",
      "Projection of planes"
    ],
    "question_image_url": null,
    "answer_image_url": null,
    "year": 2025
  },
  {
    "source_tag": "A-Q2-A",
    "title": "A pentagonal pyramid with a base side of 50 mm and an axis height of 70 mm rests on one base corner in VP. Its axis makes an angle of 45° with VP. Draw its projections.",
    "sheet_number": 5,
    "question_number": 3,
    "course_outcome": "CO 3",
    "topics": [
      "Exam Set A",
      "Projection of solids"
    ],
    "question_image_url": null,
    "answer_image_url": null,
    "year": 2025
  },
  {
    "source_tag": "A-Q2-B",
    "title": "A cylinder of diameter 60 mm and height 70 mm rests on a point of its base in HP. Its axis is inclined at 50° to HP. Draw its projections.",
    "sheet_number": 5,
    "question_number": 4,
    "course_outcome": "CO 3",
    "topics": [
      "Exam Set A",
      "Projection of solids"
    ],
    "question_image_url": null,
    "answer_image_url": null,
    "year": 2025
  },
  {
    "source_tag": "A-Q3-A",
    "title": "A cone of height 80 mm and base diameter 60 mm rests on its base on HP. A section plane perpendicular to VP and inclined at 45° to HP bisects the axis. Draw the front view, sectional top view and development of the retained lateral surface.",
    "sheet_number": 5,
    "question_number": 5,
    "course_outcome": "CO 4",
    "topics": [
      "Exam Set A",
      "Sections of solids"
    ],
    "question_image_url": null,
    "answer_image_url": null,
    "year": 2025
  },
  {
    "source_tag": "A-Q3-B",
    "title": "A square prism has a base side of 30 mm, an axis length of 70 mm and one rectangular face normal to both HP and VP. A section plane perpendicular to VP and inclined at 45° to HP cuts the axis 20 mm from the bottom. Draw the front view, sectional top view and development of the retained lateral surface.",
    "sheet_number": 5,
    "question_number": 6,
    "course_outcome": "CO 4",
    "topics": [
      "Exam Set A",
      "Sections of solids"
    ],
    "question_image_url": null,
    "answer_image_url": null,
    "year": 2025
  },
  {
    "source_tag": "A-Q4",
    "title": "Draw the sectional front view in the direction of X along A–A and the top view. Insert important dimensions.",
    "sheet_number": 5,
    "question_number": 7,
    "course_outcome": "CO 1",
    "topics": [
      "Exam Set A",
      "Sectional orthographic views"
    ],
    "question_image_url": "/question-figures/exam-a-q4.jpg",
    "answer_image_url": null,
    "year": 2025
  },
  {
    "source_tag": "A-Q5",
    "title": "Draw the isometric view of the given object with respect to origin O′.",
    "sheet_number": 5,
    "question_number": 8,
    "course_outcome": "CO 5",
    "topics": [
      "Exam Set A",
      "Isometric drawing"
    ],
    "question_image_url": "/question-figures/exam-a-q5.jpg",
    "answer_image_url": null,
    "year": 2025
  },
  {
    "source_tag": "C-Q1-A",
    "title": "Line PQ is 80 mm long. P is 30 mm above HP and 15 mm in front of VP. The line is inclined at 50° to HP and 35° to VP. Draw its projections and determine the inclinations of the front and top views.",
    "sheet_number": 6,
    "question_number": 1,
    "course_outcome": "CO 2",
    "topics": [
      "Exam Set C",
      "Projection of lines"
    ],
    "question_image_url": null,
    "answer_image_url": null,
    "year": 2025
  },
  {
    "source_tag": "C-Q1-B",
    "title": "An equilateral triangular plate of side 50 mm has one base edge in VP. The opposite corner is 15 mm in front of VP. Draw its projections and find the inclination of the surface with VP.",
    "sheet_number": 6,
    "question_number": 2,
    "course_outcome": "CO 2",
    "topics": [
      "Exam Set C",
      "Projection of planes"
    ],
    "question_image_url": null,
    "answer_image_url": null,
    "year": 2025
  },
  {
    "source_tag": "C-Q2-A",
    "title": "A pentagonal pyramid with a base edge of 40 mm and an axis height of 60 mm rests on one base edge on HP. Its axis makes an angle of 40° with HP. Draw the projections of the solid.",
    "sheet_number": 6,
    "question_number": 3,
    "course_outcome": "CO 3",
    "topics": [
      "Exam Set C",
      "Projection of solids"
    ],
    "question_image_url": null,
    "answer_image_url": null,
    "year": 2025
  },
  {
    "source_tag": "C-Q2-B",
    "title": "A cylinder of diameter 50 mm and axis length 70 mm has one generator in VP. Draw its projections.",
    "sheet_number": 6,
    "question_number": 4,
    "course_outcome": "CO 3",
    "topics": [
      "Exam Set C",
      "Projection of solids"
    ],
    "question_image_url": null,
    "answer_image_url": null,
    "year": 2025
  },
  {
    "source_tag": "C-Q3-A",
    "title": "A square prism with base edges of 35 mm and height 50 mm rests on its base on HP with the base edges equally inclined to VP. An AIP inclined at 40° to HP bisects the axis. Draw the front view, sectional top view and development of the retained lateral surface.",
    "sheet_number": 6,
    "question_number": 5,
    "course_outcome": "CO 4",
    "topics": [
      "Exam Set C",
      "Sections of solids"
    ],
    "question_image_url": null,
    "answer_image_url": null,
    "year": 2025
  },
  {
    "source_tag": "C-Q3-B",
    "title": "A cone of diameter 50 mm and axis length 70 mm stands on its circular base on HP. A section plane perpendicular to VP and inclined at 50° to HP intersects the axis 40 mm above the base. Draw the front view, sectional top view and development of the retained lateral surface.",
    "sheet_number": 6,
    "question_number": 6,
    "course_outcome": "CO 4",
    "topics": [
      "Exam Set C",
      "Sections of solids"
    ],
    "question_image_url": null,
    "answer_image_url": null,
    "year": 2025
  },
  {
    "source_tag": "C-Q4",
    "title": "Draw the sectional front view along A–A and the top view. Insert important dimensions.",
    "sheet_number": 6,
    "question_number": 7,
    "course_outcome": "CO 1",
    "topics": [
      "Exam Set C",
      "Sectional orthographic views"
    ],
    "question_image_url": "/question-figures/exam-c-q4.jpg",
    "answer_image_url": null,
    "year": 2025
  },
  {
    "source_tag": "C-Q5",
    "title": "Draw the isometric view of the given object with respect to origin O.",
    "sheet_number": 6,
    "question_number": 8,
    "course_outcome": "CO 5",
    "topics": [
      "Exam Set C",
      "Isometric drawing"
    ],
    "question_image_url": "/question-figures/exam-c-q5.jpg",
    "answer_image_url": null,
    "year": 2025
  }
];

export function subjectQuestions(rows: Pyq[], user?: string): Question[] {
  return rows.map(row => paperQuestion(row.id, user)!);
}

export function paperQuestion(id: string, user?: string): Question | null {
  const pyq = subjectForQuestion(id).rows?.find(item => item.id === id);
  if (pyq) {
    const status = user && localStorage.getItem("qb:" + user + ":" + id);
    return {
      ...mapQuestion({
        id, title: pyq.title, topics: [pyq.topic], question_number: pyq.number,
        source_tag: pyq.paper + " · " + pyq.ref,
        user_progress: status ? [{ status }] : [],
      }),
      marks: pyq.marks,
      attempt: pyq.attempt,
      solution: pyq.solution,
    };
  }
  const row = papers.find(item => item.source_tag === id);
  if (!row) return null;
  const status = user && localStorage.getItem("qb:" + user + ":" + id);
  return mapQuestion({ ...row, id, user_progress: status ? [{ status }] : [] });
}

export function includePapers(questions: Question[], user?: string) {
  const tags = new Set(questions.map(item => item.source_tag));
  return questions.concat(papers.filter(row => !tags.has(row.source_tag))
    .map(row => paperQuestion(row.source_tag, user)!));
}

export function savePaperStatus(id: string, user: string, status: Status) {
  localStorage.setItem("qb:" + user + ":" + id, status);
  return { error: null };
}
