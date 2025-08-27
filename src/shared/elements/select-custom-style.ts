export const selectCustomStyles = {
    control: (base: any, state: any) => ({
        ...base,
        backgroundColor: '#000',
        borderColor: state.isFocused ? '#555' : '#333',
        color: '#fff',
        padding: '2px',
        borderRadius: '6px',
        fontSize: '14px',
        boxShadow: 'none',
        '&:hover': {
            borderColor: '#555',
        },
    }),
    menu: (base: any) => ({
        ...base,
        backgroundColor: '#111',
        borderRadius: '6px',
        color: '#fff',
    }),
    option: (base: any, state: any) => ({
        ...base,
        backgroundColor: state.isFocused ? '#333' : '#111',
        color: '#fff',
        cursor: 'pointer',
    }),
    singleValue: (base: any) => ({
        ...base,
        color: '#fff',
    }),
    multiValue: (base: any) => ({
        ...base,
        backgroundColor: '#222',
        color: '#fff',
    }),
    multiValueLabel: (base: any) => ({
        ...base,
        color: '#fff',
    }),
    multiValueRemove: (base: any) => ({
        ...base,
        color: '#fff',
        ':hover': {
            backgroundColor: '#d9534f',
            color: '#fff',
        },
    }),
};
