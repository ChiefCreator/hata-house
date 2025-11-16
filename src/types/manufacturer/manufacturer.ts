export interface Manufacturer {
  Address: string;
  Address2: string | null;
  City: string;
  ContactEmail: string | null;
  ContactFax: string | null;
  ContactPhone: string | null;
  Country: string;
  DBAs: string | null;
  LastUpdated: string;
  ManufacturerTypes: ManufacturerType[];
  Mfr_CommonName: string | null;
  Mfr_ID: number;
  Mfr_Name: string;
  OtherManufacturerDetails: string | null;
  PostalCode: string;
  PrimaryProduct: string | null;
  PrincipalFirstName: string | null;
  PrincipalLastName: string | null;
  PrincipalPosition: string | null;
  StateProvince: string;
  SubmittedName: string | null;
  SubmittedOn: string;
  SubmittedPosition: string | null;
}

export interface ManufacturerType {
  Name: string;
}