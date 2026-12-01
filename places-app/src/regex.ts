export const USERNAME_REGEX = /^[A-Za-z0-9_]{3,20}$/;


export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,64}$/;


export const LATITUDE_REGEX = /^[-+]?(?:90(?:\.0+)?|[0-8]?\d(?:\.\d+)?)$/;


export const LONGITUDE_REGEX = /^[-+]?(?:180(?:\.0+)?|(?:1[0-7]\d|[1-9]?\d)(?:\.\d+)?)$/;  


export const regexes = {
    username: (v: string) => USERNAME_REGEX.test(v) ? '' : 'Username must be 3-20 characters: letters, numbers or underscore.',
    password: (v: string) => PASSWORD_REGEX.test(v) ? '' : 'Password must be 8-64 characters with upper and lower case letters, a number and a special character.',
    latitude: (v: string) => LATITUDE_REGEX.test(v.trim()) ? '' : 'Latitude must be a number between -90 and 90.',
    longitude: (v: string) => LONGITUDE_REGEX.test(v.trim()) ? '' : 'Longitude must be a number between -180 and 180.',
};