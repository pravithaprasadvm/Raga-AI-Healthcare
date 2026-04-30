// Mock User Interface matching Firebase User signature where possible
export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

// Delayed helper to simulate network latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class MockAuthService {
  static async signInWithEmailAndPassword(email: string, password: string): Promise<{ user: User }> {
    await delay(1200); // simulate network
    if (email === "demo@raaga.ai" && password === "raaga2026") {
      return {
        user: {
          uid: "mock-user-123",
          email: "demo@raaga.ai",
          displayName: "Dr. Demo User",
          photoURL: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
        }
      };
    }
    throw new Error("auth/user-not-found");
  }

  static async signOut(): Promise<void> {
    await delay(500);
    // clean up local mock session if any
  }

  static async registerUser(email: string, _password: string):Promise<{user: User}> {
      await delay(1500)
      return {
        user: {
          uid: "mock-user-" + Math.floor(Math.random() * 100000),
          email,
          displayName: "New Doctor",
          photoURL: null
        }
      }
  }
}
