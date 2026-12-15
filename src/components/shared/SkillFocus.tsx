interface Props {
  skills: string[];
  note?: string;
}

export function SkillFocus({ skills, note }: Props) {
  return (
    <aside className="skill-focus" aria-label="AP skill focus">
      <strong>AP Skill Focus: </strong>
      {skills.join(' · ')}
      {note ? <span> — {note}</span> : null}
    </aside>
  );
}
