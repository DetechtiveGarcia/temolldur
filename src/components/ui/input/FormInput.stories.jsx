import { fn } from "storybook/test";
import { FormInput } from ".";

// Ett låtsas-fält: samma form som useFormField returnerar, men utan state.
const mockField = { value: '', error: '', onChange: fn(), onBlur: fn() };

export default {
    title: 'Components/Form Input',
    component: FormInput,
    parameters: { layout: 'centered' },
    args: { label: 'Förnamn', type: 'text', field: mockField }
}

// Fasta lägen: visar bara hur komponenten ser ut.
export const Empty = {};

export const WithValue = {
    args: { field: { ...mockField, value: 'Miguel' } }
};

export const WithErrorOnOrOfFocus = {
    args: { field: { ...mockField, error: 'Obligatoriskt fält' } }
};

