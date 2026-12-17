import { Account } from "@/lib/types";

export function getAccentColor(user: Account | null) {

    if (!user || !user.activated) return "3c8527";

    switch (user.color) {

        case "green":
            return "3c8527";

        case "blue":
            return "3c5ccc";

        case "teal":
            return "1f9c8f";

        case "violet":
            return "7a3cc8";

        case "pink":
            return "e05c9c";

        case "yellow":
            return "f0c020";

        case "red":
            return "c83030";

        case "grey":
            return "8a8a8a";

        default:
            return "3c8527";

    }

}

export function getColorName(color: string) {

    switch (color) {

        case "3c8527":
            return "green";

        case "3c5ccc":
            return "blue";

        case "1f9c8f":
            return "teal";

        case "7a3cc8":
            return "violet";

        case "e05c9c":
            return "pink";

        case "f0c020":
            return "yellow";

        case "c83030":
            return "red";

        case "8a8a8a":
            return "grey";

        default:
            return "green";

    }

}

export default function getTimeAgo(source: number): string {

    const seconds = Math.round((Date.now() - source) / 1000);

    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    let result;
    if (seconds < 60) result = `${seconds} seconds ago`;
    else if (minutes < 60) result = `${minutes} minutes ago`;
    else if (hours < 24) result = `${hours} hours ago`;
    else if (days < 7) result = `${days} days ago`;
    else if (days < 30) result = `${weeks} weeks ago`;
    else if (days < 365) result = `${months} months ago`;

    else result = `${years} years ago`;

    return result;

}

export function getInitials(str: string) {

    return str
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map(word => word[0].toUpperCase())
        .slice(0, 2)
        .join('');

}

export function prettyNumber(value: number): string {

    if (value >= 1_000_000) return `${value / 1_000_000}M`;
    if (value >= 1_000) return `${value / 1_000}K`;

    return `${value}`;

}

export function getScopeDescription(scope: string): string | null {

    switch (scope.toLowerCase()) {

        case "ipinfo":
            return "Access your IP Address";

        case "name":
            return "Access your Minecraft details";

        case "email":
            return "Access your email address";

        case "alts":
            return "Access accounts using your IP";

        default:
            return null;

    }

}