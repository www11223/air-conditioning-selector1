## 1. Architecture Design

```mermaid
flowchart TB
    subgraph Frontend
        A[React Components] --> B[State Management]
        B --> C[Calculation Engine]
        C --> D[Local Storage]
    end
    
    subgraph Data Layer
        E[Climate Database]
        F[Calculation Algorithms]
        G[Local History Storage]
    end
    
    Frontend --> Data Layer
```

**架构说明**：
- 纯前端应用，无后端依赖
- 计算引擎内置，数据本地存储
- 地域气候数据内置在前端

## 2. Technology Description

- **Frontend**: React@18 + TypeScript + TailwindCSS@3 + Vite
- **Initialization Tool**: vite-init (react-ts template)
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Icon Library**: Lucide React
- **Charting**: Chart.js + react-chartjs-2
- **Storage**: LocalStorage API

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| / | 首页，应用介绍和开始入口 |
| /calculator | 信息录入向导页面 |
| /result | 测算结果展示页面 |
| /plan | 详细选型方案页面 |

## 4. Data Model

### 4.1 Data Model Definition

```mermaid
erDiagram
    ROOM {
        string id PK
        string name
        number area
        string orientation
        boolean hasWestSun
        number westSunArea
    }
    
    HOUSE {
        string id PK
        string name
        number totalArea
        number floorHeight
        string insulation
        string city
        string climateZone
    }
    
    FAMILY {
        number members
        number dailyUsageHours
        string tempPreference
    }
    
    CALCULATION_RESULT {
        string id PK
        string houseId
        date createdAt
        number totalLoad
        array roomLoads
        array recommendations
        number estimatedCost
        number estimatedPowerConsumption
    }
```

### 4.2 Climate Database Structure

| Field | Type | Description |
|-------|------|-------------|
| city | string | 城市名称 |
| province | string | 省份 |
| climateZone | string | 气候分区（严寒/寒冷/夏热冬冷/夏热冬暖/温和） |
| designTemp | number | 夏季设计温度（℃） |
| humidity | number | 平均湿度（%） |
| coolingDays | number | 空调使用天数 |

## 5. Calculation Algorithm

### 5.1 热负荷计算公式

```
Q = Q1 + Q2 + Q3 + Q4 + Q5

其中：
Q1 = 围护结构传热耗热量
Q2 = 太阳辐射得热量
Q3 = 人体散热
Q4 = 照明散热
Q5 = 设备散热
```

### 5.2 围护结构传热耗热量

```
Q1 = K × A × ΔT

K = 围护结构传热系数
A = 围护结构面积
ΔT = 室内外温差
```

### 5.3 太阳辐射得热量

```
Q2 = F × J × A

F = 遮挡系数
J = 太阳辐射强度
A = 受辐射面积
```

### 5.4 匹数换算

```
1匹 ≈ 735W ≈ 2500W制冷量
制冷量(W) = 匹数 × 2500
```

## 6. Project Structure

```
src/
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ProgressBar.tsx
│   ├── RoomCard.tsx
│   ├── ResultCard.tsx
│   └── RecommendationCard.tsx
├── pages/
│   ├── Home.tsx
│   ├── Calculator.tsx
│   ├── Result.tsx
│   └── Plan.tsx
├── store/
│   └── calculatorStore.ts
├── utils/
│   ├── calculationEngine.ts
│   ├── climateData.ts
│   └── storage.ts
├── types/
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 7. Performance Optimization

- 计算引擎使用纯函数，无副作用
- 数据结构优化，减少重复计算
- 本地存储使用压缩格式
- 组件懒加载（按需加载）
- CSS优化，减少渲染开销

## 8. Security & Privacy

- 所有数据存储在本地，不上传服务器
- 不收集用户个人信息
- 使用HTTPS协议（部署时）
- 数据加密存储（可选）
