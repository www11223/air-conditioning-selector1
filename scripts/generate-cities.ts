const provinces: { id: string; name: string; code: string; isMunicipality: boolean; isSpecialZone: boolean }[] = [
  { id: 'bj', name: '北京', code: '110000', isMunicipality: true, isSpecialZone: false },
  { id: 'tj', name: '天津', code: '120000', isMunicipality: true, isSpecialZone: false },
  { id: 'he', name: '河北', code: '130000', isMunicipality: false, isSpecialZone: false },
  { id: 'sx', name: '山西', code: '140000', isMunicipality: false, isSpecialZone: false },
  { id: 'nm', name: '内蒙古', code: '150000', isMunicipality: false, isSpecialZone: false },
  { id: 'ln', name: '辽宁', code: '210000', isMunicipality: false, isSpecialZone: false },
  { id: 'jl', name: '吉林', code: '220000', isMunicipality: false, isSpecialZone: false },
  { id: 'hl', name: '黑龙江', code: '230000', isMunicipality: false, isSpecialZone: false },
  { id: 'sh', name: '上海', code: '310000', isMunicipality: true, isSpecialZone: false },
  { id: 'js', name: '江苏', code: '320000', isMunicipality: false, isSpecialZone: false },
  { id: 'zj', name: '浙江', code: '330000', isMunicipality: false, isSpecialZone: false },
  { id: 'ah', name: '安徽', code: '340000', isMunicipality: false, isSpecialZone: false },
  { id: 'fj', name: '福建', code: '350000', isMunicipality: false, isSpecialZone: false },
  { id: 'jx', name: '江西', code: '360000', isMunicipality: false, isSpecialZone: false },
  { id: 'sd', name: '山东', code: '370000', isMunicipality: false, isSpecialZone: false },
  { id: 'ha', name: '河南', code: '410000', isMunicipality: false, isSpecialZone: false },
  { id: 'hb', name: '湖北', code: '420000', isMunicipality: false, isSpecialZone: false },
  { id: 'hn', name: '湖南', code: '430000', isMunicipality: false, isSpecialZone: false },
  { id: 'gd', name: '广东', code: '440000', isMunicipality: false, isSpecialZone: false },
  { id: 'gx', name: '广西', code: '450000', isMunicipality: false, isSpecialZone: false },
  { id: 'hi', name: '海南', code: '460000', isMunicipality: false, isSpecialZone: false },
  { id: 'cq', name: '重庆', code: '500000', isMunicipality: true, isSpecialZone: false },
  { id: 'sc', name: '四川', code: '510000', isMunicipality: false, isSpecialZone: false },
  { id: 'gz', name: '贵州', code: '520000', isMunicipality: false, isSpecialZone: false },
  { id: 'yn', name: '云南', code: '530000', isMunicipality: false, isSpecialZone: false },
  { id: 'xz', name: '西藏', code: '540000', isMunicipality: false, isSpecialZone: false },
  { id: 'sn', name: '陕西', code: '610000', isMunicipality: false, isSpecialZone: false },
  { id: 'gs', name: '甘肃', code: '620000', isMunicipality: false, isSpecialZone: false },
  { id: 'qh', name: '青海', code: '630000', isMunicipality: false, isSpecialZone: false },
  { id: 'nx', name: '宁夏', code: '640000', isMunicipality: false, isSpecialZone: false },
  { id: 'xj', name: '新疆', code: '650000', isMunicipality: false, isSpecialZone: false },
  { id: 'hk', name: '香港', code: '810000', isMunicipality: false, isSpecialZone: true },
  { id: 'mo', name: '澳门', code: '820000', isMunicipality: false, isSpecialZone: true },
  { id: 'tw', name: '台湾', code: '710000', isMunicipality: false, isSpecialZone: true },
];

const cityData: { provinceId: string; cities: { id: string; name: string; code: string; isCapital: boolean }[] }[] = [
  { provinceId: 'bj', cities: [{ id: 'beijing', name: '北京', code: '110000', isCapital: true }] },
  { provinceId: 'tj', cities: [{ id: 'tianjin', name: '天津', code: '120000', isCapital: true }] },
  { provinceId: 'he', cities: [
    { id: 'shijiazhuang', name: '石家庄', code: '130100', isCapital: true },
    { id: 'tangshan', name: '唐山', code: '130200', isCapital: false },
    { id: 'qinhuangdao', name: '秦皇岛', code: '130300', isCapital: false },
    { id: 'handan', name: '邯郸', code: '130400', isCapital: false },
    { id: 'xingtai', name: '邢台', code: '130500', isCapital: false },
    { id: 'baoding', name: '保定', code: '130600', isCapital: false },
    { id: 'zhangjiakou', name: '张家口', code: '130700', isCapital: false },
    { id: 'chengde', name: '承德', code: '130800', isCapital: false },
    { id: 'cangzhou', name: '沧州', code: '130900', isCapital: false },
    { id: 'langfang', name: '廊坊', code: '131000', isCapital: false },
    { id: 'hengshui', name: '衡水', code: '131100', isCapital: false },
  ]},
  { provinceId: 'sx', cities: [
    { id: 'taiyuan', name: '太原', code: '140100', isCapital: true },
    { id: 'datong', name: '大同', code: '140200', isCapital: false },
    { id: 'yangquan', name: '阳泉', code: '140300', isCapital: false },
    { id: 'changzhi', name: '长治', code: '140400', isCapital: false },
    { id: 'jincheng', name: '晋城', code: '140500', isCapital: false },
    { id: 'shuozhou', name: '朔州', code: '140600', isCapital: false },
    { id: 'jinzhong', name: '晋中', code: '140700', isCapital: false },
    { id: 'yuncheng', name: '运城', code: '140800', isCapital: false },
    { id: 'xinzhou', name: '忻州', code: '140900', isCapital: false },
    { id: 'linfen', name: '临汾', code: '141000', isCapital: false },
    { id: 'lvliang', name: '吕梁', code: '141100', isCapital: false },
  ]},
  { provinceId: 'nm', cities: [
    { id: 'hohhot', name: '呼和浩特', code: '150100', isCapital: true },
    { id: 'baotou', name: '包头', code: '150200', isCapital: false },
    { id: 'wuhai', name: '乌海', code: '150300', isCapital: false },
    { id: 'chifeng', name: '赤峰', code: '150400', isCapital: false },
    { id: 'tongliao', name: '通辽', code: '150500', isCapital: false },
    { id: 'ordos', name: '鄂尔多斯', code: '150600', isCapital: false },
    { id: 'hulunbeier', name: '呼伦贝尔', code: '150700', isCapital: false },
    { id: 'bayannaoer', name: '巴彦淖尔', code: '150800', isCapital: false },
    { id: 'wulanchabu', name: '乌兰察布', code: '150900', isCapital: false },
    { id: 'xinganmeng', name: '兴安盟', code: '152200', isCapital: false },
    { id: 'xilinguolemeng', name: '锡林郭勒盟', code: '152500', isCapital: false },
    { id: 'alashanmeng', name: '阿拉善盟', code: '152900', isCapital: false },
  ]},
  { provinceId: 'ln', cities: [
    { id: 'shenyang', name: '沈阳', code: '210100', isCapital: true },
    { id: 'dalian', name: '大连', code: '210200', isCapital: false },
    { id: 'anshan', name: '鞍山', code: '210300', isCapital: false },
    { id: 'fushun', name: '抚顺', code: '210400', isCapital: false },
    { id: 'benxi', name: '本溪', code: '210500', isCapital: false },
    { id: 'dandong', name: '丹东', code: '210600', isCapital: false },
    { id: 'jinzhou', name: '锦州', code: '210700', isCapital: false },
    { id: 'yingkou', name: '营口', code: '210800', isCapital: false },
    { id: 'fuxin', name: '阜新', code: '210900', isCapital: false },
    { id: 'liaoyang', name: '辽阳', code: '211000', isCapital: false },
    { id: 'panjin', name: '盘锦', code: '211100', isCapital: false },
    { id: 'tieling', name: '铁岭', code: '211200', isCapital: false },
    { id: 'chaoyang', name: '朝阳', code: '211300', isCapital: false },
    { id: 'huludao', name: '葫芦岛', code: '211400', isCapital: false },
  ]},
  { provinceId: 'jl', cities: [
    { id: 'changchun', name: '长春', code: '220100', isCapital: true },
    { id: 'jilin', name: '吉林', code: '220200', isCapital: false },
    { id: 'siping', name: '四平', code: '220300', isCapital: false },
    { id: 'liaoyuan', name: '辽源', code: '220400', isCapital: false },
    { id: 'tonghua', name: '通化', code: '220500', isCapital: false },
    { id: 'baishan', name: '白山', code: '220600', isCapital: false },
    { id: 'songyuan', name: '松原', code: '220700', isCapital: false },
    { id: 'baicheng', name: '白城', code: '220800', isCapital: false },
    { id: 'yanbian', name: '延边朝鲜族自治州', code: '222400', isCapital: false },
  ]},
  { provinceId: 'hl', cities: [
    { id: 'harbin', name: '哈尔滨', code: '230100', isCapital: true },
    { id: 'qiqihar', name: '齐齐哈尔', code: '230200', isCapital: false },
    { id: 'jixi', name: '鸡西', code: '230300', isCapital: false },
    { id: 'hegang', name: '鹤岗', code: '230400', isCapital: false },
    { id: 'shuangyashan', name: '双鸭山', code: '230500', isCapital: false },
    { id: 'daqing', name: '大庆', code: '230600', isCapital: false },
    { id: 'yichun', name: '伊春', code: '230700', isCapital: false },
    { id: 'jiamusi', name: '佳木斯', code: '230800', isCapital: false },
    { id: 'qitaihe', name: '七台河', code: '230900', isCapital: false },
    { id: 'mudanjiang', name: '牡丹江', code: '231000', isCapital: false },
    { id: 'heihe', name: '黑河', code: '231100', isCapital: false },
    { id: 'suihua', name: '绥化', code: '231200', isCapital: false },
    { id: 'daxinganling', name: '大兴安岭地区', code: '232700', isCapital: false },
  ]},
  { provinceId: 'sh', cities: [{ id: 'shanghai', name: '上海', code: '310000', isCapital: true }] },
  { provinceId: 'js', cities: [
    { id: 'nanjing', name: '南京', code: '320100', isCapital: true },
    { id: 'wuxi', name: '无锡', code: '320200', isCapital: false },
    { id: 'xuzhou', name: '徐州', code: '320300', isCapital: false },
    { id: 'changzhou', name: '常州', code: '320400', isCapital: false },
    { id: 'suzhou', name: '苏州', code: '320500', isCapital: false },
    { id: 'nantong', name: '南通', code: '320600', isCapital: false },
    { id: 'lianyungang', name: '连云港', code: '320700', isCapital: false },
    { id: 'huai\'an', name: '淮安', code: '320800', isCapital: false },
    { id: 'yancheng', name: '盐城', code: '320900', isCapital: false },
    { id: 'yangzhou', name: '扬州', code: '321000', isCapital: false },
    { id: 'zhenjiang', name: '镇江', code: '321100', isCapital: false },
    { id: 'taizhou', name: '泰州', code: '321200', isCapital: false },
    { id: 'suqian', name: '宿迁', code: '321300', isCapital: false },
  ]},
  { provinceId: 'zj', cities: [
    { id: 'hangzhou', name: '杭州', code: '330100', isCapital: true },
    { id: 'ningbo', name: '宁波', code: '330200', isCapital: false },
    { id: 'wenzhou', name: '温州', code: '330300', isCapital: false },
    { id: 'jiaxing', name: '嘉兴', code: '330400', isCapital: false },
    { id: 'huzhou', name: '湖州', code: '330500', isCapital: false },
    { id: 'shaoxing', name: '绍兴', code: '330600', isCapital: false },
    { id: 'jinhua', name: '金华', code: '330700', isCapital: false },
    { id: 'quzhou', name: '衢州', code: '330800', isCapital: false },
    { id: 'zhoushan', name: '舟山', code: '330900', isCapital: false },
    { id: 'taizhou', name: '台州', code: '331000', isCapital: false },
    { id: 'lishui', name: '丽水', code: '331100', isCapital: false },
  ]},
  { provinceId: 'ah', cities: [
    { id: 'hefei', name: '合肥', code: '340100', isCapital: true },
    { id: 'wuhu', name: '芜湖', code: '340200', isCapital: false },
    { id: 'bengbu', name: '蚌埠', code: '340300', isCapital: false },
    { id: 'huainan', name: '淮南', code: '340400', isCapital: false },
    { id: 'maanshan', name: '马鞍山', code: '340500', isCapital: false },
    { id: 'huaibei', name: '淮北', code: '340600', isCapital: false },
    { id: 'tongling', name: '铜陵', code: '340700', isCapital: false },
    { id: 'anqing', name: '安庆', code: '340800', isCapital: false },
    { id: 'huangshan', name: '黄山', code: '341000', isCapital: false },
    { id: 'chuzhou', name: '滁州', code: '341100', isCapital: false },
    { id: 'fuyang', name: '阜阳', code: '341200', isCapital: false },
    { id: 'suizhou', name: '宿州', code: '341300', isCapital: false },
    { id: 'liuan', name: '六安', code: '341500', isCapital: false },
    { id: 'bose', name: '亳州', code: '341600', isCapital: false },
    { id: 'chizhou', name: '池州', code: '341700', isCapital: false },
    { id: 'xuancheng', name: '宣城', code: '341800', isCapital: false },
  ]},
  { provinceId: 'fj', cities: [
    { id: 'fuzhou', name: '福州', code: '350100', isCapital: true },
    { id: 'xiamen', name: '厦门', code: '350200', isCapital: false },
    { id: 'putian', name: '莆田', code: '350300', isCapital: false },
    { id: 'quanzhou', name: '泉州', code: '350500', isCapital: false },
    { id: 'zhangzhou', name: '漳州', code: '350600', isCapital: false },
    { id: 'longyan', name: '龙岩', code: '350800', isCapital: false },
    { id: 'nanping', name: '南平', code: '350700', isCapital: false },
    { id: 'ningde', name: '宁德', code: '350900', isCapital: false },
    { id: 'sanming', name: '三明', code: '350400', isCapital: false },
  ]},
  { provinceId: 'jx', cities: [
    { id: 'nanchang', name: '南昌', code: '360100', isCapital: true },
    { id: 'jingdezhen', name: '景德镇', code: '360200', isCapital: false },
    { id: 'pingxiang', name: '萍乡', code: '360300', isCapital: false },
    { id: 'jiujiang', name: '九江', code: '360400', isCapital: false },
    { id: 'xinyu', name: '新余', code: '360500', isCapital: false },
    { id: 'yingtan', name: '鹰潭', code: '360600', isCapital: false },
    { id: 'ganzhou', name: '赣州', code: '360700', isCapital: false },
    { id: 'jian', name: '吉安', code: '360800', isCapital: false },
    { id: 'yichun', name: '宜春', code: '360900', isCapital: false },
    { id: 'fuzhou', name: '抚州', code: '361000', isCapital: false },
    { id: 'shangrao', name: '上饶', code: '361100', isCapital: false },
  ]},
  { provinceId: 'sd', cities: [
    { id: 'jinan', name: '济南', code: '370100', isCapital: true },
    { id: 'qingdao', name: '青岛', code: '370200', isCapital: false },
    { id: 'zibo', name: '淄博', code: '370300', isCapital: false },
    { id: 'zaozhuang', name: '枣庄', code: '370400', isCapital: false },
    { id: 'dongying', name: '东营', code: '370500', isCapital: false },
    { id: 'yantai', name: '烟台', code: '370600', isCapital: false },
    { id: 'weifang', name: '潍坊', code: '370700', isCapital: false },
    { id: 'jining', name: '济宁', code: '370800', isCapital: false },
    { id: 'taian', name: '泰安', code: '370900', isCapital: false },
    { id: 'weihai', name: '威海', code: '371000', isCapital: false },
    { id: 'rizhao', name: '日照', code: '371100', isCapital: false },
    { id: 'laiwu', name: '莱芜', code: '371200', isCapital: false },
    { id: 'linyi', name: '临沂', code: '371300', isCapital: false },
    { id: 'dezhou', name: '德州', code: '371400', isCapital: false },
    { id: 'liaocheng', name: '聊城', code: '371500', isCapital: false },
    { id: 'binzhou', name: '滨州', code: '371600', isCapital: false },
    { id: 'heze', name: '菏泽', code: '371700', isCapital: false },
  ]},
  { provinceId: 'ha', cities: [
    { id: 'zhengzhou', name: '郑州', code: '410100', isCapital: true },
    { id: 'kaifeng', name: '开封', code: '410200', isCapital: false },
    { id: 'luoyang', name: '洛阳', code: '410300', isCapital: false },
    { id: 'pingdingshan', name: '平顶山', code: '410400', isCapital: false },
    { id: 'anyang', name: '安阳', code: '410500', isCapital: false },
    { id: 'hebi', name: '鹤壁', code: '410600', isCapital: false },
    { id: 'xinxiang', name: '新乡', code: '410700', isCapital: false },
    { id: 'jiaozuo', name: '焦作', code: '410800', isCapital: false },
    { id: 'puyang', name: '濮阳', code: '410900', isCapital: false },
    { id: 'xuchang', name: '许昌', code: '411000', isCapital: false },
    { id: 'luohe', name: '漯河', code: '411100', isCapital: false },
    { id: 'sanmenxia', name: '三门峡', code: '411200', isCapital: false },
    { id: 'nanyang', name: '南阳', code: '411300', isCapital: false },
    { id: 'shangqiu', name: '商丘', code: '411400', isCapital: false },
    { id: 'xinyang', name: '信阳', code: '411500', isCapital: false },
    { id: 'zhoukou', name: '周口', code: '411600', isCapital: false },
    { id: 'zhumadian', name: '驻马店', code: '411700', isCapital: false },
  ]},
  { provinceId: 'hb', cities: [
    { id: 'wuhan', name: '武汉', code: '420100', isCapital: true },
    { id: 'huangshi', name: '黄石', code: '420200', isCapital: false },
    { id: 'shiyan', name: '十堰', code: '420300', isCapital: false },
    { id: 'yichang', name: '宜昌', code: '420500', isCapital: false },
    { id: 'xiangfan', name: '襄阳', code: '420600', isCapital: false },
    { id: 'ezhou', name: '鄂州', code: '420700', isCapital: false },
    { id: 'jingshan', name: '荆门', code: '420800', isCapital: false },
    { id: 'xiaogan', name: '孝感', code: '420900', isCapital: false },
    { id: 'huanggang', name: '黄冈', code: '421100', isCapital: false },
    { id: 'xianning', name: '咸宁', code: '421200', isCapital: false },
    { id: 'suizhou', name: '随州', code: '421300', isCapital: false },
    { id: 'enshi', name: '恩施土家族苗族自治州', code: '422800', isCapital: false },
  ]},
  { provinceId: 'hn', cities: [
    { id: 'changsha', name: '长沙', code: '430100', isCapital: true },
    { id: 'zhuzhou', name: '株洲', code: '430200', isCapital: false },
    { id: 'xiangtan', name: '湘潭', code: '430300', isCapital: false },
    { id: 'hengyang', name: '衡阳', code: '430400', isCapital: false },
    { id: 'shaoyang', name: '邵阳', code: '430500', isCapital: false },
    { id: 'yueyang', name: '岳阳', code: '430600', isCapital: false },
    { id: 'changde', name: '常德', code: '430700', isCapital: false },
    { id: 'zhangjiajie', name: '张家界', code: '430800', isCapital: false },
    { id: 'yiyang', name: '益阳', code: '430900', isCapital: false },
    { id: 'chenzhou', name: '郴州', code: '431000', isCapital: false },
    { id: 'yongzhou', name: '永州', code: '431100', isCapital: false },
    { id: 'huaihua', name: '怀化', code: '431200', isCapital: false },
    { id: 'loudi', name: '娄底', code: '431300', isCapital: false },
    { id: 'xiangxi', name: '湘西土家族苗族自治州', code: '433100', isCapital: false },
  ]},
  { provinceId: 'gd', cities: [
    { id: 'guangzhou', name: '广州', code: '440100', isCapital: true },
    { id: 'shenzhen', name: '深圳', code: '440300', isCapital: false },
    { id: 'zhuhai', name: '珠海', code: '440400', isCapital: false },
    { id: 'shaoguan', name: '韶关', code: '440200', isCapital: false },
    { id: 'shantou', name: '汕头', code: '440500', isCapital: false },
    { id: 'foshan', name: '佛山', code: '440600', isCapital: false },
    { id: 'jiangmen', name: '江门', code: '440700', isCapital: false },
    { id: 'zhanjiang', name: '湛江', code: '440800', isCapital: false },
    { id: 'maoming', name: '茂名', code: '440900', isCapital: false },
    { id: 'zhongshan', name: '中山', code: '442000', isCapital: false },
    { id: 'dongguan', name: '东莞', code: '441900', isCapital: false },
    { id: 'huizhou', name: '惠州', code: '441300', isCapital: false },
    { id: 'jiaoling', name: '揭阳', code: '445200', isCapital: false },
    { id: 'meizhou', name: '梅州', code: '441400', isCapital: false },
    { id: 'heyuan', name: '河源', code: '441600', isCapital: false },
    { id: 'yangjiang', name: '阳江', code: '441700', isCapital: false },
    { id: 'qingyuan', name: '清远', code: '441800', isCapital: false },
    { id: 'chaoshan', name: '潮州', code: '445100', isCapital: false },
    { id: 'jieyang', name: '汕尾', code: '441500', isCapital: false },
    { id: 'yunfu', name: '云浮', code: '445300', isCapital: false },
    { id: 'zhongshan', name: '中山', code: '442000', isCapital: false },
  ]},
  { provinceId: 'gx', cities: [
    { id: 'nanning', name: '南宁', code: '450100', isCapital: true },
    { id: 'liuzhou', name: '柳州', code: '450200', isCapital: false },
    { id: 'guilin', name: '桂林', code: '450300', isCapital: false },
    { id: 'wuzhou', name: '梧州', code: '450400', isCapital: false },
    { id: 'beihai', name: '北海', code: '450500', isCapital: false },
    { id: 'fangchenggang', name: '防城港', code: '450600', isCapital: false },
    { id: 'qinzhou', name: '钦州', code: '450700', isCapital: false },
    { id: 'guigang', name: '贵港', code: '450800', isCapital: false },
    { id: 'yulin', name: '玉林', code: '450900', isCapital: false },
    { id: 'bose', name: '百色', code: '451000', isCapital: false },
    { id: 'hechi', name: '河池', code: '451200', isCapital: false },
    { id: 'laibin', name: '来宾', code: '451300', isCapital: false },
    { id: 'chongzuo', name: '崇左', code: '451400', isCapital: false },
    { id: 'hainan', name: '海南', code: '451100', isCapital: false },
  ]},
  { provinceId: 'hi', cities: [
    { id: 'haikou', name: '海口', code: '460100', isCapital: true },
    { id: 'sanya', name: '三亚', code: '460200', isCapital: false },
    { id: 'sansha', name: '三沙', code: '460300', isCapital: false },
    { id: 'danzhou', name: '儋州', code: '460400', isCapital: false },
  ]},
  { provinceId: 'cq', cities: [{ id: 'chongqing', name: '重庆', code: '500000', isCapital: true }] },
  { provinceId: 'sc', cities: [
    { id: 'chengdu', name: '成都', code: '510100', isCapital: true },
    { id: 'zigong', name: '自贡', code: '510300', isCapital: false },
    { id: 'panzhihua', name: '攀枝花', code: '510400', isCapital: false },
    { id: 'luzhou', name: '泸州', code: '510500', isCapital: false },
    { id: 'deyang', name: '德阳', code: '510600', isCapital: false },
    { id: 'mianyang', name: '绵阳', code: '510700', isCapital: false },
    { id: 'guangyuan', name: '广元', code: '510800', isCapital: false },
    { id: 'suining', name: '遂宁', code: '510900', isCapital: false },
    { id: 'neijiang', name: '内江', code: '511000', isCapital: false },
    { id: 'leshan', name: '乐山', code: '511100', isCapital: false },
    { id: 'nanchong', name: '南充', code: '511300', isCapital: false },
    { id: 'meishan', name: '眉山', code: '511400', isCapital: false },
    { id: 'yibin', name: '宜宾', code: '511500', isCapital: false },
    { id: 'guang\'an', name: '广安', code: '511600', isCapital: false },
    { id: 'dazhou', name: '达州', code: '511700', isCapital: false },
    { id: 'bazhong', name: '巴中', code: '511900', isCapital: false },
    { id: 'yan\'an', name: '雅安', code: '511800', isCapital: false },
    { id: 'zizhong', name: '资阳', code: '512000', isCapital: false },
    { id: 'kangding', name: '甘孜藏族自治州', code: '513300', isCapital: false },
    { id: 'liangshan', name: '凉山彝族自治州', code: '513400', isCapital: false },
    { id: 'e\'bian', name: '阿坝藏族羌族自治州', code: '513200', isCapital: false },
  ]},
  { provinceId: 'gz', cities: [
    { id: 'guiyang', name: '贵阳', code: '520100', isCapital: true },
    { id: 'liupanshui', name: '六盘水', code: '520200', isCapital: false },
    { id: 'zunyi', name: '遵义', code: '520300', isCapital: false },
    { id: 'anshun', name: '安顺', code: '520400', isCapital: false },
    { id: 'bijie', name: '毕节', code: '520500', isCapital: false },
    { id: 'tongren', name: '铜仁', code: '520600', isCapital: false },
    { id: 'qianxinan', name: '黔西南布依族苗族自治州', code: '522300', isCapital: false },
    { id: 'qiandongnan', name: '黔东南苗族侗族自治州', code: '522600', isCapital: false },
    { id: 'qiannan', name: '黔南布依族苗族自治州', code: '522700', isCapital: false },
  ]},
  { provinceId: 'yn', cities: [
    { id: 'kunming', name: '昆明', code: '530100', isCapital: true },
    { id: 'qujing', name: '曲靖', code: '530300', isCapital: false },
    { id: 'yuxi', name: '玉溪', code: '530400', isCapital: false },
    { id: 'honghe', name: '红河哈尼族彝族自治州', code: '532500', isCapital: false },
    { id: 'wenshan', name: '文山壮族苗族自治州', code: '532600', isCapital: false },
    { id: 'xishuangbanna', name: '西双版纳傣族自治州', code: '532800', isCapital: false },
    { id: 'chuxiong', name: '楚雄彝族自治州', code: '532300', isCapital: false },
    { id: 'dali', name: '大理白族自治州', code: '532900', isCapital: false },
    { id: 'baoshan', name: '保山', code: '530500', isCapital: false },
    { id: 'dehong', name: '德宏傣族景颇族自治州', code: '533100', isCapital: false },
    { id: 'lincang', name: '临沧', code: '530900', isCapital: false },
    { id: 'zhaotong', name: '昭通', code: '530600', isCapital: false },
    { id: 'lijiang', name: '丽江', code: '530700', isCapital: false },
    { id: 'nujiang', name: '怒江傈僳族自治州', code: '533300', isCapital: false },
    { id: 'diqing', name: '迪庆藏族自治州', code: '533400', isCapital: false },
    { id: 'yingjiang', name: '普洱', code: '530800', isCapital: false },
  ]},
  { provinceId: 'xz', cities: [
    { id: 'lhasa', name: '拉萨', code: '540100', isCapital: true },
    { id: 'chamdo', name: '昌都市', code: '540300', isCapital: false },
    { id: 'shigatse', name: '日喀则市', code: '540200', isCapital: false },
    { id: 'naqu', name: '那曲市', code: '540600', isCapital: false },
    { id: 'ali', name: '阿里地区', code: '542500', isCapital: false },
    { id: 'linzhi', name: '林芝市', code: '540400', isCapital: false },
    { id: 'shan', name: '山南市', code: '540500', isCapital: false },
  ]},
  { provinceId: 'sn', cities: [
    { id: 'xian', name: '西安', code: '610100', isCapital: true },
    { id: 'tongchuan', name: '铜川', code: '610200', isCapital: false },
    { id: 'baoji', name: '宝鸡', code: '610300', isCapital: false },
    { id: 'xianyang', name: '咸阳', code: '610400', isCapital: false },
    { id: 'weinan', name: '渭南', code: '610500', isCapital: false },
    { id: 'yan\'an', name: '延安', code: '610600', isCapital: false },
    { id: 'hanzhong', name: '汉中', code: '610700', isCapital: false },
    { id: 'yulin', name: '榆林', code: '610800', isCapital: false },
    { id: 'ankang', name: '安康', code: '610900', isCapital: false },
    { id: 'shangluo', name: '商洛', code: '611000', isCapital: false },
  ]},
  { provinceId: 'gs', cities: [
    { id: 'lanzhou', name: '兰州', code: '620100', isCapital: true },
    { id: 'jiayuguan', name: '嘉峪关', code: '620200', isCapital: false },
    { id: 'jinchang', name: '金昌', code: '620300', isCapital: false },
    { id: 'baiyin', name: '白银', code: '620400', isCapital: false },
    { id: 'tianshui', name: '天水', code: '620500', isCapital: false },
    { id: 'wuwei', name: '武威', code: '620600', isCapital: false },
    { id: 'zhangye', name: '张掖', code: '620700', isCapital: false },
    { id: 'pingliang', name: '平凉', code: '620800', isCapital: false },
    { id: 'qingyang', name: '庆阳', code: '621000', isCapital: false },
    { id: 'dingxi', name: '定西', code: '621100', isCapital: false },
    { id: 'longnan', name: '陇南', code: '621200', isCapital: false },
    { id: 'gannan', name: '甘南藏族自治州', code: '623000', isCapital: false },
    { id: 'haibei', name: '临夏回族自治州', code: '622900', isCapital: false },
  ]},
  { provinceId: 'qh', cities: [
    { id: 'xining', name: '西宁', code: '630100', isCapital: true },
    { id: 'haidong', name: '海东', code: '630200', isCapital: false },
    { id: 'haibei', name: '海北藏族自治州', code: '632200', isCapital: false },
    { id: 'huangnan', name: '黄南藏族自治州', code: '632300', isCapital: false },
    { id: '果洛', name: '果洛藏族自治州', code: '632600', isCapital: false },
    { id: 'golog', name: '玉树藏族自治州', code: '632700', isCapital: false },
    { id: 'tianjun', name: '海西蒙古族藏族自治州', code: '632800', isCapital: false },
    { id: 'xunhua', name: '海东市', code: '630200', isCapital: false },
  ]},
  { provinceId: 'nx', cities: [
    { id: 'yinchuan', name: '银川', code: '640100', isCapital: true },
    { id: 'shizuishan', name: '石嘴山', code: '640200', isCapital: false },
    { id: 'wuzhong', name: '吴忠', code: '640300', isCapital: false },
    { id: 'guyuan', name: '固原', code: '640400', isCapital: false },
    { id: 'zhongwei', name: '中卫', code: '640500', isCapital: false },
  ]},
  { provinceId: 'xj', cities: [
    { id: 'urumqi', name: '乌鲁木齐', code: '650100', isCapital: true },
    { id: 'kelamayi', name: '克拉玛依', code: '650200', isCapital: false },
    { id: 'shihezi', name: '石河子', code: '659001', isCapital: false },
    { id: 'turpan', name: '吐鲁番', code: '650400', isCapital: false },
    { id: 'hami', name: '哈密', code: '650500', isCapital: false },
    { id: 'changji', name: '昌吉回族自治州', code: '652300', isCapital: false },
    { id: 'bortala', name: '博尔塔拉蒙古自治州', code: '652700', isCapital: false },
    { id: 'bayingolin', name: '巴音郭楞蒙古自治州', code: '652800', isCapital: false },
    { id: 'kizilsu', name: '克孜勒苏柯尔克孜自治州', code: '653000', isCapital: false },
    { id: 'kashgar', name: '喀什地区', code: '653100', isCapital: false },
    { id: 'hotan', name: '和田地区', code: '653200', isCapital: false },
    { id: 'acha', name: '阿克苏地区', code: '652900', isCapital: false },
    { id: 'ili', name: '伊犁哈萨克自治州', code: '654000', isCapital: false },
    { id: '塔城', name: '塔城地区', code: '654200', isCapital: false },
    { id: 'altay', name: '阿勒泰地区', code: '654300', isCapital: false },
    { id: 'kuerle', name: '库尔勒', code: '652801', isCapital: false },
  ]},
  { provinceId: 'hk', cities: [{ id: 'hongkong', name: '香港', code: '810000', isCapital: true }] },
  { provinceId: 'mo', cities: [{ id: 'macau', name: '澳门', code: '820000', isCapital: true }] },
  { provinceId: 'tw', cities: [{ id: 'taipei', name: '台北', code: '710000', isCapital: true }] },
];

const climateData: Record<string, { zone: string; designTemp: number; humidity: number; coolingDays: number }> = {
  '北京': { zone: '寒冷', designTemp: 33.2, humidity: 65, coolingDays: 90 },
  '天津': { zone: '寒冷', designTemp: 33.4, humidity: 65, coolingDays: 85 },
  '石家庄': { zone: '寒冷', designTemp: 35.2, humidity: 60, coolingDays: 95 },
  '太原': { zone: '寒冷', designTemp: 33.8, humidity: 55, coolingDays: 80 },
  '呼和浩特': { zone: '严寒', designTemp: 31.6, humidity: 50, coolingDays: 60 },
  '沈阳': { zone: '寒冷', designTemp: 32.4, humidity: 70, coolingDays: 75 },
  '大连': { zone: '寒冷', designTemp: 30.2, humidity: 75, coolingDays: 70 },
  '长春': { zone: '严寒', designTemp: 30.5, humidity: 65, coolingDays: 65 },
  '哈尔滨': { zone: '严寒', designTemp: 29.8, humidity: 65, coolingDays: 55 },
  '上海': { zone: '夏热冬冷', designTemp: 34.0, humidity: 80, coolingDays: 120 },
  '南京': { zone: '夏热冬冷', designTemp: 35.0, humidity: 75, coolingDays: 115 },
  '苏州': { zone: '夏热冬冷', designTemp: 34.5, humidity: 78, coolingDays: 118 },
  '杭州': { zone: '夏热冬冷', designTemp: 35.5, humidity: 82, coolingDays: 125 },
  '宁波': { zone: '夏热冬冷', designTemp: 34.2, humidity: 80, coolingDays: 120 },
  '合肥': { zone: '夏热冬冷', designTemp: 35.2, humidity: 75, coolingDays: 115 },
  '福州': { zone: '夏热冬暖', designTemp: 35.2, humidity: 78, coolingDays: 150 },
  '厦门': { zone: '夏热冬暖', designTemp: 33.5, humidity: 80, coolingDays: 160 },
  '南昌': { zone: '夏热冬冷', designTemp: 35.8, humidity: 78, coolingDays: 125 },
  '济南': { zone: '寒冷', designTemp: 35.5, humidity: 65, coolingDays: 100 },
  '青岛': { zone: '寒冷', designTemp: 32.0, humidity: 75, coolingDays: 85 },
  '郑州': { zone: '寒冷', designTemp: 35.6, humidity: 65, coolingDays: 105 },
  '武汉': { zone: '夏热冬冷', designTemp: 35.2, humidity: 78, coolingDays: 120 },
  '长沙': { zone: '夏热冬冷', designTemp: 35.8, humidity: 78, coolingDays: 125 },
  '广州': { zone: '夏热冬暖', designTemp: 34.2, humidity: 85, coolingDays: 180 },
  '深圳': { zone: '夏热冬暖', designTemp: 33.0, humidity: 80, coolingDays: 190 },
  '珠海': { zone: '夏热冬暖', designTemp: 33.5, humidity: 82, coolingDays: 185 },
  '南宁': { zone: '夏热冬暖', designTemp: 34.5, humidity: 80, coolingDays: 170 },
  '海口': { zone: '夏热冬暖', designTemp: 34.0, humidity: 85, coolingDays: 200 },
  '重庆': { zone: '夏热冬冷', designTemp: 36.5, humidity: 75, coolingDays: 130 },
  '成都': { zone: '夏热冬冷', designTemp: 31.6, humidity: 80, coolingDays: 100 },
  '贵阳': { zone: '温和', designTemp: 30.0, humidity: 78, coolingDays: 80 },
  '昆明': { zone: '温和', designTemp: 28.3, humidity: 70, coolingDays: 60 },
  '拉萨': { zone: '严寒', designTemp: 25.5, humidity: 45, coolingDays: 45 },
  '西安': { zone: '寒冷', designTemp: 35.2, humidity: 60, coolingDays: 105 },
  '兰州': { zone: '严寒', designTemp: 31.8, humidity: 50, coolingDays: 70 },
  '西宁': { zone: '严寒', designTemp: 26.5, humidity: 50, coolingDays: 45 },
  '银川': { zone: '严寒', designTemp: 33.0, humidity: 55, coolingDays: 75 },
  '乌鲁木齐': { zone: '严寒', designTemp: 34.0, humidity: 45, coolingDays: 70 },
  '香港': { zone: '夏热冬暖', designTemp: 33.0, humidity: 82, coolingDays: 185 },
  '澳门': { zone: '夏热冬暖', designTemp: 33.5, humidity: 80, coolingDays: 180 },
  '台北': { zone: '夏热冬暖', designTemp: 33.0, humidity: 78, coolingDays: 175 },
};

function getClimateData(cityName: string) {
  if (climateData[cityName]) return climateData[cityName];
  
  const province = provinces.find(p => cityData.some(cd => cd.provinceId === p.id && cd.cities.some(c => c.name === cityName)));
  if (!province) return { zone: '温和', designTemp: 32.0, humidity: 70, coolingDays: 100 };
  
  const capitalClimate = climateData[province.name];
  if (capitalClimate) return capitalClimate;
  
  return { zone: '温和', designTemp: 32.0, humidity: 70, coolingDays: 100 };
}

function generateProvinces() {
  return provinces.map(p => {
    const cities = cityData.find(cd => cd.provinceId === p.id)?.cities || [];
    const capitalCity = cities.find(c => c.isCapital);
    return {
      provinceId: p.id,
      provinceName: p.name,
      capitalCity: capitalCity?.name || '',
      capitalCityId: capitalCity?.id || '',
      divisionCode: p.code,
      isMunicipality: p.isMunicipality,
      isSpecialZone: p.isSpecialZone,
      cityCount: cities.length,
    };
  });
}

function generateCities() {
  const all: any[] = [];
  
  cityData.forEach(cd => {
    const province = provinces.find(p => p.id === cd.provinceId);
    if (!province) return;
    
    cd.cities.forEach(city => {
      const climate = getClimateData(city.name);
      all.push({
        cityId: city.id,
        cityName: city.name,
        provinceName: province.name,
        provinceId: province.id,
        divisionCode: city.code,
        isCapital: city.isCapital,
        isMunicipality: province.isMunicipality,
        isSpecialZone: province.isSpecialZone,
        climateZone: climate.zone,
        designTemp: climate.designTemp,
        humidity: climate.humidity,
        coolingDays: climate.coolingDays,
      });
    });
  });
  
  return all;
}

function validateData(provincesData: any[], citiesData: any[]) {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  if (provincesData.length !== 34) {
    errors.push(`省份数量错误：期望34个省份（含港澳台），实际${provincesData.length}个`);
  }
  
  const seenProvinceIds = new Set<string>();
  const seenCityIds = new Set<string>();
  const seenDivisionCodes = new Set<string>();
  
  provincesData.forEach(p => {
    if (seenProvinceIds.has(p.provinceId)) {
      errors.push(`省份ID重复：${p.provinceId} (${p.provinceName})`);
    }
    seenProvinceIds.add(p.provinceId);
    
    if (!p.divisionCode.match(/^\d{6}$/)) {
      errors.push(`行政区划代码格式错误：${p.provinceName} ${p.divisionCode}`);
    }
    if (seenDivisionCodes.has(p.divisionCode)) {
      errors.push(`行政区划代码重复：${p.divisionCode} (${p.provinceName})`);
    }
    seenDivisionCodes.add(p.divisionCode);
  });
  
  citiesData.forEach(c => {
    if (seenCityIds.has(c.cityId)) {
      errors.push(`城市ID重复：${c.cityId} (${c.cityName})`);
    }
    seenCityIds.add(c.cityId);
    
    if (!c.divisionCode.match(/^\d{6}$/)) {
      errors.push(`行政区划代码格式错误：${c.cityName} ${c.divisionCode}`);
    }
    if (seenDivisionCodes.has(c.divisionCode)) {
      errors.push(`行政区划代码重复：${c.divisionCode} (${c.cityName})`);
    }
    seenDivisionCodes.add(c.divisionCode);
    
    const province = provincesData.find(p => p.provinceId === c.provinceId);
    if (!province) {
      errors.push(`城市${c.cityName}所属省份不存在：${c.provinceId}`);
    } else if (c.isCapital && province.capitalCity !== c.cityName) {
      errors.push(`省会城市不匹配：${province.provinceName}的省会应为${province.capitalCity}，但城市数据显示为${c.cityName}`);
    }
  });
  
  return { isValid: errors.length === 0, errors, warnings };
}

const generatedProvinces = generateProvinces();
const generatedCities = generateCities();
const validation = validateData(generatedProvinces, generatedCities);

console.log('省份数量:', generatedProvinces.length);
console.log('城市数量:', generatedCities.length);
console.log('验证结果:', JSON.stringify(validation, null, 2));

const fs = require('fs');
const path = require('path');

const outputPath = path.join(__dirname, '../src/data/cities-full.ts');

const content = `import { CityData, ProvinceData } from '@/types';

export const provinces: ProvinceData[] = ${JSON.stringify(generatedProvinces, null, 2)};

export const allCities: CityData[] = ${JSON.stringify(generatedCities, null, 2)};

export const capitalCities = allCities.filter(c => c.isCapital);

export function getProvinceById(provinceId: string): ProvinceData | undefined {
  return provinces.find(p => p.provinceId === provinceId);
}

export function getProvinceByName(provinceName: string): ProvinceData | undefined {
  return provinces.find(p => p.provinceName === provinceName);
}

export function getCapitalCityByProvince(provinceId: string): CityData | undefined {
  return capitalCities.find(c => c.provinceId === provinceId);
}

export function getCityById(cityId: string): CityData | undefined {
  return allCities.find(c => c.cityId === cityId);
}

export function getCityByName(cityName: string): CityData | undefined {
  return allCities.find(c => c.cityName === cityName);
}

export function getCitiesByProvince(provinceName: string): CityData[] {
  return allCities.filter(c => c.provinceName === provinceName);
}

export function validateCityData(): { isValid: boolean; errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];

  const provinceCount = provinces.length;
  const capitalCount = capitalCities.length;

  if (provinceCount !== 34) {
    errors.push(\`省份数量错误：期望34个省份（含港澳台），实际\${provinceCount}个\`);
  }

  if (capitalCount !== 34) {
    errors.push(\`省会城市数量错误：期望34个省会（含港澳台），实际\${capitalCount}个\`);
  }

  const seenProvinceIds = new Set<string>();
  const seenCityIds = new Set<string>();
  const seenDivisionCodes = new Set<string>();
  const seenCityNames = new Set<string>();

  provinces.forEach(province => {
    if (seenProvinceIds.has(province.provinceId)) {
      errors.push(\`省份ID重复：\${province.provinceId} (\${province.provinceName})\`);
    }
    seenProvinceIds.add(province.provinceId);

    if (!province.divisionCode.match(/^\\\\d{6}$/)) {
      errors.push(\`行政区划代码格式错误：\${province.provinceName} \${province.divisionCode}\`);
    }
    if (seenDivisionCodes.has(province.divisionCode)) {
      errors.push(\`行政区划代码重复：\${province.divisionCode} (\${province.provinceName})\`);
    }
    seenDivisionCodes.add(province.divisionCode);
  });

  allCities.forEach(city => {
    if (seenCityIds.has(city.cityId)) {
      errors.push(\`城市ID重复：\${city.cityId} (\${city.cityName})\`);
    }
    seenCityIds.add(city.cityId);

    if (!city.divisionCode.match(/^\\\\d{6}$/)) {
      errors.push(\`行政区划代码格式错误：\${city.cityName} \${city.divisionCode}\`);
    }
    if (seenDivisionCodes.has(city.divisionCode)) {
      errors.push(\`行政区划代码重复：\${city.divisionCode} (\${city.cityName})\`);
    }
    seenDivisionCodes.add(city.divisionCode);

    if (seenCityNames.has(city.cityName)) {
      warnings.push(\`城市名称重复：\${city.cityName} (\${city.provinceName})\`);
    }
    seenCityNames.add(city.cityName);

    if (!provinces.find(p => p.provinceId === city.provinceId)) {
      errors.push(\`城市\${city.cityName}所属省份不存在：\${city.provinceId}\`);
    }

    const province = provinces.find(p => p.provinceId === city.provinceId);
    if (province && city.isCapital && province.capitalCity !== city.cityName) {
      errors.push(\`省会城市不匹配：\${province.provinceName}的省会应为\${province.capitalCity}，但城市数据显示为\${city.cityName}\`);
    }
  });

  const requiredProvinces = [
    '北京', '天津', '河北', '山西', '内蒙古', '辽宁', '吉林', '黑龙江',
    '上海', '江苏', '浙江', '安徽', '福建', '江西', '山东', '河南',
    '湖北', '湖南', '广东', '广西', '海南', '重庆', '四川', '贵州',
    '云南', '西藏', '陕西', '甘肃', '青海', '宁夏', '新疆', '香港', '澳门', '台湾'