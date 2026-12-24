export const contactEmail = "viabiancacelis@gmail.com";

// Paste the Web3Forms access key between the quotes. It is meant to be public: it can only send mail to its owner.
const accessKey = "3ba2b276-25da-4015-baec-a725b45242b5";

export const web3formsKey: string = import.meta.env.VITE_WEB3FORMS_KEY || accessKey;
