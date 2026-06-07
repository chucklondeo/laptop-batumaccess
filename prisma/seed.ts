import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash(
    process.env.ADMIN_PASSWORD || "Admin@123456",
    12
  );
  await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || "admin@batumtechnology.com" },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || "admin@batumtechnology.com",
      password: hashedPassword,
      name: "Admin",
      role: "SUPER_ADMIN",
    },
  });

  // Create categories
  const productsRoot = await prisma.category.upsert({
    where: { slug: "products" },
    update: {},
    create: {
      name: "Products",
      nameZh: "产品",
      slug: "products",
      sortOrder: 0,
    },
  });

  const barriers = await prisma.category.upsert({
    where: { slug: "barriers" },
    update: {},
    create: {
      name: "Barriers",
      nameZh: "道闸",
      slug: "barriers",
      parentId: productsRoot.id,
      sortOrder: 1,
    },
  });

  const parkingBarrier = await prisma.category.upsert({
    where: { slug: "parking-barrier" },
    update: {},
    create: {
      name: "Parking Barrier",
      nameZh: "停车场道闸",
      slug: "parking-barrier",
      parentId: barriers.id,
      sortOrder: 1,
    },
  });

  const bollards = await prisma.category.upsert({
    where: { slug: "bollards" },
    update: {},
    create: {
      name: "Bollards",
      nameZh: "升降柱",
      slug: "bollards",
      parentId: productsRoot.id,
      sortOrder: 2,
    },
  });

  const accessControl = await prisma.category.upsert({
    where: { slug: "access-control" },
    update: {},
    create: {
      name: "Access Control",
      nameZh: "门禁系统",
      slug: "access-control",
      parentId: productsRoot.id,
      sortOrder: 3,
    },
  });

  const parkingSystems = await prisma.category.upsert({
    where: { slug: "parking-systems" },
    update: {},
    create: {
      name: "Parking Management Systems",
      nameZh: "停车场管理系统",
      slug: "parking-systems",
      parentId: productsRoot.id,
      sortOrder: 4,
    },
  });

  // Create brands
  const batumBrand = await prisma.brand.upsert({
    where: { slug: "batum" },
    update: {},
    create: {
      name: "Batum",
      slug: "batum",
      description: "Batum Technology own brand",
    },
  });

  // Create sample products
  const product1 = await prisma.product.upsert({
    where: { slug: "bt-pb-3000-straight-arm-barrier" },
    update: {},
    create: {
      name: "BT-PB3000 Straight Arm Parking Barrier",
      nameZh: "BT-PB3000 直臂停车场道闸",
      slug: "bt-pb-3000-straight-arm-barrier",
      model: "BT-PB3000",
      description:
        "High-performance straight arm parking barrier gate with fast opening speed and reliable operation. Suitable for residential communities, commercial parking lots, and industrial facilities. Features advanced anti-smashing technology and remote control capability.",
      descriptionZh:
        "高性能直臂停车场道闸，开闸速度快，运行可靠。适用于住宅小区、商业停车场和工业设施。具有先进的防砸车功能和遥控能力。",
      features: [
        "Fast 1.5-second opening speed",
        "Anti-smash vehicle protection",
        "LED arm lighting",
        "Remote control support",
        "RS485 communication interface",
        "Customizable arm length up to 6m",
      ],
      images: [
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
        "https://images.unsplash.com/photo-1582641825952-6e5c51c6b5f8?w=800",
      ],
      price: 450,
      priceMin: 380,
      priceMax: 580,
      currency: "USD",
      unit: "unit",
      moq: 1,
      stock: 100,
      isActive: true,
      isFeatured: true,
      isNew: true,
      categoryId: parkingBarrier.id,
      brandId: batumBrand.id,
      tags: ["barrier", "parking", "straight-arm", "fast"],
    },
  });

  await prisma.productSpec.createMany({
    skipDuplicates: true,
    data: [
      { productId: product1.id, key: "Arm Length", keyZh: "闸臂长度", value: "3m / 4m / 6m", group: "Dimensions" },
      { productId: product1.id, key: "Opening Speed", keyZh: "开闸速度", value: "1.5s", group: "Performance" },
      { productId: product1.id, key: "Power Supply", keyZh: "电源", value: "AC 220V ±10%, 50Hz", group: "Electrical" },
      { productId: product1.id, key: "Motor Power", keyZh: "电机功率", value: "75W", group: "Electrical" },
      { productId: product1.id, key: "Working Temperature", keyZh: "工作温度", value: "-20°C to +70°C", group: "Environment" },
      { productId: product1.id, key: "Communication", keyZh: "通信接口", value: "RS485 / Wiegand", group: "Interface" },
      { productId: product1.id, key: "IP Rating", keyZh: "防护等级", value: "IP54", group: "Environment" },
      { productId: product1.id, key: "Housing Material", keyZh: "外壳材质", value: "Galvanized Steel", group: "Materials" },
      { productId: product1.id, key: "Warranty", keyZh: "质保", value: "2 Years", group: "General" },
    ],
  });

  const product2 = await prisma.product.upsert({
    where: { slug: "bt-fb-5000-folding-arm-barrier" },
    update: {},
    create: {
      name: "BT-FB5000 Folding Arm Barrier Gate",
      nameZh: "BT-FB5000 折叠臂道闸",
      slug: "bt-fb-5000-folding-arm-barrier",
      model: "BT-FB5000",
      description:
        "Space-saving folding arm barrier gate, ideal for locations with height restrictions. Features dual-fold design for minimal space requirement while supporting arm lengths up to 9 meters.",
      descriptionZh:
        "节省空间的折叠臂道闸，适合有高度限制的场所。采用双折叠设计，在支持最长9米臂长的同时占用最小空间。",
      features: [
        "Dual-fold design saves vertical space",
        "Arm length up to 9m",
        "Integrated LED lighting",
        "Battery backup (optional)",
        "Loop detector compatible",
      ],
      images: [
        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800",
      ],
      price: 680,
      priceMin: 580,
      priceMax: 850,
      currency: "USD",
      unit: "unit",
      moq: 1,
      stock: 50,
      isActive: true,
      isFeatured: true,
      isNew: false,
      categoryId: parkingBarrier.id,
      brandId: batumBrand.id,
      tags: ["barrier", "folding", "space-saving"],
    },
  });

  await prisma.productSpec.createMany({
    skipDuplicates: true,
    data: [
      { productId: product2.id, key: "Arm Length", keyZh: "闸臂长度", value: "6m / 7m / 9m (folding)", group: "Dimensions" },
      { productId: product2.id, key: "Opening Speed", keyZh: "开闸速度", value: "2.5s", group: "Performance" },
      { productId: product2.id, key: "Power Supply", keyZh: "电源", value: "AC 220V ±10%, 50Hz", group: "Electrical" },
      { productId: product2.id, key: "Motor Power", keyZh: "电机功率", value: "120W", group: "Electrical" },
      { productId: product2.id, key: "IP Rating", keyZh: "防护等级", value: "IP55", group: "Environment" },
    ],
  });

  const product3 = await prisma.product.upsert({
    where: { slug: "bt-rb-automatic-retractable-bollard" },
    update: {},
    create: {
      name: "BT-RB300 Automatic Retractable Bollard",
      nameZh: "BT-RB300 自动升降柱",
      slug: "bt-rb-automatic-retractable-bollard",
      model: "BT-RB300",
      description:
        "Heavy-duty automatic retractable security bollard for vehicle access control. Suitable for government buildings, pedestrian zones, and high-security facilities. Certified to PAS 68 anti-ram standard.",
      descriptionZh:
        "重型自动升降安全柱，用于车辆出入控制。适用于政府大楼、步行区和高安全需求设施。通过PAS 68防冲撞标准认证。",
      features: [
        "PAS 68 certified anti-ram protection",
        "3-5 second rise/lower time",
        "316L stainless steel construction",
        "Underground hydraulic mechanism",
        "Traffic light integration",
      ],
      images: [
        "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
      ],
      price: 2800,
      priceMin: 2200,
      priceMax: 3500,
      currency: "USD",
      unit: "unit",
      moq: 1,
      stock: 20,
      isActive: true,
      isFeatured: false,
      isNew: true,
      categoryId: bollards.id,
      brandId: batumBrand.id,
      tags: ["bollard", "security", "retractable", "hydraulic"],
    },
  });

  await prisma.productSpec.createMany({
    skipDuplicates: true,
    data: [
      { productId: product3.id, key: "Diameter", keyZh: "直径", value: "219mm", group: "Dimensions" },
      { productId: product3.id, key: "Height Above Ground", keyZh: "地面高度", value: "600mm / 800mm", group: "Dimensions" },
      { productId: product3.id, key: "Rise/Lower Time", keyZh: "升降时间", value: "3-5 seconds", group: "Performance" },
      { productId: product3.id, key: "Material", keyZh: "材质", value: "316L Stainless Steel", group: "Materials" },
      { productId: product3.id, key: "Certification", keyZh: "认证", value: "PAS 68:2013", group: "General" },
      { productId: product3.id, key: "Power Supply", keyZh: "电源", value: "AC 220V / 380V", group: "Electrical" },
    ],
  });

  const product4 = await prisma.product.upsert({
    where: { slug: "bt-lpr-camera-intelligent" },
    update: {},
    create: {
      name: "BT-LPR200 Intelligent LPR Camera",
      nameZh: "BT-LPR200 智能车牌识别相机",
      slug: "bt-lpr-camera-intelligent",
      model: "BT-LPR200",
      description:
        "AI-powered License Plate Recognition (LPR) camera with 99.8% recognition accuracy. Supports multi-lane recognition, night vision, and real-time cloud data sync. Seamlessly integrates with parking management systems.",
      descriptionZh:
        "AI驱动的车牌识别相机，识别准确率高达99.8%。支持多车道识别、夜视和实时云端数据同步。与停车场管理系统无缝集成。",
      features: [
        "99.8% recognition accuracy",
        "Multi-lane simultaneous recognition",
        "H.265+ compression",
        "IR night vision up to 30m",
        "Built-in deep learning algorithm",
        "IP67 weatherproof",
      ],
      images: [
        "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800",
      ],
      price: 380,
      priceMin: 320,
      priceMax: 480,
      currency: "USD",
      unit: "unit",
      moq: 1,
      stock: 200,
      isActive: true,
      isFeatured: true,
      isNew: true,
      categoryId: parkingSystems.id,
      brandId: batumBrand.id,
      tags: ["LPR", "camera", "AI", "recognition"],
    },
  });

  await prisma.productSpec.createMany({
    skipDuplicates: true,
    data: [
      { productId: product4.id, key: "Resolution", keyZh: "分辨率", value: "2MP / 4MP / 8MP", group: "Camera" },
      { productId: product4.id, key: "Recognition Rate", keyZh: "识别率", value: "≥99.8%", group: "Performance" },
      { productId: product4.id, key: "Recognition Speed", keyZh: "识别速度", value: "<200ms", group: "Performance" },
      { productId: product4.id, key: "Night Vision Range", keyZh: "夜视距离", value: "30m", group: "Camera" },
      { productId: product4.id, key: "IP Rating", keyZh: "防护等级", value: "IP67", group: "Environment" },
      { productId: product4.id, key: "Interface", keyZh: "接口", value: "RJ45 / RS485 / Wiegand", group: "Interface" },
    ],
  });

  console.log("✅ Seed data created successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
