import { Link } from 'react-router-dom';

function Boxes() {
  return (
    <div className="labubu-app flex relative flex-col justify-between w-[390px] min-h-[844px] font-[-apple-system,BlinkMacSystemFont,'Segoe UI']" style={{ lineHeight: 1.4 }}>
      <div>
        {/* Status Bar */}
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
            <div className="flex justify-center items-center w-8 h-8 mr-2">
              <i className="fas fa-gift text-2xl" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
            </div>
            <h1 className="text-[20px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>盲盒抽盒</h1>
          </div>
          <div className="bg-transparent flex justify-center items-center w-8 h-8">
            <i className="fas fa-history" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-col pr-6 pl-6">
          {/* New Series Section */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>新品系列</h2>
              <a href="#" className="flex items-center text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                <span>查看全部</span>
                <i className="fas fa-chevron-right text-xs ml-1"></i>
              </a>
            </div>
            <div className="overflow-x-auto flex gap-4 pb-2">
              <div className="overflow-hidden min-w-[140px] rounded-3xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
                <div className="overflow-hidden w-[140px] h-[140px]">
                  <img 
                    src="https://static-dev.paraflowcontent.com/public/resource/image/0bbcaba2-69ec-4c32-a568-7947044fbe3f.jpeg"
                    alt="粉色星空限量版Labubu玩偶，大眼睛可爱造型，背景有闪亮星星"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-3 pr-3 pb-3 pl-3">
                  <h3 className="overflow-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                    星空梦境系列
                  </h3>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>¥69</span>
                    <div className="pr-2 pl-2 rounded-full text-[10px] text-white" style={{ backgroundColor: 'rgba(163, 136, 238, 1)', paddingTop: '0.125rem', paddingBottom: '0.125rem' }}>
                      稀有款5%
                    </div>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden min-w-[140px] rounded-3xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
                <div className="overflow-hidden w-[140px] h-[140px]">
                  <img 
                    src="https://static-dev.paraflowcontent.com/public/resource/image/7bef08e3-8f94-4ca3-9a06-1f68ee8dd953.jpeg"
                    alt="海洋世界Labubu系列，蓝色水晶质感玩偶，波浪元素装饰"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-3 pr-3 pb-3 pl-3">
                  <h3 className="overflow-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                    海洋世界系列
                  </h3>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>¥79</span>
                    <div className="pr-2 pl-2 rounded-full text-[10px] text-white" style={{ backgroundColor: 'rgba(123, 204, 248, 1)', paddingTop: '0.125rem', paddingBottom: '0.125rem' }}>
                      限量款
                    </div>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden min-w-[140px] rounded-3xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
                <div className="overflow-hidden w-[140px] h-[140px]">
                  <img 
                    src="https://static-dev.paraflowcontent.com/public/resource/image/ecd23712-dd92-4b8f-a42b-1f7559f386c1.jpeg"
                    alt="糖果仙境Labubu系列，粉色和紫色渐变色彩，甜蜜可爱风格"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-3 pr-3 pb-3 pl-3">
                  <h3 className="overflow-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                    糖果仙境系列
                  </h3>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>¥59</span>
                    <div className="pr-2 pl-2 rounded-full text-[10px] text-white" style={{ backgroundColor: 'rgba(255, 143, 171, 1)', paddingTop: '0.125rem', paddingBottom: '0.125rem' }}>
                      预售中
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hot Series Section */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>热门系列</h2>
              <a href="#" className="flex items-center text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                <span>查看全部</span>
                <i className="fas fa-chevron-right text-xs ml-1"></i>
              </a>
            </div>
            
            <div className="overflow-hidden mb-4 rounded-3xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
              <div className="overflow-hidden w-full h-[200px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/5503032d-89d7-4dec-86de-00ca7955f623.jpeg"
                  alt="太空探险系列Labubu，多个小怪物穿着宇航服的场景，星际背景"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-4 pr-4 pb-4 pl-4">
                <h3 className="mb-1 text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>太空探险系列</h3>
                <p className="mb-3 text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>限量发售1000个，含金色特殊款</p>
                <div className="flex justify-between items-center">
                  <span className="text-[14px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>¥69起</span>
                  <Link 
                    to="/box-drawing"
                    className="pt-2 pr-4 pb-2 pl-4 rounded-2xl text-[12px] text-white"
                    style={{ backgroundColor: 'rgba(163, 136, 238, 1)' }}
                  >
                    立即抽盒
                  </Link>
                </div>
              </div>
            </div>

            <div className="overflow-hidden mb-4 rounded-3xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
              <div className="overflow-hidden w-full h-[200px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/768729d3-fb5a-4946-af44-16583fdc0435.jpeg"
                  alt="万圣节限定Labubu系列，橙色和黑色主题的怪物玩偶群，南瓜装饰"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-4 pr-4 pb-4 pl-4">
                <h3 className="mb-1 text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>万圣节限定系列</h3>
                <p className="mb-3 text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>南瓜主题，隐藏荧光款概率10%</p>
                <div className="flex justify-between items-center">
                  <span className="text-[14px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>¥59起</span>
                  <button className="pt-2 pr-4 pb-2 pl-4 rounded-2xl text-[12px] text-white" style={{ backgroundColor: 'rgba(163, 136, 238, 1)' }}>
                    立即抽盒
                  </button>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
              <div className="overflow-hidden w-full h-[200px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/cc960a4a-03b8-4a09-94bb-4c77fbe744e9.jpeg"
                  alt="春日花园系列Labubu，绿色和粉色为主色调，花朵装饰，清新自然风格"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-4 pr-4 pb-4 pl-4">
                <h3 className="mb-1 text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>春日花园系列</h3>
                <p className="mb-3 text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>四种花色可集齐，稀有款概率15%</p>
                <div className="flex justify-between items-center">
                  <span className="text-[14px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>¥69起</span>
                  <button className="pt-2 pr-4 pb-2 pl-4 rounded-2xl text-[12px] text-white" style={{ backgroundColor: 'rgba(163, 136, 238, 1)' }}>
                    立即抽盒
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Bottom Navigation */}
      <div className="flex flex-col mt-6">
        <nav className="flex justify-around items-center pt-6 pr-6 pb-6 pl-6" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
          <Link to="/" className="flex flex-col items-center" style={{ flexBasis: '0%' }}>
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-house" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            </div>
            <span className="mt-1 text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>首页</span>
          </Link>
          <Link to="/boxes" className="flex flex-col items-center" style={{ flexBasis: '0%' }}>
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-gift" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
            </div>
            <span className="mt-1 text-[12px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>抽盒</span>
          </Link>
          <Link to="/profile" className="flex flex-col items-center" style={{ flexBasis: '0%' }}>
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-user" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            </div>
            <span className="mt-1 text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>我的</span>
          </Link>
        </nav>
        <div className="flex justify-center items-center h-[34px]" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
          <div className="home-indicator w-[134px] h-[5px] rounded-[3px]"></div>
        </div>
      </div>
    </div>
  );
}

export default Boxes;