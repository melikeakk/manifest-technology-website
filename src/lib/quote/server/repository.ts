import "server-only";
import type { QuoteRequest } from "../types";

/**
 * Talep deposu arayüzü. İlk aşamada veritabanı yok: talepler e-posta (ve isteğe bağlı webhook) ile iletilir.
 * İleride talepleri yönetmek için bu arayüzü uygulayan bir depo (ör. Postgres/Neon, Supabase, Airtable)
 * yazıp `quoteRepository` değişkenine atamanız yeterli; API ve form değişmez.
 */
export interface QuoteRepository {
  save(quote: QuoteRequest): Promise<void>;
}

class NoopRepository implements QuoteRepository {
  async save() {
    /* Kalıcı depo henüz yapılandırılmadı. */
  }
}

export const quoteRepository: QuoteRepository = new NoopRepository();
