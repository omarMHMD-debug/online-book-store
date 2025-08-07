export interface Book {
  uuid: string;
  title: string;
  ISBN: string;
  author: string;
  publisher: string;
  bookFileName: string | null;
  imageName: string | null;
  numOfCopies: number;
  summary: string;
  category: string;
  delete?:string;
}

export interface bookFile {
  uuid: string;
  title: string;
  ISBN: string;
  author: string;
  publisher: string;
  coverImageFile: File | null;
  summary: string;
}

export interface user {
  firstName: string;
  lastName: string;
  username: string;
  password: string;
  contact: string;
  role: string;
  dateOfBirth: string;
  gender: string;
  fileName: string;
  imageName?:string;
}

export interface deleteUserResponse {
  message: string;
}

enum GENDER {
  male = 'male',
  female = 'female',
}

export interface bulkUsers {
  fName: string;
  lName: string;
  password: string;
  mPhone: number;
  gender: GENDER;
  role: string;
  username: string;
}
