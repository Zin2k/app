import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  CalendarClock,
  Gift,
  Trophy,
  Recycle,
  Search,
  ChevronRight,
  Leaf,
  MapPin,
  QrCode,
  Bell,
  Crown,
  Users,
  Sparkles,
  User,
  ThumbsUp,
  Share2,
  Trash,
  Info,
  BadgeCent,
} from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

// This is a simplified implementation of shadcn/ui components for a self-contained app
// These are not the full components but are sufficient to run this example.

const Card = ({ children, className }) => (
  <div className={`rounded-2xl border bg-card text-card-foreground shadow-sm ${className}`}>
    {children}
  </div>
);
const CardContent = ({ children, className }) => (
  <div className={`p-4 ${className}`}>{children}</div>
);
const Button = ({ children, className, variant, size, disabled, onClick }) => {
  let baseClasses = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";
  let variantClasses = "bg-primary text-primary-foreground shadow hover:bg-primary/90";
  let sizeClasses = "h-9 px-4 py-2";

  if (variant === "outline") variantClasses = "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground";
  if (variant === "ghost") variantClasses = "hover:bg-accent hover:text-accent-foreground";
  if (variant === "secondary") variantClasses = "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80";
  if (size === "icon") sizeClasses = "h-9 w-9 p-0";
  if (variant === "default") variantClasses = "bg-emerald-600 text-white hover:bg-emerald-700";
  // Custom variants from user image
  if (variant === "dark-green") variantClasses = "bg-emerald-800 text-white hover:bg-emerald-900";
  if (variant === "dark") variantClasses = "bg-gray-800 text-white hover:bg-gray-900";
  if (variant === "light") variantClasses = "bg-gray-100 text-gray-800 hover:bg-gray-200";

  return (
    <button
      className={`${baseClasses} ${variantClasses} ${sizeClasses} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
const Input = ({ className, type, placeholder, value, onChange }) => (
  <input
    className={`flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    type={type}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
  />
);

const Textarea = ({ className, placeholder, value, onChange }) => (
  <textarea
    className={`flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
  />
);

const Tabs = ({ children, value, onValueChange, className }) => (
  <div className={className}>{React.Children.map(children, child => {
    if (child.type === TabsList) {
      return React.cloneElement(child, {
        activeTab: value,
        onTabChange: onValueChange,
      });
    }
    return child;
  })}</div>
);
const TabsList = ({ children, className, activeTab, onTabChange }) => (
  <div className={`inline-flex items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground ${className}`}>
    {React.Children.map(children, child => {
      if (child.type === TabsTrigger) {
        return React.cloneElement(child, {
          active: child.props.value === activeTab,
          onClick: () => onTabChange(child.props.value),
        });
      }
      return child;
    })}
  </div>
);
const TabsTrigger = ({ children, value, className, active, onClick }) => (
  <button
    className={`flex-1 inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 ${active ? "bg-background text-foreground shadow" : "bg-transparent text-muted-foreground"} ${className}`}
    onClick={onClick}
  >
    {children}
  </button>
);
const Badge = ({ children, className }) => (
  <div className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>
    {children}
  </div>
);
const Avatar = ({ children, className }) => (
  <div className={`relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full ${className}`}>
    {children}
  </div>
);
const AvatarImage = ({ src, alt }) => (
  <img className="aspect-square h-full w-full" src={src} alt={alt} />
);
const AvatarFallback = ({ children }) => (
  <div className="flex h-full w-full items-center justify-center rounded-full bg-muted">{children}</div>
);
const Progress = ({ value, className }) => (
  <div className={`relative h-2 w-full overflow-hidden rounded-full bg-primary/20 ${className}`}>
    <div
      className="h-full w-full flex-1 bg-primary transition-all"
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </div>
);
const Toast = ({ message, type, onClose }) => {
  if (!message) return null;
  const bgColor = type === "success" ? "bg-emerald-500" : "bg-red-500";
  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 p-4">
      <div className={`${bgColor} text-white px-6 py-3 rounded-xl shadow-lg flex items-center justify-between`}>
        <span>{message}</span>
        <button onClick={onClose} className="ml-4 font-bold text-lg">&times;</button>
      </div>
    </div>
  );
};

export default function App() {
  const [tab, setTab] = useState("home");
  const [points, setPoints] = useState(12860);
  const [userName] = useState("Quang Vinh");
  const [toast, setToast] = useState({ message: "", type: "" });

  // Initial posts data for the community screen
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "Nguyễn Thu Hà",
      avatar: "https://i.pravatar.cc/100?img=15",
      text: "Hôm nay tôi đã mang 5kg giấy và 2kg nhựa đến trạm thu gom tại Quận 1. Cảm thấy rất vui vì đã góp phần bảo vệ môi trường! #mGreen #táichế",
      likes: 120,
      shares: 15,
      timestamp: "2 giờ trước",
    },
    {
      id: 2,
      author: "Phạm Văn Lợi",
      avatar: "https://i.pravatar.cc/100?img=33",
      text: "Vừa đổi được voucher VinBus từ 900 điểm. Quá tiện lợi! Vừa đổi rác, vừa tiết kiệm chi phí đi lại. ♻️",
      likes: 85,
      shares: 8,
      timestamp: "5 giờ trước",
    },
  ]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast({ message: "", type: "" });
    }, 3000);
  };

  const stations = [
    { id: 1, name: "Trạm thu gom Quận 1", address: "25 Nguyễn Huệ, Q.1", time: "09:00 - 17:00", dist: "0.8 km" },
    { id: 2, name: "Điểm xanh Bạch Đằng", address: "Bạch Đằng, Q.Bình Thạnh", time: "08:30 - 16:30", dist: "1.4 km" },
    { id: 3, name: "Trạm thu gom Quận 7", address: "Nguyễn Văn Linh, Q.7", time: "09:00 - 18:00", dist: "4.1 km" },
    { id: 4, name: "Điểm xanh Lê Văn Sỹ", address: "Lê Văn Sỹ, Q.3", time: "07:30 - 16:00", dist: "2.2 km" },
  ];

  const handleAddPost = (newPost) => {
    setPosts(prevPosts => [{
      id: Date.now(), // Generate a unique ID
      author: userName,
      avatar: "https://i.pravatar.cc/100?img=12",
      text: newPost,
      likes: 0,
      shares: 0,
      timestamp: "Vừa xong",
    }, ...prevPosts]);
    showToast("Đăng bài thành công!", "success");
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gray-100 p-4 font-sans">
      <div className="relative w-[390px] max-w-full rounded-[2rem] border bg-white shadow-2xl overflow-hidden">
        <TopBar />

        <div className="px-4 pb-24 pt-2">
          <AnimatePresence mode="wait">
            {tab === "home" && (
              <motion.div key="home" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <HomeScreen points={points} stations={stations} showToast={showToast} />
              </motion.div>
            )}
            {tab === "recycle" && (
              <motion.div key="recycle" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <RecycleScreen onConfirm={(add) => setPoints((p) => p + add)} showToast={showToast} />
              </motion.div>
            )}
            {tab === "rewards" && (
              <motion.div key="rewards" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <RewardsScreen points={points} onRedeem={(cost) => setPoints((p) => Math.max(0, p - cost))} showToast={showToast} />
              </motion.div>
            )}
            {tab === "community" && (
              <motion.div key="community" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <CommunityScreen posts={posts} onAddPost={handleAddPost} showToast={showToast} />
              </motion.div>
            )}
            {tab === "stations" && (
              <motion.div key="stations" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <StationsScreen stations={stations} showToast={showToast} />
              </motion.div>
            )}
            {tab === "profile" && (
              <motion.div key="profile" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <ProfileScreen points={points} name={userName} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <BottomBar tab={tab} onChange={setTab} />
        <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: "", type: "" })} />
      </div>
    </div>
  );
}

// TOP BAR COMPONENT
function TopBar() {
  return (
    <div className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b">
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Leaf className="h-5 w-5 text-emerald-600" />
          <span className="font-semibold text-lg">mGreen</span>
          <img className="h-8 w-8 rounded-full ml-1" src="https://i.ibb.co/C07Bf5L/mgreen-logo-transparent.png" alt="mGreen Logo" />
        </div>
        <div className="flex-1" />
        <Button variant="ghost" size="icon" className="rounded-full">
          <QrCode className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="h-5 w-5" />
        </Button>
      </div>

      <div className="px-4 pb-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Tìm điểm thu gom, voucher…" className="pl-9 rounded-full" />
        </div>
      </div>
    </div>
  );
}

// HOME SCREEN COMPONENT
function Quick({ icon: Icon, label, onClick }) {
  return (
    <Button onClick={onClick} variant="secondary" className="rounded-2xl h-24 flex flex-col gap-2 p-2">
      <Icon className="h-6 w-6 text-emerald-600" />
      <span className="text-xs font-semibold">{label}</span>
    </Button>
  );
}

function Banner() {
  return (
    <motion.div layout className="rounded-2xl bg-emerald-100 text-emerald-800 p-4 shadow-sm flex items-center gap-3">
      <Sparkles className="h-6 w-6" />
      <div className="flex-1">
        <div className="font-semibold">Tuần lễ đổi rác nhận quà 🎁</div>
        <div className="text-sm opacity-90">+20% điểm cho nhựa & giấy. Hạn: 31/08</div>
      </div>
      <ChevronRight className="h-5 w-5" />
    </motion.div>
  );
}

function NearbyStations({ stations }) {
  return (
    <div className="space-y-2">
      <div className="font-semibold">Gần bạn</div>
      {stations.slice(0, 2).map((s, i) => (
        <Card key={i} className="rounded-2xl">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center">
              <MapPin className="h-5 w-5 text-emerald-600" />
            </div>
            <div className="flex-1">
              <div className="font-medium">{s.name}</div>
              <div className="text-xs text-muted-foreground">{s.time}</div>
            </div>
            <div className="text-sm font-semibold">{s.dist}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function HomeScreen({ points, stations, showToast }) {
  return (
    <div className="space-y-4">
      <Card className="rounded-2xl bg-emerald-50 shadow-md">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src="https://i.pravatar.cc/100?img=12" />
              <AvatarFallback>VG</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="text-sm text-gray-600">Xin chào, Vinh 👋</div>
              <div className="text-xl font-bold text-gray-800">Điểm xanh: {points.toLocaleString()}</div>
            </div>
            <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 px-3 py-1">
              <Crown className="h-4 w-4 mr-1 text-yellow-500" /> Hạng Vàng
            </Badge>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-2">
            <Quick icon={Camera} label="Chụp rác" onClick={() => showToast("Chức năng đang phát triển!", "info")} />
            <Quick icon={CalendarClock} label="Lịch gom" onClick={() => showToast("Chức năng đang phát triển!", "info")} />
            <Quick icon={Gift} label="Đổi quà" onClick={() => showToast("Chức năng đang phát triển!", "info")} />
            <Quick icon={Trophy} label="Xếp hạng" onClick={() => showToast("Chức năng đang phát triển!", "info")} />
          </div>
        </CardContent>
      </Card>

      <Banner />

      <Card className="rounded-2xl shadow-md">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="font-bold text-lg">Tiến độ tuần</div>
            <div className="text-sm text-muted-foreground">Streak: 12 ngày</div>
          </div>
          <div className="h-24">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={[{ d: "T2", v: 2 }, { d: "T3", v: 3 }, { d: "T4", v: 1 }, { d: "T5", v: 4 }, { d: "T6", v: 2 }, { d: "T7", v: 5 }, { d: "CN", v: 3 }]}>
                <XAxis dataKey="d" hide />
                <YAxis hide />
                <Tooltip />
                <Line type="monotone" dataKey="v" stroke="#10b981" strokeWidth={3} dot={{ stroke: '#10b981', strokeWidth: 2, r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <Progress value={76} className="h-2" />
          <div className="text-xs text-muted-foreground">Còn 24% để đạt mục tiêu tuần</div>
        </CardContent>
      </Card>

      <NearbyStations stations={stations} />
    </div>
  );
}

// RECYCLE SCREEN COMPONENT
function RecycleScreen({ onConfirm, showToast }) {
  const [type, setType] = useState("plastic");
  const [weight, setWeight] = useState("");
  const rate = { plastic: 12, paper: 8, metal: 20, pin: 50 };

  const calc = () => {
    if (!weight || isNaN(Number(weight)) || Number(weight) <= 0) return 0;
    return Math.round(Number(weight) * (rate[type] ?? 0));
  };

  const handleConfirm = () => {
    const gained = calc();
    if (gained > 0) {
      onConfirm(gained);
      setWeight("");
      showToast(`Gửi thành công! Bạn đã nhận ${gained.toLocaleString()} điểm.`, "success");
    } else {
      showToast("Vui lòng nhập trọng lượng hợp lệ.", "error");
    }
  };

  const trashTypes = [
    { id: 'plastic', label: 'Nhựa', icon: Trash },
    { id: 'paper', label: 'Giấy', icon: Info },
    { id: 'metal', label: 'Kim loại', icon: BadgeCent },
    { id: 'pin', label: 'Pin', icon: Recycle },
  ];

  return (
    <div className="space-y-4">
      <div className="font-semibold text-xl">Đổi rác</div>
      <Card className="rounded-2xl shadow-md">
        <CardContent className="p-4 space-y-4">
          <div className="text-sm text-gray-600">Chọn loại rác</div>
          <div className="grid grid-cols-2 gap-4">
            {trashTypes.map((t) => (
              <Button
                key={t.id}
                onClick={() => setType(t.id)}
                variant={type === t.id ? "dark-green" : "light"}
                className="h-28 flex flex-col gap-2 p-2 justify-center items-center"
              >
                <t.icon className="h-6 w-6" />
                <span className="text-sm font-semibold">{t.label}</span>
              </Button>
            ))}
          </div>

          <div>
            <div className="text-sm text-gray-600 mb-1">Số lượng (kg)</div>
            <Input
              placeholder="1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              type="number"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Điểm nhận được</div>
            <div className="font-bold text-lg">{calc().toLocaleString()} GP</div>
          </div>

          <div className="flex">
            <Button onClick={handleConfirm} disabled={!calc()} className="w-full">
              Xác nhận
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-md">
        <CardContent className="p-4 space-y-3">
          <div className="font-bold text-lg">Mẹo phân loại</div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center">
              <Recycle className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <div className="font-medium">Rửa sạch chai nhựa</div>
              <div className="text-sm text-muted-foreground">Giúp tái chế hiệu quả hơn</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// REWARDS SCREEN COMPONENT
function RewardsScreen({ points, onRedeem, showToast }) {
  const rewards = [
    { id: 1, title: "Voucher Highlands Coffee", cost: 1200, subtext: "Thẻ quà tặng • Uống xanh" },
    { id: 2, title: "Voucher VinBus", cost: 900, subtext: "Thẻ quà tặng • Đi lại xanh" },
    { id: 3, title: "Voucher Co.opmart", cost: 1500, subtext: "Thẻ quà tặng • Mua sắm" },
  ];

  const handleRedeem = (cost) => {
    if (points < cost) {
      showToast("Bạn không đủ điểm để đổi.", "error");
      return;
    }
    onRedeem(cost);
    showToast(`Bạn đã đổi thành công!`, "success");
  };

  return (
    <div className="space-y-4">
      <div className="font-semibold text-xl">Đổi quà</div>

      <Card className="rounded-2xl shadow-md">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600">Bạn có</div>
              <div className="text-xl font-bold text-gray-800">{points.toLocaleString()} GP</div>
            </div>
            <Button variant="outline">Lịch sử đổi</Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-2">
        {rewards.map((r) => {
          const affordable = points >= r.cost;
          return (
            <Card key={r.id} className="rounded-2xl shadow-md">
              <CardContent className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                    <Gift className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <div className="font-medium">{r.title}</div>
                    <div className="text-sm text-gray-500">{r.subtext}</div>
                </div>
                </div>
                <Button onClick={() => handleRedeem(r.cost)} disabled={!affordable} variant="dark" className="h-8">
                  {r.cost.toLocaleString()} GP
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// STATIONS SCREEN COMPONENT
function StationsScreen({ stations, showToast }) {
  const handleNavigate = (stationName) => {
    showToast(`Mở chỉ đường đến "${stationName}"`, "info");
  };

  return (
    <div className="space-y-4">
      <div className="font-semibold text-xl">Địa điểm</div>

      <div className="space-y-2">
        {stations.map((s) => (
          <Card key={s.id} className="rounded-2xl shadow-md">
            <CardContent className="p-4 flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                <MapPin className="h-5 w-5 text-emerald-600" />
              </div>
              <div className="flex-1">
                <div className="font-medium">{s.name}</div>
                <div className="text-sm text-gray-500">{s.address}</div>
                <div className="text-xs text-gray-400">{s.time}</div>
              </div>
              <div className="flex flex-col gap-2">
                <Button size="sm" onClick={() => handleNavigate(s.name)}>Chỉ đường</Button>
                <Button variant="ghost" size="sm">Chi tiết</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// COMMUNITY SCREEN COMPONENT (NEW)
function CommunityScreen({ posts, onAddPost, showToast }) {
  const [newPostContent, setNewPostContent] = useState("");

  const handlePost = () => {
    if (newPostContent.trim() === "") {
      showToast("Vui lòng nhập nội dung bài viết.", "error");
      return;
    }
    onAddPost(newPostContent);
    setNewPostContent(""); // Clear the input after posting
  };
  
  const handleLike = () => showToast("Đã thích bài viết!", "info");
  const handleShare = () => showToast("Đã chia sẻ bài viết!", "info");

  return (
    <div className="space-y-4">
      <div className="font-semibold text-xl">Cộng đồng</div>
      
      {/* Post creation section */}
      <Card className="rounded-2xl shadow-md">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src="https://i.pravatar.cc/100?img=12" alt="Your Avatar" />
              <AvatarFallback>VG</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Textarea
                placeholder="Bạn muốn chia sẻ điều gì hôm nay?"
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
              />
            </div>
          </div>
          <div className="flex justify-end">
            <Button onClick={handlePost} disabled={newPostContent.trim() === ""}>
              Đăng bài
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {posts.map(post => (
          <Card key={post.id} className="rounded-2xl shadow-md">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={post.avatar} alt={post.author} />
                  <AvatarFallback>{post.author.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="font-semibold">{post.author}</div>
                  <div className="text-xs text-muted-foreground">{post.timestamp}</div>
                </div>
              </div>
              <p className="text-sm">{post.text}</p>
              <div className="flex items-center justify-between text-muted-foreground text-sm">
                <div className="flex items-center gap-2">
                  <button onClick={handleLike} className="flex items-center gap-1 hover:text-emerald-600 transition-colors">
                    <ThumbsUp className="h-4 w-4" />
                    <span>{post.likes}</span>
                  </button>
                  <button onClick={handleShare} className="flex items-center gap-1 hover:text-emerald-600 transition-colors">
                    <Share2 className="h-4 w-4" />
                    <span>{post.shares}</span>
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// PROFILE SCREEN COMPONENT
function ProfileScreen({ points, name }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar className="h-16 w-16">
            <AvatarImage src="https://i.pravatar.cc/100?img=12" />
            <AvatarFallback>VG</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-bold text-lg">{name}</div>
            <div className="text-sm text-gray-500">Hạng: <span className="font-bold">Vàng</span> • {points.toLocaleString()} GP</div>
          </div>
        </div>
        <Button variant="outline">Chỉnh sửa</Button>
      </div>

      <Card className="rounded-2xl shadow-md">
        <CardContent className="p-4">
          <div className="font-medium text-lg">Thành tích</div>
          <div className="mt-2 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Recycle className="h-5 w-5 text-gray-500" />
                <span>Tổng rác tái chế</span>
                </div>
                <div className="font-semibold">126 kg</div>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Leaf className="h-5 w-5 text-gray-500" />
                <span>Lượt đổi thành công</span>
              </div>
              <div className="font-semibold">48 lần</div>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-gray-500" />
                <span>Huy hiệu</span>
              </div>
              <div className="font-semibold">7</div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="rounded-2xl shadow-md">
        <CardContent className="p-4">
          <div className="font-medium text-lg">Cài đặt</div>
          <div className="text-sm text-gray-500 mt-2">Ngôn ngữ, thông báo, bảo mật...</div>
        </CardContent>
      </Card>
    </div>
  );
}

// BOTTOM BAR COMPONENT
function BottomBar({ tab, onChange }) {
  const Item = ({ id, label, icon: Icon }) => (
    <button onClick={() => onChange(id)} className={`flex flex-col items-center gap-1 p-2 ${tab === id ? "text-emerald-600" : "text-gray-400"}`}>
      <Icon className="h-6 w-6" />
      <span className="text-[10px] font-semibold">{label}</span>
    </button>
  );

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[390px] max-w-full bg-white border-t rounded-b-[2rem]">
      <div className="grid grid-cols-6 py-1">
        <Item id="home" label="Home" icon={Leaf} />
        <Item id="recycle" label="Đổi rác" icon={Recycle} />
        <Item id="rewards" label="Đổi quà" icon={Gift} />
        <Item id="community" label="Cộng đồng" icon={Users} />
        <Item id="stations" label="Địa điểm" icon={MapPin} />
        <Item id="profile" label="Hồ sơ" icon={User} />
      </div>
    </div>
  );
}