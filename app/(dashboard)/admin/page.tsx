"use client";

import {
    Cloud,
    Download,
    HardDrive,
    Upload,
    Activity,
    Folder,
    FileText,
    ArrowUpRight,
    CheckCircle2,
    AlertTriangle,
    UserCheck,
} from "lucide-react";

const recentFiles = [
    {
        name: "Design_System.fig",
        size: "8.2 MB",
        cloud: "Dropbox",
    },
    {
        name: "Project_Report.pdf",
        size: "2.4 MB",
        cloud: "Google Drive",
    },
    {
        name: "Meeting_Notes.docx",
        size: "1.1 MB",
        cloud: "OneDrive",
    },
];

const statsCards = [
    {
        title: "Total Files",
        value: "1,284",
        growth: "+12%",
        icon: Folder,
        iconBg: "bg-blue-600/20",
        iconColor: "text-blue-500",
    },
    {
        title: "Uploads",
        value: "824",
        growth: "+8%",
        icon: Upload,
        iconBg: "bg-purple-600/20",
        iconColor: "text-purple-500",
    },
    {
        title: "Downloads",
        value: "3.2K",
        growth: "+18%",
        icon: Download,
        iconBg: "bg-green-600/20",
        iconColor: "text-green-500",
    },
    {
        title: "Storage Used",
        value: "82GB",
        growth: "70%",
        icon: HardDrive,
        iconBg: "bg-orange-600/20",
        iconColor: "text-orange-500",
        progress: true,
    },
];

const activityData = [
  {
    title: "New file uploaded",
    description: "UI_Design_System.fig uploaded to Dropbox",
    time: "2 min ago",
    icon: Upload,
    iconBg: "bg-blue-600/20",
    iconColor: "text-blue-500",
  },
  {
    title: "Cloud sync completed",
    description: "Google Drive synced successfully",
    time: "12 min ago",
    icon: Cloud,
    iconBg: "bg-green-600/20",
    iconColor: "text-green-500",
  },
  {
    title: "Storage warning",
    description: "Primary storage usage reached 70%",
    time: "1 hour ago",
    icon: AlertTriangle,
    iconBg: "bg-orange-600/20",
    iconColor: "text-orange-500",
  },
  {
    title: "Backup completed",
    description: "Nightly backup finished successfully",
    time: "3 hours ago",
    icon: CheckCircle2,
    iconBg: "bg-purple-600/20",
    iconColor: "text-purple-500",
  },
  {
    title: "File downloaded",
    description: "Project_Report.pdf downloaded by User",
    time: "5 hours ago",
    icon: Download,
    iconBg: "bg-cyan-600/20",
    iconColor: "text-cyan-500",
  },
  {
    title: "User access granted",
    description: "Download access enabled for Team Member",
    time: "Yesterday",
    icon: UserCheck,
    iconBg: "bg-pink-600/20",
    iconColor: "text-pink-500",
  },
];

const cloudProviders = [
    {
        name: "Google Drive",
        storage: "42GB Used",
        icon: Cloud,
    },
    {
        name: "Dropbox",
        storage: "18GB Used",
        icon: Upload,
    },
    {
        name: "OneDrive",
        storage: "22GB Used",
        icon: HardDrive,
    },
];

export default function AdminDashboard() {
    return (
        <div className="h-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6"            >

                {statsCards.map((card, index) => {
                    const Icon = card.icon;

                    return (
                        <div key={index} className="bg-[#111827] border border-gray-800 rounded-3xl p-5 md:p-6 hover:border-gray-700 transition">

                            <div className="flex items-start justify-between">
                                <div className="flex-1">

                                    <p className="text-gray-400 text-sm">
                                        {card.title}
                                    </p>

                                    <h2 className="text-3xl font-bold text-white mt-3">
                                        {card.value}
                                    </h2>

                                    {/* Progress */}
                                    {card.progress ? (
                                        <div className="mt-4">

                                            <div className="w-full bg-gray-800 rounded-full h-2">
                                                <div className="bg-blue-500 h-2 rounded-full w-[70%]" />
                                            </div>

                                            <p className="text-gray-400 text-sm mt-2">
                                                {card.growth} used
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2 mt-3">

                                            <ArrowUpRight
                                                size={18}
                                                className="text-green-500"
                                            />

                                            <span className="text-green-500 text-sm">
                                                {card.growth}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Icon */}
                                <div
                                    className={`
                    ${card.iconBg}
                    p-4
                    rounded-2xl
                  `}
                                >
                                    <Icon
                                        className={card.iconColor}
                                    />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 2xl:grid-cols-3  gap-6  mt-6  ">
                <div className="2xl:col-span-2 bg-[#111827] border border-gray-800 rounded-3xl  p-6 ">

                    <div className="flex items-center justify-between mb-6">

                        <div>
                            <h3 className="text-xl font-semibold text-white">
                                Recent Uploads
                            </h3>

                            <p className="text-gray-400 text-sm mt-1">
                                Latest uploaded files
                            </p>
                        </div>

                        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl text-sm text-white">
                            View All
                        </button>
                    </div>

                    <div className="space-y-4">
                        {recentFiles.map((file, index) => (
                            <div key={index} className="bg-[#0F172A] border  border-gray-800 rounded-2xl p-4 flex items-center justify-between gap-4">

                                <div className="flex items-center gap-4">

                                    <div className="bg-blue-600/20 p-3 rounded-xl">
                                        <FileText className="text-blue-500" />
                                    </div>

                                    <div>
                                        <h4 className="text-white font-medium">
                                            {file.name}
                                        </h4>

                                        <p className="text-gray-400 text-sm mt-1">
                                            {file.cloud} • {file.size}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    className="
                    bg-[#111827]
                    border
                    border-gray-700
                    px-4
                    py-2
                    rounded-xl
                    text-sm
                    text-white
                  "
                                >
                                    Download
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6">

                    <div className="flex items-center gap-3 mb-6">

                        <div className="bg-green-600/20 p-3 rounded-2xl">
                            <Activity className="text-green-500" />
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold text-white">
                                Activity
                            </h3>

                            <p className="text-gray-400 text-sm">
                                Live system updates
                            </p>
                        </div>
                    </div>

                    <div className="space-y-5">

                        <div className="space-y-4">

                            {activityData.map((activity, index) => {
                                const Icon = activity.icon;

                                return (
                                    <div
                                        key={index}
                                        className="
          bg-[#0F172A]
          border
          border-gray-800
          rounded-2xl
          p-4
          flex
          items-start
          gap-4
          hover:border-gray-700
          transition
        "
                                    >

                                        {/* Icon */}
                                        <div
                                            className={`
            ${activity.iconBg}
            p-3
            rounded-xl
            flex
            items-center
            justify-center
          `}
                                        >
                                            <Icon
                                                size={18}
                                                className={activity.iconColor}
                                            />
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 min-w-0">

                                            <div className="flex items-start justify-between gap-3">

                                                <div className="min-w-0">

                                                    <h4 className="text-white text-sm font-medium truncate">
                                                        {activity.title}
                                                    </h4>

                                                    <p className="text-gray-400 text-xs mt-1 break-words">
                                                        {activity.description}
                                                    </p>
                                                </div>

                                                <span className="text-gray-500 text-xs whitespace-nowrap">
                                                    {activity.time}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Cloud Providers */}
                    <div className="mt-8">

                        <h4 className="text-white font-medium mb-4">
                            Connected Clouds
                        </h4>

                        <div className="space-y-3">

                            {cloudProviders.map((cloud, index) => {
                                const Icon = cloud.icon;

                                return (
                                    <div key={index} className=" bg-[#0F172A] border border-gray-800  rounded-2xl p-4 flex items-center justify-between hover:border-gray-700
                    transition   " >

                                        <div className="flex items-center gap-4">

                                            <div className="bg-blue-600/20 p-3 rounded-xl">
                                                <Icon className="text-blue-500" />
                                            </div>

                                            <div>
                                                <h4 className="text-white text-sm font-medium">
                                                    {cloud.name}
                                                </h4>

                                                <p className="text-gray-400 text-xs mt-1">
                                                    {cloud.storage}
                                                </p>
                                            </div>
                                        </div>

                                        <span
                                            className="
                      text-green-500
                      text-xs
                      bg-green-500/10
                      px-3
                      py-1
                      rounded-full
                    "
                                        >
                                            Active
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}