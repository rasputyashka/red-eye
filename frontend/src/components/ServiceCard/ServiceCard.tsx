import type { MouseEventHandler } from 'react';
import { Button } from '../Kuif/Button';

interface ServiceCardProps {
    service: { id: string | number; name: string };
    selected: boolean;
    onTagClick: MouseEventHandler<HTMLElement>;
}

export function ServiceCard({ service, selected, onTagClick }: ServiceCardProps) {
    return (
        <Button mode="secondary" size="small" className="service-card" data-service={service.id}
            iconBefore={<span className="filter-selection-mark" aria-hidden="true">{selected ? '✓' : ''}</span>}
            isPressed={selected} aria-pressed={selected} title={service.name} onClick={onTagClick}>
            {service.name}
        </Button>
    );
}
