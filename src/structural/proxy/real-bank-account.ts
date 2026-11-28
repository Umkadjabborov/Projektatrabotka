import { BankAccount } from './bank-account.interface.js';

/**
 * RealBankAccount — pul yechish operatsiyasini bajaradigan haqiqiy bank hisobi.
 * BankAccount interfeysini amalga oshiradi.
 */
export class RealBankAccount implements BankAccount {
  private balance: number;

  constructor(
    private readonly accountNumber: string,
    private readonly accountHolder: string,
    initialBalance = 0,
  ) {
    this.balance = initialBalance;
  }

  /**
   * Haqiqiy hisobdan pul yechish operatsiyasi
   * @param amount Yechilishi kerak bo'lgan mablag'
   * @returns Operatsiya muvaffaqiyatli yakunlansa true, aks holda false
   */
  public withdraw(amount: number): boolean {
    console.log(`[RealBankAccount] Hisobdan ($${amount}) pul yechish operatsiyasi bajarilmoqda...`);

    if (!Number.isFinite(amount) || amount <= 0) {
      console.log('[RealAccount] Xato: summa musbat son bo‘lishi kerak');
      return false;
    }

    if (amount > this.balance) {
      console.log(`[RealAccount] Yetarli mablag‘ yo‘q (balans: ${this.balance})`);
      return false;
    }

    this.balance -= amount;
    console.log(`[RealAccount] ${amount} yechildi; qolgan balans: ${this.balance}`);
    return true;
  }

  /**
   * Hisob balansini qaytaradi
   */
  public getBalance(): number {
    return this.balance;
  }

  /**
   * Hisob raqamini qaytaradi
   */
  public getAccountNumber(): string {
    return this.accountNumber;
  }

  /**
   * Hisob egasini qaytaradi
   */
  public getAccountHolder(): string {
    return this.accountHolder;
  }
}
