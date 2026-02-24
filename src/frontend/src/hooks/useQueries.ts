import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";
import type { Project, ContactSubmission } from "../backend";

export function useGetAllProjects() {
  const { actor, isFetching } = useActor();
  return useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProjects();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProjectsByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Project[]>({
    queryKey: ["projects", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category === "All") {
        return actor.getAllProjects();
      }
      return actor.getProjectsByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateProject() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      title: string;
      description: string;
      thumbnailUrl: string;
      videoUrl: string;
      category: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createProject(
        data.title,
        data.description,
        data.thumbnailUrl,
        data.videoUrl,
        data.category
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}

export function useUpdateProject() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: string;
      title: string;
      description: string;
      thumbnailUrl: string;
      videoUrl: string;
      category: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateProject(
        data.id,
        data.title,
        data.description,
        data.thumbnailUrl,
        data.videoUrl,
        data.category
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}

export function useDeleteProject() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteProject(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}

export function useCreateContactSubmission() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      projectType: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createContactSubmission(
        data.name,
        data.email,
        data.projectType,
        data.message
      );
    },
  });
}

export function useGetAllContactSubmissions() {
  const { actor, isFetching } = useActor();
  return useQuery<ContactSubmission[]>({
    queryKey: ["contactSubmissions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllContactSubmissions();
    },
    enabled: !!actor && !isFetching,
  });
}
