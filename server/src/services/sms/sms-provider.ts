export interface SendSmsInput {
  to: string;
  message: string;
}

export interface SendSmsResult {
  success: boolean;
  providerRef?: string;
}

export interface ISmsProvider {
  send(input: SendSmsInput): Promise<SendSmsResult>;
}
