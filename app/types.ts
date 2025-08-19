export type Privacy = "public" | "invite";

export type CreatePotForm = {
  title: string;
  target: string; 
  deadline?: string; 
  privacy: Privacy;
  nftFile?: File | null;
};
