export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
    }).format(amount);
};

export const validateInput = (input: string, type: 'email' | 'phone' | 'text'): boolean => {
    const patterns: { [key: string]: RegExp } = {
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^\+?[1-9]\d{1,14}$/,
        text: /^.+$/,
    };
    return patterns[type].test(input);
};