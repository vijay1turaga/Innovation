// Data service for managing user data with MongoDB backend
export interface Publication {
  _id?: string;
  userId: string;
  title: string;
  journal: string;
  year: number;
  sciIndexed: boolean;
  scopusIndexed: boolean;
  impactFactor: number;
  volume: string;
  pages: string;
  doi: string;
  citations: number;
}

export interface Patent {
  _id?: string;
  userId: string;
  title: string;
  inventors: string[];
  type: string;
  applicationNumber: string;
  status: string;
  filedDate: string;
  grantDate?: string;
  applicant: string;
  collaborator?: string;
  techTransferred: boolean;
}

export interface Commercialization {
  _id?: string;
  userId: string;
  technology: string;
  linkedPatent?: string;
  licensee: string;
  yearOfLicensing: number;
  revenueGenerated: number;
  type: string;
  status: string;
}

export interface UserData {
  publications: Publication[];
  patents: Patent[];
  commercializations: Commercialization[];
  googleScholarLink?: string;
}

class DataService {
  private readonly API_BASE_URL = 'http://localhost:5000/api';
  private readonly USER_ID = 'default-user'; // In real app, get from auth

  async getUserData(): Promise<UserData> {
    try {
      const [publications, patents, commercializations] = await Promise.all([
        this.getPublications(),
        this.getPatents(),
        this.getCommercializations()
      ]);

      return {
        publications,
        patents,
        commercializations
      };
    } catch (error) {
      console.error('Error fetching user data:', error);
      return {
        publications: [],
        patents: [],
        commercializations: []
      };
    }
  }

  async getPublications(): Promise<Publication[]> {
    try {
      const response = await fetch(`${this.API_BASE_URL}/publications/${this.USER_ID}`);
      if (!response.ok) throw new Error('Failed to fetch publications');
      return await response.json();
    } catch (error) {
      console.error('Error fetching publications:', error);
      return [];
    }
  }

  async getPatents(): Promise<Patent[]> {
    try {
      const response = await fetch(`${this.API_BASE_URL}/patents/${this.USER_ID}`);
      if (!response.ok) throw new Error('Failed to fetch patents');
      return await response.json();
    } catch (error) {
      console.error('Error fetching patents:', error);
      return [];
    }
  }

  async getCommercializations(): Promise<Commercialization[]> {
    try {
      const response = await fetch(`${this.API_BASE_URL}/commercializations/${this.USER_ID}`);
      if (!response.ok) throw new Error('Failed to fetch commercializations');
      return await response.json();
    } catch (error) {
      console.error('Error fetching commercializations:', error);
      return [];
    }
  }

  async addPublication(publication: Omit<Publication, '_id' | 'userId'>): Promise<Publication> {
    const newPublication = {
      ...publication,
      userId: this.USER_ID
    };

    const response = await fetch(`${this.API_BASE_URL}/publications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newPublication),
    });

    if (!response.ok) throw new Error('Failed to add publication');
    return await response.json();
  }

  async addPatent(patent: Omit<Patent, '_id' | 'userId'>): Promise<Patent> {
    const newPatent = {
      ...patent,
      userId: this.USER_ID
    };

    const response = await fetch(`${this.API_BASE_URL}/patents`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newPatent),
    });

    if (!response.ok) throw new Error('Failed to add patent');
    return await response.json();
  }

  async addCommercialization(commercialization: Omit<Commercialization, '_id' | 'userId'>): Promise<Commercialization> {
    const newCommercialization = {
      ...commercialization,
      userId: this.USER_ID
    };

    const response = await fetch(`${this.API_BASE_URL}/commercializations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newCommercialization),
    });

    if (!response.ok) throw new Error('Failed to add commercialization');
    return await response.json();
  }

  async updatePublication(id: string, updates: Partial<Publication>): Promise<void> {
    const response = await fetch(`${this.API_BASE_URL}/publications/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    });

    if (!response.ok) throw new Error('Failed to update publication');
  }

  async updatePatent(id: string, updates: Partial<Patent>): Promise<void> {
    const response = await fetch(`${this.API_BASE_URL}/patents/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    });

    if (!response.ok) throw new Error('Failed to update patent');
  }

  async updateCommercialization(id: string, updates: Partial<Commercialization>): Promise<void> {
    const response = await fetch(`${this.API_BASE_URL}/commercializations/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    });

    if (!response.ok) throw new Error('Failed to update commercialization');
  }

  async deletePublication(id: string): Promise<void> {
    const response = await fetch(`${this.API_BASE_URL}/publications/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) throw new Error('Failed to delete publication');
  }

  async deletePatent(id: string): Promise<void> {
    const response = await fetch(`${this.API_BASE_URL}/patents/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) throw new Error('Failed to delete patent');
  }

  async deleteCommercialization(id: string): Promise<void> {
    const response = await fetch(`${this.API_BASE_URL}/commercializations/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) throw new Error('Failed to delete commercialization');
  }

  async saveUserData(data: UserData): Promise<void> {
    // This method is no longer needed with MongoDB
    // Individual CRUD operations handle data persistence
  }

  async initializeSampleData(): Promise<void> {
    try {
      const data = await this.getUserData();
      
      if (data.publications.length === 0 && data.patents.length === 0 && data.commercializations.length === 0) {
        // Add sample publications
        await this.addPublication({
          title: 'Energy-Efficient Routing in IoT Networks using Machine Learning',
          journal: 'IEEE Internet of Things Journal',
          year: 2024,
          sciIndexed: true,
          scopusIndexed: true,
          impactFactor: 10.23,
          volume: 'Vol. 9, Issue 4',
          pages: 'pp. 213–222',
          doi: 'https://doi.org/10.1109/JIOT.2022.123456',
          citations: 24,
        });

        await this.addPublication({
          title: 'Blockchain-based Security Framework for Smart Cities',
          journal: 'IEEE Transactions on Smart Grid',
          year: 2023,
          sciIndexed: true,
          scopusIndexed: true,
          impactFactor: 8.96,
          volume: 'Vol. 14, Issue 2',
          pages: 'pp. 1245–1258',
          doi: 'https://doi.org/10.1109/TSG.2023.789012',
          citations: 18,
        });

        // Add sample patents
        await this.addPatent({
          title: 'Smart Energy Monitoring System for IoT Devices',
          inventors: ['Dr. Sarah Johnson', 'Dr. R. Verma', 'Dr. M. Singh'],
          type: 'Indian',
          applicationNumber: 'IN202311002343',
          status: 'Granted',
          filedDate: '2023-08-15',
          grantDate: '2024-07-10',
          applicant: 'NIT Andhra Pradesh',
          collaborator: 'TechGrid Pvt Ltd',
          techTransferred: true,
        });

        // Add sample commercialization
        await this.addCommercialization({
          technology: 'IoT Agricultural Monitoring Node',
          linkedPatent: 'IN202311002343',
          licensee: 'AgroTech Solutions Pvt Ltd',
          yearOfLicensing: 2024,
          revenueGenerated: 200000,
          type: 'Licensing',
          status: 'Active',
        });
      }
    } catch (error) {
      console.error('Error initializing sample data:', error);
    }
  }
}

export const dataService = new DataService();
