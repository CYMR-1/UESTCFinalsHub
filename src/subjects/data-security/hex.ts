import type { HexAnnotation } from '@/types/subject';

/** 7 组 WinHex 逐字节标注数据（含 kp18c 常驻/非常驻与 kp18d 多属性变体） */
export const HEX_ANNOTATIONS: Record<string, HexAnnotation> = {
  "kp29": {
    "defaultVariant": "sof0",
    "showFlagInput": false,
    "switcherLabel": "切换 JPEG 标记段逐字节拆解",
    "variants": {
      "soi_app0": {
        "shortLabel": "FF D8+E0 (SOI/APP0)",
        "title": "WinHex 实战逐字节标注：JPEG SOI（FF D8）+ APP0（FF E0 JFIF）",
        "subtitle": "大端序；标准 JFIF 文件头共 20 字节，WinHex 搜索特征 FF D8 FF E0（偏移调制 512 = 0）",
        "segments": [
          {
            "bytes": "FF D8",
            "label": "SOI 文件头 (2B)",
            "desc": "偏移 0x00–0x01：Start of Image，无长度字段，标志 JPEG 字节流开始",
            "color": "blue"
          },
          {
            "bytes": "FF E0",
            "label": "APP0 标记 (2B)",
            "desc": "偏移 0x02–0x03：JFIF 应用保留段标记（与 SOI 合称 FF D8 FF E0 特征头）",
            "color": "indigo"
          },
          {
            "bytes": "00 10",
            "label": "APP0 段长度 (2B)",
            "desc": "偏移 0x04–0x05：大端 0x0010 = 16 字节（含长度自身 2B，不含 FF E0）",
            "color": "slate"
          },
          {
            "bytes": "4A 46 49 46 00",
            "label": "JFIF 标识符 (5B)",
            "desc": "偏移 0x06–0x0A：ASCII 字符串 “JFIF\\0”，用于验证 JFIF 文件头真实性",
            "color": "emerald"
          },
          {
            "bytes": "01 01",
            "label": "JFIF 版本号 (2B)",
            "desc": "偏移 0x0B–0x0C：主版本 01 + 次版本 01（表示 JFIF v1.01）",
            "color": "amber"
          },
          {
            "bytes": "01",
            "label": "像素密度单位 (1B)",
            "desc": "偏移 0x0D：00=无单位（仅宽高比），01=点/英寸（DPI），02=点/厘米",
            "color": "teal"
          },
          {
            "bytes": "00 48  00 48",
            "label": "X / Y 像素密度 (4B)",
            "desc": "偏移 0x0E–0x11：大端 0x0048 = 72 DPI（前 2B 为水平密度，后 2B 为垂直密度）",
            "color": "violet"
          },
          {
            "bytes": "00 00",
            "label": "缩略图宽 / 高 (2B)",
            "desc": "偏移 0x12–0x13：00×00 表示 APP0 段内不附带未压缩 RGB 缩略图",
            "color": "rose"
          }
        ]
      },
      "app1": {
        "shortLabel": "FF E1 (APP1/Exif)",
        "title": "WinHex 实战逐字节标注：JPEG APP1（FF E1 Exif / TIFF 头）",
        "subtitle": "数码相机与手机照片常见头（FF D8 FF E1）；内部嵌入 TIFF 结构及独立缩略图（含额外 FF D9）",
        "headerToggleName": "TIFF 头部内部划分",
        "segments": [
          {
            "bytes": "FF E1",
            "label": "APP1 标记 (2B)",
            "desc": "偏移 0x00–0x01：Exif 应用段标记，紧跟 SOI 形成 FF D8 FF E1 特征头",
            "color": "indigo"
          },
          {
            "bytes": "00 18",
            "label": "APP1 段长度 (2B)",
            "desc": "偏移 0x02–0x03：大端 0x0018 = 24 字节（示例头长；真实照片含缩略图可达数十 KB）",
            "color": "slate"
          },
          {
            "bytes": "45 78 69 66 00 00",
            "label": "Exif 标识符 (6B)",
            "desc": "偏移 0x04–0x09：ASCII “Exif” + 2 字节空填充 00 00",
            "color": "emerald"
          },
          {
            "bytes": "49 49  2A 00  08 00 00 00",
            "label": "TIFF 文件头 (8B)",
            "desc": "偏移 0x0A–0x11：决定后续 Exif 标签的字节序（II 小端 / MM 大端）与 IFD0 偏移",
            "color": "slate",
            "subSegments": [
              {
                "offset": "0x0A",
                "bytes": "49 49",
                "label": "字节序标记 (2B)",
                "desc": "49 49 (“II”) = Intel 小端序；4D 4D (“MM”) = Motorola 大端序",
                "color": "amber"
              },
              {
                "offset": "0x0C",
                "bytes": "2A 00",
                "label": "TIFF 魔数 (2B)",
                "desc": "固定值 42（小端写作 2A 00，大端写作 00 2A）",
                "color": "blue"
              },
              {
                "offset": "0x0E",
                "bytes": "08 00 00 00",
                "label": "IFD0 起始偏移 (4B)",
                "desc": "相对 TIFF 头（0x0A）偏移 8 字节，指向第 0 个图像文件目录",
                "color": "teal"
              }
            ]
          },
          {
            "bytes": "01 00",
            "label": "IFD0 目录项数 (2B)",
            "desc": "偏移 0x12–0x13：小端 0x0001 = 1 条目录项（真实照片含相机型号、时间、GPS 等）",
            "color": "violet"
          },
          {
            "bytes": "0F 01  02 00  06 00",
            "label": "Exif 标签项头 (6B)",
            "desc": "偏移 0x14–0x19：Tag=0x010F（相机厂商 Make）、Type=ASCII；雕刻时切勿把 Exif 缩略图的 FF D9 当主图尾！",
            "color": "rose"
          }
        ]
      },
      "dqt": {
        "shortLabel": "FF DB (DQT 量化表)",
        "title": "WinHex 实战逐字节标注：JPEG DQT（FF DB）标准亮度量化表",
        "subtitle": "大端序；共 69 字节（2B 标记 + 67B 段内容），核查要点为段长 00 43 与表 ID 不冲突",
        "segments": [
          {
            "bytes": "FF DB",
            "label": "DQT 标记 (2B)",
            "desc": "偏移 0x00–0x01：Define Quantization Table 量化表段开始标记",
            "color": "emerald"
          },
          {
            "bytes": "00 43",
            "label": "段长度 Length (2B)",
            "desc": "偏移 0x02–0x03：大端 0x0043 = 67 字节（2B 长度 + 1B 精度/ID + 64B 量化矩阵）",
            "color": "slate"
          },
          {
            "bytes": "00",
            "label": "精度与表 ID (1B)",
            "desc": "偏移 0x04：高 4 位 0=8bit 精度（1=16bit）；低 4 位 0=0 号表（亮度 Y；第 2 张色度表应为 01，若同为 00 需修复）",
            "color": "amber"
          },
          {
            "bytes": "10 0B 0C 0E 0C 0A 10 0E 0D 0E 12 11 10 13 18 28",
            "label": "低频量化系数 0–15 (16B)",
            "desc": "偏移 0x05–0x14：Zig-Zag 扫描前 16 项（直流 DC=16 及低频步长较小，尽量保留图像主体结构）",
            "color": "blue"
          },
          {
            "bytes": "1A 18 16 16 18 31 23 25 1D 28 3A 33 3D 3C 39 33 38 37 40 48 5C 4E 40 44 57 45 37 38 50 6D 51 57 5F 62 67 68 67 3E 4D 71 79 70 64 78 5C 65 67 63",
            "label": "中高频量化系数 16–63 (48B)",
            "desc": "偏移 0x15–0x44：Zig-Zag 后 48 项（量化步长逐步放大至 100+，有损压缩掉人眼不敏感的高频纹理）",
            "color": "indigo"
          }
        ]
      },
      "sof0": {
        "shortLabel": "FF C0 (SOF0 帧头)",
        "title": "WinHex 实战逐字节标注：JPEG SOF0（FF C0）帧头宽高与分量解析",
        "subtitle": "大端序（Big-Endian，高字节在前），牢记“先高度、后宽度”；共 19 字节（2B 标记 + 17B 段内容）",
        "headerToggleName": "颜色分量内部划分",
        "segments": [
          {
            "bytes": "FF C0",
            "label": "SOF0 标记 (2B)",
            "desc": "偏移 0x00–0x01：基线顺序 DCT 帧开始标记（渐进式 JPEG 为 FF C2）",
            "color": "amber"
          },
          {
            "bytes": "00 11",
            "label": "段长度 Length (2B)",
            "desc": "偏移 0x02–0x03：大端 0x0011 = 17 字节（含长度自身 2B，不含 FF C0）",
            "color": "slate"
          },
          {
            "bytes": "08",
            "label": "采样精度 Precision (1B)",
            "desc": "偏移 0x04：每个颜色通道采样位数 = 8 bit（标准 JPEG 固定为 08H）",
            "color": "blue"
          },
          {
            "bytes": "04 B0",
            "label": "图像高度 Height (2B)",
            "desc": "偏移 0x05–0x06：大端 0x04B0 = 4×256 + 176 = 1200 px（务必牢记先高！）",
            "color": "rose"
          },
          {
            "bytes": "05 00",
            "label": "图像宽度 Width (2B)",
            "desc": "偏移 0x07–0x08：大端 0x0500 = 5×256 + 0 = 1280 px（后宽！）",
            "color": "emerald"
          },
          {
            "bytes": "03",
            "label": "颜色分量数 (1B)",
            "desc": "偏移 0x09：03H = 3 分量（Y / Cb / Cr 彩色图；01H 表示灰度图）",
            "color": "indigo"
          },
          {
            "bytes": "01 22 00  02 11 01  03 11 01",
            "label": "颜色分量参数表 (9B)",
            "desc": "偏移 0x0A–0x12：3 组分量描述符（每分量 3B：ID + 采样因子 + 量化表号）",
            "color": "slate",
            "subSegments": [
              {
                "offset": "0x0A",
                "bytes": "01 22 00",
                "label": "分量 1：Y 亮度 (3B)",
                "desc": "ID=01，采样因子 22H（水平2×垂直2，即 4:2:0 采样），绑定 0 号量化表 DQT0",
                "color": "teal"
              },
              {
                "offset": "0x0D",
                "bytes": "02 11 01",
                "label": "分量 2：Cb 蓝色色度 (3B)",
                "desc": "ID=02，采样因子 11H（水平1×垂直1），绑定 1 号量化表 DQT1",
                "color": "violet"
              },
              {
                "offset": "0x10",
                "bytes": "03 11 01",
                "label": "分量 3：Cr 红色色度 (3B)",
                "desc": "ID=03，采样因子 11H（水平1×垂直1），绑定 1 号量化表 DQT1",
                "color": "purple"
              }
            ]
          }
        ]
      },
      "dht": {
        "shortLabel": "FF C4 (DHT 霍夫曼表)",
        "title": "WinHex 实战逐字节标注：JPEG DHT（FF C4）标准亮度 DC 霍夫曼表",
        "subtitle": "大端序；共 33 字节（2B 标记 + 31B 段内容），核查要点为 16B 码长计数总和等于符号表字节数",
        "segments": [
          {
            "bytes": "FF C4",
            "label": "DHT 标记 (2B)",
            "desc": "偏移 0x00–0x01：Define Huffman Table 霍夫曼表段标记",
            "color": "purple"
          },
          {
            "bytes": "00 1F",
            "label": "段长度 Length (2B)",
            "desc": "偏移 0x02–0x03：大端 0x001F = 31 字节（2B 长度 + 1B 表类/ID + 16B 码长计数 + 12B 符号值）",
            "color": "slate"
          },
          {
            "bytes": "00",
            "label": "表类与表 ID (1B)",
            "desc": "偏移 0x04：高 4 位 0=DC 直流表（1=AC 交流表）；低 4 位 0=0 号表（标准顺序通常先 DC 后 AC）",
            "color": "amber"
          },
          {
            "bytes": "00 01 05 01 01 01 01 01 01 00 00 00 00 00 00 00",
            "label": "1–16 位码长计数表 (16B)",
            "desc": "偏移 0x05–0x14：依次记录 1 bit 至 16 bit 的码字个数，总和 = 1+5+1+1+1+1+1+1 = 12 个符号",
            "color": "blue"
          },
          {
            "bytes": "00 01 02 03 04 05 06 07 08 09 0A 0B",
            "label": "霍夫曼符号值表 (12B)",
            "desc": "偏移 0x15–0x20：按码长升序排列的 12 个 DC 差值类别符号（长度必等于前 16B 之和）",
            "color": "emerald"
          }
        ]
      },
      "sos": {
        "shortLabel": "FF DA (SOS 扫描开始)",
        "title": "WinHex 实战逐字节标注：JPEG SOS（FF DA）扫描开始段",
        "subtitle": "大端序；标准 3 分量 SOS 总长固定 14 字节（2B 标记 + 12B 段内容），紧随其后即压缩图像数据",
        "headerToggleName": "分量霍夫曼映射划分",
        "segments": [
          {
            "bytes": "FF DA",
            "label": "SOS 标记 (2B)",
            "desc": "偏移 0x00–0x01：Start of Scan，标志元数据段全部结束",
            "color": "pink"
          },
          {
            "bytes": "00 0C",
            "label": "段长度 Length (2B)",
            "desc": "偏移 0x02–0x03：大端 0x000C = 12 字节（故 SOS 总长 = 2 + 12 = 14 字节）",
            "color": "slate"
          },
          {
            "bytes": "03",
            "label": "扫描分量数 (1B)",
            "desc": "偏移 0x04：03H = 3 个颜色分量（Y / Cb / Cr）参与本次扫描",
            "color": "indigo"
          },
          {
            "bytes": "01 00  02 11  03 11",
            "label": "分量霍夫曼表映射 (6B)",
            "desc": "偏移 0x05–0x0A：每分量占 2B（分量 ID + 高 4 位 DC 表号 / 低 4 位 AC 表号）",
            "color": "slate",
            "subSegments": [
              {
                "offset": "0x05",
                "bytes": "01 00",
                "label": "Y 分量表映射 (2B)",
                "desc": "ID=01，绑定 0 号 DC 霍夫曼表 + 0 号 AC 霍夫曼表",
                "color": "teal"
              },
              {
                "offset": "0x07",
                "bytes": "02 11",
                "label": "Cb 分量表映射 (2B)",
                "desc": "ID=02，绑定 1 号 DC 霍夫曼表 + 1 号 AC 霍夫曼表",
                "color": "violet"
              },
              {
                "offset": "0x09",
                "bytes": "03 11",
                "label": "Cr 分量表映射 (2B)",
                "desc": "ID=03，绑定 1 号 DC 霍夫曼表 + 1 号 AC 霍夫曼表",
                "color": "purple"
              }
            ]
          },
          {
            "bytes": "00 3F 00",
            "label": "谱选择与逼近位 (3B)",
            "desc": "偏移 0x0B–0x0D：基线 JPEG 固定为 00（谱起=0）、3F（谱止=63）、00（逐次逼近=0）；下一字节即熵编码数据",
            "color": "amber"
          }
        ]
      },
      "ecs_eoi": {
        "shortLabel": "熵编码 + FF D9 (EOI)",
        "title": "WinHex 实战逐字节标注：熵编码数据区（FF 00 填充）与 EOI（FF D9）",
        "subtitle": "演示熵编码字节流中“遇 FF 补 00”防歧义转义机制，以及标准文件尾 FF D9",
        "segments": [
          {
            "bytes": "FA 8C 3D",
            "label": "MCU 熵编码数据 (3B)",
            "desc": "偏移 0x00–0x02：紧跟 SOS 之后的霍夫曼压缩图像比特流",
            "color": "slate"
          },
          {
            "bytes": "FF 00",
            "label": "字节填充转义 (2B)",
            "desc": "偏移 0x03–0x04：压缩数据中自然出现 0xFF 时必须紧跟 0x00，解码器读到 FF 00 还原为数据字节 FF",
            "color": "amber"
          },
          {
            "bytes": "7B 24 91",
            "label": "连续压缩数据 (3B)",
            "desc": "偏移 0x05–0x07：若熵编码区被扇区错位或零填充破坏，后续 MCU 解码即出现色块或灰屏",
            "color": "slate"
          },
          {
            "bytes": "FF 00",
            "label": "字节填充转义 (2B)",
            "desc": "偏移 0x08–0x09：除 FF 00（转义）与 FF D0–D7（RST 复位）外，数据区出现其他 FF xx 均视为异常或结束标记",
            "color": "amber"
          },
          {
            "bytes": "C3 5A 1E 82",
            "label": "末尾 MCU 编码流 (4B)",
            "desc": "偏移 0x0A–0x0D：图像最后一个 MCU 块，不足 8 bit 时末尾以 1 填充对齐整字节",
            "color": "blue"
          },
          {
            "bytes": "FF D9",
            "label": "EOI 文件尾 (2B)",
            "desc": "偏移 0x0E–0x0F：End of Image，无长度字段；雕刻时注意跳过 Exif 缩略图自带的 FF D9，取主图结尾",
            "color": "rose"
          }
        ]
      }
    }
  },
  "kp30": {
    "title": "WinHex 实战逐字节标注：JPEG SOF0（FF C0）帧头宽高与分量解析",
    "subtitle": "大端序（Big-Endian，高字节在前），牢记“先高度、后宽度”；共 19 字节（2B 标记 + 17B 段内容）",
    "headerToggleName": "颜色分量内部划分",
    "segments": [
      {
        "bytes": "FF C0",
        "label": "SOF0 标记 (2B)",
        "desc": "偏移 0x00–0x01：基线顺序 DCT 帧开始标记（渐进式 JPEG 为 FF C2）",
        "color": "amber"
      },
      {
        "bytes": "00 11",
        "label": "段长度 Length (2B)",
        "desc": "偏移 0x02–0x03：大端 0x0011 = 17 字节（含长度自身 2B，不含 FF C0）",
        "color": "slate"
      },
      {
        "bytes": "08",
        "label": "采样精度 Precision (1B)",
        "desc": "偏移 0x04：每个颜色通道采样位数 = 8 bit（标准 JPEG 固定为 08H）",
        "color": "blue"
      },
      {
        "bytes": "04 B0",
        "label": "图像高度 Height (2B)",
        "desc": "偏移 0x05–0x06：大端 0x04B0 = 4×256 + 176 = 1200 px（务必牢记先高！）",
        "color": "rose"
      },
      {
        "bytes": "05 00",
        "label": "图像宽度 Width (2B)",
        "desc": "偏移 0x07–0x08：大端 0x0500 = 5×256 + 0 = 1280 px（后宽！）",
        "color": "emerald"
      },
      {
        "bytes": "03",
        "label": "颜色分量数 (1B)",
        "desc": "偏移 0x09：03H = 3 分量（Y / Cb / Cr 彩色图；01H 表示灰度图）",
        "color": "indigo"
      },
      {
        "bytes": "01 22 00  02 11 01  03 11 01",
        "label": "颜色分量参数表 (9B)",
        "desc": "偏移 0x0A–0x12：3 组分量描述符（每分量 3B：ID + 采样因子 + 量化表号）",
        "color": "slate",
        "subSegments": [
          {
            "offset": "0x0A",
            "bytes": "01 22 00",
            "label": "分量 1：Y 亮度 (3B)",
            "desc": "ID=01，采样因子 22H（水平2×垂直2，即 4:2:0 采样），绑定 0 号量化表 DQT0",
            "color": "teal"
          },
          {
            "offset": "0x0D",
            "bytes": "02 11 01",
            "label": "分量 2：Cb 蓝色色度 (3B)",
            "desc": "ID=02，采样因子 11H（水平1×垂直1），绑定 1 号量化表 DQT1",
            "color": "violet"
          },
          {
            "offset": "0x10",
            "bytes": "03 11 01",
            "label": "分量 3：Cr 红色色度 (3B)",
            "desc": "ID=03，采样因子 11H（水平1×垂直1），绑定 1 号量化表 DQT1",
            "color": "purple"
          }
        ]
      }
    ]
  },
  "kp18b": {
    "title": "WinHex 实战逐字节标注：30H 文件名属性（$MFT 课件原图拆解）",
    "subtitle": "对应课件《NTFS的$MFT — III 文件记录的文件名属性》真实十六进制字节流",
    "segments": [
      {
        "bytes": "30 00 00 00  68 00 00 00  00 00 18 00  00 00 01 00  4A 00 00 00  18 00 01 00",
        "label": "30H 属性头 (24B)",
        "desc": "类型=30H，总长=68H，常驻(00)，内容偏移=18H，属性体长=4AH，索引标志=01",
        "color": "slate",
        "subSegments": [
          {
            "offset": "0x00",
            "bytes": "30 00 00 00",
            "label": "属性类型 (4B)",
            "desc": "30H = $FILE_NAME 文件名属性",
            "color": "blue"
          },
          {
            "offset": "0x04",
            "bytes": "68 00 00 00",
            "label": "属性总长度 (4B)",
            "desc": "含属性头共 0x68 = 104 字节（8 的倍数）",
            "color": "indigo"
          },
          {
            "offset": "0x08",
            "bytes": "00",
            "label": "非常驻标志 (1B)",
            "desc": "00 = 常驻属性（30H 永远常驻）",
            "color": "emerald"
          },
          {
            "offset": "0x09",
            "bytes": "00",
            "label": "属性名长度 (1B)",
            "desc": "00 = 未命名系统属性",
            "color": "teal"
          },
          {
            "offset": "0x0A",
            "bytes": "18 00",
            "label": "属性名偏移 (2B)",
            "desc": "0x18 = 24 字节",
            "color": "sky"
          },
          {
            "offset": "0x0C",
            "bytes": "00 00",
            "label": "标志 Flags (2B)",
            "desc": "0x0001压缩 / 0x4000加密 / 0x8000稀疏，此处为常规",
            "color": "violet"
          },
          {
            "offset": "0x0E",
            "bytes": "01 00",
            "label": "属性 ID (2B)",
            "desc": "Instance ID = 1，用于区分同类属性实例",
            "color": "purple"
          },
          {
            "offset": "0x10",
            "bytes": "4A 00 00 00",
            "label": "属性体长度 (4B)",
            "desc": "0x4A = 74 字节（66B 基本体 + 8B Unicode 文件名）",
            "color": "amber"
          },
          {
            "offset": "0x14",
            "bytes": "18 00",
            "label": "属性体起始偏移 (2B)",
            "desc": "0x18 = 24，从偏移 0x18 起为属性内容",
            "color": "orange"
          },
          {
            "offset": "0x16",
            "bytes": "01",
            "label": "索引标志 (1B)",
            "desc": "01 = 已编入目录 B+ 树索引",
            "color": "rose"
          },
          {
            "offset": "0x17",
            "bytes": "00",
            "label": "填充字节 (1B)",
            "desc": "对齐保留位",
            "color": "slate"
          }
        ]
      },
      {
        "bytes": "05 00 00 00 00 00",
        "label": "父目录记录号 (6B)",
        "desc": "小端 0x05 = 根目录（.）",
        "color": "amber"
      },
      {
        "bytes": "05 00",
        "label": "父目录序列号 (2B)",
        "desc": "父目录删除/复用次数 = 5",
        "color": "orange"
      },
      {
        "bytes": "D4 4B D1 B6 F0 AA C9 01",
        "label": "文件创建时间 (8B)",
        "desc": "小端 01 C9 AA F0 B6 D1 4B D4 → 2009年2月",
        "color": "blue"
      },
      {
        "bytes": "D4 4B D1 B6 F0 AA C9 01",
        "label": "文件修改时间 (8B)",
        "desc": "FN_Mtime（内核维护）",
        "color": "sky"
      },
      {
        "bytes": "D4 4B D1 B6 F0 AA C9 01",
        "label": "MFT 更新时间 (8B)",
        "desc": "FN_Etime",
        "color": "indigo"
      },
      {
        "bytes": "D4 4B D1 B6 F0 AA C9 01",
        "label": "最后访问时间 (8B)",
        "desc": "FN_Atime",
        "color": "violet"
      },
      {
        "bytes": "00 80 00 00 00 00 00 00",
        "label": "文件分配大小 (8B)",
        "desc": "小端 0x8000 = 32,768 字节",
        "color": "emerald"
      },
      {
        "bytes": "00 80 00 00 00 00 00 00",
        "label": "文件实际大小 (8B)",
        "desc": "小端 0x8000 = 32,768 字节",
        "color": "teal"
      },
      {
        "bytes": "06 00 00 00",
        "label": "文件标志 (4B)",
        "desc": "0x06 = 0x02(隐藏) + 0x04(系统)",
        "color": "purple"
      },
      {
        "bytes": "00 00 00 00",
        "label": "EAs / 重解析点 (4B)",
        "desc": "无扩展属性与重解析点",
        "color": "slate"
      },
      {
        "bytes": "04",
        "label": "文件名长度 (1B)",
        "desc": "4 个字符（最大 255）",
        "color": "rose"
      },
      {
        "bytes": "03",
        "label": "命名空间 (1B)",
        "desc": "03 = Win32 & DOS",
        "color": "pink"
      },
      {
        "bytes": "24 00 4D 00 46 00 54 00",
        "label": "Unicode 文件名 (8B)",
        "desc": "UTF-16LE: '$' 'M' 'F' 'T' → \"$MFT\"",
        "color": "green"
      }
    ]
  },
  "kp18c": {
    "defaultVariant": "resident",
    "flagOffset": "0x08",
    "showFlagInput": true,
    "flagLabel": "非常驻标志位 (偏移 0x08)",
    "variants": {
      "resident": {
        "flagByte": "00",
        "shortLabel": "00 · 常驻（24B头·0字节空文件）",
        "title": "WinHex 实战逐字节标注：80H 常驻数据流属性（0 字节空文本文件原图）",
        "subtitle": "对应课件《NTFS的$MFT — IV 文件记录的数据流属性分析》只有属性头无属性体（文本记录为 0 字节）",
        "segments": [
          {
            "bytes": "80 00 00 00 18 00 00 00 00 00 18 00 00 00 01 00 00 00 00 00 18 00 00 00",
            "label": "80H 常驻属性头 (24B)",
            "desc": "类型=80H，总长=18H(24B)，非常驻标志=00(常驻)，属性体长度=00 00 00 00(0字节)，紧跟结束标记",
            "color": "slate",
            "subSegments": [
              {
                "offset": "0x00",
                "bytes": "80 00 00 00",
                "label": "属性类型 (4B)",
                "desc": "80H = $DATA 数据流属性",
                "color": "blue"
              },
              {
                "offset": "0x04",
                "bytes": "18 00 00 00",
                "label": "属性长度 (4B)",
                "desc": "小端 0x18 = 24 字节（仅含常驻属性头，无属性体）",
                "color": "indigo"
              },
              {
                "offset": "0x08",
                "bytes": "00",
                "label": "非常驻标志 (1B)",
                "desc": "00 = 常驻属性（点击可直接改为 01 切换为非常驻 64B 头 + Data Run）",
                "color": "rose",
                "isFlagToggle": true
              },
              {
                "offset": "0x09",
                "bytes": "00",
                "label": "属性名长度 (1B)",
                "desc": "00 = 未命名（默认无名数据流）",
                "color": "teal"
              },
              {
                "offset": "0x0A",
                "bytes": "18 00",
                "label": "名称偏移 (2B)",
                "desc": "0x18 = 24 字节",
                "color": "sky"
              },
              {
                "offset": "0x0C",
                "bytes": "00 00",
                "label": "标志 Flags (2B)",
                "desc": "00 00 = 常规（未压缩 / 未加密 / 非稀疏）",
                "color": "violet"
              },
              {
                "offset": "0x0E",
                "bytes": "01 00",
                "label": "属性 ID (2B)",
                "desc": "Instance ID = 1",
                "color": "purple"
              },
              {
                "offset": "0x10",
                "bytes": "00 00 00 00",
                "label": "属性体长度 (4B)",
                "desc": "0x00000000 = 0 字节（空文本文件，无数据内容）",
                "color": "amber"
              },
              {
                "offset": "0x14",
                "bytes": "18 00",
                "label": "属性内容起始偏移 (2B)",
                "desc": "0x18 = 24 字节（指向紧接 24B 属性头之后的位置）",
                "color": "orange"
              },
              {
                "offset": "0x16",
                "bytes": "00",
                "label": "索引标志 (1B)",
                "desc": "00 = 未编入目录索引",
                "color": "pink"
              },
              {
                "offset": "0x17",
                "bytes": "00",
                "label": "填充字节 (1B)",
                "desc": "对齐保留字节",
                "color": "slate"
              }
            ]
          },
          {
            "bytes": "FF FF FF FF",
            "label": "属性结束标记 (4B)",
            "desc": "0xFFFFFFFF 表示 MFT 文件记录属性列表结束（因 80H 为 0 字节常驻属性，头部后直接结束）",
            "color": "emerald"
          }
        ]
      },
      "nonresident": {
        "flagByte": "01",
        "shortLabel": "01 · 非常驻（64B头 + Data Run）",
        "title": "WinHex 实战逐字节标注：80H 非常驻数据流属性与 Data Run（$Secure 双运行原例）",
        "subtitle": "对应课件《NTFS的$MFT — IV 数据流属性分析》非常驻属性头 (64B) + 双运行补码解码",
        "segments": [
          {
            "bytes": "80 00 00 00 50 00 00 00 01 00 40 00 00 00 02 00 00 00 00 00 00 00 00 00 01 01 00 00 00 00 00 00 40 00 00 00 00 00 00 00 00 08 10 00 00 00 00 00 00 08 10 00 00 00 00 00 00 08 10 00 00 00 00 00",
            "label": "80H 非常驻属性头 (64B)",
            "desc": "类型=80H，非常驻(01)，VCN 0~0101H(258簇)，Data Run 偏移=40H，含分配/实际/初始化大小",
            "color": "slate",
            "subSegments": [
              {
                "offset": "0x00",
                "bytes": "80 00 00 00",
                "label": "属性类型 (4B)",
                "desc": "80H = $DATA 数据流属性",
                "color": "blue"
              },
              {
                "offset": "0x04",
                "bytes": "50 00 00 00",
                "label": "属性总长度 (4B)",
                "desc": "含头部与 Data Run 共 0x50 = 80 字节",
                "color": "indigo"
              },
              {
                "offset": "0x08",
                "bytes": "01",
                "label": "非常驻标志 (1B)",
                "desc": "01 = 非常驻属性（点击可直接改为 00 切换为常驻 24B 头空文件示例）",
                "color": "rose",
                "isFlagToggle": true
              },
              {
                "offset": "0x09",
                "bytes": "00",
                "label": "属性名长度 (1B)",
                "desc": "00 = 未命名默认数据流（命名流如 $SDS 则非 0）",
                "color": "teal"
              },
              {
                "offset": "0x0A",
                "bytes": "40 00",
                "label": "属性名偏移 (2B)",
                "desc": "0x40 = 64 字节",
                "color": "sky"
              },
              {
                "offset": "0x0C",
                "bytes": "00 00",
                "label": "压缩/加密标志 (2B)",
                "desc": "0x0001压缩 / 0x4000加密 / 0x8000稀疏",
                "color": "violet"
              },
              {
                "offset": "0x0E",
                "bytes": "02 00",
                "label": "属性 ID (2B)",
                "desc": "Instance ID = 2",
                "color": "purple"
              },
              {
                "offset": "0x10",
                "bytes": "00 00 00 00 00 00 00 00",
                "label": "起始 VCN (8B)",
                "desc": "虚拟簇号起点 = 0",
                "color": "emerald"
              },
              {
                "offset": "0x18",
                "bytes": "01 01 00 00 00 00 00 00",
                "label": "结束 VCN (8B)",
                "desc": "0x0101 = 257，共占 257 + 1 = 258 个簇",
                "color": "green"
              },
              {
                "offset": "0x20",
                "bytes": "40 00",
                "label": "Data Run 偏移 (2B)",
                "desc": "从本属性开头偏移 0x40（64B）处开始为 Run List",
                "color": "amber"
              },
              {
                "offset": "0x22",
                "bytes": "00 00 00 00 00 00",
                "label": "压缩单位与填充 (6B)",
                "desc": "2B 压缩单位大小 + 4B 对齐填充",
                "color": "slate"
              },
              {
                "offset": "0x28",
                "bytes": "00 08 10 00 00 00 00 00",
                "label": "文件分配大小 (8B)",
                "desc": "物理占用字节（簇大小整数倍，258×4096 = 1,056,768 B）",
                "color": "orange"
              },
              {
                "offset": "0x30",
                "bytes": "00 08 10 00 00 00 00 00",
                "label": "文件实际大小 (8B)",
                "desc": "文件逻辑字节大小",
                "color": "blue"
              },
              {
                "offset": "0x38",
                "bytes": "00 08 10 00 00 00 00 00",
                "label": "初始化大小 (8B)",
                "desc": "已写入初始化数据的有效字节数",
                "color": "sky"
              }
            ]
          },
          {
            "bytes": "32",
            "label": "Run 1 控制字节 (1B)",
            "desc": "低4位=2(簇数占2B)，高4位=3(起始簇占3B)",
            "color": "amber"
          },
          {
            "bytes": "01 01",
            "label": "Run 1 簇数 (2B)",
            "desc": "小端 0x0101 = 257 个簇",
            "color": "blue"
          },
          {
            "bytes": "2D F1 07",
            "label": "Run 1 起始 LCN (3B)",
            "desc": "小端 0x07F12D = 520,493 号簇",
            "color": "emerald"
          },
          {
            "bytes": "31",
            "label": "Run 2 控制字节 (1B)",
            "desc": "低4位=1(簇数占1B)，高4位=3(相对偏移占3B)",
            "color": "orange"
          },
          {
            "bytes": "01",
            "label": "Run 2 簇数 (1B)",
            "desc": "0x01 = 1 个簇",
            "color": "sky"
          },
          {
            "bytes": "E0 0E F8",
            "label": "Run 2 相对偏移 (3B 补码)",
            "desc": "0xF80EE0 = 16,256,736 → 负偏移 -520,480 → LCN = 520,493 - 520,480 = 13",
            "color": "rose"
          },
          {
            "bytes": "00",
            "label": "结束标志 (1B)",
            "desc": "0x00 表示 Data Run List 结束",
            "color": "slate"
          }
        ]
      }
    }
  },
  "kp18": {
    "title": "WinHex 实战逐字节标注：NTFS MFT 文件记录头（56 字节）",
    "subtitle": "对应课件《NTFS的$MFT — I 文件记录头》真实十六进制结构（记录号 0x2A6 = 678）",
    "segments": [
      {
        "bytes": "46 49 4C 45",
        "label": "魔术字 Signature (4B)",
        "desc": "ASCII \"FILE\"；坏扇区记录为 \"BAAD\"",
        "color": "blue"
      },
      {
        "bytes": "30 00",
        "label": "USN 偏移 (2B)",
        "desc": "0x30 = 48，指向头部 Fixups 更新序列号起始位置",
        "color": "indigo"
      },
      {
        "bytes": "03 00",
        "label": "Fixups 数组项数 (2B)",
        "desc": "项数 = 1(USN) + 2(扇区原末2B) = 3（对应 1024B = 2 扇区）",
        "color": "violet"
      },
      {
        "bytes": "28 A4 1F 01 00 00 00 00",
        "label": "日志文件序列号 LSN (8B)",
        "desc": "指向 $LogFile 中最近修改该文件的事务日志项",
        "color": "sky"
      },
      {
        "bytes": "02 00",
        "label": "序列号 SN (2B)",
        "desc": "删除/复用该 MFT 槽时 +1；日常新建文件普遍从 2 起步",
        "color": "amber"
      },
      {
        "bytes": "01 00",
        "label": "硬链接数 LinkCount (2B)",
        "desc": "普通文件 = 1；空目录 = 2；删文件先减 1 归 0 才释放槽位",
        "color": "orange"
      },
      {
        "bytes": "38 00",
        "label": "首个属性偏移 (2B)",
        "desc": "0x38 = 56，紧随其后为 10H 标准信息属性",
        "color": "emerald"
      },
      {
        "bytes": "01 00",
        "label": "标志 Flags (2B)",
        "desc": "00=已删文件 | 01=正常文件 | 02=已删目录 | 03=正常目录",
        "color": "rose"
      },
      {
        "bytes": "58 01 00 00",
        "label": "记录实际大小 (4B)",
        "desc": "小端 0x0158 = 344 字节",
        "color": "teal"
      },
      {
        "bytes": "00 04 00 00",
        "label": "记录分配大小 (4B)",
        "desc": "小端 0x0400 = 1024 字节（固定 1 KB）",
        "color": "green"
      },
      {
        "bytes": "00 00 00 00 00 00 00 00",
        "label": "基本文件记录参考号 (8B)",
        "desc": "0 = 主记录；非 0 = 扩展记录（指向所属主记录）",
        "color": "slate"
      },
      {
        "bytes": "05 00",
        "label": "下一属性 ID (2B)",
        "desc": "每新增属性实例自增 1，用于区分同类属性",
        "color": "purple"
      },
      {
        "bytes": "00 00",
        "label": "对齐保留 (2B)",
        "desc": "4 字节对齐填充",
        "color": "slate"
      },
      {
        "bytes": "A6 02 00 00",
        "label": "本文件记录号 (4B)",
        "desc": "小端 0x02A6 = 678（可用于 RAID 恢复判断条带大小）",
        "color": "pink"
      },
      {
        "bytes": "09 00 55 AA 00 00 00 00",
        "label": "Fixups 更新序列区 (8B)",
        "desc": "2B 更新序列号 USN + 第1/2扇区原末2B备份 + 2B对齐填充",
        "color": "amber",
        "subSegments": [
          {
            "offset": "0x30",
            "bytes": "09 00",
            "label": "更新序列号 USN (2B)",
            "desc": "每次物理写入 +1，写入各扇区最后 2 字节用于校验",
            "color": "rose"
          },
          {
            "offset": "0x32",
            "bytes": "55 AA",
            "label": "第 1 扇区原末 2B",
            "desc": "读取校验通过后拷回第 1 扇区偏移 0x1FE~0x1FF",
            "color": "blue"
          },
          {
            "offset": "0x34",
            "bytes": "00 00",
            "label": "第 2 扇区原末 2B",
            "desc": "读取校验通过后拷回第 2 扇区偏移 0x3FE~0x3FF",
            "color": "emerald"
          },
          {
            "offset": "0x36",
            "bytes": "00 00",
            "label": "对齐填充 (2B)",
            "desc": "补齐至 0x38（8 字节边界）",
            "color": "slate"
          }
        ]
      }
    ]
  },
  "kp18a": {
    "title": "WinHex 实战逐字节标注：10H 标准信息属性（$STANDARD_INFORMATION，96 字节）",
    "subtitle": "对应课件《NTFS的$MFT — II 文件记录的标准属性 10H》常驻未命名属性完整字节流",
    "segments": [
      {
        "bytes": "10 00 00 00 60 00 00 00 00 00 18 00 00 00 00 00 48 00 00 00 18 00 00 00",
        "label": "10H 常驻属性头 (24B)",
        "desc": "类型=10H，总长=60H(96B)，常驻未命名，属性体长=48H(72B)，起始偏移=18H，不建索引",
        "color": "slate",
        "subSegments": [
          {
            "offset": "0x00",
            "bytes": "10 00 00 00",
            "label": "属性类型 (4B)",
            "desc": "10H = $STANDARD_INFORMATION 标准信息属性",
            "color": "blue"
          },
          {
            "offset": "0x04",
            "bytes": "60 00 00 00",
            "label": "属性总长度 (4B)",
            "desc": "含头部共 0x60 = 96 字节（下个属性偏移 = 38H + 60H = 98H）",
            "color": "indigo"
          },
          {
            "offset": "0x08",
            "bytes": "00",
            "label": "非常驻标志 (1B)",
            "desc": "00 = 常驻属性（10H 永远常驻）",
            "color": "emerald"
          },
          {
            "offset": "0x09",
            "bytes": "00",
            "label": "属性名长度 (1B)",
            "desc": "00 = 未命名系统属性",
            "color": "teal"
          },
          {
            "offset": "0x0A",
            "bytes": "18 00",
            "label": "属性名偏移 (2B)",
            "desc": "0x18 = 24 字节",
            "color": "sky"
          },
          {
            "offset": "0x0C",
            "bytes": "00 00",
            "label": "压缩/加密标志 (2B)",
            "desc": "00 00 = 未压缩未加密",
            "color": "violet"
          },
          {
            "offset": "0x0E",
            "bytes": "00 00",
            "label": "属性 ID (2B)",
            "desc": "Instance ID = 0（首属性）",
            "color": "purple"
          },
          {
            "offset": "0x10",
            "bytes": "48 00 00 00",
            "label": "属性体长度 (4B)",
            "desc": "0x48 = 72 字节（Win2000+ 标准体长度）",
            "color": "amber"
          },
          {
            "offset": "0x14",
            "bytes": "18 00",
            "label": "属性体偏移 (2B)",
            "desc": "0x18 = 24，属性内容紧接其后",
            "color": "orange"
          },
          {
            "offset": "0x16",
            "bytes": "00",
            "label": "索引标志 (1B)",
            "desc": "00 = 标准属性无法编入目录 B+ 树索引",
            "color": "rose"
          },
          {
            "offset": "0x17",
            "bytes": "00",
            "label": "填充字节 (1B)",
            "desc": "对齐保留",
            "color": "slate"
          }
        ]
      },
      {
        "bytes": "D4 4B D1 B6 F0 AA C9 01",
        "label": "C TIME 创建时间 (8B)",
        "desc": "01 C9 AA F0 B6 D1 4B D4 H ÷ 10⁷ ≈ 2009年2月（自1601-01-01）",
        "color": "blue"
      },
      {
        "bytes": "D4 4B D1 B6 F0 AA C9 01",
        "label": "M TIME 修改时间 (8B)",
        "desc": "文件内容（$DATA）最后修改时间",
        "color": "sky"
      },
      {
        "bytes": "D4 4B D1 B6 F0 AA C9 01",
        "label": "E TIME MFT修改 (8B)",
        "desc": "元数据/属性/权限/移动最后修改时间",
        "color": "indigo"
      },
      {
        "bytes": "D4 4B D1 B6 F0 AA C9 01",
        "label": "A TIME 访问时间 (8B)",
        "desc": "最后访问时间（受 NtfsDisableLastAccessUpdate 控制）",
        "color": "violet"
      },
      {
        "bytes": "06 00 00 00",
        "label": "文件属性标志 (4B)",
        "desc": "0x06 = 0x02(隐藏) + 0x04(系统)；0x01只读/0x20存档/0x4000加密",
        "color": "rose"
      },
      {
        "bytes": "00 00 00 00 00 00 00 00 00 00 00 00",
        "label": "版本限制/版本号/分类ID (12B)",
        "desc": "0x24 版本限制(0=无限制)、0x28 版本号、0x2C 分类ID",
        "color": "slate"
      },
      {
        "bytes": "00 00 00 00",
        "label": "所有者 ID (4B)",
        "desc": "偏移 0x30，与 $Quota 配额关联",
        "color": "amber"
      },
      {
        "bytes": "00 01 00 00",
        "label": "安全 ID (4B)",
        "desc": "偏移 0x34，关键字 0x100 用于匹配 $Secure 中的 $SII 与 $SDS",
        "color": "emerald"
      },
      {
        "bytes": "00 00 00 00 00 00 00 00",
        "label": "配额管理 (8B)",
        "desc": "偏移 0x38，0 表示未启用磁盘配额",
        "color": "teal"
      },
      {
        "bytes": "00 00 00 00 00 00 00 00",
        "label": "更新序列号 USN (8B)",
        "desc": "偏移 0x40，0 表示无 USN 变更日志记录",
        "color": "purple"
      }
    ]
  },
  "kp18d": {
    "defaultVariant": "attr90",
    "showFlagInput": false,
    "switcherLabel": "切换 90H / A0H / B0H 逐字节实例",
    "variants": {
      "attr90": {
        "shortLabel": "90H · 索引根（stream目录）",
        "title": "WinHex 实战逐字节标注：90H 索引根属性（文件夹 stream 课件原例）",
        "subtitle": "对应课件《5.5 NTFS文件系统结构 — 文件夹“stream”90H属性》：32B常驻命名头($I30) + 16B索引根 + 16B索引头 + 16B索引项首部",
        "segments": [
          {
            "bytes": "90 00 00 00 B8 00 00 00 00 04 18 00 00 00 01 00 98 00 00 00 20 00 00 00 24 00 49 00 33 00 30 00",
            "label": "90H 常驻属性头 + $I30 名称 (32B)",
            "desc": "类型=90H，总长=B8H(184B)，常驻(00)，名称长=4字符($I30)，属性体长=98H(152B)，内容偏移=20H(32B)",
            "color": "slate",
            "subSegments": [
              {
                "offset": "0x00",
                "bytes": "90 00 00 00",
                "label": "属性类型 (4B)",
                "desc": "90H = $INDEX_ROOT 索引根属性（仅目录拥有，永远常驻）",
                "color": "blue"
              },
              {
                "offset": "0x04",
                "bytes": "B8 00 00 00",
                "label": "属性总长度 (4B)",
                "desc": "小端 0xB8 = 184 字节（32B头部 + 152B索引内容）",
                "color": "indigo"
              },
              {
                "offset": "0x08",
                "bytes": "00",
                "label": "常驻标志 (1B)",
                "desc": "00 = 常驻属性（90H 固定为常驻）",
                "color": "rose"
              },
              {
                "offset": "0x09",
                "bytes": "04",
                "label": "属性名长度 (1B)",
                "desc": "04 = 4 个 Unicode 字符（占 8 字节）",
                "color": "teal"
              },
              {
                "offset": "0x0A",
                "bytes": "18 00",
                "label": "属性名偏移 (2B)",
                "desc": "0x18 = 24 字节处开始存放属性名",
                "color": "sky"
              },
              {
                "offset": "0x0C",
                "bytes": "00 00",
                "label": "标志 Flags (2B)",
                "desc": "00 00 = 常规（未压缩 / 未加密）",
                "color": "violet"
              },
              {
                "offset": "0x0E",
                "bytes": "01 00",
                "label": "属性标识 ID (2B)",
                "desc": "Instance ID = 1",
                "color": "purple"
              },
              {
                "offset": "0x10",
                "bytes": "98 00 00 00",
                "label": "属性体长度 (4B)",
                "desc": "小端 0x98 = 152 字节",
                "color": "amber"
              },
              {
                "offset": "0x14",
                "bytes": "20 00",
                "label": "属性内容起始偏移 (2B)",
                "desc": "0x20 = 32 字节（24B标准头 + 8B名称 $I30 之后）",
                "color": "orange"
              },
              {
                "offset": "0x16",
                "bytes": "00",
                "label": "索引标志 (1B)",
                "desc": "00",
                "color": "pink"
              },
              {
                "offset": "0x17",
                "bytes": "00",
                "label": "填充字节 (1B)",
                "desc": "对齐保留",
                "color": "slate"
              },
              {
                "offset": "0x18",
                "bytes": "24 00 49 00 33 00 30 00",
                "label": "属性名 $I30 (8B)",
                "desc": "UTF-16LE: '$' 'I' '3' '0' — 看到 $I30 即为目录综合索引",
                "color": "emerald"
              }
            ]
          },
          {
            "bytes": "30 00 00 00",
            "label": "索引根：被索引属性类型 (4B)",
            "desc": "30H = 按 $FILE_NAME 文件名属性建立目录 B+ 树索引",
            "color": "blue"
          },
          {
            "bytes": "01 00 00 00",
            "label": "索引根：校对规则 (4B)",
            "desc": "01 = FILENAME 文件名排序校对规则",
            "color": "sky"
          },
          {
            "bytes": "00 10 00 00",
            "label": "索引根：索引节点大小 (4B)",
            "desc": "小端 0x1000 = 4096 字节（每个 INDX 索引缓冲区 4KB）",
            "color": "indigo"
          },
          {
            "bytes": "01 00 00 00",
            "label": "每索引节点簇数 + 填充 (4B)",
            "desc": "01 = 每个索引节点占 1 个簇；后 3 字节 00 00 00 对齐填充",
            "color": "violet"
          },
          {
            "bytes": "10 00 00 00",
            "label": "索引头：首索引项偏移 (4B)",
            "desc": "相对索引头偏移 0x10 = 16 字节处开始存放第一个索引项",
            "color": "amber"
          },
          {
            "bytes": "88 00 00 00",
            "label": "索引头：索引项实际大小 (4B)",
            "desc": "小端 0x88 = 136 字节",
            "color": "orange"
          },
          {
            "bytes": "88 00 00 00",
            "label": "索引头：索引项分配大小 (4B)",
            "desc": "小端 0x88 = 136 字节",
            "color": "teal"
          },
          {
            "bytes": "00 00 00 00",
            "label": "索引头：大小索引标志 + 填充 (4B)",
            "desc": "首字节 00 = 小索引（所有文件名直接存在 90H 内）；若为 01 = 大索引（后跟 A0H 与 B0H）",
            "color": "rose"
          },
          {
            "bytes": "77 A1 00 00 00 00",
            "label": "索引项：file1.txt MFT 记录号 (6B)",
            "desc": "小端 0xA177 = 41,335 号 MFT 记录",
            "color": "emerald"
          },
          {
            "bytes": "04 00",
            "label": "索引项：file1.txt 更新序号 (2B)",
            "desc": "文件序列号 = 4",
            "color": "green"
          },
          {
            "bytes": "68 00",
            "label": "索引项：本项总大小 (2B)",
            "desc": "小端 0x68 = 104 字节",
            "color": "purple"
          },
          {
            "bytes": "54 00",
            "label": "索引项：内嵌 30H 属性体大小 (2B)",
            "desc": "小端 0x54 = 84 字节（紧随其后为 file1.txt 的父目录参考号、4个时间戳与文件名）",
            "color": "pink"
          },
          {
            "bytes": "00 00 00 00",
            "label": "索引项标志 + 填充 (4B)",
            "desc": "前 2B 标志：0=叶子项，1=含子节点，2=最后一项；后 2B 填充",
            "color": "slate"
          }
        ]
      },
      "attrA0": {
        "shortLabel": "A0H · 索引分配（ForEduOfNTFS）",
        "title": "WinHex 实战逐字节标注：A0H 索引分配属性与 Data Run（ForEduOfNTFS 课件原例）",
        "subtitle": "对应课件《5.5 文件夹“ForEduOfNTFS”的 A0H 属性》：72B 非常驻命名头($I30) + Run = 31 02 46 98 09",
        "segments": [
          {
            "bytes": "A0 00 00 00 50 00 00 00 01 04 40 00 00 00 07 00 00 00 00 00 00 00 00 00 01 00 00 00 00 00 00 00 48 00 00 00 00 00 00 00 00 20 00 00 00 00 00 00 00 20 00 00 00 00 00 00 00 20 00 00 00 00 00 00 24 00 49 00 33 00 30 00",
            "label": "A0H 非常驻属性头 + $I30 名称 (72B)",
            "desc": "类型=A0H，总长=50H(80B)，非常驻(01)，名称=$I30，ID=7，VCN 0~1(2簇)，Data Run 偏移=48H(72B)",
            "color": "slate",
            "subSegments": [
              {
                "offset": "0x00",
                "bytes": "A0 00 00 00",
                "label": "属性类型 (4B)",
                "desc": "A0H = $INDEX_ALLOCATION 索引分配属性（大目录外置 INDX 块）",
                "color": "blue"
              },
              {
                "offset": "0x04",
                "bytes": "50 00 00 00",
                "label": "属性总长度 (4B)",
                "desc": "小端 0x50 = 80 字节（64B头 + 8B名称 + 8B Data Run对齐区）",
                "color": "indigo"
              },
              {
                "offset": "0x08",
                "bytes": "01",
                "label": "非常驻标志 (1B)",
                "desc": "01 = 非常驻属性（A0H 永远非常驻，指向数据区 4KB INDX 块）",
                "color": "rose"
              },
              {
                "offset": "0x09",
                "bytes": "04",
                "label": "属性名长度 (1B)",
                "desc": "04 = 4 字符（8 字节 UTF-16LE：$I30）",
                "color": "teal"
              },
              {
                "offset": "0x0A",
                "bytes": "40 00",
                "label": "属性名偏移 (2B)",
                "desc": "0x40 = 64 字节处存放 $I30",
                "color": "sky"
              },
              {
                "offset": "0x0C",
                "bytes": "00 00",
                "label": "标志 Flags (2B)",
                "desc": "常规标志",
                "color": "violet"
              },
              {
                "offset": "0x0E",
                "bytes": "07 00",
                "label": "属性标识 ID (2B)",
                "desc": "Instance ID = 7（课件 ForEduOfNTFS 原值）",
                "color": "purple"
              },
              {
                "offset": "0x10",
                "bytes": "00 00 00 00 00 00 00 00",
                "label": "起始 VCN (8B)",
                "desc": "起始虚拟簇号 = 0（对应 0 号索引节点）",
                "color": "emerald"
              },
              {
                "offset": "0x18",
                "bytes": "01 00 00 00 00 00 00 00",
                "label": "结束 VCN (8B)",
                "desc": "结束虚拟簇号 = 1（共占 2 个簇，对应 0 号和 1 号索引节点）",
                "color": "green"
              },
              {
                "offset": "0x20",
                "bytes": "48 00",
                "label": "Data Run 偏移 (2B)",
                "desc": "0x48 = 72 字节（64B头 + 8B名称 $I30 之后）",
                "color": "amber"
              },
              {
                "offset": "0x22",
                "bytes": "00 00 00 00 00 00",
                "label": "压缩单位与填充 (6B)",
                "desc": "对齐保留",
                "color": "slate"
              },
              {
                "offset": "0x28",
                "bytes": "00 20 00 00 00 00 00 00",
                "label": "分配大小 (8B)",
                "desc": "小端 0x2000 = 8192 字节（2 × 4096B 索引节点）",
                "color": "orange"
              },
              {
                "offset": "0x30",
                "bytes": "00 20 00 00 00 00 00 00",
                "label": "实际大小 (8B)",
                "desc": "0x2000 = 8192 字节",
                "color": "blue"
              },
              {
                "offset": "0x38",
                "bytes": "00 20 00 00 00 00 00 00",
                "label": "初始化大小 (8B)",
                "desc": "0x2000 = 8192 字节",
                "color": "sky"
              },
              {
                "offset": "0x40",
                "bytes": "24 00 49 00 33 00 30 00",
                "label": "属性名 $I30 (8B)",
                "desc": "UTF-16LE: \"$I30\"，标识目录索引分配流",
                "color": "pink"
              }
            ]
          },
          {
            "bytes": "31",
            "label": "Run 控制字节 (1B)",
            "desc": "低4位=1(簇数占1B)，高4位=3(起始簇号占3B)",
            "color": "amber"
          },
          {
            "bytes": "02",
            "label": "Run 簇数 (1B)",
            "desc": "0x02 = 连续占用 2 个簇（对应 VCN 0 与 VCN 1 两个 4KB INDX 块）",
            "color": "blue"
          },
          {
            "bytes": "46 98 09",
            "label": "Run 起始 LCN (3B)",
            "desc": "小端 0x099846 = 628,806 号簇（LCN 628,806 存索引节点0，LCN 628,807 存索引节点1）",
            "color": "emerald"
          },
          {
            "bytes": "00 00 00",
            "label": "结束标志 + 对齐填充 (3B)",
            "desc": "0x00 表示 Data Run List 结束，后 2B 对齐至 8 字节边界",
            "color": "slate"
          }
        ]
      },
      "attrB0Res": {
        "shortLabel": "B0H · 文件夹位图（常驻·03H）",
        "title": "WinHex 实战逐字节标注：B0H 常驻位图属性（ForEduOfNTFS 目录课件原例）",
        "subtitle": "对应课件《5.5 文件夹“ForEduOfNTFS”的 B0H 属性》：32B 常驻命名头($I30) + 8B 位图 03 00 ... (0011B)",
        "segments": [
          {
            "bytes": "B0 00 00 00 28 00 00 00 00 04 18 00 00 00 08 00 08 00 00 00 20 00 00 00 24 00 49 00 33 00 30 00",
            "label": "B0H 常驻属性头 + $I30 名称 (32B)",
            "desc": "类型=B0H，总长=28H(40B)，常驻(00)，名称=$I30，ID=08，位图体长=8B，内容偏移=20H(32B)",
            "color": "slate",
            "subSegments": [
              {
                "offset": "0x00",
                "bytes": "B0 00 00 00",
                "label": "属性类型 (4B)",
                "desc": "B0H = $BITMAP 位图属性",
                "color": "blue"
              },
              {
                "offset": "0x04",
                "bytes": "28 00 00 00",
                "label": "属性总长度 (4B)",
                "desc": "小端 0x28 = 40 字节（32B头+名 + 8B位图体）",
                "color": "indigo"
              },
              {
                "offset": "0x08",
                "bytes": "00",
                "label": "常驻标志 (1B)",
                "desc": "00 = 常驻（文件夹索引节点少，B0H 通常常驻）",
                "color": "rose"
              },
              {
                "offset": "0x09",
                "bytes": "04",
                "label": "属性名长度 (1B)",
                "desc": "04 = 4 字符（$I30）",
                "color": "teal"
              },
              {
                "offset": "0x0A",
                "bytes": "18 00",
                "label": "名称偏移 (2B)",
                "desc": "0x18 = 24 字节",
                "color": "sky"
              },
              {
                "offset": "0x0C",
                "bytes": "00 00",
                "label": "标志 Flags (2B)",
                "desc": "常规",
                "color": "violet"
              },
              {
                "offset": "0x0E",
                "bytes": "08 00",
                "label": "属性标识 ID (2B)",
                "desc": "Instance ID = 8（课件 ForEduOfNTFS 原值）",
                "color": "purple"
              },
              {
                "offset": "0x10",
                "bytes": "08 00 00 00",
                "label": "属性体长度 (4B)",
                "desc": "8 字节位图（最多可标记 8×8 = 64 个 INDX 节点）",
                "color": "amber"
              },
              {
                "offset": "0x14",
                "bytes": "20 00",
                "label": "内容起始偏移 (2B)",
                "desc": "0x20 = 32 字节（紧跟 $I30 之后）",
                "color": "orange"
              },
              {
                "offset": "0x16",
                "bytes": "00",
                "label": "索引标志 (1B)",
                "desc": "00",
                "color": "pink"
              },
              {
                "offset": "0x17",
                "bytes": "00",
                "label": "填充字节 (1B)",
                "desc": "对齐保留",
                "color": "slate"
              },
              {
                "offset": "0x18",
                "bytes": "24 00 49 00 33 00 30 00",
                "label": "属性名 $I30 (8B)",
                "desc": "UTF-16LE: \"$I30\"，管理对应 A0H 索引节点分配",
                "color": "emerald"
              }
            ]
          },
          {
            "bytes": "03",
            "label": "位图首字节 (1B)",
            "desc": "0x03 = 二进制 0000 0011B → bit0=1、bit1=1，表示 0 号（LCN 628,806）与 1 号（LCN 628,807）索引节点均已使用",
            "color": "emerald"
          },
          {
            "bytes": "00 00 00 00 00 00 00",
            "label": "位图其余字节 (7B)",
            "desc": "其余位均为 0，表示 2~63 号索引节点尚未分配",
            "color": "slate"
          }
        ]
      },
      "attrB0NonRes": {
        "shortLabel": "B0H · $MFT位图（非常驻·11 01 08）",
        "title": "WinHex 实战逐字节标注：B0H 非常驻位图属性（$MFT 0 号记录原例）",
        "subtitle": "对应课件《NTFS的$MFT — V 位图属性分析》：64B 非常驻属性头 + Run = 11 01 08",
        "segments": [
          {
            "bytes": "B0 00 00 00 48 00 00 00 01 00 40 00 00 00 06 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 40 00 00 00 00 00 00 00 00 04 00 00 00 00 00 00 00 04 00 00 00 00 00 00 00 04 00 00 00 00 00 00",
            "label": "B0H 非常驻属性头 (64B)",
            "desc": "类型=B0H，总长=48H(72B)，非常驻(01)，分配位图大小=400H(1024B)，Run 偏移=40H",
            "color": "slate",
            "subSegments": [
              {
                "offset": "0x00",
                "bytes": "B0 00 00 00",
                "label": "属性类型 (4B)",
                "desc": "B0H = $BITMAP 位图属性",
                "color": "blue"
              },
              {
                "offset": "0x04",
                "bytes": "48 00 00 00",
                "label": "属性总长度 (4B)",
                "desc": "含头部与 Run 共 0x48 = 72 字节",
                "color": "indigo"
              },
              {
                "offset": "0x08",
                "bytes": "01",
                "label": "非常驻标志 (1B)",
                "desc": "01 = 非常驻（$MFT 卷位图较大，外置存放）",
                "color": "rose"
              },
              {
                "offset": "0x09",
                "bytes": "00",
                "label": "属性名长度 (1B)",
                "desc": "00 = 未命名属性",
                "color": "teal"
              },
              {
                "offset": "0x0A",
                "bytes": "40 00",
                "label": "属性名偏移 (2B)",
                "desc": "0x40 = 64 字节",
                "color": "sky"
              },
              {
                "offset": "0x0C",
                "bytes": "00 00",
                "label": "压缩/加密标志 (2B)",
                "desc": "无压缩、无加密、无稀疏",
                "color": "violet"
              },
              {
                "offset": "0x0E",
                "bytes": "06 00",
                "label": "属性 ID (2B)",
                "desc": "Instance ID = 6",
                "color": "purple"
              },
              {
                "offset": "0x10",
                "bytes": "00 00 00 00 00 00 00 00",
                "label": "起始 VCN (8B)",
                "desc": "0 号虚拟簇",
                "color": "emerald"
              },
              {
                "offset": "0x18",
                "bytes": "00 00 00 00 00 00 00 00",
                "label": "结束 VCN (8B)",
                "desc": "0 号虚拟簇（共占 1 个簇）",
                "color": "green"
              },
              {
                "offset": "0x20",
                "bytes": "40 00",
                "label": "Data Run 偏移 (2B)",
                "desc": "0x40 = 64 字节处开始为数据运行表",
                "color": "amber"
              },
              {
                "offset": "0x22",
                "bytes": "00 00 00 00 00 00",
                "label": "压缩单位与填充 (6B)",
                "desc": "保留对齐",
                "color": "slate"
              },
              {
                "offset": "0x28",
                "bytes": "00 04 00 00 00 00 00 00",
                "label": "分配位图大小 (8B)",
                "desc": "小端 0x0400 = 1024 字节（可管理 1024×8 = 8192 条 MFT 记录）",
                "color": "orange"
              },
              {
                "offset": "0x30",
                "bytes": "00 04 00 00 00 00 00 00",
                "label": "实际位图大小 (8B)",
                "desc": "0x0400 = 1024 字节",
                "color": "blue"
              },
              {
                "offset": "0x38",
                "bytes": "00 04 00 00 00 00 00 00",
                "label": "初始化位图大小 (8B)",
                "desc": "0x0400 = 1024 字节",
                "color": "sky"
              }
            ]
          },
          {
            "bytes": "11",
            "label": "Run 控制字节 (1B)",
            "desc": "低4位=1(簇数占1B)，高4位=1(起始簇占1B)",
            "color": "amber"
          },
          {
            "bytes": "01",
            "label": "Run 簇数 (1B)",
            "desc": "0x01 = 占用 1 个簇",
            "color": "blue"
          },
          {
            "bytes": "08",
            "label": "Run 起始 LCN (1B)",
            "desc": "0x08 = 位于 8 号物理簇（存放 $MFT 的位图表）",
            "color": "emerald"
          },
          {
            "bytes": "00 00 00 00 00",
            "label": "结束标志 + 对齐填充 (5B)",
            "desc": "0x00 表示 Data Run List 结束，后 4B 对齐",
            "color": "slate"
          }
        ]
      }
    }
  }
};
