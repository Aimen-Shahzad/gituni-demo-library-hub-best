export interface Member {
  id: string;
  name: string;
  email: string;
  joinedAt: Date;
}

export interface CreateMemberInput {
  name: string;
  email: string;
}
