import http from "@/request/index";

export interface LoginParams {
    userName: string
    password: string
}

export interface LoginResponse {
    token: string
}

export const login = (data: LoginParams) => {
    return http.post<LoginParams,LoginResponse>('/login', data)
}

// 页面中调用
// const res = await login(formData)
// console.log(res.token)