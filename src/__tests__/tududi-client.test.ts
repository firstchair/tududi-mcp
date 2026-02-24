import axios from 'axios';
import { TududuClient } from '../tududi-client.js';

// Mock axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('TududuClient', () => {
  let client: TududuClient;
  let mockAxiosInstance: any;

  beforeAll(() => {
    process.env.LOG_LEVEL = 'silent';
  });

  beforeEach(() => {
    mockAxiosInstance = {
      get: jest.fn().mockResolvedValue({ data: {} }),
      post: jest.fn().mockResolvedValue({ data: {} }),
      patch: jest.fn().mockResolvedValue({ data: {} }),
      delete: jest.fn().mockResolvedValue({ data: {} }),
      defaults: { headers: { common: {} } },
      interceptors: {
        response: { use: jest.fn() },
      },
    };
    mockedAxios.create.mockReturnValue(mockAxiosInstance);
    client = new TududuClient('http://localhost:3002', 'test-api-key');
  });

  it('should create a client instance', () => {
    expect(client).toBeInstanceOf(TududuClient);
  });

  it('should have required methods', () => {
    expect(typeof client.listTasks).toBe('function');
    expect(typeof client.createTask).toBe('function');
    expect(typeof client.updateTask).toBe('function');
    expect(typeof client.deleteTask).toBe('function');
    expect(typeof client.completeTask).toBe('function');
    expect(typeof client.listProjects).toBe('function');
    expect(typeof client.createProject).toBe('function');
    expect(typeof client.listAreas).toBe('function');
    expect(typeof client.searchTasks).toBe('function');
  });

  describe('API routes', () => {
    it('listTasks should GET /api/v1/tasks', async () => {
      mockAxiosInstance.get.mockResolvedValue({ data: { tasks: [] } });
      await client.listTasks();
      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/api/v1/tasks');
    });

    it('getTask should GET /api/v1/task/:uid', async () => {
      mockAxiosInstance.get.mockResolvedValue({ data: {} });
      await client.getTask('abc123');
      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/api/v1/task/abc123');
    });

    it('createTask should POST /api/v1/task with name field', async () => {
      mockAxiosInstance.post.mockResolvedValue({ data: {} });
      await client.createTask({ title: 'My task', priority: 'high' });
      expect(mockAxiosInstance.post).toHaveBeenCalledWith('/api/v1/task', {
        name: 'My task',
        description: undefined,
        project_id: undefined,
        due_date: undefined,
        priority: 'high',
        tags: undefined,
      });
    });

    it('updateTask should PATCH /api/v1/task/:uid with snake_case fields', async () => {
      mockAxiosInstance.patch.mockResolvedValue({ data: {} });
      await client.updateTask('abc123', { title: 'Updated', dueDate: '2026-03-01' });
      expect(mockAxiosInstance.patch).toHaveBeenCalledWith('/api/v1/task/abc123', {
        name: 'Updated',
        due_date: '2026-03-01',
      });
    });

    it('updateTask should map completed to status', async () => {
      mockAxiosInstance.patch.mockResolvedValue({ data: {} });
      await client.updateTask('abc123', { completed: true });
      expect(mockAxiosInstance.patch).toHaveBeenCalledWith('/api/v1/task/abc123', {
        status: 'done',
      });
    });

    it('deleteTask should DELETE /api/v1/task/:uid', async () => {
      mockAxiosInstance.delete.mockResolvedValue({ data: {} });
      await client.deleteTask('abc123');
      expect(mockAxiosInstance.delete).toHaveBeenCalledWith('/api/v1/task/abc123');
    });

    it('completeTask should PATCH status to done', async () => {
      mockAxiosInstance.patch.mockResolvedValue({ data: {} });
      await client.completeTask('abc123');
      expect(mockAxiosInstance.patch).toHaveBeenCalledWith('/api/v1/task/abc123', {
        status: 'done',
      });
    });

    it('searchTasks should GET /api/v1/tasks with params', async () => {
      mockAxiosInstance.get.mockResolvedValue({ data: [] });
      await client.searchTasks({ query: 'test', priority: 'high' });
      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/api/v1/tasks', {
        params: { query: 'test', priority: 'high' },
      });
    });

    it('listProjects should GET /api/v1/projects', async () => {
      mockAxiosInstance.get.mockResolvedValue({ data: [] });
      await client.listProjects();
      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/api/v1/projects');
    });

    it('createProject should POST /api/v1/project (singular)', async () => {
      mockAxiosInstance.post.mockResolvedValue({ data: {} });
      await client.createProject({ name: 'My project' });
      expect(mockAxiosInstance.post).toHaveBeenCalledWith('/api/v1/project', { name: 'My project' });
    });

    it('listAreas should GET /api/v1/areas', async () => {
      mockAxiosInstance.get.mockResolvedValue({ data: [] });
      await client.listAreas();
      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/api/v1/areas');
    });

    it('createArea should POST /api/v1/areas', async () => {
      mockAxiosInstance.post.mockResolvedValue({ data: {} });
      await client.createArea({ name: 'My area' });
      expect(mockAxiosInstance.post).toHaveBeenCalledWith('/api/v1/areas', { name: 'My area' });
    });
  });
});
