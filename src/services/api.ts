import { Lead, Client, Project, Task, TimeEntry, Invoice, AuditLog, NotificationItem, User } from '../types';

const API_BASE = '/api';

async function fetchApi<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || `HTTP ${res.status}`);
  }
  return await res.json();
}

export const apiService = {
  // Auth
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    return fetchApi<{ user: User; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  // Leads
  async getLeads(): Promise<Lead[]> {
    return fetchApi<Lead[]>('/leads');
  },

  async createLead(leadData: Partial<Lead>, author: string): Promise<Lead> {
    return fetchApi<Lead>('/leads', {
      method: 'POST',
      body: JSON.stringify({ ...leadData, author }),
    });
  },

  async logCall(id: string, callData: { outcome: string; notes: string; followUpDate?: string; agent: string; duration?: string }): Promise<Lead> {
    return fetchApi<Lead>(`/leads/${id}/call`, {
      method: 'POST',
      body: JSON.stringify(callData),
    });
  },

  async qualifyLead(id: string, agent: string): Promise<Lead> {
    return fetchApi<Lead>(`/leads/${id}/qualify`, {
      method: 'POST',
      body: JSON.stringify({ agent }),
    });
  },

  async convertLead(id: string, dealValue: number, notes: string, agent: string): Promise<{ lead: Lead }> {
    return fetchApi<{ lead: Lead }>(`/leads/${id}/convert`, {
      method: 'POST',
      body: JSON.stringify({ dealValue, notes, agent }),
    });
  },

  // Users & Teams
  async getUsers(): Promise<User[]> {
    return fetchApi<User[]>('/users');
  },

  // Clients & Projects & Tasks
  async getClients(): Promise<Client[]> {
    return fetchApi<Client[]>('/clients');
  },
  async getProjects(): Promise<Project[]> {
    return fetchApi<Project[]>('/projects');
  },
  async getTasks(): Promise<Task[]> {
    return fetchApi<Task[]>('/tasks');
  },
  async updateTaskStatus(id: string, status: string): Promise<Task> {
    return fetchApi<Task>(`/tasks/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    });
  },

  // Time Entries
  async getTimeEntries(): Promise<TimeEntry[]> {
    return fetchApi<TimeEntry[]>('/time-entries');
  },
  async addTimeEntry(entry: Partial<TimeEntry>): Promise<TimeEntry> {
    return fetchApi<TimeEntry>('/time-entries', {
      method: 'POST',
      body: JSON.stringify(entry)
    });
  },

  // Invoices, Audit Logs, Notifications
  async getInvoices(): Promise<Invoice[]> {
    return fetchApi<Invoice[]>('/invoices');
  },
  async getAuditLogs(): Promise<AuditLog[]> {
    return fetchApi<AuditLog[]>('/audit-logs');
  },
  async getNotifications(): Promise<NotificationItem[]> {
    return fetchApi<NotificationItem[]>('/notifications');
  }
};
