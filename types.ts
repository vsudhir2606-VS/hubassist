
export interface Customer {
  id: string;
  name: string;
  address: string;
}

export interface RPL {
  id: string;
  name: string;
  address: string;
}

export interface Country {
  name: string;
  code: string;
  region: 'APJ' | 'EMEA' | 'AMS';
}

export interface Comment {
  id: string;
  text: string;
}

export interface AprvData {
  id: string;
  applyingFor: string;
  approval: string;
  additionalComments: string;
  remarks: string;
}
