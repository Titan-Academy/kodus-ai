import { getLabelShield } from '@/shared/utils/codeManagement/labels';

describe('labels', () => {
    it('should return the label name in bold', () => {
        let label = 'performance_and_optimization';
        let shield = getLabelShield(label);
        expect(shield).toBe('**Performance and Optimization**');

        label = 'security';
        shield = getLabelShield(label);
        expect(shield).toBe('**Security**');

        label = 'error_handling';
        shield = getLabelShield(label);
        expect(shield).toBe('**Error Handling**');

        label = 'refactoring';
        shield = getLabelShield(label);
        expect(shield).toBe('**Refactoring**');

        label = 'maintainability';
        shield = getLabelShield(label);
        expect(shield).toBe('**Maintainability**');

        label = 'potential_issues';
        shield = getLabelShield(label);
        expect(shield).toBe('**Potential Issues**');

        label = 'code_style';
        shield = getLabelShield(label);
        expect(shield).toBe('**Code Style**');

        label = 'documentation_and_comments';
        shield = getLabelShield(label);
        expect(shield).toBe('**Documentation and Comments**');

        label = 'kody_rules';
        shield = getLabelShield(label);
        expect(shield).toBe('**Kody Rules**');
    });

    it('should return empty string for invalid or missing label', () => {
        let label = 'invalid_label';
        let shield = getLabelShield(label);
        expect(shield).toBe('');

        label = '';
        shield = getLabelShield(label);
        expect(shield).toBe('');
    });
});
