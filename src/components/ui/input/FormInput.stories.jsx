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

export const WithError = {
    args: { field: { ...mockField, error: 'Obligatoriskt fält' } }
};

export const WithLongError = {
    args: { field: { ...mockField, error: 'Lorem ipsum dolor sit amet consectetur adipiscing elit culpa do. Voluptate amet odio eu consequat velit in id, ea adipiscing. Laborum amet commodo do odio pariatur laborum dolore reprehenderit, at eiusmod veniam irure. Ad accusamus ipsum amet enim mollit iusto est sit irure excepteur, sunt labore. Eiusmod magna ex tempor aute eu proident quis, irure vero nulla lorem. Exercitation at tempor cupidatat dolore occaecat eiusmod. Veniam amet ullamco aliquip in ea dolor fugiat accusamus, anim do.' } }
}

export const MissingField = {
    args: { field: undefined }
};