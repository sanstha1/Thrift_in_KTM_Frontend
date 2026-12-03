const API_URL = process.env.NEXT_PUBLIC_API_URL;

export class ApiError extends Error {
    constructor(
        public status:number,
        message:string,
        public details?:{
            field:string;
            message:string
        }[]
    ){
        super(message);
    }
}

export async function apiFetch<T>(path:string,options:RequestInit={}):Promise<T>{
    const res = await fetch(`${API_URL}${path}`,{
        ...options,
        credentials:"include", //let's the browser send and receive the login cookie
        headers:{"Content-Type":"application/json", ...options.headers},
    });

    const body = await res.json().catch(() => null);

    if(!res.ok){
        throw new ApiError(
            res.status,
            body?.error?.message ?? "Something went wrong",
            body?.error?.details
        );
    }
    return body.data as T;
}