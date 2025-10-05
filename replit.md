# Trading Bot Argentina - MERVAL & BCBA

Bot de trading profesional para operar letras, bonos y acciones argentinas con señales automáticas, análisis técnico y simulador de portafolio en tiempo real.

## Descripción General

Aplicación full-stack diseñada para traders e inversores del mercado argentino que desean:
- Monitorear precios en tiempo real del MERVAL y BCBA
- Recibir señales de trading basadas en indicadores técnicos
- Gestionar un portafolio virtual con simulación de operaciones
- Configurar alertas de precio personalizadas
- Practicar estrategias sin riesgo financiero

## Arquitectura del Proyecto

### Frontend (React + TypeScript)
- **Framework**: React 18 con TypeScript
- **Routing**: Wouter para navegación SPA
- **Styling**: Tailwind CSS + Shadcn UI (dark mode por defecto)
- **State Management**: TanStack Query v5 para datos del servidor
- **Charts**: Recharts para visualización de datos financieros
- **Forms**: React Hook Form + Zod para validación

### Backend (Node.js + Express)
- **Server**: Express.js con TypeScript
- **Storage**: In-memory storage (MemStorage) para desarrollo
- **Validation**: Zod schemas para validación de requests
- **API Integration**: Integración con APIs de mercado argentino (EODHD/Twelve Data)

### Estructura de Datos

#### Tipos de Activos
- **ACCION**: Acciones argentinas
- **BONO**: Bonos soberanos y corporativos
- **CEDEAR**: Certificados de Depósito Argentinos (acciones internacionales en ARS)
- **LETRA**: Letras del tesoro

#### Modelos Principales
- `MarketAsset`: Datos de mercado de activos
- `Portfolio`: Portafolio del usuario con posiciones
- `Alert`: Alertas de precio configurables
- `TradingSignal`: Señales de trading automáticas
- `Transaction`: Historial de operaciones

## Características Implementadas

### 📊 Dashboard
- Vista general del mercado con índices principales (MERVAL, BURCAP, M.AR)
- Tabla de activos destacados con ordenamiento
- Panel de señales de trading en tiempo real
- Estado del mercado (abierto/cerrado)

### 📈 Mercado
- Navegación por tipo de activo (Acciones, Bonos, CEDEARs, Letras)
- Gráficos interactivos con múltiples timeframes (1D, 1S, 1M, 3M, 1A, TODO)
- Panel de compra/venta con cálculo automático de totales
- Visualización de datos históricos

### 💼 Portfolio
- Resumen de métricas clave (valor total, ganancia/pérdida, efectivo)
- Gráfico de distribución de activos (pie chart)
- Tabla de posiciones con rendimiento individual
- Historial de transacciones recientes

### 🔔 Alertas
- Formulario de creación de alertas con condiciones (por encima/debajo)
- Lista de alertas activas con toggle enable/disable
- Eliminación de alertas
- Indicador visual cuando se activa una alerta

### 🧪 Simulador
- Portafolio virtual con capital inicial de $100,000 ARS
- Comparación de rendimiento simulado vs real
- Capacidad de reiniciar simulación
- Consejos y guías para usar el simulador

## Sistema de Diseño

### Colores (Dark Mode)
- **Background**: `222 15% 10%` - Deep charcoal base
- **Card**: `222 12% 14%` - Elevated surfaces
- **Primary**: `215 85% 50%` - Trustworthy blue para CTAs
- **Success**: `142 76% 50%` - Green para ganancias
- **Error**: `0 84% 60%` - Red para pérdidas
- **Warning**: `38 92% 50%` - Amber para alertas

### Tipografía
- **Sans**: Inter - Legibilidad excepcional para datos
- **Mono**: JetBrains Mono - Precios y números

### Espaciado
- Micro: `p-2, gap-2` - Filas de datos densas
- Standard: `p-4, gap-4` - Padding de cards
- Section: `p-6, gap-6` - Entre componentes mayores
- Large: `p-8, mb-8` - Márgenes de dashboard

## API Routes (Pendientes de Implementación)

### Mercado
- `GET /api/indices` - Índices de mercado (MERVAL, BURCAP, M.AR)
- `GET /api/assets/top` - Activos destacados
- `GET /api/assets?type={ACCION|BONO|CEDEAR|LETRA}` - Filtrar por tipo
- `GET /api/assets/:symbol/history` - Datos históricos

### Trading
- `GET /api/signals` - Señales de trading
- `POST /api/transactions` - Ejecutar operación

### Portfolio
- `GET /api/portfolio` - Portfolio del usuario
- `GET /api/portfolio/simulated` - Portfolio simulado
- `GET /api/transactions` - Historial de transacciones

### Alertas
- `GET /api/alerts` - Listar alertas
- `POST /api/alerts` - Crear alerta
- `PATCH /api/alerts/:id` - Actualizar alerta
- `DELETE /api/alerts/:id` - Eliminar alerta

## Integraciones Externas Requeridas

Para implementar funcionalidad completa, se necesita integrar con:

1. **EODHD (EOD Historical Data)** o **Twelve Data**
   - Datos históricos y en tiempo real del BCBA/BYMA
   - 164+ tickers incluyendo CEDEARs
   - Requiere API key

2. **Alpha Vantage** (alternativa)
   - Tier gratuito disponible
   - Cobertura global con soporte para mercados internacionales

## Próximos Pasos

### Fase 2: Backend Implementation
- [ ] Implementar integración con API de mercado argentino
- [ ] Crear endpoints para datos de mercado
- [ ] Implementar cálculo de indicadores técnicos (RSI, SMA, EMA, MACD)
- [ ] Sistema de generación de señales de trading
- [ ] Gestión de portafolio y transacciones simuladas
- [ ] Sistema de alertas con evaluación periódica

### Fase 3: Integration & Testing
- [ ] Conectar frontend con backend
- [ ] Implementar actualización de precios en tiempo real
- [ ] Estados de carga y error elegantes
- [ ] Testing end-to-end de funcionalidad MVP
- [ ] Optimizaciones de performance

## Comandos de Desarrollo

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# El servidor corre en http://localhost:5000
```

## Notas Importantes

- El mercado argentino opera de 11:00 a 17:00 hora Argentina (GMT-3)
- Los CEDEARs permiten invertir en acciones internacionales sin necesidad de USD
- Las señales de trading son indicativas y no constituyen asesoramiento financiero
- El simulador utiliza datos reales del mercado pero las operaciones son virtuales

## Última Actualización

- **Fecha**: 2025-10-05
- **Estado**: Frontend completo, Backend pendiente
- **Próximo milestone**: Implementación de API routes y integración externa
