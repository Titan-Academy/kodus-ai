import labels from '@libs/automation/infrastructure/adapters/services/processAutomation/config/codeReview/labels.json';

import { getLabelShield, getSuggestionShield, LabelType } from './labels';

describe('labels', () => {
    it('has a labels.json entry for every LabelType', () => {
        const types = new Set(labels.map((label) => label.type));
        for (const type of Object.values(LabelType)) {
            expect(types).toContain(type);
        }
    });

    it('renders a tag for custom agent findings', () => {
        expect(labels.find((l) => l.type === 'custom_agent')).toMatchObject({
            name: 'Custom Agent',
        });
        expect(getLabelShield(LabelType.CUSTOM_AGENT)).toBe('**Custom Agent**');
    });

    it('renders a multi-word label by its display name', () => {
        expect(getLabelShield('performance_and_optimization')).toBe(
            '**Performance and Optimization**',
        );
    });

    it('returns an empty string for an unknown or missing label', () => {
        expect(getLabelShield('invalid_label')).toBe('');
        expect(getLabelShield('')).toBe('');
    });

    describe('getSuggestionShield', () => {
        it("shows a custom agent's own name", () => {
            expect(
                getSuggestionShield({
                    label: LabelType.CUSTOM_AGENT,
                    customAgent: { name: 'Ledger-Rules v2', color: '#7B1FA2' },
                }),
            ).toBe('**Ledger-Rules v2**');
        });

        it('strips characters that would break the bold name or turn it into a link', () => {
            const shield = getSuggestionShield({
                label: LabelType.CUSTOM_AGENT,
                customAgent: { name: '**A [b](c) / d_e' },
            });
            expect(shield).toBe('**A b(c) / d_e**');
        });

        it("keeps the label's tag for every other finding", () => {
            expect(getSuggestionShield({ label: LabelType.BUG })).toBe(
                getLabelShield(LabelType.BUG),
            );
            expect(getSuggestionShield({ label: LabelType.CUSTOM_AGENT })).toBe(
                getLabelShield(LabelType.CUSTOM_AGENT),
            );
        });
    });
});
