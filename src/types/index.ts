// Tipos de proyectos
export interface Technology {
  name: string;
  icon: string;
}

export type ProjectCategory = 'Web App' | 'Backend' | 'DevOps' | 'Automation' | 'Alura';

export interface Project {
  image: string;
  title: string;
  description: string;
  link: string;
  technologies: Technology[];
  category: ProjectCategory;
  featured: boolean;
}

// Tipos de skills
export type SkillLevel = 'Advanced' | 'Intermediate' | 'Beginner';

export interface Skill {
  name: string;
  icon: string;
  level: SkillLevel;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

// Tipos de educación y certificados
export interface EducationItem {
  id?: number;
  title: string;
  institution: string;
  duration: string;
  description: string;
  certificateLink?: string;
  certificate_link?: string;
  image?: string;
  display_order?: number;
  is_active?: boolean;
}

export interface CertificateItem {
  id?: number;
  title: string;
  institution: string;
  duration: string;
  description: string;
  link: string;
  category?: string;
  display_order?: number;
  is_active?: boolean;
}

// Tipos de formulario de contacto
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  projectIdea: string;
}

// Tipos de navegación
export interface NavLink {
  id: string;
  label: string;
  icon: string;
  href: string;
}
