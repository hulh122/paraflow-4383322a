import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { BoxSeries, DrawingState, DrawingResult } from '../types';

// Mock data based on the HTML design
const spaceSeriesData: BoxSeries = {
  id: 'space-adventure',
  name: '星际探险限定系列',
  description: 'Labubu太空探险家',
  price: 69,
  image: 'https://static-dev.paraflowcontent.com/public/resource/image/5f07d079-b3e0-45ba-835a-97e26bad6639.jpeg',
  items: [
    {
      id: '1',
      name: '太空船长',
      rarity: 'rare',
      probability: 5,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg',
      description: '全球限量发售，仅1000个'
    },
    {
      id: '2', 
      name: '星际探险家',
      rarity: 'limited',
      probability: 15,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg',
      description: '全球限量发售，仅1000个'
    },
    {
      id: '3',
      name: '星球守护者', 
      rarity: 'common',
      probability: 30,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg'
    },
    {
      id: '4',
      name: '银河旅行者',
      rarity: 'common', 
      probability: 50,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg'
    }
  ]
};

const getRarityColor = (rarity: string, name: string) => {
  switch (rarity) {
    case 'rare': return 'text-pink-400';
    case 'limited': return 'text-blue-400';
    case 'common': return name === '星球守护者' ? 'text-green-400' : 'text-yellow-400';
    default: return 'text-gray-400';
  }
};

const getRarityBgColor = (rarity: string, name: string) => {
  switch (rarity) {
    case 'rare': return 'bg-pink-400';
    case 'limited': return 'bg-blue-400';
    case 'common': return name === '星球守护者' ? 'bg-green-400' : 'bg-yellow-400';
    default: return 'bg-gray-400';
  }
};

function BoxDrawing() {
  const navigate = useNavigate();
  const [drawingState, setDrawingState] = useState<DrawingState>('ready');
  const [result, setResult] = useState<DrawingResult | null>(null);

  const performDraw = () => {
    setDrawingState('drawing');
    
    // Simulate drawing animation delay
    setTimeout(() => {
      // Weighted random selection based on probabilities
      const random = Math.random() * 100;
      let cumulativeProbability = 0;
      
      const drawnItem = spaceSeriesData.items.find(item => {
        cumulativeProbability += item.probability;
        return random <= cumulativeProbability;
      }) || spaceSeriesData.items[spaceSeriesData.items.length - 1];

      setResult({
        item: drawnItem,
        timestamp: new Date()
      });
      setDrawingState('result');
    }, 2000);
  };

  const resetDraw = () => {
    setDrawingState('ready');
    setResult(null);
  };

  return (
    <div className="labubu-app flex relative flex-col justify-between w-[390px] min-h-[844px] font-[-apple-system,BlinkMacSystemFont,'Segoe UI']" style={{ lineHeight: 1.4 }}>
      {/* Status Bar */}
      <div>
        <div className="text-sm flex justify-between items-center h-11 pr-6 pl-6 font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
          <div className="time">9:41</div>
          <div className="text-xs flex" style={{ rowGap: '0.375rem', columnGap: '0.375rem' }}>
            <i className="fas fa-signal-perfect"></i>
            <i className="fas fa-wifi-strong"></i>
            <i className="fas fa-battery-three-quarters"></i>
          </div>
        </div>

        {/* Header */}
        <header className="flex justify-between items-center h-14 pr-6 pl-6" style={{ paddingTop: '0.375rem', paddingBottom: '0.375rem' }}>
          <div className="flex items-center">
            <button 
              className="flex justify-center items-center w-8 h-8 mr-2"
              onClick={() => navigate('/')}
            >
              <i className="fas fa-chevron-left text-lg" style={{ color: 'rgba(61, 57, 72, 1)' }}></i>
            </button>
            <div>
              <h1 className="text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                {spaceSeriesData.name}
              </h1>
              <p className="text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                {spaceSeriesData.description}
              </p>
            </div>
          </div>
          <div className="bg-transparent flex justify-center items-center w-8 h-8">
            <i className="fas fa-history" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-col pr-6 pl-6">
          {/* Probability Section */}
          <div className="mb-5 pt-4 pr-4 pb-4 pl-4 rounded-3xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
            <h2 className="mb-3 text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
              抽盒概率
            </h2>
            
            {spaceSeriesData.items.map((item, index) => (
              <div key={item.id} className={`${index < spaceSeriesData.items.length - 1 ? 'mb-3' : 'mb-1'}`}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[14px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                    {item.name} ({item.rarity === 'rare' ? '稀有' : item.rarity === 'limited' ? '限定' : '普通'})
                  </span>
                  <span className={`text-[12px] font-medium ${getRarityColor(item.rarity, item.name)}`}>
                    {item.probability}%
                  </span>
                </div>
                <div className="probability-bar w-full" style={{ backgroundColor: 'rgba(241, 242, 246, 1)' }}>
                  <div 
                    className={`probability-bar ${getRarityBgColor(item.rarity, item.name)}`}
                    style={{ width: `${item.probability}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Animation/Drawing Area */}
          {drawingState !== 'result' && (
            <div className="flex flex-col items-center mb-5 pt-4 pr-4 pb-4 pl-4 rounded-3xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
              <div className="flex justify-center items-center w-[240px] h-[240px] mb-4">
                <img 
                  src={spaceSeriesData.image}
                  alt="彩色神秘盒子，星际主题的Labubu潮玩盒子，带有星星和宇宙元素装饰"
                  className={`w-[240px] h-[240px] object-cover ${drawingState === 'drawing' ? 'animate-bounce' : ''}`}
                />
              </div>
              <div className="text-center">
                <h3 className="mb-2 text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                  {drawingState === 'drawing' ? '正在抽取中...' : '准备好开启你的太空探险了吗？'}
                </h3>
                <p className="text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                  {drawingState === 'drawing' ? '请稍候，正在为你抽取专属Labubu' : '点击下方按钮，揭晓你的专属Labubu'}
                </p>
              </div>
            </div>
          )}

          {/* Result Area */}
          {drawingState === 'result' && result && (
            <div className="flex flex-col items-center mb-5 pt-4 pr-4 pb-4 pl-4 rounded-3xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
              <div className="bounce-animation flex justify-center items-center w-[240px] h-[240px] mb-4">
                <img 
                  src={result.item.image}
                  alt="限定版太空Labubu玩偶"
                  className="w-[240px] h-[240px] object-cover"
                />
              </div>
              <div className="text-center mb-4">
                <div className="flex justify-center mb-1">
                  <span className="pr-2 pl-2 rounded-full text-[10px] text-white" 
                        style={{ 
                          backgroundColor: result.item.rarity === 'limited' ? 'rgba(123, 204, 248, 1)' : 
                                         result.item.rarity === 'rare' ? 'rgba(255, 143, 171, 1)' :
                                         'rgba(130, 224, 170, 1)',
                          paddingTop: '0.125rem', 
                          paddingBottom: '0.125rem' 
                        }}>
                    {result.item.rarity === 'rare' ? '稀有款' : result.item.rarity === 'limited' ? '限定款' : '普通款'}
                  </span>
                </div>
                <h3 className="mb-1 text-[20px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                  恭喜！欧气爆发！
                </h3>
                <h4 className="mb-2 text-[16px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>
                  你获得了「{result.item.name}」
                </h4>
                <p className="text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                  {result.item.description || '恭喜获得这个可爱的Labubu！'}
                </p>
              </div>
              <div className="flex gap-3">
                <button 
                  className="pt-2 pr-4 pb-2 pl-4 border border-solid border-[1px] rounded-2xl text-[14px] font-medium"
                  style={{ 
                    backgroundColor: 'rgba(255, 255, 255, 1)', 
                    color: 'rgba(163, 136, 238, 1)',
                    borderColor: 'rgba(163, 136, 238, 1)'
                  }}
                >
                  加入收藏
                </button>
                <button 
                  className="pt-2 pr-4 pb-2 pl-4 rounded-2xl text-[14px] font-medium"
                  style={{ 
                    backgroundColor: 'rgba(163, 136, 238, 1)', 
                    color: 'rgba(255, 255, 255, 1)' 
                  }}
                >
                  立即寄出
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Bottom Action Area */}
      <div className="flex flex-col mt-6">
        <div className="pr-6 pb-6 pl-6">
          <button 
            className="shine-effect overflow-hidden flex relative justify-center items-center w-full pt-4 pb-4 rounded-2xl text-[16px] font-medium"
            style={{ 
              backgroundColor: 'rgba(163, 136, 238, 1)', 
              color: 'rgba(255, 255, 255, 1)' 
            }}
            onClick={drawingState === 'ready' ? performDraw : resetDraw}
            disabled={drawingState === 'drawing'}
          >
            <span style={{ zIndex: 10 }}>
              {drawingState === 'ready' ? `立即抽取 ¥${spaceSeriesData.price}` :
               drawingState === 'drawing' ? '抽取中...' : '再抽一次'}
            </span>
          </button>
        </div>
        <div className="flex justify-center items-center h-[34px]" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
          <div className="home-indicator w-[134px] h-[5px] rounded-[3px]"></div>
        </div>
      </div>
    </div>
  );
}

export default BoxDrawing;