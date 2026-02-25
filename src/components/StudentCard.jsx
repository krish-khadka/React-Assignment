import Badge from './Badge';
import Button from './Button';

export default function StudentCard({ 
  student, 
  onToggleStatus, 
  onDelete 
}) {
  const isTopPerformer = student.grade >= 90;

  return (
    <div className="student-card">
      <div className="student-card__header">
        <h3 className="student-card__name">{student.name}</h3>
        <div className="student-card__badges">
          {isTopPerformer && (
            <Badge variant="top-performer">🏆 Top Performer</Badge>
          )}
        </div>
      </div>

      <div className="student-card__content">
        <div className="student-card__field">
          <span className="student-card__label">Grade</span>
          <span className={`student-card__grade student-card__grade--${
            student.grade >= 80 ? 'high' : student.grade >= 60 ? 'medium' : 'low'
          }`}>
            {student.grade}%
          </span>
        </div>

        <div className="student-card__field">
          <span className="student-card__label">Status</span>
          <Badge variant={student.present ? 'present' : 'absent'}>
            {student.present ? '✓ Present' : '✗ Absent'}
          </Badge>
        </div>
      </div>

      <div className="student-card__actions">
        <Button
          onClick={() => onToggleStatus(student.id)}
          variant={student.present ? 'outline' : 'primary'}
        >
          {student.present ? 'Mark Absent' : 'Mark Present'}
        </Button>
        <Button
          onClick={() => onDelete(student.id)}
          variant="danger"
        >
          Delete
        </Button>
      </div>
    </div>
  );
}
