import { SeverityLevel } from '../enums/severityLevel.enum';

const normalizeSeverityLevel = (
    severityLevel?: SeverityLevel | string,
): SeverityLevel | null => {
    switch ((severityLevel || '').toLowerCase()) {
        case SeverityLevel.CRITICAL:
            return SeverityLevel.CRITICAL;
        case SeverityLevel.HIGH:
            return SeverityLevel.HIGH;
        case SeverityLevel.MEDIUM:
            return SeverityLevel.MEDIUM;
        case SeverityLevel.LOW:
            return SeverityLevel.LOW;
        default:
            return null;
    }
};

const getSeverityLevelShield = (severityLevel?: SeverityLevel | string) => {
    const normalizedSeverity = normalizeSeverityLevel(severityLevel);
    if (!normalizedSeverity) return '';

    return `${normalizedSeverity[0].toUpperCase()}${normalizedSeverity.slice(1)} severity`;
};

export { getSeverityLevelShield };
