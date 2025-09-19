// Utility para capturar e gerenciar parâmetros de tráfego
export class TrafficParamsManager {
  private static instance: TrafficParamsManager;
  private params: URLSearchParams;
  private originalParams: string;

  private constructor() {
    // Captura parâmetros da URL atual
    this.params = new URLSearchParams(window.location.search);
    this.originalParams = window.location.search;
    
    // Salva no localStorage para persistir durante a sessão
    this.saveToStorage();
    
    console.log('🔍 Traffic Params captured:', this.getAllParams());
  }

  public static getInstance(): TrafficParamsManager {
    if (!TrafficParamsManager.instance) {
      TrafficParamsManager.instance = new TrafficParamsManager();
    }
    return TrafficParamsManager.instance;
  }

  // Lista de parâmetros importantes para capturar
  private getImportantParams(): string[] {
    return [
      // UTM Parameters
      'utm_source',
      'utm_medium', 
      'utm_campaign',
      'utm_term',
      'utm_content',
      'utm_id',
      
      // Google Ads
      'gclid',
      'gclsrc',
      'gbraid',
      'wbraid',
      
      // Facebook/Meta
      'fbclid',
      'fb_action_ids',
      'fb_action_types',
      'fb_source',
      
      // TikTok
      'ttclid',
      
      // Microsoft/Bing
      'msclkid',
      
      // Twitter
      'twclid',
      
      // LinkedIn
      'li_fat_id',
      
      // Pinterest
      'epik',
      
      // Snapchat
      'ScCid',
      
      // Custom tracking
      'ref',
      'referrer',
      'source',
      'medium',
      'campaign',
      'ad_id',
      'adset_id',
      'creative_id',
      'placement',
      'device',
      'audience',
      'keyword',
      'matchtype',
      'network',
      'adposition',
      'target',
      'loc_interest_ms',
      'loc_physical_ms',
      
      // Quiz specific
      'quiz',
      'page',
      'step',
      'debug'
    ];
  }

  // Salva parâmetros no localStorage
  private saveToStorage(): void {
    const paramsObj = this.getAllParams();
    localStorage.setItem('traffic_params', JSON.stringify(paramsObj));
    localStorage.setItem('traffic_params_timestamp', Date.now().toString());
    localStorage.setItem('original_url', window.location.href);
  }

  // Recupera parâmetros do localStorage (caso a página tenha sido recarregada)
  private loadFromStorage(): Record<string, string> {
    try {
      const stored = localStorage.getItem('traffic_params');
      return stored ? JSON.parse(stored) : {};
    } catch (error) {
      console.warn('Error loading traffic params from storage:', error);
      return {};
    }
  }

  // Captura todos os parâmetros importantes
  public getAllParams(): Record<string, string> {
    const currentParams: Record<string, string> = {};
    const storedParams = this.loadFromStorage();
    
    // Primeiro, adiciona parâmetros armazenados
    Object.assign(currentParams, storedParams);
    
    // Depois, sobrescreve com parâmetros atuais (mais recentes têm prioridade)
    this.getImportantParams().forEach(param => {
      const value = this.params.get(param);
      if (value) {
        currentParams[param] = value;
      }
    });

    // Adiciona informações extras
    currentParams['timestamp'] = Date.now().toString();
    currentParams['user_agent'] = navigator.userAgent;
    currentParams['referrer'] = document.referrer || 'direct';
    currentParams['screen_resolution'] = `${screen.width}x${screen.height}`;
    currentParams['viewport'] = `${window.innerWidth}x${window.innerHeight}`;
    currentParams['timezone'] = Intl.DateTimeFormat().resolvedOptions().timeZone;
    currentParams['language'] = navigator.language;

    return currentParams;
  }

  // Constrói URL com todos os parâmetros
  public buildUrlWithParams(baseUrl: string): string {
    const url = new URL(baseUrl);
    const params = this.getAllParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value && value.trim() !== '') {
        url.searchParams.set(key, value);
      }
    });

    console.log('🚀 Built URL with params:', url.toString());
    return url.toString();
  }

  // Adiciona parâmetro customizado
  public addCustomParam(key: string, value: string): void {
    const params = this.getAllParams();
    params[key] = value;
    localStorage.setItem('traffic_params', JSON.stringify(params));
  }

  // Remove parâmetros expirados (mais de 30 dias)
  public cleanExpiredParams(): void {
    const timestamp = localStorage.getItem('traffic_params_timestamp');
    if (timestamp) {
      const age = Date.now() - parseInt(timestamp);
      const thirtyDays = 30 * 24 * 60 * 60 * 1000;
      
      if (age > thirtyDays) {
        localStorage.removeItem('traffic_params');
        localStorage.removeItem('traffic_params_timestamp');
        localStorage.removeItem('original_url');
        console.log('🧹 Cleaned expired traffic params');
      }
    }
  }

  // Debug: mostra todos os parâmetros
  public debugParams(): void {
    console.group('🔍 Traffic Parameters Debug');
    console.log('Original URL:', localStorage.getItem('original_url'));
    console.log('Current URL:', window.location.href);
    console.log('All Params:', this.getAllParams());
    console.log('Stored Params:', this.loadFromStorage());
    console.groupEnd();
  }
}

// Função helper para usar facilmente
export const getTrafficManager = (): TrafficParamsManager => {
  return TrafficParamsManager.getInstance();
};

// Função para construir URL da VSL com parâmetros
export const buildVSLUrl = (baseVslUrl: string): string => {
  const manager = getTrafficManager();
  return manager.buildUrlWithParams(baseVslUrl);
};

// URL padrão da VSL para InfoTrendNews
export const getDefaultVSLUrl = (): string => {
  return 'https://vsl.infotrendnews.online/senatorfinalgads';
};

// Auto-inicializa quando o módulo é importado
if (typeof window !== 'undefined') {
  // Limpa parâmetros expirados
  TrafficParamsManager.getInstance().cleanExpiredParams();
}