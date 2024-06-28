import Link from "next/link";

export const NotificationsData = [
    {
      headline: "Login attempted from new IP",
      description: "We are currently experiencing some down time due",
      date: "Sep 3, 2023",
      status: "new",
      date_time: "2023-09-05 11:31:09",
      account: "nonye_ng@yahoo.com",
      device: "Chrome V116.1.1(MacOS)",
      ip: "198.463.388.09",
      comment:
        "If this activity is not your own operation, please disable your account and contact us immediately.",
    },
    {
      headline: "Login attempted from new IP",
      description: "We are currently experiencing some down time due",
      date: "Sep 3, 2023",
      status: "new",
      date_time: "2023-09-05 11:31:09",
      account: "nonye_ng@yahoo.com",
      device: "Chrome V116.1.1(MacOS)",
      ip: "198.463.388.09",
      comment:
        "If this activity is not your own operation, please disable your account and contact us immediately.",
    },
    {
      headline: "Login attempted from new IP",
      description: "We are currently experiencing some down time due",
      date: "Sep 3, 2023",
      status: "new",
      date_time: "2023-09-05 11:31:09",
      account: "nonye_ng@yahoo.com",
      device: "Chrome V116.1.1(MacOS)",
      ip: "198.463.388.09",
      comment:
        "If this activity is not your own operation, please disable your account and contact us immediately.",
    },
    {
      headline: "Login attempted from new IP",
      description: "We are currently experiencing some down time due",
      date: "Sep 3, 2023",
      status: "new",
      date_time: "2023-09-05 11:31:09",
      account: "nonye_ng@yahoo.com",
      device: "Chrome V116.1.1(MacOS)",
      ip: "198.463.388.09",
      comment:
        "If this activity is not your own operation, please disable your account and contact us immediately.",
    },
    {
      headline: "Login attempted from new IP",
      description: "We are currently experiencing some down time due",
      date: "Sep 3, 2023",
      status: "new",
      date_time: "2023-09-05 11:31:09",
      account: "nonye_ng@yahoo.com",
      device: "Chrome V116.1.1(MacOS)",
      ip: "198.463.388.09",
      comment:
        "If this activity is not your own operation, please disable your account and contact us immediately.",
    },
    {
      headline: "Login attempted from new IP",
      description: "We are currently experiencing some down time due",
      date: "Sep 3, 2023",
      status: "new",
      date_time: "2023-09-05 11:31:09",
      account: "nonye_ng@yahoo.com",
      device: "Chrome V116.1.1(MacOS)",
      ip: "198.463.388.09",
      comment:
        "If this activity is not your own operation, please disable your account and contact us immediately.",
    },
    {
      headline: "Login attempted from new IP",
      description: "We are currently experiencing some down time due",
      date: "Sep 3, 2023",
      status: "new",
      date_time: "2023-09-05 11:31:09",
      account: "nonye_ng@yahoo.com",
      device: "Chrome V116.1.1(MacOS)",
      ip: "198.463.388.09",
      comment:
        "If this activity is not your own operation, please disable your account and contact us immediately.",
    },
    {
      headline: "Login attempted from new IP",
      description: "We are currently experiencing some down time due",
      date: "Sep 3, 2023",
      status: "new",
      date_time: "2023-09-05 11:31:09",
      account: "nonye_ng@yahoo.com",
      device: "Chrome V116.1.1(MacOS)",
      ip: "198.463.388.09",
      comment:
        "If this activity is not your own operation, please disable your account and contact us immediately.",
    },
    {
      headline: "Login attempted from new IP",
      description: "We are currently experiencing some down time due",
      date: "Sep 3, 2023",
      status: "new",
      date_time: "2023-09-05 11:31:09",
      account: "nonye_ng@yahoo.com",
      device: "Chrome V116.1.1(MacOS)",
      ip: "198.463.388.09",
      comment:
        "If this activity is not your own operation, please disable your account and contact us immediately.",
    },
    {
      headline: "Login attempted from new IP",
      description: "We are currently experiencing some down time due",
      date: "Sep 3, 2023",
      status: "new",
      date_time: "2023-09-05 11:31:09",
      account: "nonye_ng@yahoo.com",
      device: "Chrome V116.1.1(MacOS)",
      ip: "198.463.388.09",
      comment:
        "If this activity is not your own operation, please disable your account and contact us immediately.",
    },
  ];
const Notifications = () => {
  return (
    <div className="pb-10 h-[450px] overflow-y-auto">
      <div className="bg-white sticky top-0">
        <div className="flex justify-between items-center bg-[#9a9fbf1a] rounded-md p-4">
          <span className="font-semibold">30 unread notifications</span>
          <Link
            href="/notifications"
            className="text-primary text-xs font-semibold"
          >
            View All
          </Link>
        </div>
      </div>

      {NotificationsData.map((notification, index) => (
        <div key={index} className="pt-6 flex">
          <div>
            <span className="h-2 w-2 rounded-full inline-block bg-success mx-2"></span>
          </div>

          <div>
            <span className="block text-sm font-semibold">
              {notification.headline}
            </span>
            <span className="block text-xs text-grey-300 font-medium py-1.5">
              {notification.description}
            </span>
            <span className="block text-xs text-grey-300 font-medium">
              {notification.date}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Notifications;
