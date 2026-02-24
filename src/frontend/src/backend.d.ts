import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Project {
    id: string;
    title: string;
    thumbnailUrl: string;
    description: string;
    timestamp: bigint;
    category: string;
    videoUrl: string;
}
export interface ContactSubmission {
    id: string;
    projectType: string;
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
}
export interface backendInterface {
    createContactSubmission(name: string, email: string, projectType: string, message: string): Promise<ContactSubmission>;
    createProject(title: string, description: string, thumbnailUrl: string, videoUrl: string, category: string): Promise<Project>;
    deleteProject(id: string): Promise<void>;
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getAllProjects(): Promise<Array<Project>>;
    getProjectsByCategory(category: string): Promise<Array<Project>>;
    updateProject(id: string, title: string, description: string, thumbnailUrl: string, videoUrl: string, category: string): Promise<Project>;
}
