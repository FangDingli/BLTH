// ==UserScript==
// @name            Bilibili Live Tasks Helper
// @name:en         Bilibili Live Tasks Helper
// @name:zh         Bilibili Live Tasks Helper
// @namespace       https://github.com/FangDingli
// @version         7.4.1
// @author          andywang425, FangDingli
// @description     Enhancing the experience of watching Bilibili live streaming.
// @description:en  Enhancing the experience of watching Bilibili live streaming.
// @description:zh  增强Bilibili直播观看体验。
// @license         MIT
// @copyright       2026, andywang425 (https://github.com/andywang425), FangDingli
// @icon            data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNDEuMDY1IiBoZWlnaHQ9IjEyNy43NDciIHZpZXdCb3g9IjAgMCAzNy4zMjQgMzMuOCI+PHBhdGggZmlsbD0iIzIwYjBlMyIgZD0iTTg2Ljk2MiAxMTIuMzMyYTIuNjYxIDIuNjYxIDAgMCAxIDIuMjYyIDAgNS41MzYgNS41MzYgMCAwIDEgMS4zODQgMS4wMTFsNS4zMjMgNC42NThoMy44MDVsNS4zMjMtNC42NThhNS41ODkgNS41ODkgMCAwIDEgMS4zODQtMS4wMTEgMi42NjEgMi42NjEgMCAwIDEgMy41NCAyLjIwOSAyLjY2MSAyLjY2MSAwIDAgMS0uNTg2IDEuNzgzIDE0Ljg3NyAxNC44NzcgMCAwIDEtMS4xNzEgMS4wNjUgNy42OTEgNy42OTEgMCAwIDEtLjc0NS42MTJoMy4zMjZhNS42NDIgNS42NDIgMCAwIDEgMy45MTIgMS43NTYgNS42NjkgNS42NjkgMCAwIDEgMS43ODQgMy45MTJ2MTUuMzAzYTEwLjc3OCAxMC43NzggMCAwIDEtLjEzNCAyLjMxNSA1LjkwOCA1LjkwOCAwIDAgMS0yLjY2IDMuNzI2IDUuNzIyIDUuNzIyIDAgMCAxLTMuMDYxLjg1Mkg4Ni4yMTdhMTEuMjg0IDExLjI4NCAwIDAgMS0yLjM5Ni0uMTMzIDUuODgyIDUuODgyIDAgMCAxLTMuNjcyLTIuNjYyIDUuNjk1IDUuNjk1IDAgMCAxLS45MDUtMy4wNnYtMTUuMTQzYTExLjkyMyAxMS45MjMgMCAwIDEgMC0yLjIwOSA1Ljg1NSA1Ljg1NSAwIDAgMSA1LjMyMy00LjczN2gzLjQ4NmMtLjU1OS0uNC0xLjAzOC0uODc4LTEuNTQ0LTEuMzA0YTIuNjYxIDIuNjYxIDAgMCAxLS44NTEtMi4xODMgMi42NjEgMi42NjEgMCAwIDEgMS4zMDQtMi4xMDJtLS42MTIgMTAuMzI2YTIuNjYxIDIuNjYxIDAgMCAwLTIuMTAzIDEuOTE2IDMuNTkzIDMuNTkzIDAgMCAwIDAgMS4wMTF2MTIuNTg4YTIuNjYxIDIuNjYxIDAgMCAwIDEuODM3IDIuNjYyIDMuNTEzIDMuNTEzIDAgMCAwIDEuMTQ0LjE4NmgyMS42MzdhMi42NjEgMi42NjEgMCAwIDAgMi41MjgtMS41NyAzLjcyNiAzLjcyNiAwIDAgMCAuMjY2LTEuNzU3di0xMS43MWE0LjQ3MSA0LjQ3MSAwIDAgMCAwLTEuMjc3IDIuNjYxIDIuNjYxIDAgMCAwLTEuNzMtMS44MSA0LjI4NSA0LjI4NSAwIDAgMC0xLjY1LS4yMzlIODcuNjAxYTguODg5IDguODg5IDAgMCAwLTEuMjUxIDB6bTAgMCIgc3R5bGU9InN0cm9rZS13aWR0aDouMDMzMDcyOSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTc5LjE5MyAtMTEyLjA4KSIvPjxwYXRoIGQ9Ik04OC45NyAxMjguNjM2Yy4zNjMuMzc3Ljc0NS43NDcgMS4wODggMS4xNDIuNTk3LjY4NyAxLjExOCAxLjE5NyAxLjY2NiAxLjgwOS0uMTI5LTEuMTE3IDEuMzA0LTEuMTk4LjA3NC0xLjc1Ny0uNDA4LjQxNy0uOTQxLjg4NC0xLjM2IDEuMjIzLS4zOTIuMzE2LS44NjMuNjctMS4yMzUuOTUyLTEuOTA3IDEuNDQzLjIyNiA0LjA1MyAyLjEzIDIuNjA3IDAgMCAyLTEuNTM1IDIuODA3LTIuMzAxLjQ0LS40MTcuNjgtLjk1Ni43Mi0xLjU5Mi4wNC0uNjU0LS41MzUtMS4yNC0uNzk0LTEuNDk4LS45Mi0uOTE0LTEuNzQzLTEuOTY4LTIuNTUtMi44MTItMS41NzUtMS44LTQuMTIuNDI4LTIuNTQ2IDIuMjI3ek0xMDYuOTc5IDEyOC42MzZjLS4zNjMuMzc3LS43NDUuNzQ3LTEuMDg4IDEuMTQyLS41OTcuNjg3LTEuMTE4IDEuMTk3LTEuNjY2IDEuODA5LjEyOS0xLjExNy0xLjMwNC0xLjE5OC0uMDc0LTEuNzU3LjQwOC40MTcuOTQxLjg4NCAxLjM2IDEuMjIzLjM5Mi4zMTYuODYzLjY3IDEuMjM1Ljk1MiAxLjkwNyAxLjQ0My0uMjI2IDQuMDUzLTIuMTMgMi42MDcgMCAwLTItMS41MzUtMi44MDctMi4zMDEtLjQ0LS40MTctLjY4LS45NTYtLjcyLTEuNTkyLS4wNC0uNjU0LjUzNS0xLjI0Ljc5NC0xLjQ5OC45Mi0uOTE0IDEuNzQzLTEuOTY4IDIuNTUtMi44MTIgMS41NzUtMS44IDQuMTIuNDI4IDIuNTQ2IDIuMjI3eiIgc3R5bGU9ImZpbGw6IzIwYjBlMztmaWxsLW9wYWNpdHk6MTtzdHJva2Utd2lkdGg6LjUyNDE1OTtzdHJva2UtZGFzaGFycmF5Om5vbmUiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC03OS4xOTMgLTExMi4wOCkiLz48L3N2Zz4NCg==
// @homepageURL     https://github.com/FangDingli/BLTH
// @supportURL      https://github.com/FangDingli/BLTH/issues
// @match           *://live.bilibili.com/1*
// @match           *://live.bilibili.com/2*
// @match           *://live.bilibili.com/3*
// @match           *://live.bilibili.com/4*
// @match           *://live.bilibili.com/5*
// @match           *://live.bilibili.com/6*
// @match           *://live.bilibili.com/7*
// @match           *://live.bilibili.com/8*
// @match           *://live.bilibili.com/9*
// @match           *://live.bilibili.com/blanc/1*
// @match           *://live.bilibili.com/blanc/2*
// @match           *://live.bilibili.com/blanc/3*
// @match           *://live.bilibili.com/blanc/4*
// @match           *://live.bilibili.com/blanc/5*
// @match           *://live.bilibili.com/blanc/6*
// @match           *://live.bilibili.com/blanc/7*
// @match           *://live.bilibili.com/blanc/8*
// @match           *://live.bilibili.com/blanc/9*
// @require         https://unpkg.com/ajax-hook@3.0.3/dist/ajaxhook.min.js
// @require         https://unpkg.com/vue@3.5.45/dist/vue.global.prod.js
// @require         data:application/javascript,%3Bwindow.Vue%3DVue%3Bwindow.VueDemi%3DVue%3B
// @require         https://unpkg.com/element-plus@2.14.8/dist/index.full.min.js
// @require         https://unpkg.com/@element-plus/icons-vue@2.3.2/dist/index.iife.min.js
// @require         https://unpkg.com/pinia@4.1.0/dist/pinia.iife.prod.js
// @require         https://unpkg.com/vue-draggable-plus@0.6.1/dist/vue-draggable-plus.iife.js
// @require         https://unpkg.com/lodash@4.18.1/lodash.min.js
// @require         https://unpkg.com/hotkeys-js@4.1.2/dist/hotkeys-js.min.js
// @require         https://unpkg.com/luxon@3.7.2/build/global/luxon.min.js
// @require         https://unpkg.com/crypto-js@4.2.0/crypto-js.js
// @resource        element-plus/dist/index.css  https://unpkg.com/element-plus@2.14.8/dist/index.css
// @connect         api.bilibili.com
// @connect         api.live.bilibili.com
// @connect         api.vc.bilibili.com
// @connect         passport.bilibili.com
// @connect         live.bilibili.com
// @connect         live-trace.bilibili.com
// @grant           GM_addStyle
// @grant           GM_getResourceText
// @grant           GM_getValue
// @grant           GM_setValue
// @grant           GM_xmlhttpRequest
// @grant           unsafeWindow
// @run-at          document-start
// ==/UserScript==

(async function(vue, hotkeys_js, lodash, pinia, crypto_js, luxon, ajax_hook, _element_plus_icons_vue, element_plus, vue_draggable_plus) {
	"use strict";
	var __create = Object.create;
	var __defProp$1 = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
			key = keys[i];
			if (!__hasOwnProp.call(to, key) && key !== except) __defProp$1(to, key, {
				get: ((k) => from[k]).bind(null, key),
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp$1(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	hotkeys_js = __toESM(hotkeys_js);
	lodash = __toESM(lodash);
	crypto_js = __toESM(crypto_js);
	_element_plus_icons_vue = __toESM(_element_plus_icons_vue);
	element_plus = __toESM(element_plus);
	var s = new Set();
	var _css = async (t) => {
		if (s.has(t)) return;
		s.add(t);
		((c) => {
			if (typeof GM_addStyle === "function") GM_addStyle(c);
			else (document.head || document.documentElement).appendChild(document.createElement("style")).append(c);
		})(t);
	};
	_css(" #aside-el-menu[data-v-db397d59]:not(.el-menu--collapse){width:150px}.title[data-v-848fd8cc]{align-items:baseline;padding-left:20px;display:flex}.header-big-text[data-v-848fd8cc]{align-self:unset;font-size:var(--big-text-size)}.header-small-text[data-v-848fd8cc]{align-self:unset;font-size:var(--small-text-size);--small-text-size:18px;margin-left:10px}.collapse-btn[data-v-848fd8cc]{float:left;cursor:pointer;justify-content:center;align-items:center;height:100%;display:flex}.avatar-wrap[data-v-8e054db6]{width:80px;height:80px}.avatar[data-v-8e054db6]{border-radius:50%;justify-content:center;align-items:center;display:flex}.round-input[data-v-8e054db6]{width:60px}.label-text[data-v-0ed6e292]{color:var(--el-text-color-primary);line-height:32px}.v-enter-active[data-v-d6458ff9]{transition:opacity .2s}.v-enter-from[data-v-d6458ff9],.v-leave-to[data-v-d6458ff9]{opacity:0}.base[data-v-6d8e3cff]{z-index:1003;background-color:var(--el-bg-color);position:absolute}.header[data-v-6d8e3cff]{box-sizing:border-box;width:100%;height:60px;font-size:var(--big-text-size);--big-text-size:25px;border-bottom:1px solid #e3e5e7;align-items:center;display:flex;position:relative}.aside[data-v-6d8e3cff]{width:auto}.main[data-v-6d8e3cff]{padding:0}.panel-main[data-v-6d8e3cff]{padding:calc(var(--el-main-padding) * .625) var(--el-main-padding)}.info-icon[data-v-ac1f18ab]{font-size:var(--el-font-size-base);cursor:pointer}.status-icon[data-v-16fb8116]{font-size:var(--el-font-size-base)}.done[data-v-16fb8116]{color:#1ab059}.done.is-hovered[data-v-16fb8116]{color:#409eff;cursor:pointer}.error[data-v-16fb8116]{color:#ff6464}.icon-fade-enter-active[data-v-16fb8116],.icon-fade-leave-active[data-v-16fb8116]{transition:all .15s}.icon-fade-enter-from[data-v-16fb8116],.icon-fade-leave-to[data-v-16fb8116]{opacity:0;transform:scale(.8)rotate(90deg)}\n/*$vite$:1*/ ");
	var __defProp = Object.defineProperty;
	var __exportAll = (all, no_symbols) => {
		let target = {};
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
		if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
		return target;
	};
	var _GM_addStyle = (() => typeof GM_addStyle != "undefined" ? GM_addStyle : void 0)();
	var _GM_getResourceText = (() => typeof GM_getResourceText != "undefined" ? GM_getResourceText : void 0)();
	var _GM_getValue = (() => typeof GM_getValue != "undefined" ? GM_getValue : void 0)();
	var _GM_setValue = (() => typeof GM_setValue != "undefined" ? GM_setValue : void 0)();
	var _GM_xmlhttpRequest = (() => typeof GM_xmlhttpRequest != "undefined" ? GM_xmlhttpRequest : void 0)();
	var _unsafeWindow = (() => typeof unsafeWindow != "undefined" ? unsafeWindow : void 0)();
	luxon.Settings.defaultZone = "Asia/Shanghai";
	function isTimestampToday(timestamp, hour = 0, minute = 5) {
		const time = luxon.DateTime.fromMillis(timestamp);
		const startOfADay = luxon.DateTime.now().set({
			hour,
			minute,
			second: 0,
			millisecond: 0
		});
		const startOfTomorrow = startOfADay.plus({ days: 1 });
		const startOfYesterday = startOfADay.minus({ days: 1 });
		if (luxon.DateTime.now() >= startOfADay) return time >= startOfADay && time < startOfTomorrow;
		else return time >= startOfYesterday && time < startOfADay;
	}
	function delayToNextMoment(hour = 0, minute = 5) {
		const now = luxon.DateTime.now();
		let nextTime = luxon.DateTime.local(now.year, now.month, now.day, hour, minute);
		if (now > nextTime) nextTime = nextTime.plus({ days: 1 });
		const diff = nextTime.diff(now);
		return {
			ms: diff.toMillis(),
			str: diff.toFormat("h小时m分钟s秒").replace(/^0小时/, "").replace(/^0分钟/, "")
		};
	}
	function isNowBefore(hour, minute) {
		const now = luxon.DateTime.now();
		return now < luxon.DateTime.local(now.year, now.month, now.day, hour, minute, 0, 0);
	}
	function isNowAfter(hour, minute) {
		const now = luxon.DateTime.now();
		return now > luxon.DateTime.local(now.year, now.month, now.day, hour, minute, 0, 0);
	}
	function ts() {
		return Math.round(luxon.DateTime.now().toSeconds());
	}
	function tsm() {
		return luxon.DateTime.now().toMillis();
	}
	function random32Hash() {
		const bytes = crypto.getRandomValues(new Uint8Array(16));
		return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
	}
	function sleep(milliseconds) {
		return new Promise((resolve) => setTimeout(resolve, milliseconds));
	}
	function getFilenameFromUrl(url) {
		return url.substring(url.lastIndexOf("/") + 1).split(".")[0];
	}
	function addURLParams(url, params) {
		if (!params) return url;
		if (typeof params === "string") return url + "?" + params;
		else return url + "?" + new URLSearchParams(params).toString();
	}
	var objectToWbiURLQuery = (params, sort = false) => {
		const keys = Object.keys(params);
		if (sort) keys.sort();
		return keys.map((key) => {
			const value = params[key].toString().replace(/[!'()*]/g, "");
			return `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
		}).join("&");
	};
	function wbiSign(params) {
		const wts = ts();
		const query = objectToWbiURLQuery({
			...params,
			wts
		}, true);
		const w_rid = crypto_js.default.MD5(query + useBiliStore().wbiSalt).toString();
		return objectToWbiURLQuery(params) + `&w_rid=${w_rid}&wts=${wts}`;
	}
	function packFormData(json) {
		const formData = new FormData();
		lodash.default.forEach(json, (value, key) => formData.append(key, value.toString()));
		return formData;
	}
	function deepestIterate(obj, fn, path) {
		lodash.default.forOwn(obj, function(value, key) {
			const newPath = path ? path + "." + key : key;
			if (lodash.default.isPlainObject(value) && !lodash.default.isEmpty(value)) deepestIterate(value, fn, newPath);
			else fn(value, newPath);
		});
	}
	function getUrlFromFetchInput(input) {
		if (typeof input === "string") return input;
		else if (input instanceof URL) return input.toString();
		else if (input instanceof Request) return input.url;
		else throw new TypeError("Unsupported fetch input type");
	}
	function createFetchInputWithNewUrl(url, input) {
		if (typeof input === "string") return url;
		else if (input instanceof URL) return new URL(url, input.toString());
		else if (input instanceof Request) return new Request(url, input);
		else throw new TypeError("Unsupported fetch input type");
	}
	function waitForMoment(moment) {
		switch (moment) {
			case "document-start": return Promise.resolve();
			case "document-head": return new Promise((resolve) => {
				if (document.head) resolve();
				else {
					const observer = new MutationObserver(() => {
						if (document.head) {
							observer.disconnect();
							resolve();
						}
					});
					observer.observe(document.documentElement, { childList: true });
				}
			});
			case "document-body": return new Promise((resolve) => {
				if (document.body) resolve();
				else {
					const observer = new MutationObserver(() => {
						if (document.body) {
							observer.disconnect();
							resolve();
						}
					});
					observer.observe(document.documentElement, { childList: true });
				}
			});
			case "document-end": return new Promise((resolve) => {
				if (document.readyState !== "loading") resolve();
				else document.addEventListener("DOMContentLoaded", () => resolve());
			});
			case "window-load": return new Promise((resolve) => {
				if (document.readyState === "complete") resolve();
				else window.addEventListener("load", () => resolve());
			});
			default: return Promise.reject("Illegal moment");
		}
	}
	function arrayToMap(arr) {
		return new Map(arr.map((value, index) => [value, index]));
	}
	var useBiliStore = (0, pinia.defineStore)("bili", () => {
		const BilibiliLive = (0, vue.ref)();
		const cookies = (0, vue.ref)();
		const userInfo = (0, vue.ref)();
		const dailyRewardInfo = (0, vue.ref)();
		const dynamicVideos = (0, vue.ref)();
		const fansMedals = (0, vue.ref)();
		const filteredFansMedals = (0, vue.computed)(() => fansMedals.value?.filter((m) => m.room_info.room_id !== 0) ?? []);
		return {
			BilibiliLive,
			userInfo,
			cookies,
			dailyRewardInfo,
			dynamicVideos,
			fansMedals,
			filteredFansMedals,
			filteredFansMedalsMap: (0, vue.computed)(() => new Map(filteredFansMedals.value.map((m) => [m.room_info.room_id, m]))),
			fansMedalsMeta: (0, vue.ref)({}),
			wbiSalt: (0, vue.computed)(() => {
				if (!userInfo.value) return "";
				const imgAndSubKey = getFilenameFromUrl(userInfo.value.wbi_img.img_url) + getFilenameFromUrl(userInfo.value.wbi_img.sub_url);
				return [
					46,
					47,
					18,
					2,
					53,
					8,
					23,
					32,
					15,
					50,
					10,
					31,
					58,
					3,
					45,
					35,
					27,
					43,
					5,
					49,
					33,
					9,
					42,
					19,
					29,
					28,
					14,
					39,
					12,
					38,
					41,
					13,
					37,
					48,
					7,
					16,
					24,
					55,
					40,
					61,
					26,
					17,
					0,
					1,
					60,
					51,
					30,
					4,
					22,
					25,
					54,
					21,
					56,
					59,
					6,
					63,
					57,
					62,
					11,
					36,
					20,
					34,
					44,
					52
				].map((n) => imgAndSubKey[n]).join("").slice(0, 32);
			})
		};
	});
	var defaultValues = {
		ui: {
			isCollapse: false,
			isShowPanel: true,
			activeMenuIndex: "MainSiteTasks",
			panelWidthPercent: 45,
			medalInfoPanelIsSortMode: {
				light: false,
				like: false,
				danmu: false,
				watch: false
			}
		},
		modules: {
			DailyTasks: {
				MainSiteTasks: {
					login: {
						enabled: false,
						_lastCompleteTime: 0
					},
					watch: {
						enabled: false,
						_lastCompleteTime: 0
					},
					coin: {
						enabled: false,
						num: 1,
						_lastCompleteTime: 0
					},
					share: {
						enabled: false,
						_lastCompleteTime: 0
					}
				},
				LiveTasks: { medalTasks: {
					light: {
						enabled: false,
						danmuList: [
							"[dog]",
							"[花]",
							"[妙]",
							"[哇]",
							"[爱]",
							"[大哭]",
							"[笑哭]",
							"[捂脸]",
							"[喝彩]",
							"[大笑]",
							"[惊喜]",
							"[OK]",
							"[汤圆]",
							"[墨镜]",
							`[牛]`
						],
						isWhiteList: false,
						roomidList: [],
						_lastCompleteTime: 0
					},
					like: {
						enabled: false,
						useTargetRounds: false,
						targetRounds: 1,
						waitUntilLiving: false,
						isWhiteList: false,
						roomidList: [],
						_lastSuccessLikeTime: 0,
						_todayLikeCount: 0,
						_lastCompleteTime: 0
					},
					danmu: {
						enabled: false,
						danmuList: [
							"(⌒▽⌒)",
							"（￣▽￣）",
							"（◕‿◕✿）",
							"(｀・ω・´)",
							"（ノ￣▽￣）",
							"(･∀･)",
							"(°∀°)ﾉ",
							"╮(￣▽￣)╭",
							"_(:3」∠)_",
							"(^・ω・^ )",
							"(●￣(ｴ)￣●)",
							"(ノ≧∇≦)ノ",
							"⁄(⁄ ⁄•⁄ω⁄•⁄ ⁄)⁄",
							"←◡←",
							`(●'◡'●)ﾉ♥`
						],
						useTargetRounds: false,
						targetRounds: 1,
						onlyWhenNotLiving: false,
						waitUntilNotLiving: false,
						isWhiteList: false,
						roomidList: [],
						_lastCompleteTime: 0
					},
					watch: {
						enabled: false,
						useTargetRounds: false,
						targetRounds: 1,
						isWhiteList: false,
						roomidList: [],
						_lastCompleteTime: 0
					}
				} },
				OtherTasks: {
					silverToCoin: {
						enabled: false,
						_lastCompleteTime: 0
					},
					coinToSilver: {
						enabled: false,
						num: 1,
						_lastCompleteTime: 0
					},
					getYearVipPrivilege: {
						enabled: false,
						_nextReceiveTime: 0
					}
				}
			},
			EnhanceExperience: {
				switchLiveStreamQuality: {
					enabled: false,
					qualityDesc: "原画"
				},
				banp2p: { enabled: false },
				noReport: { enabled: false },
				noSleep: { enabled: false },
				invisibility: { enabled: false }
			},
			RemoveElement: {
				removePKBox: { enabled: false },
				removeLiveWaterMark: { enabled: false },
				removeShopPopover: { enabled: false },
				removeGameParty: { enabled: false },
				removeGiftPopover: { enabled: false },
				removeMicPopover: { enabled: false },
				removeComboCard: { enabled: false },
				removeHeaderStuff: { enabled: false },
				removeFlipView: { enabled: false },
				removeLiveMosaic: { enabled: false }
			}
		},
		cache: { lastAliveHeartBeatTime: 0 }
	};
	var Storage = class {
		static mergeConfigs(currentConfig, defaultConfig) {
			const config = lodash.default.pick(currentConfig, lodash.default.keys(defaultConfig));
			lodash.default.defaults(config, defaultConfig);
			lodash.default.forOwn(config, (value, key, object) => {
				if (lodash.default.isPlainObject(value) && lodash.default.isPlainObject(defaultConfig[key]) && !lodash.default.isEmpty(defaultConfig[key])) object[key] = this.mergeConfigs(value, defaultConfig[key]);
			});
			return config;
		}
		static setUiConfig(uiConfig) {
			_GM_setValue("ui", uiConfig);
		}
		static getUiConfig() {
			return this.mergeConfigs(_GM_getValue("ui", {}), defaultValues.ui);
		}
		static setModuleConfig(moduleConfig) {
			_GM_setValue("modules", moduleConfig);
		}
		static getModuleConfig() {
			return this.mergeConfigs(_GM_getValue("modules", {}), defaultValues.modules);
		}
		static setCache(cache) {
			_GM_setValue("cache", cache);
		}
		static getCache() {
			return this.mergeConfigs(_GM_getValue("cache", {}), defaultValues.cache);
		}
	};
	var useCacheStore = (0, pinia.defineStore)("cache", () => {
		const cache = (0, vue.ref)(Storage.getCache());
		const currentScriptType = (0, vue.ref)("Main");
		function startMainBLTHAliveHeartBeat() {
			const heartBeatTimer = setInterval(() => {
				cache.value.lastAliveHeartBeatTime = tsm();
			}, 5e3);
			window.addEventListener("pagehide", () => {
				clearInterval(heartBeatTimer);
				const rawCache = (0, vue.toRaw)(cache.value);
				rawCache.lastAliveHeartBeatTime = 0;
				Storage.setCache(rawCache);
			});
		}
		function checkCurrentScriptType() {
			if (cache.value.lastAliveHeartBeatTime !== 0 && tsm() - cache.value.lastAliveHeartBeatTime < 8e3) currentScriptType.value = _unsafeWindow.top.__BLTH_MAIN_FLAG__ ? "SubMain" : "Other";
			else {
				const rawCache = (0, vue.toRaw)(cache.value);
				rawCache.lastAliveHeartBeatTime = tsm();
				Storage.setCache(rawCache);
				_unsafeWindow.top.__BLTH_MAIN_FLAG__ = "🚩";
				currentScriptType.value = "Main";
			}
		}
		(0, vue.watch)(cache, (newCache) => Storage.setCache(newCache), { deep: true });
		return {
			cache,
			currentScriptType,
			startMainBLTHAliveHeartBeat,
			checkCurrentScriptType
		};
	});
	var Request$1 = class {
		url_prefix;
		origin;
		constructor(url_prefix, origin) {
			this.url_prefix = url_prefix ?? "";
			this.origin = origin ?? "https://bilibili.com";
		}
		get(url, params, otherDetails) {
			url = addURLParams(this.url_prefix + url, params);
			return new Promise((resolve, reject) => {
				const defaultDetails = {
					method: "GET",
					url,
					responseType: "json",
					headers: {
						Accept: "application/json, text/plain, */*",
						Referer: this.origin + "/",
						Origin: this.origin,
						"Sec-Fetch-Site": "same-site"
					},
					onload: function(response) {
						resolve(response.response);
					},
					onerror: function(err) {
						reject(new Error(JSON.stringify(err)));
					}
				};
				_GM_xmlhttpRequest(lodash.default.defaultsDeep(otherDetails, defaultDetails));
			});
		}
		post(url, data, otherDetails) {
			const headers = {
				Accept: "application/json, text/plain, */*",
				Referer: this.origin + "/",
				Origin: this.origin,
				"Sec-Fetch-Site": "same-site",
				"Content-Type": "application/x-www-form-urlencoded"
			};
			if (lodash.default.isNil(data)) data = "";
			else if (data instanceof FormData) delete headers["Content-Type"];
			else if (typeof data === "string") {} else data = new URLSearchParams(data).toString();
			url = addURLParams(this.url_prefix + url, otherDetails?.params);
			delete otherDetails?.params;
			return new Promise((resolve, reject) => {
				const defaultDetails = {
					method: "POST",
					url,
					data,
					responseType: "json",
					headers,
					onload: function(response) {
						resolve(response.response);
					},
					onerror: function(err) {
						reject(new Error(JSON.stringify(err)));
					}
				};
				_GM_xmlhttpRequest(lodash.default.defaultsDeep(otherDetails, defaultDetails));
			});
		}
	};
	var request = {
		live: new Request$1("https://api.live.bilibili.com", "https://live.bilibili.com"),
		liveTrace: new Request$1("https://live-trace.bilibili.com", "https://live.bilibili.com"),
		main: new Request$1("https://api.bilibili.com", "https://www.bilibili.com"),
		raw: new Request$1()
	};
	var BAPI = {
		live: {
			fansMedalPanel: (page, page_size = 10) => {
				return request.live.get("/xlive/app-ucenter/v1/fansMedal/panel", {
					page,
					page_size
				});
			},
			getActivatedMedalInfo: (target_id, web_location = "444.260") => {
				const bili_jct = useBiliStore().cookies.bili_jct;
				return request.live.get("/xlive/app-ucenter/v1/fansMedal/GetActivatedMedalInfo", {
					csrf: bili_jct,
					target_id,
					web_location
				});
			},
			sendMsg: (msg, roomid, room_type = 0, mode = 1, jumpfrom = 0, fontsize = 25, color = 16777215, bubble = 0, reply_mid = 0, reply_attr = 0, replay_dmid = "", reply_type = 0, reply_uname = "", statistics = "{\"appId\":100,\"platform\":5}", data_extend = "{\"trackid\":\"-99998\"}", web_location = "444.8") => {
				const bili_jct = useBiliStore().cookies.bili_jct;
				return request.live.post("/msg/send", packFormData({
					bubble,
					msg,
					color,
					mode,
					room_type,
					jumpfrom,
					reply_mid,
					reply_attr,
					replay_dmid,
					statistics,
					reply_type,
					reply_uname,
					data_extend,
					fontsize,
					rnd: ts(),
					roomid,
					csrf: bili_jct,
					csrf_token: bili_jct
				}), { params: wbiSign({ web_location }) });
			},
			likeReport: (room_id, anchor_id, click_time = 1, web_location = "444.8") => {
				const biliStore = useBiliStore();
				const bili_jct = biliStore.cookies.bili_jct;
				const uid = biliStore.BilibiliLive.UID;
				return request.live.post("/xlive/app-ucenter/v1/like_info_v3/like/likeReportV3", null, { params: wbiSign({
					click_time,
					room_id,
					uid,
					anchor_id,
					web_location,
					csrf: bili_jct
				}) });
			},
			getInfoByRoom: (room_id, web_location = "444.8") => {
				return request.live.get("/xlive/web-room/v1/index/getInfoByRoom", wbiSign({
					room_id,
					web_location
				}));
			},
			silver2coin: (visit_id = "") => {
				const bili_jct = useBiliStore().cookies.bili_jct;
				return request.live.post("/xlive/revenue/v1/wallet/silver2coin", {
					csrf_token: bili_jct,
					csrf: bili_jct,
					visit_id
				});
			},
			coin2silver: (num, platform = "pc", visit_id = "") => {
				const bili_jct = useBiliStore().cookies.bili_jct;
				return request.live.post("/xlive/revenue/v1/wallet/coin2silver", {
					num,
					platform,
					csrf_token: bili_jct,
					csrf: bili_jct,
					visit_id
				});
			},
			getRoomPlayInfo: (room_id, qn = 0, protocol = "0,1", format = "0,1,2", codec = "0,1,2", platform = "web", ptype = 8, dolby = 5, panorama = 1, eotf = "0,1,2", req_reason = 0, supported_drms = "0,1,2,3", web_location = "444.8") => {
				return request.live.get("/xlive/web-room/v2/index/getRoomPlayInfo", wbiSign({
					room_id,
					protocol,
					format,
					codec,
					qn,
					platform,
					ptype,
					dolby,
					panorama,
					eotf,
					req_reason,
					supported_drms,
					web_location
				}));
			},
			getWidgetBannerList: (room_id, page_source = 1, platform = "pc", position = 0, position_flag = 0, source = "web", web_location = "444.8") => {
				const bili_jct = useBiliStore().cookies.bili_jct;
				return request.live.get("/xlive/play-interface/widgetService/GetWidgetBannerList", {
					csrf: bili_jct,
					page_source,
					platform,
					position,
					position_flag,
					room_id,
					source,
					web_location
				});
			},
			getGiftBagList: (room_id, receive_users = [], mobi_app = "web", web_location = "444.8") => {
				return request.live.get("/xlive/web-room/v1/gift/bag_list", wbiSign({
					t: tsm(),
					room_id,
					mobi_app,
					receive_users: JSON.stringify(receive_users),
					web_location
				}));
			},
			sendBagMultiUser: (gift_id, ruid, gift_num, bag_id, biz_id, price = 0, platform = "pc", biz_code = "Live", send_ruid = 0, storm_beat_id = 0, metadata = "", receive_users = [{ uid: ruid }], live_statistics = "{\"pc_client\":\"pcWeb\",\"jumpfrom\":\"-99998\",\"room_category\":\"0\",\"source_event\":0,\"trackid\":\"-99998\",\"official_channel\":{\"program_room_id\":\"-99998\",\"program_up_id\":\"-99998\"}}", statistics = "{\"platform\":5,\"pc_client\":\"pcWeb\",\"appId\":100}", web_location = "444.8") => {
				const biliStore = useBiliStore();
				const bili_jct = biliStore.cookies.bili_jct;
				const uid = biliStore.BilibiliLive.UID;
				return request.live.post("/xlive/revenue/v2/gift/sendBagMultiUser", null, { params: wbiSign({
					uid,
					gift_id,
					ruid,
					send_ruid,
					gift_num,
					bag_id,
					platform,
					biz_code,
					biz_id,
					storm_beat_id,
					metadata,
					price,
					receive_users: JSON.stringify(receive_users),
					live_statistics,
					statistics,
					web_location,
					csrf: bili_jct
				}) });
			}
		},
		liveTrace: {
			E: (id, device, ruid, is_patch = 0, heart_beat = [], web_location = "444.8") => {
				const bili_jct = useBiliStore().cookies.bili_jct;
				return request.liveTrace.post("/xlive/data-interface/v1/x25Kn/E", null, { params: wbiSign({
					id: JSON.stringify(id),
					device: JSON.stringify(device),
					ruid,
					ts: tsm(),
					is_patch,
					heart_beat: JSON.stringify(heart_beat),
					ua: navigator.userAgent,
					web_location,
					csrf: bili_jct
				}) });
			},
			X: (s, id, device, ruid, ets, benchmark, time, ts, trackid = "-99998", web_location = "444.8") => {
				const bili_jct = useBiliStore().cookies.bili_jct;
				return request.liveTrace.post("/xlive/data-interface/v1/x25Kn/X", null, { params: wbiSign({
					s,
					id: JSON.stringify(id),
					device: JSON.stringify(device),
					ruid,
					ets,
					benchmark,
					time,
					ts,
					ua: navigator.userAgent,
					trackid,
					web_location,
					csrf: bili_jct
				}) });
			}
		},
		main: {
			nav: () => {
				return request.main.get("/x/web-interface/nav");
			},
			reward: (web_location = "333.33") => {
				return request.main.get("/x/member/web/exp/reward", { web_location });
			},
			dynamicAll: (type = "video", page = 1, timezone_offset = -480, platform = "web", features = "itemOpusStyle,listOnlyfans,opusBigCover,onlyfansVote,decorationCard,onlyfansAssetsV2,forwardListHidden,ugcDelete,onlyfansQaCard,commentsNewVersion,avatarAutoTheme,sunflowerStyle,cardsEnhance,eva3CardOpus,eva3CardVideo,eva3CardComment,eva3CardVote,eva3CardUser", web_location = "333.1365", x_bili_device_req_json = "{\"platform\":\"web\",\"device\":\"pc\",\"spmid\":\"333.1365\"}") => {
				return request.main.get("/x/polymer/web-dynamic/v1/feed/all", {
					timezone_offset,
					type,
					platform,
					page,
					features,
					web_location,
					x_bili_device_req_json
				}, { headers: {
					Origin: "https://t.bilibili.com",
					Referer: "https://t.bilibili.com/?tab=video"
				} });
			},
			videoHeartbeat: (aid, cid = 3e10, type = 3, sub_type = 0, dt = 2, play_type = 1, realtime = 61, played_time = 62, real_played_time = 62, refer_url = "https://t.bilibili.com/?tab=video", quality = 64, is_auto_qn = 0, video_duration = 180, last_play_progress_time = 62, max_play_progress_time = 62, outer = 0, statistics = "{\"appId\":100,\"platform\":5,\"abtest\":\"\",\"version\":\"\"}", mobi_app = "web", device = "web", platform = "web", cur_language_vt = "{}", perfer_type = "{}", play_mode = 1, spmid = "333.788.0.0", from_spmid = "333.1365.list.card_archive.click", session = random32Hash(), track_id = "", extra = `{"player_version":"4.9.76","video_dye_id":"${random32Hash()}","video_file_name":"${lodash.default.random(3e10, 4e10)}-1-${lodash.default.random(3e4, 4e4)}.m4s","play_method":1,"play_volume":1,"auto_play":0}`, web_location = 1315873) => {
				const biliStore = useBiliStore();
				const start_ts = ts();
				const mid = biliStore.userInfo.mid;
				const bili_jct = biliStore.cookies.bili_jct;
				return request.main.post("/x/click-interface/web/heartbeat", {
					start_ts,
					mid,
					aid,
					cid,
					type,
					sub_type,
					dt,
					play_type,
					realtime,
					played_time,
					real_played_time,
					refer_url,
					quality,
					is_auto_qn,
					video_duration,
					last_play_progress_time,
					max_play_progress_time,
					outer,
					statistics,
					mobi_app,
					device,
					platform,
					cur_language_vt,
					perfer_type,
					play_mode,
					spmid,
					from_spmid,
					session,
					track_id,
					extra,
					csrf: bili_jct
				}, { params: wbiSign({
					w_start_ts: start_ts,
					w_mid: mid,
					w_aid: aid,
					w_dt: dt,
					w_realtime: realtime,
					w_played_time: played_time,
					w_real_played_time: real_played_time,
					w_video_duration: video_duration,
					w_last_play_progress_time: last_play_progress_time,
					web_location
				}) });
			},
			share: (aid, source = "pc_client_normal", eab_x = 2, ramval = 0, ga = 1) => {
				const bili_jct = useBiliStore().cookies.bili_jct;
				return request.main.post("/x/web-interface/share/add", {
					aid,
					eab_x,
					ramval,
					source,
					ga,
					csrf: bili_jct
				});
			},
			coinAdd: (aid, num, select_like = 0, cross_domain = true, from_spmid = "333.1365.list.card_archive.click", spmid = "333.788.0.0", statistics = "{\"appId\":100,\"platform\":5}", eab_x = 1, ramval = 6, source = "web_normal", ga = 1) => {
				const bili_jct = useBiliStore().cookies.bili_jct;
				return request.main.post("/x/web-interface/coin/add", {
					aid,
					multiply: num,
					select_like,
					cross_domain,
					from_spmid,
					spmid,
					statistics,
					eab_x,
					ramval,
					source,
					ga,
					csrf: bili_jct
				});
			},
			videoRelation: (aid, bvid = "") => {
				return request.main.get("/x/web-interface/archive/relation", {
					aid,
					bvid
				});
			},
			vip: {
				myPrivilege: (web_location = "333.33") => {
					return request.main.get("/x/vip/privilege/my", { web_location }, { headers: {
						Referer: "https://account.bilibili.com/",
						Origin: "https://account.bilibili.com"
					} });
				},
				receivePrivilege: (type, platform = "web") => {
					const bili_jct = useBiliStore().cookies.bili_jct;
					return request.main.post("/x/vip/privilege/receive", {
						type,
						platform,
						csrf: bili_jct
					}, { headers: {
						Referer: "https://account.bilibili.com/",
						Origin: "https://account.bilibili.com"
					} });
				},
				addExperience: () => {
					const biliStore = useBiliStore();
					const mid = biliStore.BilibiliLive.UID;
					const buvid = biliStore.cookies.buvid3;
					const bili_jct = biliStore.cookies.bili_jct;
					return request.main.post("/x/vip/experience/add", {
						mid,
						buvid,
						csrf: bili_jct
					}, { headers: {
						Referer: "https://account.bilibili.com/",
						Origin: "https://account.bilibili.com"
					} });
				}
			}
		}
	};
	var Logger = class {
		NAME = "BLTH";
		prefix_title_str;
		title;
		get prefix() {
			return [
				`%c${this.NAME}%c[${new Date().toLocaleString()}]%c[${this.prefix_title_str}]%c:`,
				"font-weight: bold; color: white; background-color: #23ade5; padding: 1px 4px; border-radius: 4px;",
				"font-weight: bold; color: #0920e6;",
				"font-weight: bold;",
				""
			];
		}
		log(...data) {
			console.log(...this.prefix, ...data);
		}
		error(...data) {
			console.error(...this.prefix, ...data);
		}
		warn(...data) {
			console.warn(...this.prefix, ...data);
		}
		constructor(title) {
			this.title = title;
			this.prefix_title_str = title.split("_").join("][");
		}
	};
	var BaseModule = class {
		moduleName;
		static runOnMultiplePages = false;
		static runAt = "document-body";
		static onFrame = "target";
		static runAfterDefault = true;
		logger;
		config;
		isEnabled() {
			return this.config?.enabled ?? true;
		}
		set status(_s) {
			throw new Error("Method not implemented.");
		}
		nextRunTimer;
		run(..._args) {
			throw new Error("Method not implemented.");
		}
		constructor(moduleName) {
			this.moduleName = moduleName;
			this.logger = new Logger(this.moduleName);
		}
	};
	var ModuleError = class extends Error {
		name = "ModuleError";
		moduleName;
		constructor(moduleName, message) {
			super(message);
			this.moduleName = moduleName;
		}
	};
	var ModuleCriticalError = class extends ModuleError {
		name = "ModuleCriticalError";
		constructor(moduleName, message) {
			super(moduleName, message);
		}
	};
	var UserInfo = class extends BaseModule {
		async getUserInfo() {
			try {
				const response = await BAPI.main.nav();
				this.logger.log("BAPI.main.nav response", response);
				if (response.code === 0) return response.data;
				else throw new Error(`响应 code 不为 0: ${response.message}`);
			} catch (error) {
				throw new ModuleCriticalError(this.moduleName, `获取用户信息出错: ${error.message}`);
			}
		}
		async run() {
			const biliStore = useBiliStore();
			biliStore.userInfo = await this.getUserInfo();
			this.nextRunTimer = setTimeout(() => this.run().catch((reason) => this.logger.error(reason)), delayToNextMoment(0, 4).ms);
		}
	};
	var DailyRewardInfo = class extends BaseModule {
		async getDailyRewardInfo() {
			try {
				const response = await BAPI.main.reward();
				this.logger.log("BAPI.main.reward response", response);
				if (response.code === 0) return response.data;
				else throw new Error(`响应 code 不为 0: ${response.message}`);
			} catch (error) {
				throw new ModuleError(this.moduleName, `获取主站每日任务完成情况出错: ${error.message}`);
			}
		}
		async run(force = false) {
			const biliStore = useBiliStore();
			const mainSiteTasks = useModuleStore().moduleConfig.DailyTasks.MainSiteTasks;
			if (force || Object.values(mainSiteTasks).some((t) => t.enabled && !isTimestampToday(t._lastCompleteTime, 0, 4))) biliStore.dailyRewardInfo = await this.getDailyRewardInfo();
			this.nextRunTimer = setTimeout(() => this.run().catch((reason) => this.logger.error(reason)), delayToNextMoment(0, 4).ms);
		}
	};
	var DynamicVideos = class extends BaseModule {
		async getDynamicVideos() {
			try {
				const response = await BAPI.main.dynamicAll("video");
				this.logger.log("BAPI.main.dynamicAll response", response);
				if (response.code === 0) return response.data.items;
				else throw new Error(`响应 code 不为 0: ${response.message}`);
			} catch (error) {
				throw new ModuleError(this.moduleName, `获取主站每日任务完成情况出错: ${error.message}`);
			}
		}
		async run(force = false) {
			const biliStore = useBiliStore();
			const mainSiteTasks = useModuleStore().moduleConfig.DailyTasks.MainSiteTasks;
			const taskValues = [
				mainSiteTasks.watch,
				mainSiteTasks.share,
				mainSiteTasks.coin
			];
			if (force || taskValues.some((t) => t.enabled && !isTimestampToday(t._lastCompleteTime, 0, 4))) biliStore.dynamicVideos = await this.getDynamicVideos();
			this.nextRunTimer = setTimeout(() => this.run().catch((reason) => this.logger.error(reason)), delayToNextMoment(0, 4).ms);
		}
	};
	var FansMedals = class extends BaseModule {
		isRunning = false;
		async getFansMedals(pages = Infinity) {
			const fansMedalList = [];
			let total_page = 1;
			try {
				const firstPageResponse = await BAPI.live.fansMedalPanel(1);
				this.logger.log("BAPI.live.fansMedalPanel(1) response", firstPageResponse);
				if (firstPageResponse.code === 0) {
					total_page = firstPageResponse.data.page_info.total_page;
					fansMedalList.push(...firstPageResponse.data.special_list, ...firstPageResponse.data.list);
				} else throw new Error(`获取粉丝勋章列表第1页失败: ${firstPageResponse.message}`);
				for (let page = 2; page <= Math.min(total_page, pages); page++) {
					const response = await BAPI.live.fansMedalPanel(page);
					this.logger.log(`BAPI.live.fansMedalPanel(${page}) response`, response);
					if (response.code === 0) fansMedalList.push(...response.data.list);
					else {
						this.logger.error(`获取粉丝勋章列表第${page}页失败，提前结束获取`, response.message);
						return lodash.default.uniqBy(fansMedalList, (item) => item.medal.medal_id);
					}
					await sleep(lodash.default.random(300, 500));
				}
				return lodash.default.uniqBy(fansMedalList, (item) => item.medal.medal_id);
			} catch (error) {
				useBiliStore().fansMedalsMeta.status = "error";
				throw new ModuleError(this.moduleName, `获取粉丝勋章列表出错: ${error.message}`);
			}
		}
		async run(force = false) {
			if (this.isRunning) return;
			this.isRunning = true;
			try {
				const biliStore = useBiliStore();
				const medalTasks = useModuleStore().moduleConfig.DailyTasks.LiveTasks.medalTasks;
				const taskValues = [
					medalTasks.light,
					medalTasks.like,
					medalTasks.danmu,
					medalTasks.watch
				];
				if (force || taskValues.some((t) => t.enabled && !isTimestampToday(t._lastCompleteTime, 0, 4))) {
					biliStore.fansMedalsMeta.status = "loading";
					biliStore.fansMedalsMeta.lastFetchStartedAt = tsm();
					try {
						biliStore.fansMedals = await this.getFansMedals();
						biliStore.fansMedalsMeta.status = "loaded";
					} finally {
						biliStore.fansMedalsMeta.lastFetchFinishedAt = tsm();
					}
				}
				this.nextRunTimer = setTimeout(() => this.run().catch((reason) => this.logger.error(reason)), delayToNextMoment(0, 4).ms);
			} finally {
				this.isRunning = false;
			}
		}
	};
	var Cookie = class {
		static async getAll() {
			const cookies = await cookieStore.getAll();
			const result = {};
			for (const cookie of cookies) if (cookie.name) result[cookie.name] = cookie.value ?? "";
			return result;
		}
		static async get(names, defaultValue) {
			if (Array.isArray(names)) {
				const result = {};
				const cookies = await Promise.all(names.map((name) => cookieStore.get(name)));
				for (let i = 0; i < names.length; i++) result[names[i]] = cookies[i]?.value ?? defaultValue;
				return result;
			} else return (await cookieStore.get(names))?.value ?? defaultValue;
		}
		static getAsync(names, timeout) {
			return new Promise((resolve, reject) => {
				const cookies = {};
				const nameSet = new Set(names);
				let timeoutTimer;
				const cleanup = () => {
					if (timeoutTimer !== void 0) clearTimeout(timeoutTimer);
					cookieStore.removeEventListener("change", onChange);
				};
				const checkDone = () => {
					if (names.every((n) => n in cookies)) {
						cleanup();
						resolve(cookies);
						return true;
					}
					return false;
				};
				const onChange = (event) => {
					for (const c of event.changed) if (c.name && c.value && nameSet.has(c.name) && !(c.name in cookies)) cookies[c.name] = c.value;
					checkDone();
				};
				cookieStore.addEventListener("change", onChange);
				Promise.all(names.map((name) => cookieStore.get(name))).then((initialCookies) => {
					for (let i = 0; i < names.length; i++) {
						const c = initialCookies[i];
						if (c && c.value && !(names[i] in cookies)) cookies[names[i]] = c.value;
					}
					if (checkDone()) return;
					if (timeout) timeoutTimer = setTimeout(() => {
						const remain = names.filter((n) => !(n in cookies));
						cleanup();
						reject(new Error(`获取以下 cookie 超时：${remain}`));
					}, timeout);
				});
			});
		}
	};
	var Cookies = class extends BaseModule {
		getCookies() {
			return Cookie.getAsync(["bili_jct", "buvid3"], 12e3);
		}
		async run() {
			try {
				useBiliStore().cookies = await this.getCookies();
			} catch (error) {
				throw new ModuleCriticalError(this.moduleName, error.message);
			}
		}
	};
	var BilibiliLive = class extends BaseModule {
		static runOnMultiplePages = true;
		getBilibiliLive() {
			this.logger.log("unsafeWindow.BilibiliLive", _unsafeWindow.BilibiliLive);
			return new Promise((resolve, reject) => {
				if (_unsafeWindow.BilibiliLive.UID !== 0) {
					resolve(_unsafeWindow.BilibiliLive);
					return;
				}
				_unsafeWindow.BilibiliLive = new Proxy(_unsafeWindow.BilibiliLive, { set(target, prop, value) {
					Reflect.set(target, prop, value);
					if (prop === "UID") {
						_unsafeWindow.BilibiliLive = target;
						resolve(_unsafeWindow.BilibiliLive);
					}
					return true;
				} });
				setTimeout(() => reject(new Error("获取 BilibiliLive 超时")), 1e4);
			});
		}
		async run() {
			try {
				useBiliStore().BilibiliLive = await this.getBilibiliLive();
			} catch (error) {
				throw new ModuleCriticalError(this.moduleName, error.message);
			}
		}
	};
	var default_exports = __exportAll({
		Default_BilibiliLive: () => BilibiliLive,
		Default_Cookies: () => Cookies,
		Default_DailyRewardInfo: () => DailyRewardInfo,
		Default_DynamicVideos: () => DynamicVideos,
		Default_FansMedals: () => FansMedals,
		Default_UserInfo: () => UserInfo
	});
	var LoginTask = class extends BaseModule {
		config = useModuleStore().moduleConfig.DailyTasks.MainSiteTasks.login;
		set status(s) {
			useModuleStore().moduleStatus.DailyTasks.MainSiteTasks.login = s;
		}
		login() {
			this.logger.log("每日登录任务已完成");
			this.config._lastCompleteTime = tsm();
			this.status = "done";
		}
		run() {
			this.logger.log("每日登录模块开始运行");
			if (!isTimestampToday(this.config._lastCompleteTime)) {
				const biliStore = useBiliStore();
				if (!biliStore.dailyRewardInfo) {
					this.logger.error("主站每日任务完成情况不存在，不执行每日登录任务");
					this.status = "error";
					return;
				}
				this.status = "running";
				if (!biliStore.dailyRewardInfo.login) this.login();
				else {
					this.config._lastCompleteTime = tsm();
					this.status = "done";
				}
			} else if (isNowBefore(0, 5)) this.logger.log("昨天的每日登录任务已经完成过了，等到今天的00:05再执行");
			else {
				this.logger.log("今天已经完成过每日登录任务了");
				this.status = "done";
			}
			const diff = delayToNextMoment();
			this.nextRunTimer = setTimeout(() => this.run(), diff.ms);
			this.logger.log("距离每日登录模块下次运行时间:", diff.str);
		}
	};
	var WatchTask$1 = class extends BaseModule {
		config = useModuleStore().moduleConfig.DailyTasks.MainSiteTasks.watch;
		set status(s) {
			useModuleStore().moduleStatus.DailyTasks.MainSiteTasks.watch = s;
		}
		getAid() {
			return Number(useBiliStore().dynamicVideos[0].modules.module_dynamic.major.archive.aid);
		}
		async watch(aid) {
			try {
				const response = await BAPI.main.videoHeartbeat(aid, lodash.default.random(3e10, 4e10));
				this.logger.log(`BAPI.main.videoHeartbeat(${aid}) response`, response);
				if (response.code === 0) {
					this.logger.log("每日观看视频任务已完成");
					this.config._lastCompleteTime = tsm();
					this.status = "done";
				} else {
					this.logger.error("发送观看视频心跳失败", response.message);
					this.status = "error";
				}
			} catch (err) {
				this.logger.error("执行每日观看视频任务出错", err);
				this.status = "error";
			}
		}
		runCheck() {
			const biliStore = useBiliStore();
			if (!biliStore.dailyRewardInfo) {
				this.logger.error("主站每日任务完成情况不存在，不执行每日观看视频任务");
				this.status = "error";
				return false;
			}
			if (!biliStore.dynamicVideos || biliStore.dynamicVideos.length === 0) {
				this.logger.error("动态视频数据不存在，不执行每日观看视频任务");
				this.status = "error";
				return false;
			}
			return true;
		}
		async run() {
			this.logger.log("每日观看视频模块开始运行");
			if (!isTimestampToday(this.config._lastCompleteTime)) {
				if (!this.runCheck()) return;
				const biliStore = useBiliStore();
				this.status = "running";
				if (!biliStore.dailyRewardInfo.watch) {
					const aid = this.getAid();
					await this.watch(aid);
				} else {
					this.config._lastCompleteTime = tsm();
					this.status = "done";
					this.logger.log("每日观看视频任务已完成");
				}
			} else if (isNowBefore(0, 5)) this.logger.log("昨天的每日观看视频任务已经完成过了，等到今天的00:05再执行");
			else {
				this.logger.log("今天已经完成过每日观看视频任务了");
				this.status = "done";
			}
			const diff = delayToNextMoment();
			this.nextRunTimer = setTimeout(() => this.run(), diff.ms);
			this.logger.log("距离每日观看视频模块下次运行时间:", diff.str);
		}
	};
	var ShareTask = class extends BaseModule {
		config = useModuleStore().moduleConfig.DailyTasks.MainSiteTasks.share;
		set status(s) {
			useModuleStore().moduleStatus.DailyTasks.MainSiteTasks.share = s;
		}
		getAid() {
			return useBiliStore().dynamicVideos[0].modules.module_dynamic.major.archive.aid;
		}
		async share(aid) {
			try {
				const response = await BAPI.main.share(aid);
				this.logger.log(`BAPI.main.share(${aid}) response`, response);
				if (response.code === 0 || response.code === 71e3) {
					this.logger.log("每日分享视频任务已完成");
					this.config._lastCompleteTime = tsm();
					this.status = "done";
				} else {
					this.logger.error("分享视频失败", response.message);
					this.status = "error";
				}
			} catch (err) {
				this.logger.error("执行每日分享视频任务出错", err);
				this.status = "error";
			}
		}
		runCheck() {
			const biliStore = useBiliStore();
			if (!biliStore.dailyRewardInfo) {
				this.logger.error("主站每日任务完成情况不存在，不执行每日分享视频任务");
				this.status = "error";
				return false;
			}
			if (!biliStore.dynamicVideos || biliStore.dynamicVideos.length === 0) {
				this.logger.error("动态视频数据不存在，不执行每日分享视频任务");
				this.status = "error";
				return false;
			}
			return true;
		}
		async run() {
			this.logger.log("每日分享视频模块开始运行");
			if (!isTimestampToday(this.config._lastCompleteTime)) {
				if (!this.runCheck()) return;
				const biliStore = useBiliStore();
				this.status = "running";
				if (!biliStore.dailyRewardInfo.share) {
					const aid = this.getAid();
					await this.share(aid);
				} else {
					this.config._lastCompleteTime = tsm();
					this.status = "done";
					this.logger.log("每日分享视频任务已完成");
				}
			} else if (isNowBefore(0, 5)) this.logger.log("昨天的每日分享任务已经完成过了，等到今天的00:05再执行");
			else {
				this.logger.log("今天已经完成过每日分享任务了");
				this.status = "done";
			}
			const diff = delayToNextMoment();
			this.nextRunTimer = setTimeout(() => this.run(), diff.ms);
			this.logger.log("距离每日分享视频模块下次运行时间:", diff.str);
		}
	};
	var CoinTask = class extends BaseModule {
		config = useModuleStore().moduleConfig.DailyTasks.MainSiteTasks.coin;
		set status(s) {
			useModuleStore().moduleStatus.DailyTasks.MainSiteTasks.coin = s;
		}
		MAX_COIN = 1;
		getDynamicVideoIds() {
			return useBiliStore().dynamicVideos.map((item) => {
				const archive = item.modules.module_dynamic.major.archive;
				return {
					aid: archive.aid,
					bvid: archive.bvid
				};
			});
		}
		async getVideoCoinInfo(aid, bvid) {
			try {
				const response = await BAPI.main.videoRelation(aid, bvid);
				this.logger.log(`BAPI.main.videoRelation(${aid}, ${bvid}) response`, response);
				if (response.code === 0) return response.data.coin;
				else {
					this.logger.error(`获取视频投币信息失败 aid = ${aid} bvid = ${bvid}`, response.message);
					return 0;
				}
			} catch (error) {
				this.logger.error(`获取视频投币信息出错 aid = ${aid} bvid = ${bvid}`, error);
				return 0;
			}
		}
		async coinDynamicVideos(left_coin_num) {
			const ids = this.getDynamicVideoIds();
			for (const { aid, bvid } of ids) {
				const coined_num = await this.getVideoCoinInfo(aid, bvid);
				const allowed_coin_num = this.MAX_COIN - coined_num;
				if (allowed_coin_num > 0) {
					const coin_num = Math.min(allowed_coin_num, left_coin_num);
					const result = await this.coin(aid, coin_num);
					if (result === 0) {
						left_coin_num -= coin_num;
						if (left_coin_num === 0) {
							this.logger.log("每日投币任务已完成");
							this.config._lastCompleteTime = tsm();
							this.status = "done";
							return;
						}
					} else if (result === 1) {
						this.status = "error";
						return;
					} else {
						this.logger.error("投币接口报错或发生网络错误，每日投币任务终止");
						this.status = "error";
						return;
					}
				}
			}
			if (left_coin_num > 0) {
				this.logger.warn("每日投币任务结束，动态视频数量不足，视为完成");
				this.status = "done";
			}
		}
		async coin(aid, num) {
			try {
				const response = await BAPI.main.coinAdd(aid, num);
				this.logger.log(`BAPI.main.coinAdd(${aid}) response`, response);
				if (response.code === 0) {
					this.logger.log(`投币成功 视频aid = ${aid} 投币数量num = ${num}`);
					return 0;
				} else if (response.code === -104) {
					this.logger.warn("硬币余额不足，每日投币任务终止");
					return 1;
				} else {
					this.logger.error(`投币失败 视频aid = ${aid} 投币数量num = ${num}`, response.message);
					return 2;
				}
			} catch (err) {
				this.logger.error(`投币出错 视频aid = ${aid} 投币数量num = ${num}`, err);
				return 3;
			}
		}
		runCheck() {
			const biliStore = useBiliStore();
			if (!biliStore.dailyRewardInfo) {
				this.logger.error("主站每日任务完成情况不存在，不执行每日投币任务");
				this.status = "error";
				return false;
			}
			if (!biliStore.dynamicVideos || biliStore.dynamicVideos.length === 0) {
				this.logger.error("动态视频数据不存在，不执行每日投币任务");
				this.status = "error";
				return false;
			}
			return true;
		}
		async run() {
			this.logger.log("每日投币模块开始运行");
			if (!isTimestampToday(this.config._lastCompleteTime)) {
				if (!this.runCheck()) return;
				const biliStore = useBiliStore();
				this.status = "running";
				const total_coined_num = biliStore.dailyRewardInfo.coins / 10;
				if (total_coined_num < this.config.num) {
					const left_coin_num = this.config.num - total_coined_num;
					if (left_coin_num > biliStore.userInfo.money) {
						this.logger.log("硬币余额不足，不执行每日投币任务");
						this.status = "done";
					} else await this.coinDynamicVideos(left_coin_num);
				} else {
					this.config._lastCompleteTime = tsm();
					this.status = "done";
					this.logger.log("每日投币任务已完成");
				}
			} else if (isNowBefore(0, 5)) this.logger.log("昨天的每日投币任务已经完成过了，等到今天的00:05再执行");
			else {
				this.logger.log("今天已经完成过每日投币任务了");
				this.status = "done";
			}
			const diff = delayToNextMoment();
			this.nextRunTimer = setTimeout(() => this.run(), diff.ms);
			this.logger.log("距离每日投币模块下次运行时间:", diff.str);
		}
	};
	var MedalModule = class MedalModule extends BaseModule {
		static DANMU_RETRY_LIMIT = 3;
		static TASK_ACTION_TEXT_MAP = {
			like: "点赞",
			sendDanmu: "发弹幕",
			watchLive: "观看直播",
			feedLight: "投喂粉丝灯牌",
			sendGift: "投喂礼物"
		};
		static WAIT_POLL_INTERVAL = 12e4;
		static get ROOM_STATUS_PROBE_DYNAMIC_DELAY() {
			return lodash.default.random(600, 800);
		}
		static get TASK_INFO_REQUEST_DYNAMIC_DELAY() {
			return lodash.default.random(300, 500);
		}
		static WAIT_MEDAL_UPDATE_DELAY = 3e3;
		static get SEND_DANMU_DYNAMIC_INTERVAL() {
			return lodash.default.random(6e3, 8e3);
		}
		static get LIKE_DYNAMIC_INTERVAL() {
			return lodash.default.random(15e3, 2e4);
		}
		SHARED_MEDAL_FILTERS = {
			meetWhiteOrBlackList: (m) => this.config.isWhiteList ? this.config.roomidList.includes(m.room_info.room_id) : !this.config.roomidList.includes(m.room_info.room_id),
			levelLt120: (medal) => medal.medal.level < 120,
			isLighted: (medal) => medal.medal.is_lighted === 1,
			isLiving: (medal) => medal.room_info.living_status === 1
		};
		async fetchMedalPageForLiveStatus(page, roomid) {
			try {
				const response = await BAPI.live.fansMedalPanel(page);
				this.logger.log(`BAPI.live.fansMedalPanel(${page}) response`, response);
				let status = null;
				if (response.code === 0) {
					const medals = [...response.data.special_list, ...response.data.list];
					const observedAt = tsm();
					for (const medal of medals) {
						const medalRoomid = medal.room_info.room_id;
						const medalLiveStatus = medal.room_info.living_status;
						MedalModule.liveStatusSnapshots.set(medalRoomid, {
							liveStatus: medalLiveStatus,
							observedAt
						});
						if (medalRoomid === roomid) status = medalLiveStatus;
					}
					const currentPage = response.data.page_info.current_page;
					const totalPage = response.data.page_info.total_page;
					const hasUnlightedMedal = medals.some((m) => !m.medal.is_lighted);
					return {
						status,
						canTryNextPage: currentPage < totalPage && !hasUnlightedMedal
					};
				}
				this.logger.warn(`fansMedalPanel(${page}) 获取直播状态失败`, response.message);
			} catch (error) {
				this.logger.warn(`fansMedalPanel(${page}) 获取直播状态出错`, error);
			}
			return {
				status: null,
				canTryNextPage: false
			};
		}
		ROOM_LIVE_STATUS_FETCHERS = [
			async (roomid) => {
				const roomids = useBiliStore().filteredFansMedalsMap.keys();
				let index = -1;
				for (const r of roomids) {
					index++;
					if (r === roomid) break;
				}
				const page = Math.floor(index / 10) + 1;
				const { status, canTryNextPage } = await this.fetchMedalPageForLiveStatus(page, roomid);
				if (status !== null) return status;
				if (canTryNextPage) {
					await sleep(lodash.default.random(300, 500));
					const { status } = await this.fetchMedalPageForLiveStatus(page + 1, roomid);
					return status;
				}
				return null;
			},
			async (roomid) => {
				try {
					const response = await BAPI.live.getInfoByRoom(roomid);
					this.logger.log(`BAPI.live.getInfoByRoom(${roomid}) response`, response);
					if (response.code === 0) {
						const liveStatus = response.data.room_info.live_status;
						MedalModule.liveStatusSnapshots.set(roomid, {
							liveStatus,
							observedAt: tsm()
						});
						return liveStatus;
					}
					this.logger.warn(`getInfoByRoom(${roomid}) 获取直播状态失败`, response.message);
				} catch (error) {
					this.logger.warn(`getInfoByRoom(${roomid}) 获取直播状态出错`, error);
				}
				return null;
			},
			async (roomid) => {
				try {
					const response = await BAPI.live.getRoomPlayInfo(roomid);
					this.logger.log(`BAPI.live.getRoomPlayInfo(${roomid}) response`, response);
					if (response.code === 0) {
						const liveStatus = response.data.live_status;
						MedalModule.liveStatusSnapshots.set(roomid, {
							liveStatus,
							observedAt: tsm()
						});
						return liveStatus;
					}
					this.logger.warn(`getRoomPlayInfo(${roomid}) 获取直播状态失败`, response.message);
				} catch (error) {
					this.logger.warn(`getRoomPlayInfo(${roomid}) 获取直播状态出错`, error);
				}
				return null;
			}
		];
		static requestQueues = {
			taskInfo: Promise.resolve(),
			roomStatus: Promise.resolve()
		};
		static LIVE_STATUS_SNAPSHOT_FRESHNESS_THRESHOLD = 3e4;
		static liveStatusSnapshots = new Map();
		static initSnapshotsWithFansMedalsData() {
			const biliStore = useBiliStore();
			const observedAt = biliStore.fansMedalsMeta.lastFetchStartedAt;
			for (const medal of biliStore.filteredFansMedals) {
				const snapshot = MedalModule.liveStatusSnapshots.get(medal.room_info.room_id);
				if (!snapshot || snapshot.observedAt < observedAt) MedalModule.liveStatusSnapshots.set(medal.room_info.room_id, {
					liveStatus: medal.room_info.living_status,
					observedAt
				});
			}
		}
		static enqueueRequest(queueKey, getDelay, requester) {
			const task = MedalModule.requestQueues[queueKey].catch(() => {}).then(() => requester());
			MedalModule.requestQueues[queueKey] = task.catch(() => {}).then(() => getDelay());
			return task;
		}
		static enqueueTaskInfoRequest(requester) {
			return MedalModule.enqueueRequest("taskInfo", () => sleep(MedalModule.TASK_INFO_REQUEST_DYNAMIC_DELAY), requester);
		}
		static enqueueRoomStatusProbe(requester) {
			return MedalModule.enqueueRequest("roomStatus", () => sleep(MedalModule.ROOM_STATUS_PROBE_DYNAMIC_DELAY), requester);
		}
		medalTasksConfig = useModuleStore().moduleConfig.DailyTasks.LiveTasks.medalTasks;
		sortMedals(medals) {
			const orderMap = arrayToMap(this.config.roomidList);
			medals.sort((a, b) => orderMap.get(a.room_info.room_id) - orderMap.get(b.room_info.room_id));
		}
		static shouldStopForCrossDay() {
			return isNowAfter(23, 55) || isNowBefore(0, 5);
		}
		static waitForFansMedals() {
			return new Promise((resolve) => {
				const biliStore = useBiliStore();
				if (biliStore.fansMedalsMeta.status === "loaded") resolve(true);
				else if (biliStore.fansMedalsMeta.status === "error") resolve(false);
				else {
					const unwatch = (0, vue.watch)(() => biliStore.fansMedalsMeta.status, (newValue) => {
						if (newValue === "loaded") {
							unwatch();
							resolve(true);
						} else if (newValue === "error") {
							unwatch();
							resolve(false);
						}
					});
				}
			});
		}
		async like(medal, click_time) {
			const room_id = medal.room_info.room_id;
			const target_id = medal.medal.target_id;
			const nick_name = medal.anchor_info.nick_name;
			const logMessage = `粉丝勋章【${medal.medal.medal_name}】 给主播【${nick_name}】（UID：${target_id}）的直播间（${room_id}）点赞 ${click_time} 次`;
			try {
				const response = await BAPI.live.likeReport(room_id, target_id, click_time);
				this.logger.log(`BAPI.live.likeReport(${room_id}, ${target_id}, ${click_time})`, response);
				if (response.code === 0) {
					this.logger.log(`点赞 ${logMessage} 成功`);
					return true;
				} else this.logger.error(`点赞 ${logMessage} 失败`, response.message);
			} catch (error) {
				this.logger.error(`点赞 ${logMessage} 出错`, error);
			}
			return false;
		}
		async sendDanmu(medal, danmu) {
			const room_id = medal.room_info.room_id;
			const target_id = medal.medal.target_id;
			const nick_name = medal.anchor_info.nick_name;
			const logMessage = `粉丝勋章【${medal.medal.medal_name}】 在主播【${nick_name}】（UID：${target_id}）的直播间（${room_id}）发送弹幕 ${danmu}`;
			try {
				const response = await BAPI.live.sendMsg(danmu, room_id);
				this.logger.log(`BAPI.live.sendMsg(${danmu}, ${room_id})`, response);
				if (response.code === 0) {
					if (response.msg === "") {
						this.logger.log(`发弹幕 ${logMessage} 成功`);
						return true;
					} else if (response.msg === "k") this.logger.warn(`发弹幕 ${logMessage} 异常，弹幕可能包含屏蔽词`);
					else if (response.msg === "f") this.logger.warn(`发弹幕 ${logMessage} 异常，弹幕被过滤`);
					else this.logger.warn(`发弹幕 ${logMessage} 异常，未知错误：${response.msg}`);
				} else this.logger.error(`发弹幕 ${logMessage} 失败`, response.message);
			} catch (error) {
				this.logger.error(`发弹幕 ${logMessage} 出错`, error);
			}
			return false;
		}
		static parseDailyLimit(sub_title) {
			if (!sub_title) return null;
			const match = sub_title.match(/(\d+)\s*\/\s*(\d+)/);
			if (!match) return null;
			return {
				current: Number(match[1]),
				limit: Number(match[2])
			};
		}
		static findTaskInfo(task_info, jump_type) {
			return task_info?.find((t) => t.jump_type === jump_type);
		}
		static parseTitleCount(title) {
			if (!title) return null;
			const match = title.match(/\d+/);
			if (!match) return null;
			return Number(match[0]);
		}
		async refreshFansMedals() {
			const moduleStore = useModuleStore();
			try {
				await moduleStore.rerunModule("Default_FansMedals", true);
				const status = useBiliStore().fansMedalsMeta.status;
				return status === "loading" ? await MedalModule.waitForFansMedals() : status === "loaded";
			} catch (error) {
				this.logger.error("刷新粉丝勋章列表失败", error);
				return false;
			}
		}
		async fetchRoomLiveStatus(roomid, preferMedalAPI = false) {
			const fetchers = preferMedalAPI ? [this.ROOM_LIVE_STATUS_FETCHERS[0], ...lodash.default.shuffle(this.ROOM_LIVE_STATUS_FETCHERS.slice(1))] : lodash.default.shuffle(this.ROOM_LIVE_STATUS_FETCHERS);
			for (let i = 0; i < fetchers.length; i++) {
				const liveStatus = await fetchers[i](roomid);
				if (liveStatus !== null) return liveStatus;
				if (i < fetchers.length - 1) await sleep(MedalModule.ROOM_STATUS_PROBE_DYNAMIC_DELAY);
			}
			return null;
		}
		async resolveLiveStatus(roomid, preferMedalAPI = false) {
			const snapshot = MedalModule.liveStatusSnapshots.get(roomid);
			if (snapshot && tsm() - snapshot.observedAt < MedalModule.LIVE_STATUS_SNAPSHOT_FRESHNESS_THRESHOLD) return snapshot.liveStatus;
			return await MedalModule.enqueueRoomStatusProbe(() => this.fetchRoomLiveStatus(roomid, preferMedalAPI));
		}
		async preExecuteVerify(roomid, targetPredicate, preferMedalAPI = false) {
			const liveStatus = await this.resolveLiveStatus(roomid, preferMedalAPI);
			if (liveStatus === null) return "error";
			return targetPredicate(liveStatus) ? "pass" : "fail";
		}
		async runWaitingRound(roomids, targetPredicate, runOne) {
			const biliStore = useBiliStore();
			this.logger.log(`开始探测等待中的直播间，待探测直播间数量：${roomids.length}`, { roomids });
			const medalMap = biliStore.filteredFansMedalsMap;
			const requeueRoomids = [];
			let markUncompleted = false;
			for (let i = 0; i < roomids.length; i++) {
				if (MedalModule.shouldStopForCrossDay()) {
					this.logger.log("即将或刚刚发生跨天，不再等待剩余直播间，提早结束本轮任务");
					return {
						stop: true,
						markUncompleted: true
					};
				}
				const roomid = roomids[i];
				const medal = medalMap.get(roomid);
				if (!medal) {
					this.logger.error(`直播间 ${roomid} 未在粉丝勋章列表中找到，停止等待该房间`);
					continue;
				}
				const target_id = medal.medal.target_id;
				const nick_name = medal.anchor_info.nick_name;
				const medal_name = medal.medal.medal_name;
				const verdict = await this.preExecuteVerify(roomid, targetPredicate, true);
				if (verdict !== "pass") {
					if (verdict === "error") {
						this.logger.error(`粉丝勋章【${medal_name}】 无法获取主播【${nick_name}】（UID：${target_id}，直播间：${roomid}）的直播状态，回到等待队列；可能遭遇风控，休眠 5 分钟再继续`);
						await sleep(3e5);
					}
					requeueRoomids.push(roomid);
					continue;
				}
				this.logger.log(`粉丝勋章【${medal_name}】 主播【${nick_name}】（UID：${target_id}）的直播间 ${roomid} 已达到目标状态，立即执行`);
				const action = await runOne(medal);
				if (action === "stop" || action === "stopAndMarkUncompleted") return {
					stop: true,
					markUncompleted: action === "stopAndMarkUncompleted"
				};
				else if (action === "markUncompleted") markUncompleted = true;
			}
			return {
				markUncompleted,
				requeueRoomids
			};
		}
		fetchMedalData(target_id) {
			return MedalModule.enqueueTaskInfoRequest(async () => {
				try {
					const response = await BAPI.live.getActivatedMedalInfo(target_id);
					this.logger.log(`BAPI.live.getActivatedMedalInfo(${target_id}) response`, response);
					if (response.code === 0) return response.data;
					else {
						this.logger.error(`获取粉丝勋章信息失败（主播uid：${target_id}）`, response.message);
						return null;
					}
				} catch (error) {
					this.logger.error(`获取粉丝勋章信息出错（主播uid：${target_id}）`, error);
					return null;
				}
			});
		}
		logFreeIntimacyFromData(medal, data) {
			if (data.free_intimacy > 0) {
				const reachLimitText = data.reach_free_intimacy_limit ? "（已达到储蓄亲密度上限）" : "";
				this.logger.warn(`粉丝勋章【${medal.medal.medal_name}】储蓄了 ${data.free_intimacy} 亲密度${reachLimitText}，投喂一个粉丝灯牌即可领取这些亲密度`);
			}
		}
		async confirmTaskCompletedAfterUpdate(medal, jump_type, requiredRounds) {
			await sleep(MedalModule.WAIT_MEDAL_UPDATE_DELAY);
			const actionText = MedalModule.TASK_ACTION_TEXT_MAP[jump_type];
			const data = await this.fetchMedalData(medal.medal.target_id);
			if (!data) {
				this.logger.error(`粉丝勋章【${medal.medal.medal_name}】${actionText}后，无法获取最新粉丝团升级任务信息确认任务是否完成，默认已完成`);
				return true;
			}
			this.logFreeIntimacyFromData(medal, data);
			const item = MedalModule.findTaskInfo(data.task_info, jump_type);
			if (!item) {
				this.logger.error(`粉丝勋章【${medal.medal.medal_name}】${actionText}后，最新粉丝团升级任务信息中缺少对应任务，默认已完成`);
				return true;
			}
			if (item.is_done) return true;
			if (requiredRounds !== void 0) {
				const parsed = MedalModule.parseDailyLimit(item.sub_title);
				if (parsed && parsed.current >= requiredRounds) {
					this.logger.log(`粉丝勋章【${medal.medal.medal_name}】已达到目标轮次 ${requiredRounds}（实际进度：${item.sub_title}），视为完成`);
					return true;
				}
			}
			this.logger.warn(`粉丝勋章【${medal.medal.medal_name}】已执行 ${actionText} 任务，但B站仍认为该任务未完成（实际进度：${item.sub_title}），下次运行会继续尝试`);
			return false;
		}
		async waitForLightTask() {
			const lightConfig = this.medalTasksConfig.light;
			if (!lightConfig.enabled) return;
			if (isTimestampToday(lightConfig._lastCompleteTime)) return;
			const moduleStore = useModuleStore();
			const lightStatus = moduleStore.moduleStatus.DailyTasks.LiveTasks.medalTasks.light;
			if (lightStatus === "done" || lightStatus === "error") return;
			this.logger.log("等待点亮熄灭勋章任务完成后再执行");
			return new Promise((resolve) => {
				const unwatch = (0, vue.watch)(() => moduleStore.moduleStatus.DailyTasks.LiveTasks.medalTasks.light, (newStatus) => {
					if (newStatus === "done" || newStatus === "error") {
						unwatch();
						resolve();
					}
				});
			});
		}
	};
	var STORAGE_KEY = "blth_ext";
	var VALID_EMOTICON_MODES = [
		"prefer",
		"only",
		"text"
	];
	function createDefaultExtConfig() {
		return {
			emoticonMode: {
				light: "prefer",
				danmu: "prefer"
			},
			medalManager: { customOrder: [] }
		};
	}
	function sanitizeRoomIdList(raw) {
		if (!Array.isArray(raw)) return [];
		return Array.from(new Set(raw.filter((id) => typeof id === "number" && Number.isFinite(id))));
	}
	function loadExtConfig() {
		const raw = _GM_getValue(STORAGE_KEY, {});
		const defaults = createDefaultExtConfig();
		const rawLight = raw?.emoticonMode?.light;
		const rawDanmu = raw?.emoticonMode?.danmu;
		const rawOrder = raw?.medalManager?.customOrder ?? raw?.medalManager?.pinnedRoomIds;
		return {
			emoticonMode: {
				light: rawLight && VALID_EMOTICON_MODES.includes(rawLight) ? rawLight : defaults.emoticonMode.light,
				danmu: rawDanmu && VALID_EMOTICON_MODES.includes(rawDanmu) ? rawDanmu : defaults.emoticonMode.danmu
			},
			medalManager: { customOrder: sanitizeRoomIdList(rawOrder) }
		};
	}
	var useExtStore = (0, pinia.defineStore)("blth_ext", () => {
		const extConfig = (0, vue.ref)(loadExtConfig());
		(0, vue.watch)(extConfig, lodash.default.debounce((newConfig) => _GM_setValue(STORAGE_KEY, newConfig), 250, {
			leading: true,
			trailing: true
		}), { deep: true });
		return { extConfig };
	});
	var liveRequest = new Request$1("https://api.live.bilibili.com", "https://live.bilibili.com");
	var EmoticonAPI = {
		getEmoticons(room_id, platform = "pc") {
			return liveRequest.get("/xlive/web-ucenter/v2/emoticon/GetEmoticons", {
				platform,
				room_id
			});
		},
		sendEmoticonMsg(msg, roomid, color = 16772431, web_location = "444.8") {
			const bili_jct = useBiliStore().cookies.bili_jct;
			return liveRequest.post("/msg/send", packFormData({
				bubble: 0,
				msg,
				color,
				mode: 1,
				dm_type: 1,
				emoticonOptions: "{\"dm_type\":1}",
				data_extend: "{\"trackid\":\"-99998\"}",
				fontsize: 25,
				rnd: ts(),
				roomid,
				csrf: bili_jct,
				csrf_token: bili_jct
			}), { params: wbiSign({ web_location }) });
		}
	};
	var EXCLUSIVE_PKG_NAMES = new Set(["房间专属表情", "UP主大表情"]);
	var COMMON_PKG_NAMES = new Set(["emoji", "通用表情"]);
	var EmoticonHelper = class {
		cache = new Map();
		logger = new Logger("Ext_EmoticonHelper");
		async fetchRoomEmoticons(roomId) {
			const cached = this.cache.get(roomId);
			if (cached) return cached;
			const exclusivePool = [];
			const commonPool = [];
			try {
				const response = await EmoticonAPI.getEmoticons(roomId);
				if (response.code === 0 && Array.isArray(response.data?.data)) for (const pkg of response.data.data) {
					if (pkg.pkg_perm !== 1 || !Array.isArray(pkg.emoticons)) continue;
					const validItems = pkg.emoticons.filter((emo) => emo.perm === 1 && Boolean(emo.emoticon_unique)).map((emo) => ({
						unique: emo.emoticon_unique,
						emoji: emo.emoji
					}));
					if (validItems.length === 0) continue;
					if (EXCLUSIVE_PKG_NAMES.has(pkg.pkg_name)) exclusivePool.push(...validItems);
					else if (COMMON_PKG_NAMES.has(pkg.pkg_name)) commonPool.push(...validItems);
				}
				else this.logger.warn(`获取房间 ${roomId} 表情包列表失败:`, response.message);
			} catch (error) {
				this.logger.error(`获取房间 ${roomId} 表情包列表出错:`, error);
			}
			const finalPool = exclusivePool.length > 0 ? exclusivePool : commonPool;
			this.cache.set(roomId, finalPool);
			return finalPool;
		}
		async trySendEmoticon(medal) {
			const roomId = medal.room_info.room_id;
			const targetId = medal.medal.target_id;
			const nickName = medal.anchor_info.nick_name;
			const medalName = medal.medal.medal_name;
			const pool = await this.fetchRoomEmoticons(roomId);
			if (pool.length === 0) {
				this.logger.warn(`粉丝勋章【${medalName}】 在主播【${nickName}】（UID：${targetId}）的直播间（${roomId}）没有可用表情包`);
				return false;
			}
			const chosen = pool[lodash.default.random(0, pool.length - 1)];
			try {
				const response = await EmoticonAPI.sendEmoticonMsg(chosen.unique, roomId);
				this.logger.log(`EmoticonAPI.sendEmoticonMsg(${chosen.unique}, ${roomId})`, response);
				if (response.code === 0 && response.msg === "") {
					this.logger.log(`粉丝勋章【${medalName}】 在主播【${nickName}】（UID：${targetId}）的直播间（${roomId}）发送表情包 ${chosen.emoji}(${chosen.unique}) 成功`);
					return true;
				}
				this.logger.warn(`粉丝勋章【${medalName}】 在主播【${nickName}】（UID：${targetId}）的直播间（${roomId}）发送表情包 ${chosen.emoji} 失败: [${response.code}] ${response.msg || response.message}`);
			} catch (error) {
				this.logger.error(`粉丝勋章【${medalName}】 在主播【${nickName}】（UID：${targetId}）的直播间（${roomId}）发送表情包出错:`, error);
			}
			return false;
		}
		async sendForTask(taskKey, medal, fallbackText, sendTextFn) {
			const mode = useExtStore().extConfig.emoticonMode[taskKey];
			if (mode === "text") return await sendTextFn(fallbackText);
			if (await this.trySendEmoticon(medal)) return true;
			if (mode === "prefer") {
				this.logger.log(`粉丝勋章【${medal.medal.medal_name}】表情包发送未成功，自动回退发送普通文字弹幕`);
				return await sendTextFn(fallbackText);
			}
			return false;
		}
	};
	var emoticonHelper = new EmoticonHelper();
	var LightTask = class extends MedalModule {
		config = this.medalTasksConfig.light;
		set status(s) {
			useModuleStore().moduleStatus.DailyTasks.LiveTasks.medalTasks.light = s;
		}
		getMedals() {
			const fansMedals = useBiliStore().filteredFansMedals;
			const result = {
				notLivingMedals: [],
				livingMedals: []
			};
			fansMedals.forEach((medal) => {
				if (!this.SHARED_MEDAL_FILTERS.meetWhiteOrBlackList(medal) || this.SHARED_MEDAL_FILTERS.isLighted(medal)) return;
				if (this.SHARED_MEDAL_FILTERS.isLiving(medal)) result.livingMedals.push(medal);
				else result.notLivingMedals.push(medal);
			});
			if (this.config.isWhiteList) {
				this.sortMedals(result.livingMedals);
				this.sortMedals(result.notLivingMedals);
			}
			return result;
		}
		shouldRefreshFansMedals() {
			const { like, danmu, watch } = this.medalTasksConfig;
			return [
				like,
				danmu,
				watch
			].some((task) => task.enabled && !isTimestampToday(task._lastCompleteTime));
		}
		verifyLightedMedals(medals) {
			const latestMedalMap = useBiliStore().filteredFansMedalsMap;
			let allVerified = true;
			medals.forEach((medal) => {
				const latestMedal = latestMedalMap.get(medal.room_info.room_id);
				if (!latestMedal) {
					this.logger.warn(`粉丝勋章【${medal.medal.medal_name}】点亮后，未在刷新后的粉丝勋章列表中找到该勋章，忽略该勋章`, medal);
					return;
				}
				if (latestMedal.medal.is_lighted !== 1) {
					this.logger.warn(`粉丝勋章【${medal.medal.medal_name}】已执行点亮任务，但刷新粉丝勋章后仍未点亮，下次运行会继续尝试点亮`);
					allVerified = false;
				}
			});
			return allVerified;
		}
		async likeTask(medals) {
			const attemptedMedals = [];
			const skippedByStatusMedals = [];
			for (let i = 0; i < medals.length; i++) {
				const medal = medals[i];
				const room_id = medal.room_info.room_id;
				const target_id = medal.medal.target_id;
				const nick_name = medal.anchor_info.nick_name;
				const medal_name = medal.medal.medal_name;
				const medalData = await this.fetchMedalData(target_id);
				if (!medalData) {
					this.logger.error(`粉丝勋章【${medal_name}】 无法获取主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）的粉丝团点亮任务信息，跳过点赞任务`);
					continue;
				}
				const likeItem = MedalModule.findTaskInfo(medalData.task_info, "like");
				if (!likeItem) {
					this.logger.error(`粉丝勋章【${medal_name}】 无法在主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）的粉丝团点亮任务信息中找到点赞任务，跳过点赞任务`);
					continue;
				}
				const verdict = await this.preExecuteVerify(room_id, (liveStatus) => liveStatus === 1);
				if (verdict === "error") {
					skippedByStatusMedals.push(medal);
					this.logger.error(`粉丝勋章【${medal_name}】 执行前校验：无法确认主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）当前是否在直播，转交下一轮发弹幕点亮；可能遭遇风控，休眠 5 分钟再继续`);
					await sleep(3e5);
					continue;
				} else if (verdict === "fail") {
					skippedByStatusMedals.push(medal);
					this.logger.log(`粉丝勋章【${medal_name}】 执行前校验：主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）当前不在直播，转交下一轮发弹幕点亮`);
					continue;
				}
				const times = MedalModule.parseTitleCount(likeItem.title) ?? 30;
				await this.like(medal, times);
				attemptedMedals.push(medal);
				if (i < medals.length - 1) await sleep(MedalModule.LIKE_DYNAMIC_INTERVAL);
			}
			return {
				attemptedMedals,
				skippedByStatusMedals
			};
		}
		async sendDanmuTask(medals, danmuIndexRef) {
			const attemptedMedals = [];
			const skippedByStatusMedals = [];
			for (let i = 0; i < medals.length; i++) {
				const medal = medals[i];
				const room_id = medal.room_info.room_id;
				const target_id = medal.medal.target_id;
				const nick_name = medal.anchor_info.nick_name;
				const medal_name = medal.medal.medal_name;
				const medalData = await this.fetchMedalData(target_id);
				if (!medalData) {
					this.logger.error(`粉丝勋章【${medal_name}】 无法获取主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）的粉丝团点亮任务信息，跳过发弹幕任务`);
					continue;
				}
				const danmuItem = MedalModule.findTaskInfo(medalData.task_info, "sendDanmu");
				if (!danmuItem) {
					this.logger.error(`粉丝勋章【${medal_name}】 无法在主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）的粉丝团点亮任务信息中找到发弹幕任务，跳过发弹幕任务`);
					continue;
				}
				const verdict = await this.preExecuteVerify(room_id, (liveStatus) => liveStatus !== 1);
				if (verdict === "error") {
					skippedByStatusMedals.push(medal);
					this.logger.error(`粉丝勋章【${medal_name}】 执行前校验：无法确认主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）当前是否在直播，转交下一轮点赞点亮；可能遭遇风控，休眠 5 分钟再继续`);
					await sleep(3e5);
					continue;
				} else if (verdict === "fail") {
					skippedByStatusMedals.push(medal);
					this.logger.log(`粉丝勋章【${medal_name}】 执行前校验：主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）当前正在直播，转交下一轮点赞点亮`);
					continue;
				}
				let remaining = MedalModule.parseTitleCount(danmuItem.title) ?? 10;
				let failedCount = 0;
				for (let j = 0; j < remaining; j++) {
					const danmuText = this.config.danmuList[danmuIndexRef.value++ % this.config.danmuList.length];
					if (!await emoticonHelper.sendForTask("light", medal, danmuText, (fallbackText) => this.sendDanmu(medal, fallbackText))) {
						if (++failedCount > MedalModule.DANMU_RETRY_LIMIT) {
							this.logger.warn(`当前直播间（${medal.room_info.room_id}）弹幕发送失败次数过多，跳过`);
							if (i < medals.length - 1) await sleep(MedalModule.SEND_DANMU_DYNAMIC_INTERVAL);
							break;
						}
						remaining += 1;
					}
					if (i < medals.length - 1 || j < remaining - 1) await sleep(MedalModule.SEND_DANMU_DYNAMIC_INTERVAL);
				}
				attemptedMedals.push(medal);
			}
			return {
				attemptedMedals,
				skippedByStatusMedals
			};
		}
		async run() {
			this.logger.log("点亮熄灭勋章模块开始运行");
			if (!isTimestampToday(this.config._lastCompleteTime)) {
				if (!await MedalModule.waitForFansMedals()) {
					this.logger.error("粉丝勋章数据不存在，不执行点亮熄灭勋章任务");
					this.status = "error";
					return;
				}
				this.status = "running";
				MedalModule.initSnapshotsWithFansMedalsData();
				let { notLivingMedals, livingMedals } = this.getMedals();
				const isEffectiveRun = notLivingMedals.length > 0 || livingMedals.length > 0;
				let allCompleted = true;
				if (isEffectiveRun) {
					const attemptedMedals = [];
					const danmuIndexRef = { value: 0 };
					while (notLivingMedals.length > 0 || livingMedals.length > 0) {
						const [danmuResult, likeResult] = await Promise.allSettled([this.sendDanmuTask(notLivingMedals, danmuIndexRef), this.likeTask(livingMedals)]);
						if (danmuResult.status === "rejected" || likeResult.status === "rejected") {
							allCompleted = false;
							break;
						}
						attemptedMedals.push(...danmuResult.value.attemptedMedals, ...likeResult.value.attemptedMedals);
						livingMedals = danmuResult.value.skippedByStatusMedals;
						notLivingMedals = likeResult.value.skippedByStatusMedals;
						if (notLivingMedals.length > 0 || livingMedals.length > 0) this.logger.log(`有 ${notLivingMedals.length + livingMedals.length} 个粉丝勋章因执行前校验发现直播状态不符被跳过，立即按最新状态重试`, {
							retryDanmuMedals: notLivingMedals,
							retryLikeMedals: livingMedals
						});
					}
					if (attemptedMedals.length > 0 || this.shouldRefreshFansMedals()) {
						await sleep(MedalModule.WAIT_MEDAL_UPDATE_DELAY);
						const refreshed = await this.refreshFansMedals();
						if (attemptedMedals.length > 0) {
							if (refreshed) allCompleted = this.verifyLightedMedals(attemptedMedals);
							else {
								this.logger.warn("无法确认点亮任务是否完成，本轮按未完成处理");
								allCompleted = false;
							}
						}
					}
				}
				this.status = "done";
				if (allCompleted) {
					this.config._lastCompleteTime = tsm();
					this.logger.log("点亮熄灭勋章任务已完成");
				} else this.logger.warn("点亮熄灭勋章任务结束，未能完成部分粉丝勋章的点亮任务，下次运行会继续尝试");
			} else if (isNowBefore(0, 5)) this.logger.log("昨天的给点亮熄灭勋章任务已经完成过了，等到今天的00:05再执行");
			else {
				this.logger.log("今天已经完成过点亮熄灭勋章任务了");
				this.status = "done";
			}
			const diff = delayToNextMoment();
			this.nextRunTimer = setTimeout(() => this.run(), diff.ms);
			this.logger.log("距离点亮熄灭勋章模块下次运行时间:", diff.str);
		}
	};
	var LikeTask = class LikeTask extends MedalModule {
		config = this.medalTasksConfig.like;
		static DAILY_LIKE_LIMIT = 5e3;
		set status(s) {
			useModuleStore().moduleStatus.DailyTasks.LiveTasks.medalTasks.like = s;
		}
		getMedals() {
			const fansMedals = useBiliStore().filteredFansMedals;
			const result = {
				readyMedals: [],
				waitingMedals: []
			};
			fansMedals.forEach((medal) => {
				if (this.SHARED_MEDAL_FILTERS.meetWhiteOrBlackList(medal) && this.SHARED_MEDAL_FILTERS.levelLt120(medal) && this.SHARED_MEDAL_FILTERS.isLighted(medal)) {
					if (this.SHARED_MEDAL_FILTERS.isLiving(medal)) result.readyMedals.push(medal);
					else if (this.config.waitUntilLiving) result.waitingMedals.push(medal);
				}
			});
			if (this.config.isWhiteList) {
				this.sortMedals(result.readyMedals);
				this.sortMedals(result.waitingMedals);
			}
			return result;
		}
		async executeLikeTask(medal, skipPreVerify = false) {
			if (MedalModule.shouldStopForCrossDay()) {
				this.logger.log("即将或刚刚发生跨天，提早结束本轮点赞任务");
				return "stopAndMarkUncompleted";
			}
			const room_id = medal.room_info.room_id;
			const target_id = medal.medal.target_id;
			const nick_name = medal.anchor_info.nick_name;
			const medal_name = medal.medal.medal_name;
			const medalData = await this.fetchMedalData(target_id);
			if (!medalData) {
				this.logger.error(`粉丝勋章【${medal_name}】 无法获取主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）的粉丝团升级任务信息，跳过点赞任务`);
				return "skipSleep";
			}
			if (medalData.reach_free_intimacy_limit) {
				this.logger.warn(`粉丝勋章【${medal_name}】（主播【${nick_name}】，UID：${target_id}，直播间：${room_id}）已达到储蓄亲密度上限（已储蓄 ${medalData.free_intimacy} 亲密度，投喂一个粉丝灯牌即可领取这些亲密度），无法通过点赞获取更多亲密度，跳过点赞任务`);
				return "skipSleep";
			}
			const item = MedalModule.findTaskInfo(medalData.task_info, "like");
			if (!item) {
				this.logger.error(`粉丝勋章【${medal_name}】 无法在主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）的粉丝团升级任务信息中找到点赞任务，跳过点赞任务`);
				return "skipSleep";
			}
			if (item.is_done) return "skipSleep";
			const parsed = MedalModule.parseDailyLimit(item.sub_title);
			if (!parsed) {
				this.logger.error(`粉丝勋章【${medal_name}】 无法解析主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）的点赞任务的每日上限信息，跳过点赞任务`);
				return "skipSleep";
			}
			if (parsed.current >= parsed.limit) return "skipSleep";
			if (!skipPreVerify) {
				const verdict = await this.preExecuteVerify(room_id, (liveStatus) => liveStatus === 1);
				if (verdict === "error") {
					this.logger.error(`粉丝勋章【${medal_name}】 执行前校验：无法获取主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）的直播状态，${this.config.waitUntilLiving ? "回到等待队列" : "跳过点赞任务"}；可能遭遇风控，休眠 5 分钟再继续`);
					await sleep(3e5);
					return this.config.waitUntilLiving ? "requeue" : "skipSleep";
				} else if (verdict === "fail") {
					this.logger.log(`粉丝勋章【${medal_name}】 执行前校验：主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）当前不在直播，${this.config.waitUntilLiving ? "回到等待队列" : "跳过点赞任务"}`);
					return this.config.waitUntilLiving ? "requeue" : "skipSleep";
				}
			}
			const times = MedalModule.parseTitleCount(item.title) ?? 30;
			const target = this.config.useTargetRounds ? Math.min(parsed.limit, this.config.targetRounds) : parsed.limit;
			const remaining = target - parsed.current;
			let hasSuccessfulLike = false;
			for (let j = 0; j < remaining; j++) {
				if (MedalModule.shouldStopForCrossDay()) {
					this.logger.log("即将或刚刚发生跨天，提早结束本轮点赞任务");
					return "stopAndMarkUncompleted";
				}
				if (await this.like(medal, times)) {
					hasSuccessfulLike = true;
					this.config._todayLikeCount += times;
					this.config._lastSuccessLikeTime = tsm();
				}
				if (j < remaining - 1) await sleep(MedalModule.LIKE_DYNAMIC_INTERVAL);
			}
			if (hasSuccessfulLike) {
				const taskCompleted = await this.confirmTaskCompletedAfterUpdate(medal, "like", this.config.useTargetRounds ? target : void 0);
				if (this.config._todayLikeCount >= LikeTask.DAILY_LIKE_LIMIT) {
					this.logger.log(`今日已点赞 ${this.config._todayLikeCount} 次，达到每日点赞次数上限（${LikeTask.DAILY_LIKE_LIMIT}），跳过剩余点赞任务`);
					return "stop";
				}
				return taskCompleted ? null : "markUncompleted";
			}
			return null;
		}
		async executeLikeTasks(medals) {
			let markUncompleted = false;
			const requeueRoomids = [];
			for (let i = 0; i < medals.length; i++) {
				const action = await this.executeLikeTask(medals[i]);
				if (action === "stop" || action === "stopAndMarkUncompleted") return {
					stop: true,
					markUncompleted: action === "stopAndMarkUncompleted"
				};
				else if (action === "requeue") requeueRoomids.push(medals[i].room_info.room_id);
				else if (action === "markUncompleted") markUncompleted = true;
				if (action !== "skipSleep" && i < medals.length - 1) await sleep(MedalModule.LIKE_DYNAMIC_INTERVAL);
			}
			return {
				markUncompleted,
				requeueRoomids
			};
		}
		async run() {
			this.logger.log("点赞模块开始运行");
			if (!isTimestampToday(this.config._lastCompleteTime)) {
				if (!isTimestampToday(this.config._lastSuccessLikeTime, 0, 0)) this.config._todayLikeCount = 0;
				await this.waitForLightTask();
				if (!await MedalModule.waitForFansMedals()) {
					this.logger.error("粉丝勋章数据不存在，不执行点赞任务");
					this.status = "error";
					return;
				}
				this.status = "running";
				MedalModule.initSnapshotsWithFansMedalsData();
				const { readyMedals, waitingMedals } = this.getMedals();
				let pendingRoomids = waitingMedals.map((medal) => medal.room_info.room_id);
				let allCompleted = true;
				const { stop, markUncompleted, requeueRoomids } = await this.executeLikeTasks(readyMedals);
				if (markUncompleted) allCompleted = false;
				if (requeueRoomids) pendingRoomids.push(...requeueRoomids);
				if (!stop) while (pendingRoomids.length > 0) {
					const { stop, markUncompleted, requeueRoomids } = await this.runWaitingRound(pendingRoomids, (liveStatus) => liveStatus === 1, (medal) => this.executeLikeTask(medal, true));
					if (markUncompleted) allCompleted = false;
					if (stop) break;
					pendingRoomids = requeueRoomids;
					if (pendingRoomids.length > 0) {
						const medalMap = useBiliStore().filteredFansMedalsMap;
						const pendingRoomsInfo = {};
						for (const roomid of pendingRoomids) pendingRoomsInfo[roomid] = medalMap.get(roomid)?.anchor_info.nick_name;
						this.logger.log(`仍有 ${pendingRoomids.length} 个直播间未开播，${MedalModule.WAIT_POLL_INTERVAL / 1e3} 秒后继续检查`, { pendingRoomsInfo });
						await sleep(MedalModule.WAIT_POLL_INTERVAL);
					}
				}
				this.status = "done";
				if (allCompleted) {
					this.config._lastCompleteTime = tsm();
					this.logger.log("点赞任务已完成");
				} else this.logger.warn("点赞任务结束，未能完成部分粉丝勋章的点赞任务，下次运行会继续尝试");
			} else if (isNowBefore(0, 5)) this.logger.log("昨天的点赞任务已经完成过了，等到今天的00:05再执行");
			else {
				this.logger.log("今天已经完成过点赞任务了");
				this.status = "done";
			}
			const diff = delayToNextMoment();
			this.nextRunTimer = setTimeout(() => this.run(), diff.ms);
			this.logger.log("距离点赞模块下次运行时间:", diff.str);
		}
	};
	var DanmuTask = class extends MedalModule {
		config = this.medalTasksConfig.danmu;
		set status(s) {
			useModuleStore().moduleStatus.DailyTasks.LiveTasks.medalTasks.danmu = s;
		}
		getMedals() {
			const fansMedals = useBiliStore().filteredFansMedals;
			const result = {
				readyMedals: [],
				waitingMedals: []
			};
			fansMedals.forEach((medal) => {
				if (this.SHARED_MEDAL_FILTERS.meetWhiteOrBlackList(medal) && this.SHARED_MEDAL_FILTERS.levelLt120(medal) && this.SHARED_MEDAL_FILTERS.isLighted(medal)) {
					if (this.config.onlyWhenNotLiving && this.SHARED_MEDAL_FILTERS.isLiving(medal)) {
						if (this.config.waitUntilNotLiving) result.waitingMedals.push(medal);
					} else result.readyMedals.push(medal);
				}
			});
			if (this.config.isWhiteList) {
				this.sortMedals(result.readyMedals);
				this.sortMedals(result.waitingMedals);
			}
			return result;
		}
		async executeDanmuTask(medal, danmuIndexRef, skipPreVerify = false) {
			if (MedalModule.shouldStopForCrossDay()) {
				this.logger.log("即将或刚刚发生跨天，提早结束本轮发弹幕任务");
				return "stopAndMarkUncompleted";
			}
			const room_id = medal.room_info.room_id;
			const target_id = medal.medal.target_id;
			const nick_name = medal.anchor_info.nick_name;
			const medal_name = medal.medal.medal_name;
			const medalData = await this.fetchMedalData(target_id);
			if (!medalData) {
				this.logger.error(`粉丝勋章【${medal_name}】 无法获取主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）的粉丝团升级任务信息，跳过发弹幕任务`);
				return "skipSleep";
			}
			if (medalData.reach_free_intimacy_limit) {
				this.logger.warn(`粉丝勋章【${medal_name}】（主播【${nick_name}】，UID：${target_id}，直播间：${room_id}）已达到储蓄亲密度上限（已储蓄 ${medalData.free_intimacy} 亲密度，投喂一个粉丝灯牌即可领取这些亲密度），无法通过发弹幕获取更多亲密度，跳过发弹幕任务`);
				return "skipSleep";
			}
			const item = MedalModule.findTaskInfo(medalData.task_info, "sendDanmu");
			if (!item) {
				this.logger.error(`粉丝勋章【${medal_name}】 无法在主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）的粉丝团升级任务信息中找到发弹幕任务，跳过发弹幕任务`);
				return "skipSleep";
			}
			if (item.is_done) return "skipSleep";
			const parsed = MedalModule.parseDailyLimit(item.sub_title);
			if (!parsed) {
				this.logger.error(`粉丝勋章【${medal_name}】 无法解析主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）的发弹幕任务的每日上限信息，跳过发弹幕任务`);
				return "skipSleep";
			}
			if (parsed.current >= parsed.limit) return "skipSleep";
			if (!skipPreVerify) {
				if (this.config.onlyWhenNotLiving) {
					const verdict = await this.preExecuteVerify(room_id, (liveStatus) => liveStatus !== 1);
					if (verdict === "error") {
						this.logger.error(`粉丝勋章【${medal_name}】 执行前校验：无法获取主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）的直播状态，${this.config.waitUntilNotLiving ? "回到等待队列" : "跳过发弹幕任务"}；可能遭遇风控，休眠 5 分钟再继续`);
						await sleep(3e5);
						return this.config.waitUntilNotLiving ? "requeue" : "skipSleep";
					} else if (verdict === "fail") {
						this.logger.log(`粉丝勋章【${medal_name}】 执行前校验：主播【${nick_name}】（UID：${target_id}，直播间：${room_id}）当前正在直播，${this.config.waitUntilNotLiving ? "回到等待队列" : "跳过发弹幕任务"}`);
						return this.config.waitUntilNotLiving ? "requeue" : "skipSleep";
					}
				}
			}
			const target = this.config.useTargetRounds ? Math.min(parsed.limit, this.config.targetRounds) : parsed.limit;
			let remaining = target - parsed.current;
			let failedCount = 0;
			let hasSuccessfulDanmu = false;
			for (let j = 0; j < remaining; j++) {
				if (MedalModule.shouldStopForCrossDay()) {
					this.logger.log("即将或刚刚发生跨天，提早结束本轮发弹幕任务");
					return "stopAndMarkUncompleted";
				}
				const danmuText = this.config.danmuList[danmuIndexRef.value++ % this.config.danmuList.length];
				if (await emoticonHelper.sendForTask("danmu", medal, danmuText, (fallbackText) => this.sendDanmu(medal, fallbackText))) hasSuccessfulDanmu = true;
				else {
					if (++failedCount > MedalModule.DANMU_RETRY_LIMIT) {
						this.logger.warn(`当前直播间（${medal.room_info.room_id}）弹幕发送失败次数过多，跳过`);
						break;
					}
					remaining += 1;
				}
				if (j < remaining - 1) await sleep(MedalModule.SEND_DANMU_DYNAMIC_INTERVAL);
			}
			if (hasSuccessfulDanmu) return await this.confirmTaskCompletedAfterUpdate(medal, "sendDanmu", this.config.useTargetRounds ? target : void 0) ? null : "markUncompleted";
			return null;
		}
		async executeDanmuTasks(medals, danmuIndexRef) {
			let markUncompleted = false;
			const requeueRoomids = [];
			for (let i = 0; i < medals.length; i++) {
				const action = await this.executeDanmuTask(medals[i], danmuIndexRef);
				if (action === "stop" || action === "stopAndMarkUncompleted") return {
					stop: true,
					markUncompleted: action === "stopAndMarkUncompleted"
				};
				else if (action === "requeue") requeueRoomids.push(medals[i].room_info.room_id);
				else if (action === "markUncompleted") markUncompleted = true;
				if (action !== "skipSleep" && i < medals.length - 1) await sleep(MedalModule.SEND_DANMU_DYNAMIC_INTERVAL);
			}
			return {
				markUncompleted,
				requeueRoomids
			};
		}
		async run() {
			this.logger.log("发弹幕模块开始运行");
			if (!isTimestampToday(this.config._lastCompleteTime)) {
				await this.waitForLightTask();
				if (!await MedalModule.waitForFansMedals()) {
					this.logger.error("粉丝勋章数据不存在，不执行发弹幕任务");
					this.status = "error";
					return;
				}
				this.status = "running";
				MedalModule.initSnapshotsWithFansMedalsData();
				const { readyMedals, waitingMedals } = this.getMedals();
				let pendingRoomids = waitingMedals.map((medal) => medal.room_info.room_id);
				let allCompleted = true;
				const danmuIndexRef = { value: 0 };
				const { stop, markUncompleted, requeueRoomids } = await this.executeDanmuTasks(readyMedals, danmuIndexRef);
				if (markUncompleted) allCompleted = false;
				if (requeueRoomids) pendingRoomids.push(...requeueRoomids);
				if (!stop) while (pendingRoomids.length > 0) {
					const { stop, markUncompleted, requeueRoomids } = await this.runWaitingRound(pendingRoomids, (liveStatus) => liveStatus !== 1, (medal) => this.executeDanmuTask(medal, danmuIndexRef, true));
					if (markUncompleted) allCompleted = false;
					if (stop) break;
					pendingRoomids = requeueRoomids;
					if (pendingRoomids.length > 0) {
						const medalMap = useBiliStore().filteredFansMedalsMap;
						const pendingRoomsInfo = {};
						for (const roomid of pendingRoomids) pendingRoomsInfo[roomid] = medalMap.get(roomid)?.anchor_info.nick_name;
						this.logger.log(`仍有 ${pendingRoomids.length} 个直播间未下播，${MedalModule.WAIT_POLL_INTERVAL / 1e3} 秒后继续检查`, { pendingRoomsInfo });
						await sleep(MedalModule.WAIT_POLL_INTERVAL);
					}
				}
				this.status = "done";
				if (allCompleted) {
					this.config._lastCompleteTime = tsm();
					this.logger.log("发弹幕任务已完成");
				} else this.logger.warn("发弹幕任务结束，未能完成部分粉丝勋章的弹幕任务，下次运行会继续尝试");
			} else if (isNowBefore(0, 5)) this.logger.log("昨天的发弹幕任务已经完成过了，等到今天的00:05再执行");
			else {
				this.logger.log("今天已经完成过发弹幕任务了");
				this.status = "done";
			}
			const diff = delayToNextMoment();
			this.nextRunTimer = setTimeout(() => this.run(), diff.ms);
			this.logger.log("距离发弹幕模块下次运行时间:", diff.str);
		}
	};
	var RoomHeart = class RoomHeart {
		constructor(roomID, areaID, parentID, ruid, targetSeconds) {
			this.roomID = roomID;
			this.areaID = areaID;
			this.parentID = parentID;
			this.ruid = ruid;
			this.targetSeconds = targetSeconds;
		}
		logger = new Logger("RoomHeart");
		watchedSeconds = 0;
		targetSeconds;
		areaID;
		parentID;
		roomID;
		ruid;
		seq = 0;
		get id() {
			return [
				this.parentID,
				this.areaID,
				this.seq,
				this.roomID
			];
		}
		device;
		ua = navigator.userAgent;
		heartBeatInterval;
		secretKey;
		secretRule;
		timestamp;
		nextHeartbeatAt = 0;
		static HEARTBEAT_WAIT_SLICE_MS = 1e3;
		static HEARTBEAT_DRIFT_WARN_MS = 5e3;
		async start() {
			const buvid = await Cookie.get("LIVE_BUVID") || "null";
			this.device = [buvid, crypto.randomUUID()];
			await this.E();
			return this.watchedSeconds > 0;
		}
		setHeartbeatState(data) {
			({heartbeat_interval: this.heartBeatInterval, secret_key: this.secretKey, secret_rule: this.secretRule, timestamp: this.timestamp} = data);
			this.nextHeartbeatAt = (this.timestamp + this.heartBeatInterval) * 1e3;
		}
		async waitForNextHeartbeat() {
			while (true) {
				const remaining = this.nextHeartbeatAt - tsm();
				if (remaining <= 0) {
					const drift = -remaining;
					if (drift >= RoomHeart.HEARTBEAT_DRIFT_WARN_MS) this.logger.warn(`直播间 ${this.roomID} 的 X 心跳发送已滞后 ${(drift / 1e3).toFixed(2)} 秒，下次心跳可能触发服务端 time check failed`);
					return;
				}
				await sleep(Math.min(remaining, RoomHeart.HEARTBEAT_WAIT_SLICE_MS));
			}
		}
		async E() {
			try {
				const response = await BAPI.liveTrace.E(this.id, this.device, this.ruid);
				this.logger.log(`BAPI.liveTrace.E(${this.id}, ${this.device}, ${this.ruid}) response`, response);
				if (response.code === 0) {
					this.seq += 1;
					this.setHeartbeatState(response.data);
					await this.waitForNextHeartbeat();
					return this.X();
				} else this.logger.error(`直播间 ${this.roomID} 的 E 心跳失败，无法继续执行观看直播任务，跳过该房间`, response.message);
			} catch (error) {
				this.logger.error(`直播间 ${this.roomID} 的 E 心跳出错，无法继续执行观看直播任务，跳过该房间`, error);
			}
		}
		async X() {
			while (true) {
				if (isNowAfter(23, 58) || isNowBefore(0, 5)) {
					this.logger.log(`即将或刚刚发生跨天，停止直播间 ${this.roomID} 的X心跳`);
					return;
				}
				try {
					const spyderData = {
						id: JSON.stringify(this.id),
						device: JSON.stringify(this.device),
						ets: this.timestamp,
						benchmark: this.secretKey,
						time: this.heartBeatInterval,
						ts: tsm(),
						ua: this.ua
					};
					const s = this.spyder(JSON.stringify(spyderData), this.secretRule);
					const response = await BAPI.liveTrace.X(s, this.id, this.device, this.ruid, this.timestamp, this.secretKey, this.heartBeatInterval, spyderData.ts);
					this.logger.log(`BAPI.liveTrace.X(${s}, ${this.id}, ${this.device}, ${this.ruid}, ${this.timestamp}, ${this.secretKey}, ${this.heartBeatInterval}, ${spyderData.ts}) response`, response);
					if (response.code === 0) {
						this.seq += 1;
						this.watchedSeconds += this.heartBeatInterval;
						this.logger.log(`直播间 ${this.roomID} 的第 ${this.seq - 1} 次 X 心跳成功，已观看 ${this.watchedSeconds} 秒`);
						if (this.watchedSeconds >= this.targetSeconds) return;
						this.setHeartbeatState(response.data);
						await this.waitForNextHeartbeat();
					} else {
						this.logger.error(`直播间 ${this.roomID} 的 X 心跳失败，无法继续执行观看直播任务，跳过该房间（目前已观看 ${this.watchedSeconds} 秒）`, response.message);
						return;
					}
				} catch (error) {
					this.logger.error(`直播间 ${this.roomID} 的 X 心跳出错，无法继续执行观看直播任务，跳过该房间（目前已观看 ${this.watchedSeconds} 秒）`, error);
					return;
				}
			}
		}
		spyder(str, rule) {
			const data = JSON.parse(str);
			const [parent_id, area_id, seq_id, room_id] = JSON.parse(data.id);
			const [buvid, uuid] = JSON.parse(data.device);
			const key = data.benchmark;
			const newData = {
				platform: "web",
				parent_id,
				area_id,
				seq_id,
				room_id,
				buvid,
				uuid,
				ets: data.ets,
				time: data.time,
				ts: data.ts
			};
			let s = JSON.stringify(newData);
			for (const r of rule) switch (r) {
				case 0:
					s = crypto_js.default.HmacMD5(s, key).toString(crypto_js.default.enc.Hex);
					break;
				case 1:
					s = crypto_js.default.HmacSHA1(s, key).toString(crypto_js.default.enc.Hex);
					break;
				case 2:
					s = crypto_js.default.HmacSHA256(s, key).toString(crypto_js.default.enc.Hex);
					break;
				case 3:
					s = crypto_js.default.HmacSHA224(s, key).toString(crypto_js.default.enc.Hex);
					break;
				case 4:
					s = crypto_js.default.HmacSHA512(s, key).toString(crypto_js.default.enc.Hex);
					break;
				case 5:
					s = crypto_js.default.HmacSHA384(s, key).toString(crypto_js.default.enc.Hex);
					break;
				default: s = crypto_js.default.HmacMD5(s, key).toString(crypto_js.default.enc.Hex);
			}
			return s;
		}
	};
	var WatchTask = class extends MedalModule {
		static runAt = "window-load";
		config = this.medalTasksConfig.watch;
		set status(s) {
			useModuleStore().moduleStatus.DailyTasks.LiveTasks.medalTasks.watch = s;
		}
		playerStore = usePlayerStore();
		getMedals() {
			const result = useBiliStore().filteredFansMedals.filter((medal) => this.SHARED_MEDAL_FILTERS.meetWhiteOrBlackList(medal) && this.SHARED_MEDAL_FILTERS.levelLt120(medal) && this.SHARED_MEDAL_FILTERS.isLighted(medal));
			if (this.config.isWhiteList) this.sortMedals(result);
			return result;
		}
		async getAreaInfo(roomid) {
			try {
				const response = await BAPI.live.getInfoByRoom(roomid);
				this.logger.log(`BAPI.live.getInfoByRoom(${roomid}) response`, response);
				if (response.code === 0) {
					const room_info = response.data.room_info;
					return [room_info.area_id, room_info.parent_area_id];
				} else return [-1, -1];
			} catch (error) {
				this.logger.error(`获取指定直播间的 area_id 和 parent_area_id(roomid = ${roomid}) 出错`, error);
				return [-1, -1];
			}
		}
		async run() {
			this.logger.log("观看直播模块开始运行");
			await this.playerStore.waitForLiveStatus(0, { onNeedWait: () => {
				this.logger.log("当前直播间正在直播，直播结束后再执行观看直播任务");
			} });
			if (!isTimestampToday(this.config._lastCompleteTime)) {
				await this.waitForLightTask();
				if (!await MedalModule.waitForFansMedals()) {
					this.logger.error("粉丝勋章数据不存在，不执行观看直播任务");
					this.status = "error";
					return;
				}
				this.status = "running";
				const fansMedals = this.getMedals();
				if (fansMedals.length > 0) {
					let allCompleted = true;
					for (let i = 0; i < fansMedals.length; i++) {
						if (isNowAfter(23, 55) || isNowBefore(0, 5)) {
							this.logger.log("即将或刚刚发生跨天，提早结束本轮观看直播任务");
							allCompleted = false;
							break;
						}
						const medal = fansMedals[i];
						const roomid = medal.room_info.room_id;
						const uid = medal.medal.target_id;
						const nick_name = medal.anchor_info.nick_name;
						const medal_name = medal.medal.medal_name;
						const medalData = await this.fetchMedalData(uid);
						if (!medalData) {
							this.logger.error(`粉丝勋章【${medal_name}】 无法获取主播【${nick_name}】（UID：${uid}，直播间：${roomid}）的粉丝团升级任务信息，跳过观看直播任务`);
							continue;
						}
						if (medalData.reach_free_intimacy_limit) {
							this.logger.warn(`粉丝勋章【${medal_name}】（主播【${nick_name}】，UID：${uid}，直播间：${roomid}）已达到储蓄亲密度上限（已储蓄 ${medalData.free_intimacy} 亲密度，投喂一个粉丝灯牌即可领取这些亲密度），无法通过观看直播获取更多亲密度，跳过观看直播任务`);
							continue;
						}
						const item = MedalModule.findTaskInfo(medalData.task_info, "watchLive");
						if (!item) {
							this.logger.error(`粉丝勋章【${medal_name}】 无法在主播【${nick_name}】（UID：${uid}，直播间：${roomid}）的粉丝团升级任务信息中找到观看直播任务，跳过观看直播任务`);
							continue;
						}
						if (item.is_done) continue;
						const parsed = MedalModule.parseDailyLimit(item.sub_title);
						if (!parsed) {
							this.logger.error(`粉丝勋章【${medal_name}】 无法解析主播【${nick_name}】（UID：${uid}，直播间：${roomid}）的观看直播任务的每日上限信息，跳过观看直播任务`);
							continue;
						}
						if (parsed.current >= parsed.limit) continue;
						const minutes = MedalModule.parseTitleCount(item.title) ?? 15;
						const target = this.config.useTargetRounds ? Math.min(parsed.limit, this.config.targetRounds) : parsed.limit;
						const remainingSeconds = (target - parsed.current) * minutes * 60;
						if (remainingSeconds <= 0) continue;
						const [area_id, parent_area_id] = await this.getAreaInfo(roomid);
						if (area_id > 0 && parent_area_id > 0) {
							this.logger.log(`粉丝勋章【${medal_name}】 开始直播间 ${roomid}（主播【${nick_name}】，UID：${uid}）的观看直播任务，目标时长 ${remainingSeconds / 60} 分钟`);
							if (await new RoomHeart(roomid, area_id, parent_area_id, uid, remainingSeconds).start()) {
								if (!await this.confirmTaskCompletedAfterUpdate(medal, "watchLive", this.config.useTargetRounds ? target : void 0)) allCompleted = false;
							} else allCompleted = false;
						}
					}
					this.status = "done";
					if (allCompleted) {
						this.config._lastCompleteTime = tsm();
						this.logger.log("观看直播任务已完成");
					} else this.logger.warn("观看直播任务结束，未能完成部分粉丝勋章的观看直播任务，下次运行会继续尝试");
				} else {
					this.status = "done";
					this.config._lastCompleteTime = tsm();
				}
			} else if (isNowBefore(0, 5)) this.logger.log("昨天的观看直播任务已经完成过了，等到今天的00:05再执行");
			else {
				this.logger.log("今天已经完成过观看直播任务了");
				this.status = "done";
			}
			const diff = delayToNextMoment();
			this.nextRunTimer = setTimeout(() => this.run(), diff.ms);
			this.logger.log("距离观看直播模块下次运行时间:", diff.str);
		}
	};
	var SilverToCoinTask = class extends BaseModule {
		config = useModuleStore().moduleConfig.DailyTasks.OtherTasks.silverToCoin;
		set status(s) {
			useModuleStore().moduleStatus.DailyTasks.OtherTasks.silverToCoin = s;
		}
		async exchange() {
			try {
				const response = await BAPI.live.silver2coin();
				this.logger.log(`BAPI.live.silver2coin response`, response);
				if (response.code === 0) {
					this.logger.log(`银瓜子换硬币已完成，获得硬币:`, response.data.coin);
					this.config._lastCompleteTime = tsm();
					this.status = "done";
				} else if (response.code === 403) {
					this.logger.log("每天最多只能用银瓜子兑换1个硬币");
					this.config._lastCompleteTime = tsm();
					this.status = "done";
				} else {
					this.logger.error("银瓜子换硬币失败", response.message);
					this.status = "error";
				}
			} catch (err) {
				this.logger.error("银瓜子换硬币出错", err);
				this.status = "error";
			}
		}
		async run() {
			this.logger.log("银瓜子换硬币模块开始运行");
			if (!isTimestampToday(this.config._lastCompleteTime)) {
				this.status = "running";
				await this.exchange();
			} else if (isNowBefore(0, 5)) this.logger.log("昨天的银瓜子换硬币任务已经完成过了，等到今天的00:05再执行");
			else {
				this.logger.log("今天已经完成过银瓜子换硬币任务了");
				this.status = "done";
			}
			const diff = delayToNextMoment();
			this.nextRunTimer = setTimeout(() => this.run(), diff.ms);
			this.logger.log("银瓜子换硬币模块下次运行时间:", diff.str);
		}
	};
	var CoinToSilverTask = class extends BaseModule {
		config = useModuleStore().moduleConfig.DailyTasks.OtherTasks.coinToSilver;
		set status(s) {
			useModuleStore().moduleStatus.DailyTasks.OtherTasks.coinToSilver = s;
		}
		async exchange() {
			try {
				const response = await BAPI.live.coin2silver(this.config.num);
				this.logger.log(`BAPI.live.coin2silver(${this.config.num}) response`, response);
				if (response.code === 0) {
					this.logger.log("硬币换银瓜子已完成，获得银瓜子:", response.data.silver);
					this.config._lastCompleteTime = tsm();
					this.status = "done";
				} else {
					this.logger.error("硬币换银瓜子失败", response.message);
					this.status = "error";
				}
			} catch (err) {
				this.logger.error("硬币换银瓜子出错", err);
				this.status = "error";
			}
		}
		async run() {
			this.logger.log("硬币换银瓜子模块开始运行");
			if (!isTimestampToday(this.config._lastCompleteTime)) {
				this.status = "running";
				await this.exchange();
			} else if (isNowAfter(0, 5)) {
				this.logger.log("今天已经完成过硬币换银瓜子任务了");
				this.status = "done";
			} else this.logger.log("昨天的硬币换银瓜子任务已经完成过了，等到今天的00:05再执行");
			const diff = delayToNextMoment();
			this.nextRunTimer = setTimeout(() => this.run(), diff.ms);
			this.logger.log("硬币换银瓜子模块下次运行时间:", diff.str);
		}
	};
	var GetYearVipPrivilegeTask = class extends BaseModule {
		config = useModuleStore().moduleConfig.DailyTasks.OtherTasks.getYearVipPrivilege;
		set status(s) {
			useModuleStore().moduleStatus.DailyTasks.OtherTasks.getYearVipPrivilege = s;
		}
		type2Name = {
			1: "年度专享B币赠送",
			2: "年度专享会员购优惠券",
			3: "年度专享漫画礼包 - 漫画福利券",
			4: "大会员专享会员购包邮券",
			5: "年度专享漫画礼包 - 漫画商城优惠券",
			6: "大会员专享会员体验卡",
			7: "大会员专享课堂优惠券",
			15: "年度专享会员购星光宝盒88折券",
			16: "大会员专享会员购10魔晶",
			17: "大会员专享游戏优惠券",
			200: "超级大会员专享观影券"
		};
		blackList = new Set([
			8,
			14,
			18,
			19,
			20,
			21,
			24,
			25,
			26,
			27
		]);
		getPrivilegeName(type) {
			return this.type2Name[type] ?? "未知";
		}
		async myPrivilege() {
			try {
				const response = await BAPI.main.vip.myPrivilege();
				this.logger.log(`BAPI.main.vip.myPrivilege response`, response);
				if (response.code === 0) return response.data.list;
				else {
					this.logger.error(`获取年度大会员权益信息失败`, response.message);
					this.status = "error";
				}
			} catch (error) {
				this.logger.error(`获取年度大会员权益信息出错`, error);
				this.status = "error";
			}
		}
		async receivePrivilege(type) {
			try {
				const response = await BAPI.main.vip.receivePrivilege(type);
				this.logger.log(`BAPI.main.vip.receivePrivilege(${type}) response`, response);
				if (response.code === 0) this.logger.log(`领取年度大会员权益（type = ${type}, ${this.getPrivilegeName(type)}）成功`);
				else this.logger.error(`领取年度大会员权益（type = ${type}, ${this.getPrivilegeName(type)}）失败`, response.message);
			} catch (error) {
				this.logger.error(`领取年度大会员权益（type = ${type}, ${this.getPrivilegeName(type)}）出错`, error);
			}
		}
		async addExperience() {
			try {
				const response = await BAPI.main.vip.addExperience();
				this.logger.log(`BAPI.main.vip.addExperience response`, response);
				if (response.code === 0) this.logger.log(`领取年度大会员权益（type = 9，专属等级加速包（10主站经验））成功`);
				else this.logger.error(`领取年度大会员权益（type = 9，专属等级加速包（10主站经验））失败`, response.message);
			} catch (error) {
				this.logger.error(`领取年度大会员权益（type = 9，专属等级加速包（10主站经验））出错`, error);
			}
		}
		isYearVip() {
			const vip = useBiliStore().userInfo.vip;
			return vip.status === 1 && (vip.type === 2 || vip.type === 0);
		}
		isSuperVip() {
			const vip = useBiliStore().userInfo.vip;
			return vip.status === 1 && vip.super_vip.is_super_vip;
		}
		canReceivePrivilege(privilege, isSuperVip) {
			if (this.blackList.has(privilege.type)) return false;
			if (privilege.vip_type === 0 && !isSuperVip) {
				this.logger.log(`该权益（type = ${privilege.type}, ${this.getPrivilegeName(privilege.type)}）需要超级大会员，当前账号不满足领取条件，跳过领取`);
				return false;
			}
			return true;
		}
		async run() {
			this.logger.log("领取年度大会员权益模块开始运行");
			if (!this.isYearVip()) {
				this.logger.log("当前账号不是年度大会员，不领取权益");
				return;
			}
			if (ts() >= this.config._nextReceiveTime) {
				this.status = "running";
				const list = await this.myPrivilege();
				if (!list) return;
				const isSuperVip = this.isSuperVip();
				for (const privilege of list) {
					if (!this.canReceivePrivilege(privilege, isSuperVip)) continue;
					if (privilege.state === 0) {
						if (privilege.type === 9) await this.addExperience();
						else await this.receivePrivilege(privilege.type);
					} else if (privilege.state === 1) this.logger.log(`该权益（type = ${privilege.type}, ${this.getPrivilegeName(privilege.type)}）已经领取过了`);
					else if (privilege.type === 9) {
						const watchTaskConfig = useModuleStore().moduleConfig.DailyTasks.MainSiteTasks.watch;
						if (watchTaskConfig.enabled) {
							this.logger.log("等待观看视频任务完成后再领取专属等级加速包（10主站经验）...");
							(0, vue.watch)(() => watchTaskConfig._lastCompleteTime, () => sleep(3e3).then(() => this.addExperience()), { once: true });
						} else this.logger.warn("领取专属等级加速包（10主站经验）前需要观看任意一个视频，请打开【主站任务】中的【每日观看视频】，或是在运行脚本前手动观看");
					}
					await sleep(500);
				}
				this.status = "done";
				const nextReceiveTimes = list.map((i) => i.period_end_unix).filter((unix) => unix > ts());
				if (nextReceiveTimes.length > 0) this.config._nextReceiveTime = Math.min(...nextReceiveTimes);
				else this.config._nextReceiveTime = ts() + 86400;
			}
			const diff = this.config._nextReceiveTime - ts() + 300;
			if (diff < 86400) {
				this.logger.log("领取年度大会员权益模块下次运行时间:", luxon.DateTime.fromSeconds(this.config._nextReceiveTime).toJSDate());
				this.nextRunTimer = setTimeout(() => this.run(), diff * 1e3);
			} else this.logger.log("距离下次领取年度大会员权益的时间超过一天，不计划下次运行");
		}
	};
	var SwitchLiveStreamQuality = class extends BaseModule {
		static runOnMultiplePages = true;
		static runAt = "window-load";
		static runAfterDefault = false;
		static onFrame = "top";
		config = useModuleStore().moduleConfig.EnhanceExperience.switchLiveStreamQuality;
		playerStore = usePlayerStore();
		async switchQuality(livePlayer) {
			let playerInfo = livePlayer.getPlayerInfo();
			await this.playerStore.waitForLiveStatus(1, { onNeedWait: () => {
				this.logger.log("当前直播间未开播，开播后再切换画质");
			} });
			playerInfo = livePlayer.getPlayerInfo();
			const isHDR = this.config.qualityDesc.includes("HDR");
			const searchStr = this.config.qualityDesc.replace(/（.*）/, "");
			const targetQuality = playerInfo.qualityCandidates.find(({ desc, hdrType }) => desc.includes(searchStr) && hdrType > 0 === isHDR) ?? (isHDR ? playerInfo.qualityCandidates.find(({ desc }) => desc.includes(searchStr)) : null);
			if (!targetQuality) {
				this.logger.log("当前直播不支持目标画质，保持默认画质");
				return;
			}
			if (isHDR && targetQuality.hdrType === 0) this.logger.log(`当前直播不支持 ${this.config.qualityDesc}，回退到 ${targetQuality.desc}`);
			const switchQualityTimer = setInterval(() => {
				playerInfo = livePlayer.getPlayerInfo();
				if (playerInfo.quality === targetQuality.qn && playerInfo.hdrType === targetQuality.hdrType) {
					this.logger.log(`已将画质切换为 ${targetQuality.desc}`, targetQuality);
					clearInterval(switchQualityTimer);
					clearTimeout(timeoutTimer);
				} else livePlayer.switchQuality(targetQuality.qn, targetQuality.hdrType);
			}, 500);
			const timeoutTimer = setTimeout(() => {
				clearInterval(switchQualityTimer);
				this.logger.warn("多次尝试自动切换画质失败");
			}, 1e4);
		}
		async run() {
			this.logger.log("自动切换画质模块开始运行");
			try {
				const livePlayer = await this.playerStore.getPlayer();
				await this.switchQuality(livePlayer);
			} catch (e) {
				this.logger.error("自动切换画质模块出错", e);
			}
		}
	};
	var BanP2P = class extends BaseModule {
		static runOnMultiplePages = true;
		static runAt = "document-start";
		static onFrame = "all";
		static runAfterDefault = false;
		config = useModuleStore().moduleConfig.EnhanceExperience.banp2p;
		static createDOMException(message, name) {
			return new _unsafeWindow.DOMException(message, name);
		}
		static dispatchEvent(target, type, eventInit = {}) {
			const event = new _unsafeWindow.Event(type);
			Object.assign(event, eventInit);
			target.dispatchEvent?.(event);
		}
		banP2P() {
			class FakeEventTarget {
				listeners = new Map();
				addEventListener(type, listener) {
					if (!listener) return;
					if (!this.listeners.has(type)) this.listeners.set(type, new Set());
					this.listeners.get(type).add(listener);
				}
				removeEventListener(type, listener) {
					if (!listener) return;
					this.listeners.get(type)?.delete(listener);
				}
				dispatchEvent(event) {
					const { type } = event;
					const handler = this[`on${type}`];
					if (typeof handler === "function") handler.call(this, event);
					const listeners = this.listeners.get(type);
					if (!listeners) return true;
					for (const listener of listeners) if (typeof listener === "function") listener.call(this, event);
					else listener.handleEvent(event);
					return !event.defaultPrevented;
				}
			}
			class FakeRTCDataChannel extends FakeEventTarget {
				binaryType = "arraybuffer";
				bufferedAmount = 0;
				bufferedAmountLowThreshold = 0;
				id = null;
				label;
				maxPacketLifeTime = null;
				maxRetransmits = null;
				negotiated = false;
				ordered;
				protocol = "";
				readyState = "connecting";
				onbufferedamountlow = null;
				onclose = null;
				onclosing = null;
				onerror = null;
				onmessage = null;
				onopen = null;
				constructor(label, ordered = true) {
					super();
					this.label = label;
					this.ordered = ordered;
				}
				send(_data) {
					if (this.readyState !== "open") throw BanP2P.createDOMException("Failed to execute 'send' on 'RTCDataChannel': RTCDataChannel.readyState is not 'open'.", "InvalidStateError");
				}
				close() {
					if (this.readyState === "closed") return;
					this.readyState = "closing";
					setTimeout(() => {
						this.readyState = "closed";
						BanP2P.dispatchEvent(this, "close");
					}, 0);
				}
			}
			class FakeRTCPeerConnection extends FakeEventTarget {
				canTrickleIceCandidates = false;
				connectionState = "new";
				currentLocalDescription = null;
				currentRemoteDescription = null;
				iceConnectionState = "new";
				iceGatheringState = "new";
				localDescription = null;
				pendingLocalDescription = null;
				pendingRemoteDescription = null;
				remoteDescription = null;
				sctp = null;
				signalingState = "stable";
				onconnectionstatechange = null;
				ondatachannel = null;
				onicecandidate = null;
				onicecandidateerror = null;
				oniceconnectionstatechange = null;
				onicegatheringstatechange = null;
				onnegotiationneeded = null;
				onsignalingstatechange = null;
				ontrack = null;
				configuration;
				closed = false;
				dataChannels = [];
				static name = "RTCPeerConnection";
				constructor(configuration = {}) {
					super();
					this.configuration = configuration;
				}
				updateSignalingState(state) {
					this.signalingState = state;
					BanP2P.dispatchEvent(this, "signalingstatechange");
				}
				updateIceGatheringState(state) {
					this.iceGatheringState = state;
					BanP2P.dispatchEvent(this, "icegatheringstatechange");
				}
				updateIceConnectionState(state) {
					this.iceConnectionState = state;
					BanP2P.dispatchEvent(this, "iceconnectionstatechange");
				}
				updateConnectionState(state) {
					this.connectionState = state;
					BanP2P.dispatchEvent(this, "connectionstatechange");
				}
				isClosed() {
					return this.closed;
				}
				scheduleConnectionFailure() {
					this.updateIceGatheringState("gathering");
					this.updateIceConnectionState("checking");
					this.updateConnectionState("connecting");
					_unsafeWindow.setTimeout(() => {
						if (this.closed) return;
						this.updateIceGatheringState("complete");
						BanP2P.dispatchEvent(this, "icecandidate", { candidate: null });
					}, 0);
					_unsafeWindow.setTimeout(() => {
						if (this.closed) return;
						this.updateIceConnectionState("failed");
						this.updateConnectionState("failed");
						for (const channel of this.dataChannels) channel.close();
					}, 78);
				}
				createOffer() {
					return Promise.resolve({
						type: "offer",
						sdp: "v=0\r\no=- 0 0 IN IP4 127.0.0.1\r\ns=-\r\nt=0 0\r\n"
					});
				}
				createAnswer() {
					return Promise.resolve({
						type: "answer",
						sdp: "v=0\r\no=- 0 0 IN IP4 127.0.0.1\r\ns=-\r\nt=0 0\r\n"
					});
				}
				setLocalDescription(description) {
					if (this.isClosed()) return Promise.resolve();
					const nextDescription = description ? {
						type: description.type ?? "offer",
						sdp: description.sdp
					} : {
						type: "offer",
						sdp: "v=0\r\no=- 0 0 IN IP4 127.0.0.1\r\ns=-\r\nt=0 0\r\n"
					};
					this.pendingLocalDescription = nextDescription;
					this.localDescription = nextDescription;
					this.currentLocalDescription = nextDescription;
					this.updateSignalingState(nextDescription.type === "offer" ? "have-local-offer" : "stable");
					this.scheduleConnectionFailure();
					return Promise.resolve();
				}
				setRemoteDescription(description) {
					if (this.isClosed()) return Promise.resolve();
					this.pendingRemoteDescription = description;
					this.remoteDescription = description;
					this.currentRemoteDescription = description;
					this.canTrickleIceCandidates = false;
					this.updateSignalingState(description.type === "offer" ? "have-remote-offer" : "stable");
					this.scheduleConnectionFailure();
					return Promise.resolve();
				}
				addIceCandidate(_candidate) {
					return Promise.resolve();
				}
				createDataChannel(label, options = { ordered: true }) {
					const channel = new FakeRTCDataChannel(label, options.ordered);
					if (this.isClosed()) {
						channel.close();
						return channel;
					}
					this.dataChannels.push(channel);
					return channel;
				}
				getConfiguration() {
					return this.configuration;
				}
				getSenders() {
					return [];
				}
				getReceivers() {
					return [];
				}
				getTransceivers() {
					return [];
				}
				getStats() {
					return Promise.resolve(new Map());
				}
				addTrack() {
					return {};
				}
				removeTrack(_sender) {}
				restartIce() {
					if (this.isClosed()) return;
					this.scheduleConnectionFailure();
				}
				close() {
					if (this.closed) return;
					this.closed = true;
					this.updateSignalingState("closed");
					this.updateIceGatheringState("complete");
					this.updateIceConnectionState("closed");
					this.updateConnectionState("closed");
					for (const channel of this.dataChannels) channel.close();
				}
			}
			Object.defineProperty(FakeRTCPeerConnection.prototype, Symbol.toStringTag, {
				value: "RTCPeerConnection",
				configurable: true
			});
			for (const i of [
				"RTCPeerConnection",
				"mozRTCPeerConnection",
				"webkitRTCPeerConnection"
			]) Object.defineProperty(_unsafeWindow, i, {
				value: FakeRTCPeerConnection,
				enumerable: false,
				writable: true,
				configurable: true
			});
		}
		run() {
			this.logger.log("禁用P2P模块开始运行");
			try {
				this.banP2P();
			} catch (e) {
				this.logger.error("禁用P2P失败", e);
			}
		}
	};
	var _fetch = window.fetch;
	var RequestHandler = class {
		_resolve;
		_error;
		_next = false;
		_input;
		_init;
		resolve(response) {
			this._resolve = Promise.resolve(response);
		}
		error(error) {
			this._error = error;
		}
		next(config) {
			this._next = true;
			this._input = config.input;
			this._init = config.init;
		}
	};
	var ResponseHandler = class {
		_resolve;
		_error;
		_next = false;
		_response;
		resolve(response) {
			this._resolve = Promise.resolve(response);
		}
		error(error) {
			this._error = error;
		}
		next(response) {
			this._next = true;
			this._response = response;
		}
	};
	var isHooked = false;
	var onRequestHandlers = [];
	var onResponseHandlers = [];
	var hook = (win) => {
		win.fetch = async (input, init) => {
			for (const handler of onRequestHandlers) {
				const requestHandler = new RequestHandler();
				await handler.apply(_unsafeWindow, [{
					input,
					init
				}, requestHandler]);
				if (requestHandler._resolve) return requestHandler._resolve;
				if (requestHandler._error) throw requestHandler._error;
				if (!requestHandler._next) break;
				input = requestHandler._input;
				init = requestHandler._init;
			}
			let response = await _fetch.apply(_unsafeWindow, [input, init]);
			for (const handler of onResponseHandlers) {
				const responseHandler = new ResponseHandler();
				await handler.apply(_unsafeWindow, [response, responseHandler]);
				if (responseHandler._resolve) return responseHandler._resolve;
				if (responseHandler._error) throw responseHandler._error;
				if (!responseHandler._next) break;
				response = responseHandler._response;
			}
			return response;
		};
	};
	var fproxy = (proxy, win = _unsafeWindow) => {
		if (proxy.onRequest) onRequestHandlers.push(proxy.onRequest);
		if (proxy.onResponse) onResponseHandlers.push(proxy.onResponse);
		if (!isHooked) {
			hook(win);
			isHooked = true;
		}
		return {
			unProxy: () => {
				if (proxy.onRequest) {
					const index = onRequestHandlers.findIndex((handler) => handler === proxy.onRequest);
					if (index !== -1) onRequestHandlers.splice(index, 1);
				}
				if (proxy.onResponse) {
					const index = onResponseHandlers.findIndex((handler) => handler === proxy.onResponse);
					if (index !== -1) onResponseHandlers.splice(index, 1);
				}
			},
			unHook: () => {
				win.fetch = _fetch;
				onRequestHandlers = [];
				onResponseHandlers = [];
				isHooked = false;
			},
			originFetch: _fetch
		};
	};
	var NoReport = class NoReport extends BaseModule {
		static runOnMultiplePages = true;
		static runAt = "document-start";
		static onFrame = "all";
		static runAfterDefault = false;
		config = useModuleStore().moduleConfig.EnhanceExperience.noReport;
		static isTargetURL(url) {
			return url.includes("//data.bilibili.com") || url.includes("//data.bilivideo.com");
		}
		hookProperties(win) {
			Object.defineProperty(win.navigator, "sendBeacon", { value: () => {} });
			Object.defineProperties(win, {
				reportObserver: {
					get() {
						return () => {};
					},
					set() {}
				},
				reportConfig: {
					get() {
						return () => {};
					},
					set() {}
				},
				__biliMirror__: {
					get() {
						return {};
					},
					set() {}
				},
				__biliMirrorPbInstance__: {
					get() {
						return new Proxy({}, {
							get(_target, property) {
								return {
									fpPromise: Promise.resolve(),
									initBuvidPromise: Promise.resolve(),
									miss: false,
									options: { feature: new Proxy({}, {
										get() {
											return false;
										},
										set() {
											return true;
										}
									}) },
									scheduler: {},
									sequencer: {},
									techEventReporter: {},
									version: ""
								}[property] ?? (() => {});
							},
							set() {
								return true;
							}
						});
					},
					set() {}
				},
				__INITIAL_MIRROR__: {
					get() {
						return () => {};
					},
					set() {}
				},
				__MIRROR_REPORT__: {
					get() {
						return new Proxy({}, {
							get() {
								return () => {};
							},
							set() {
								return true;
							}
						});
					},
					set() {}
				},
				__MIRROR_VERSION__: {
					get() {
						return "";
					},
					set() {}
				},
				__statisObserver: {
					get() {
						return new Proxy({}, {
							get(_target, property) {
								switch (property) {
									case "__initConfig":
									case "__loadedFlag": return {};
									case "__bufferFuns": return [];
									case "__visitId": return "";
									default: return () => {};
								}
							},
							set() {
								return true;
							}
						});
					},
					set() {}
				},
				__statisObserverConfig: {
					get() {
						return {};
					},
					set() {}
				},
				__cm_tracker__: {
					get() {},
					set() {}
				},
				bilicm: {
					get() {
						return {};
					},
					set() {}
				},
				BiliCm: {
					get() {
						return {};
					},
					set() {}
				},
				ReporterPb: {
					get() {
						return class ReporterPb {
							constructor() {
								return new Proxy({}, {
									get() {
										return () => {};
									},
									set() {
										return true;
									}
								});
							}
						};
					},
					set() {}
				}
			});
		}
		ajaxHook() {
			const ajaxHookProxyConfig = { onRequest(config, handler) {
				if (NoReport.isTargetURL(config.url)) handler.resolve({
					config,
					status: 200,
					headers: { "Content-Type": "text/plain; charset=utf-8" },
					response: "{}"
				});
				else handler.next(config);
			} };
			const fetchHookConfig = { onRequest(config, handler) {
				const url = getUrlFromFetchInput(config.input);
				if (NoReport.isTargetURL(url)) handler.resolve(new Response("{}"));
				else handler.next(config);
			} };
			(0, ajax_hook.proxy)(ajaxHookProxyConfig, _unsafeWindow);
			fproxy(fetchHookConfig, _unsafeWindow);
		}
		run() {
			this.logger.log("拦截日志数据上报模块开始运行");
			try {
				this.hookProperties(_unsafeWindow);
				this.ajaxHook();
			} catch (e) {
				this.logger.error("拦截日志数据上报失败", e);
			}
		}
	};
	var NoSleep = class extends BaseModule {
		static runOnMultiplePages = true;
		static runAt = "document-start";
		static onFrame = "top";
		static runAfterDefault = false;
		config = useModuleStore().moduleConfig.EnhanceExperience.noSleep;
		run() {
			this.logger.log("屏蔽挂机检测模块开始运行");
			setInterval(() => {
				document.dispatchEvent(new MouseEvent("mousemove"));
			}, 6e4);
			try {
				Object.defineProperties(document, {
					visibilityState: { value: "visible" },
					hidden: { value: false },
					hasFocus: { value: () => true }
				});
			} catch (e) {
				this.logger.warn("修改页面可见性和焦点状态相关属性失败，可能已被其它脚本锁定", e);
			}
		}
	};
	var Invisibility = class extends BaseModule {
		static runOnMultiplePages = true;
		static runAt = "document-start";
		static runAfterDefault = false;
		static onFrame = "all";
		config = useModuleStore().moduleConfig.EnhanceExperience.invisibility;
		run() {
			this.logger.log("隐身入场模块开始运行");
			fproxy({ onRequest: (config, handler) => {
				const url = getUrlFromFetchInput(config.input);
				if (url.includes("//api.live.bilibili.com/xlive/web-room/v1/index/getInfoByUser")) config.input = createFetchInputWithNewUrl(url.replace("not_mock_enter_effect=0", "not_mock_enter_effect=1"), config.input);
				handler.next(config);
			} }, _unsafeWindow);
		}
	};
	var RemovePKBox = class extends BaseModule {
		static runOnMultiplePages = true;
		config = useModuleStore().moduleConfig.RemoveElement.removePKBox;
		removePKNode() {
			_GM_addStyle("#awesome-pk-vm { display: none !important }");
		}
		removePKToast() {
			const blackWordList = ["主播即将结束PK", "连线断开中"];
			new MutationObserver((mutationsList) => {
				for (const mutation of mutationsList) mutation.addedNodes.forEach((addedNode) => {
					if (addedNode instanceof HTMLElement && addedNode.classList.contains("link-toast") && blackWordList.some((word) => addedNode.textContent?.includes(word))) addedNode.style.display = "none";
				});
			}).observe(document.body, { childList: true });
		}
		async run() {
			this.logger.log("移除大乱斗元素模块开始运行");
			this.removePKNode();
			this.removePKToast();
		}
	};
	var RemoveLiveWaterMark = class extends BaseModule {
		static runOnMultiplePages = true;
		config = useModuleStore().moduleConfig.RemoveElement.removeLiveWaterMark;
		async run() {
			this.logger.log("移除直播间水印模块开始运行");
			_GM_addStyle(".web-player-icon-roomStatus, .radio-room-brand-icon { display: none !important }");
		}
	};
	var RemoveShopPopover = class extends BaseModule {
		static runOnMultiplePages = true;
		config = useModuleStore().moduleConfig.RemoveElement.removeShopPopover;
		async run() {
			this.logger.log("移除直播间小橙车弹窗模块开始运行");
			_GM_addStyle(".shop-popover { display: none !important }");
		}
	};
	var RemoveGameParty = class extends BaseModule {
		static runOnMultiplePages = true;
		config = useModuleStore().moduleConfig.RemoveElement.removeGameParty;
		async run() {
			this.logger.log("移除直播间幻星派对标志模块开始运行");
			_GM_addStyle("#game-id { display: none !important }");
		}
	};
	var RemoveGiftPopover = class extends BaseModule {
		static runOnMultiplePages = true;
		config = useModuleStore().moduleConfig.RemoveElement.removeGiftPopover;
		async run() {
			this.logger.log("移除礼物赠送提示弹窗模块开始运行");
			_GM_addStyle(".function-card, .gift-popup-guide-card-inner { display: none !important }");
		}
	};
	var RemoveMicPopover = class extends BaseModule {
		static runOnMultiplePages = true;
		config = useModuleStore().moduleConfig.RemoveElement.removeMicPopover;
		async run() {
			this.logger.log("移除连麦状态提示模块开始运行");
			_GM_addStyle(".lin-mic-cntr { display: none !important }");
		}
	};
	var RemoveComboCard = class extends BaseModule {
		static runOnMultiplePages = true;
		config = useModuleStore().moduleConfig.RemoveElement.removeComboCard;
		async run() {
			this.logger.log("移除直播间相同弹幕连续提示模块开始运行");
			_GM_addStyle("#combo-card { display: none !important }");
		}
	};
	var RemoveHeaderStuff = class extends BaseModule {
		static runOnMultiplePages = true;
		config = useModuleStore().moduleConfig.RemoveElement.removeHeaderStuff;
		async run() {
			this.logger.log("移除直播画面上方杂项模块开始运行");
			_GM_addStyle(".header-info-ctnr .right-section .right-dynamic-modules { display: none !important }");
		}
	};
	var RemoveFlipView = class extends BaseModule {
		static runOnMultiplePages = true;
		config = useModuleStore().moduleConfig.RemoveElement.removeFlipView;
		async run() {
			this.logger.log("移除礼物栏下方广告模块开始运行");
			_GM_addStyle(".flip-view { display: none !important }");
		}
	};
	var RemoveLiveMosaic = class extends BaseModule {
		static runOnMultiplePages = true;
		config = useModuleStore().moduleConfig.RemoveElement.removeLiveMosaic;
		async run() {
			this.logger.log("移除直播间马赛克模块开始运行");
			_GM_addStyle("#web-player-module-area-mask-panel { opacity: 0 !important }");
		}
	};
	var modules_exports = __exportAll({
		DailyTask_LiveTask_DanmuTask: () => DanmuTask,
		DailyTask_LiveTask_LightTask: () => LightTask,
		DailyTask_LiveTask_LikeTask: () => LikeTask,
		DailyTask_LiveTask_WatchTask: () => WatchTask,
		DailyTask_MainSiteTask_CoinTask: () => CoinTask,
		DailyTask_MainSiteTask_LoginTask: () => LoginTask,
		DailyTask_MainSiteTask_ShareTask: () => ShareTask,
		DailyTask_MainSiteTask_WatchTask: () => WatchTask$1,
		DailyTask_OtherTask_CoinToSilverTask: () => CoinToSilverTask,
		DailyTask_OtherTask_GetYearVipPrivilegeTask: () => GetYearVipPrivilegeTask,
		DailyTask_OtherTask_SilverToCoinTask: () => SilverToCoinTask,
		EnhanceExperience_BanP2P: () => BanP2P,
		EnhanceExperience_Invisibility: () => Invisibility,
		EnhanceExperience_NoReport: () => NoReport,
		EnhanceExperience_NoSleep: () => NoSleep,
		EnhanceExperience_SwitchLiveStreamQuality: () => SwitchLiveStreamQuality,
		RemoveElement_RemoveComboCard: () => RemoveComboCard,
		RemoveElement_RemoveFlipView: () => RemoveFlipView,
		RemoveElement_RemoveGameParty: () => RemoveGameParty,
		RemoveElement_RemoveGiftPopover: () => RemoveGiftPopover,
		RemoveElement_RemoveHeaderStuff: () => RemoveHeaderStuff,
		RemoveElement_RemoveLiveMosaic: () => RemoveLiveMosaic,
		RemoveElement_RemoveLiveWaterMark: () => RemoveLiveWaterMark,
		RemoveElement_RemoveMicPopover: () => RemoveMicPopover,
		RemoveElement_RemovePKBox: () => RemovePKBox,
		RemoveElement_RemoveShopPopover: () => RemoveShopPopover
	});
	var dq = document.querySelector.bind(document);
	document.querySelectorAll.bind(document);
	var dce = document.createElement.bind(document);
	function waitForElement(parentElement, selector, timeout = 5e3) {
		return new Promise((resolve, reject) => {
			const element = parentElement.querySelector(selector);
			if (element) {
				resolve(element);
				return;
			}
			const observer = new MutationObserver(() => {
				const element = parentElement.querySelector(selector);
				if (element) {
					clearTimeout(timeoutId);
					observer.disconnect();
					resolve(element);
				}
			});
			observer.observe(parentElement, {
				childList: true,
				subtree: true
			});
			const timeoutId = setTimeout(() => {
				observer.disconnect();
				reject(new Error(`无法在${timeout}毫秒内找到${parentElement.localName}的子节点${selector}`));
			}, timeout);
		});
	}
	var isTargetFrame = () => document.head.innerHTML.includes("BilibiliLive");
	var isSelfTopFrame = () => window.self === window.top;
	var topFrameDocumentElement = () => window.top?.document.documentElement;
	var defaultModuleStatus = { DailyTasks: {
		MainSiteTasks: {
			login: "",
			watch: "",
			coin: "",
			share: ""
		},
		LiveTasks: { medalTasks: {
			light: "",
			like: "",
			danmu: "",
			watch: ""
		} },
		OtherTasks: {
			silverToCoin: "",
			coinToSilver: "",
			getYearVipPrivilege: ""
		}
	} };
	var logger$1 = new Logger("ModuleStore");
	var allAndTopFrameModuleNames = [];
	var useModuleStore = (0, pinia.defineStore)("module", () => {
		const moduleConfig = (0, vue.ref)(Storage.getModuleConfig());
		const moduleStatus = (0, vue.ref)(defaultModuleStatus);
		const moduleInstances = {};
		const moduleReset = { DailyTasks: {
			MainSiteTasks: {
				login: async () => {
					moduleStatus.value.DailyTasks.MainSiteTasks.login = "";
					moduleConfig.value.DailyTasks.MainSiteTasks.login._lastCompleteTime = 0;
					await rerunModule("Default_DailyRewardInfo", true);
					rerunModule("DailyTask_MainSiteTask_LoginTask");
				},
				watch: async () => {
					moduleStatus.value.DailyTasks.MainSiteTasks.watch = "";
					moduleConfig.value.DailyTasks.MainSiteTasks.watch._lastCompleteTime = 0;
					await Promise.all([rerunModule("Default_DailyRewardInfo", true), rerunModule("Default_DynamicVideos", true)]);
					rerunModule("DailyTask_MainSiteTask_WatchTask");
				},
				coin: async () => {
					moduleStatus.value.DailyTasks.MainSiteTasks.coin = "";
					moduleConfig.value.DailyTasks.MainSiteTasks.coin._lastCompleteTime = 0;
					await Promise.all([rerunModule("Default_DailyRewardInfo", true), rerunModule("Default_DynamicVideos", true)]);
					rerunModule("DailyTask_MainSiteTask_CoinTask");
				},
				share: async () => {
					moduleStatus.value.DailyTasks.MainSiteTasks.share = "";
					moduleConfig.value.DailyTasks.MainSiteTasks.share._lastCompleteTime = 0;
					await Promise.all([rerunModule("Default_DailyRewardInfo", true), rerunModule("Default_DynamicVideos", true)]);
					rerunModule("DailyTask_MainSiteTask_ShareTask");
				}
			},
			LiveTasks: { medalTasks: {
				light: () => {
					const medalTasksStatus = moduleStatus.value.DailyTasks.LiveTasks.medalTasks;
					if (medalTasksStatus.like === "running" || medalTasksStatus.danmu === "running") {
						logger$1.warn("【点赞】或【发弹幕】模块仍在运行中，无法重新运行【点亮熄灭勋章】模块");
						return;
					}
					moduleStatus.value.DailyTasks.LiveTasks.medalTasks.light = "";
					moduleConfig.value.DailyTasks.LiveTasks.medalTasks.light._lastCompleteTime = 0;
					rerunModule("Default_FansMedals", true);
					rerunModule("DailyTask_LiveTask_LightTask");
				},
				like: () => {
					moduleStatus.value.DailyTasks.LiveTasks.medalTasks.like = "";
					moduleConfig.value.DailyTasks.LiveTasks.medalTasks.like._lastCompleteTime = 0;
					rerunModule("Default_FansMedals", true);
					rerunModule("DailyTask_LiveTask_LikeTask");
				},
				danmu: () => {
					moduleStatus.value.DailyTasks.LiveTasks.medalTasks.danmu = "";
					moduleConfig.value.DailyTasks.LiveTasks.medalTasks.danmu._lastCompleteTime = 0;
					rerunModule("Default_FansMedals", true);
					rerunModule("DailyTask_LiveTask_DanmuTask");
				},
				watch: () => {
					moduleStatus.value.DailyTasks.LiveTasks.medalTasks.watch = "";
					moduleConfig.value.DailyTasks.LiveTasks.medalTasks.watch._lastCompleteTime = 0;
					rerunModule("Default_FansMedals", true);
					rerunModule("DailyTask_LiveTask_WatchTask");
				}
			} },
			OtherTasks: {
				silverToCoin: () => {
					moduleStatus.value.DailyTasks.OtherTasks.silverToCoin = "";
					moduleConfig.value.DailyTasks.OtherTasks.silverToCoin._lastCompleteTime = 0;
					rerunModule("DailyTask_OtherTask_SilverToCoinTask");
				},
				coinToSilver: () => {
					moduleStatus.value.DailyTasks.OtherTasks.coinToSilver = "";
					moduleConfig.value.DailyTasks.OtherTasks.coinToSilver._lastCompleteTime = 0;
					rerunModule("DailyTask_OtherTask_CoinToSilverTask");
				},
				getYearVipPrivilege: () => {
					moduleStatus.value.DailyTasks.OtherTasks.getYearVipPrivilege = "";
					moduleConfig.value.DailyTasks.OtherTasks.getYearVipPrivilege._nextReceiveTime = 0;
					rerunModule("DailyTask_OtherTask_GetYearVipPrivilegeTask");
				}
			}
		} };
		function _runModule(module, name) {
			const moduleInstance = new module(name);
			moduleInstances[name] = moduleInstance;
			if (moduleInstance.isEnabled()) return moduleInstance.run();
		}
		function _loadDefaultModules() {
			const cacheStore = useCacheStore();
			const promiseArray = [];
			for (const [name, module] of Object.entries(default_exports)) if (module.runOnMultiplePages || cacheStore.currentScriptType !== "Other") promiseArray.push(_runModule(module, name));
			return Promise.allSettled(promiseArray);
		}
		function loadModules(isOnTargetFrame) {
			const cacheStore = useCacheStore();
			if (isOnTargetFrame === "unknown") {
				for (const [name, module] of Object.entries(modules_exports)) if (module.onFrame === "all" || module.onFrame === "top" && isSelfTopFrame()) {
					if (module.runOnMultiplePages || cacheStore.currentScriptType !== "Other") {
						if (!module.runAfterDefault) {
							waitForMoment(module.runAt).then(() => _runModule(module, name));
							allAndTopFrameModuleNames.push(name);
						}
					}
				}
			} else {
				const moduleAfterDefault = {};
				const defaultModulesLoadingResult = _loadDefaultModules();
				for (const [name, module] of Object.entries(modules_exports)) if (module.onFrame === "target" || module.onFrame === "top" && isSelfTopFrame() && !allAndTopFrameModuleNames.includes(name) || module.onFrame === "all" && !allAndTopFrameModuleNames.includes(name)) {
					if (module.runOnMultiplePages || cacheStore.currentScriptType !== "Other") {
						if (module.runAfterDefault) moduleAfterDefault[name] = module;
						else waitForMoment(module.runAt).then(() => _runModule(module, name));
					}
				}
				defaultModulesLoadingResult.then((results) => {
					for (const result of results) if (result.status === "rejected") {
						const error = result.reason;
						if (error instanceof ModuleCriticalError) {
							new Logger(error.moduleName).error(error.message);
							return;
						} else if (error instanceof ModuleError) new Logger(error.moduleName).error(error.message);
						else {
							logger$1.error(`意外错误: ${error.message}`);
							return;
						}
					}
					for (const [name, module] of Object.entries(moduleAfterDefault)) waitForMoment(module.runAt).then(() => _runModule(module, name));
				});
			}
		}
		function rerunModule(moduleName, ...args) {
			const moduleInstance = moduleInstances[moduleName];
			if (moduleInstance) {
				clearTimeout(moduleInstance.nextRunTimer);
				return moduleInstance.run(...args);
			} else throw new ModuleError("ModuleStore", `模块 ${moduleName} 不存在`);
		}
		(0, vue.watch)(moduleConfig, lodash.default.debounce((newModuleConfig) => Storage.setModuleConfig(newModuleConfig), 250, {
			leading: true,
			trailing: true
		}), { deep: true });
		(function clearStatus() {
			setTimeout(() => {
				deepestIterate(moduleStatus.value, (_value, path) => {
					lodash.default.set(moduleStatus.value, path, "");
				});
				clearStatus();
			}, delayToNextMoment(0, 0).ms);
		})();
		return {
			moduleConfig,
			moduleInstances,
			moduleReset,
			moduleStatus,
			loadModules,
			rerunModule
		};
	});
	var DEFAULT_CONFIG = {
		getPlayer: {
			interval: 200,
			timeout: 12e3
		},
		waitForLiveStatus: { interval: 1e4 }
	};
	var usePlayerStore = (0, pinia.defineStore)("player", () => {
		const player = (0, vue.ref)();
		const getPlayer = async (config = DEFAULT_CONFIG.getPlayer) => {
			const mergedConfig = lodash.default.defaults({}, config, DEFAULT_CONFIG.getPlayer);
			if (player.value) return player.value;
			const isPlayerAvailable = () => {
				return _unsafeWindow.livePlayer && Object.hasOwn(_unsafeWindow.livePlayer, "getPlayerInfo");
			};
			await waitForMoment("window-load");
			if (isPlayerAvailable()) {
				player.value = _unsafeWindow.livePlayer;
				return player.value;
			}
			return new Promise(async (resolve, reject) => {
				const findPlayerTimer = setInterval(() => {
					if (isPlayerAvailable()) {
						clearInterval(findPlayerTimer);
						clearTimeout(timeoutTimer);
						player.value = _unsafeWindow.livePlayer;
						resolve(player.value);
					}
				}, mergedConfig.interval);
				const timeoutTimer = setTimeout(() => {
					clearInterval(findPlayerTimer);
					reject("等待播放器超时");
				}, mergedConfig.timeout);
			});
		};
		const waitForLiveStatus = async (status, config = DEFAULT_CONFIG.waitForLiveStatus) => {
			const mergedConfig = lodash.default.defaults({}, config, DEFAULT_CONFIG.waitForLiveStatus);
			const player = await getPlayer();
			if (player.getPlayerInfo().liveStatus === status) {
				mergedConfig.onImmediateSuccess?.();
				return true;
			}
			mergedConfig.onNeedWait?.();
			return new Promise((resolve) => {
				const liveStatusTimer = setInterval(() => {
					if (player.getPlayerInfo().liveStatus === status) {
						clearTimeout(timeoutTimer);
						clearInterval(liveStatusTimer);
						resolve(true);
					}
				}, mergedConfig.interval);
				const timeoutTimer = mergedConfig.timeout && setTimeout(() => {
					clearInterval(liveStatusTimer);
					resolve(false);
				}, mergedConfig.timeout);
			});
		};
		return {
			player,
			getPlayer,
			waitForLiveStatus
		};
	});
	var index2name = {
		MainSiteTasks: "主站任务",
		LiveTasks: "直播任务",
		OtherTasks: "其它任务",
		EnhanceExperience: "体验优化",
		RemoveElement: "移除元素",
		ScriptSettings: "设置"
	};
	var useUIStore = (0, pinia.defineStore)("ui", () => {
		const uiConfig = (0, vue.ref)(Storage.getUiConfig());
		const activeMenuName = (0, vue.computed)(() => index2name[uiConfig.value.activeMenuIndex]);
		const livePlayerRect = (0, vue.ref)({
			top: 0,
			left: 0,
			height: 0,
			width: 0
		});
		const windowScrollPosition = (0, vue.ref)({
			x: 0,
			y: 0
		});
		const panelStyle = (0, vue.computed)(() => ({
			top: `${livePlayerRect.value.top + windowScrollPosition.value.y}px`,
			left: `${livePlayerRect.value.left + windowScrollPosition.value.x}px`,
			height: `${livePlayerRect.value.height}px`,
			width: `${livePlayerRect.value.width * uiConfig.value.panelWidthPercent / 100}px`
		}));
		const isShowPanelButtonText = (0, vue.computed)(() => uiConfig.value.isShowPanel ? "隐藏控制面板" : "显示控制面板");
		const scrollBarHeight = (0, vue.computed)(() => `${livePlayerRect.value.height - 60}px`);
		function changeCollapse() {
			uiConfig.value.isCollapse = !uiConfig.value.isCollapse;
		}
		function changeShowPanel() {
			uiConfig.value.isShowPanel = !uiConfig.value.isShowPanel;
		}
		function setActiveMenuIndex(index) {
			uiConfig.value.activeMenuIndex = index;
		}
		(0, vue.watch)(uiConfig, lodash.default.debounce((newUiConfig) => Storage.setUiConfig(newUiConfig), 350), { deep: true });
		return {
			isShowPanelButtonText,
			activeMenuName,
			livePlayerRect,
			windowScrollPosition,
			panelStyle,
			scrollBarHeight,
			uiConfig,
			changeCollapse,
			changeShowPanel,
			setActiveMenuIndex
		};
	});
	var PanelAside_vue_vue_type_script_setup_true_lang_default = (0, vue.defineComponent)({
		__name: "PanelAside",
		setup(__props) {
			const uiStore = useUIStore();
			const items = [
				{
					icon: "Tasks",
					title: "每日任务",
					index: "DailyTasks",
					subs: [
						{
							title: "主站任务",
							index: "MainSiteTasks"
						},
						{
							title: "直播任务",
							index: "LiveTasks"
						},
						{
							title: "其它任务",
							index: "OtherTasks"
						}
					]
				},
				{
					icon: "Monitor",
					title: "体验优化",
					index: "EnhanceExperience"
				},
				{
					icon: "Scissor",
					title: "移除元素",
					index: "RemoveElement"
				},
				{
					icon: "Setting",
					title: "设置",
					index: "ScriptSettings"
				}
			];
			return (_ctx, _cache) => {
				const _component_el_icon = (0, vue.resolveComponent)("el-icon");
				const _component_el_menu_item = (0, vue.resolveComponent)("el-menu-item");
				const _component_el_sub_menu = (0, vue.resolveComponent)("el-sub-menu");
				const _component_el_menu = (0, vue.resolveComponent)("el-menu");
				return (0, vue.openBlock)(), (0, vue.createBlock)(_component_el_menu, {
					id: "aside-el-menu",
					"default-active": (0, vue.unref)(uiStore).uiConfig.activeMenuIndex,
					style: (0, vue.normalizeStyle)({ "min-height": (0, vue.unref)(uiStore).scrollBarHeight }),
					collapse: (0, vue.unref)(uiStore).uiConfig.isCollapse,
					"unique-opened": "",
					onSelect: _cache[0] || (_cache[0] = (index) => (0, vue.unref)(uiStore).setActiveMenuIndex(index))
				}, {
					default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(items, (item) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, [item.subs ? ((0, vue.openBlock)(), (0, vue.createBlock)(_component_el_sub_menu, {
							key: item.index,
							index: item.index
						}, {
							title: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_icon, null, {
								default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(item.icon)))]),
								_: 2
							}, 1024), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(item.title), 1)]),
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(item.subs, (subItem) => {
								return (0, vue.openBlock)(), (0, vue.createBlock)(_component_el_menu_item, {
									key: subItem.index,
									index: subItem.index
								}, {
									default: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)(subItem.title), 1)]),
									_: 2
								}, 1032, ["index"]);
							}), 128))]),
							_: 2
						}, 1032, ["index"])) : ((0, vue.openBlock)(), (0, vue.createBlock)(_component_el_menu_item, {
							key: item.index,
							index: item.index
						}, {
							title: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)(item.title), 1)]),
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_icon, null, {
								default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(item.icon)))]),
								_: 2
							}, 1024)]),
							_: 2
						}, 1032, ["index"]))], 64);
					}), 64))]),
					_: 1
				}, 8, [
					"default-active",
					"style",
					"collapse"
				]);
			};
		}
	});
	var _plugin_vue_export_helper_default = (sfc, props) => {
		const target = sfc.__vccOpts || sfc;
		for (const [key, val] of props) target[key] = val;
		return target;
	};
	var PanelAside_default = _plugin_vue_export_helper_default(PanelAside_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-db397d59"]]);
	var _hoisted_1$2 = { class: "title" };
	var PanelHeader_default = _plugin_vue_export_helper_default((0, vue.defineComponent)({
		__name: "PanelHeader",
		setup(__props) {
			const uiStore = useUIStore();
			return (_ctx, _cache) => {
				const _component_el_icon = (0, vue.resolveComponent)("el-icon");
				const _component_el_text = (0, vue.resolveComponent)("el-text");
				return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, [(0, vue.createElementVNode)("div", {
					class: "collapse-btn",
					onClick: _cache[0] || (_cache[0] = (...args) => (0, vue.unref)(uiStore).changeCollapse && (0, vue.unref)(uiStore).changeCollapse(...args))
				}, [(0, vue.unref)(uiStore).uiConfig.isCollapse ? ((0, vue.openBlock)(), (0, vue.createBlock)(_component_el_icon, { key: 0 }, {
					default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(_element_plus_icons_vue.Expand))]),
					_: 1
				})) : ((0, vue.openBlock)(), (0, vue.createBlock)(_component_el_icon, { key: 1 }, {
					default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(_element_plus_icons_vue.Fold))]),
					_: 1
				}))]), (0, vue.createElementVNode)("div", _hoisted_1$2, [(0, vue.createVNode)(_component_el_text, {
					tag: "b",
					class: "header-big-text"
				}, {
					default: (0, vue.withCtx)(() => [..._cache[1] || (_cache[1] = [(0, vue.createTextVNode)("控制面板", -1)])]),
					_: 1
				}), (0, vue.createVNode)(_component_el_text, { class: "header-small-text" }, {
					default: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(uiStore).activeMenuName), 1)]),
					_: 1
				})])], 64);
			};
		}
	}), [["__scopeId", "data-v-848fd8cc"]]);
	var helpInfo = {
		DailyTasks: {
			MainSiteTasks: {
				login: {
					title: "每日登录",
					message: "完成主站的每日登录任务。"
				},
				watch: {
					title: "每日观看视频",
					message: () => (0, vue.h)("p", [(0, vue.h)("div", "完成主站的每日观看视频任务。"), (0, vue.h)("div", "从动态中选取视频观看，会产生观看历史记录。")])
				},
				coin: {
					title: "每日投币",
					message: () => (0, vue.h)("p", [(0, vue.h)("div", "完成主站的每日投币任务。"), (0, vue.h)("div", "从动态中选取视频投币，会根据你今天已经投过的币的数量计算还要投几个币。")])
				},
				share: {
					title: "每日分享视频",
					message: () => (0, vue.h)("p", [(0, vue.h)("div", "完成主站的每日分享视频任务。"), (0, vue.h)("div", "不会真的分享到某处。")])
				}
			},
			LiveTasks: { medalTasks: {
				list: {
					title: "黑白名单 / 排序模式",
					message: () => (0, vue.h)("p", [
						(0, vue.h)("div", "每个直播任务都有自己独立的黑名单或白名单。"),
						(0, vue.h)("ul", [(0, vue.h)("li", [
							(0, vue.h)("span", "黑名单：仅为"),
							(0, vue.h)("strong", "不在"),
							(0, vue.h)("span", "名单中的粉丝勋章执行任务。")
						]), (0, vue.h)("li", [
							(0, vue.h)("span", "白名单：仅为"),
							(0, vue.h)("strong", "在"),
							(0, vue.h)("span", "名单中的粉丝勋章执行任务。")
						])]),
						(0, vue.h)("div", "点击【编辑名单】按钮，然后使用第一列的多选框即可编辑名单中的粉丝勋章。"),
						(0, vue.h)("div", "使用白名单模式时，点击【编辑粉丝勋章名单】窗口右下角的开关即可在【常规模式】和【排序模式】之间切换。"),
						(0, vue.h)("div", "在排序模式下，你可以调整脚本执行任务的粉丝勋章顺序。"),
						(0, vue.h)("ul", [(0, vue.h)("li", "使用鼠标拖拽表格中的行来调整顺序。"), (0, vue.h)("li", "拖拽行至表格的顶部和底部可以触发滚动。")])
					])
				},
				light: {
					title: "点亮熄灭勋章",
					message: () => (0, vue.h)("p", [
						(0, vue.h)("div", "在你的每个已熄灭的粉丝勋章对应的直播间完成点亮任务，从而点亮粉丝勋章。"),
						(0, vue.h)("div", "根据直播间是否开播，脚本会自动选择点亮方式："),
						(0, vue.h)("ol", [(0, vue.h)("li", (0, vue.h)("p", [
							(0, vue.h)("strong", "点赞"),
							(0, vue.h)("div", "对于正在直播的房间，给直播间点赞。"),
							(0, vue.h)("div", "脚本会根据 B 站返回的任务要求自动决定点赞次数。")
						])), (0, vue.h)("li", (0, vue.h)("p", [
							(0, vue.h)("strong", "发送弹幕"),
							(0, vue.h)("div", "对于未开播的房间，发送数条弹幕。"),
							(0, vue.h)("div", "脚本会根据 B 站返回的任务要求自动决定发送条数。发送失败时会自动小幅补发。"),
							(0, vue.h)("div", [
								(0, vue.h)("div", "点击【编辑弹幕】按钮编辑要发送的弹幕，脚本会从中按顺序循环抽取弹幕发送。建议修改默认的弹幕。"),
								(0, vue.h)("div", "部分直播间无法完成该任务，可能的原因有:"),
								(0, vue.h)("ul", [
									(0, vue.h)("li", "你被禁言了"),
									(0, vue.h)("li", "发言有粉丝勋章等级要求"),
									(0, vue.h)("li", "发送的弹幕包含屏蔽词"),
									(0, vue.h)("li", [
										(0, vue.h)("span", "特殊直播间（比如"),
										(0, vue.h)("a", {
											href: "https://live.bilibili.com/54",
											rel: "noreferrer",
											target: "_blank"
										}, "54"),
										(0, vue.h)("span", "）")
									])
								])
							])
						]))]),
						(0, vue.h)("div", [(0, vue.h)("strong", "注意："), (0, vue.h)("ul", [(0, vue.h)("li", "点赞、发弹幕和观看直播任务都会等点亮熄灭勋章任务完成后再执行。"), (0, vue.h)("li", "熄灭的勋章以完成点亮任务的方式被点亮后，通过完成任务获得的亲密度会被储蓄，且储蓄量存在上限（根据观察上限是100）。需要投喂一个粉丝灯牌才能领取这些亲密度。脚本会在控制台日志中提示储蓄的亲密度量以及是否达到上限。")])])
					])
				},
				rounds: {
					title: "跟随每日上限 / 完成目标轮次",
					message: () => (0, vue.h)("p", [
						(0, vue.h)("div", "一轮指通过完成任务获得 +1 亲密度所需的最小操作量。具体值脚本会在运行过程中实时获取。根据观察每轮的操作量如下："),
						(0, vue.h)("ul", [
							(0, vue.h)("li", "点赞：30 次"),
							(0, vue.h)("li", "发弹幕：1 条"),
							(0, vue.h)("li", "观看直播：15 分钟")
						]),
						(0, vue.h)("div", "选择【跟随每日上限】时，脚本会尽量做到任务的当日上限（任务上限也是实时获取的）。"),
						(0, vue.h)("div", "选择【完成目标轮次】可自定义脚本当天至多完成几轮；若填写值超过任务上限，则还是做到任务的当日上限。")
					])
				},
				like: {
					title: "点赞",
					message: () => (0, vue.h)("p", [(0, vue.h)("div", "为已点亮的粉丝勋章完成粉丝团升级任务中的点赞任务。"), (0, vue.h)("ul", [(0, vue.h)("li", "只有在主播开播时点赞才会计入任务进度，因此脚本默认只给正在直播的主播点赞。"), (0, vue.h)("li", "根据观察每个账号一天最多进行 5000 次有效点赞（能完成任务的点赞），达到点赞上限后点赞任务视为完成。")])])
				},
				likeWaitUntilLiving: {
					title: "等待开播后再点赞",
					message: () => (0, vue.h)("p", [(0, vue.h)("div", "开启该功能后，对于尚未开播的直播间，脚本会等主播开播后再点赞。关闭时会直接跳过。")])
				},
				danmu: {
					title: "发弹幕",
					message: () => (0, vue.h)("p", [(0, vue.h)("div", "为已点亮的粉丝勋章完成粉丝团升级任务中的发弹幕任务。"), (0, vue.h)("ul", [(0, vue.h)("li", "点击【编辑弹幕】按钮编辑要发送的弹幕，脚本会从中按顺序循环抽取弹幕发送。建议修改默认的弹幕。"), (0, vue.h)("li", "弹幕发送失败（比如被屏蔽词拦截）会自动小幅补发。")])])
				},
				danmuWaitUntilNotLiving: {
					title: "等待下播后再发弹幕",
					message: () => (0, vue.h)("p", [
						(0, vue.h)("div", "此选项只有在开启【仅在未开播的直播间发弹幕】后才会生效。"),
						(0, vue.h)("div", "只开启【仅在未开播的直播间发弹幕】时，脚本会直接跳过当前开播中的直播间。"),
						(0, vue.h)("div", "此时再开启【等待下播后再发弹幕】，脚本会等直播中的主播下播后再发弹幕。")
					])
				},
				watch: {
					title: "观看直播",
					message: () => (0, vue.h)("p", [
						(0, vue.h)("div", "为已点亮的粉丝勋章完成完成粉丝团升级任务中的观看直播任务。"),
						(0, vue.h)("ul", [(0, vue.h)("li", "部分直播间因为没有设置直播分区导致任务无法完成。"), (0, vue.h)("li", "主播当前是否开播不会影响该任务的完成。")]),
						(0, vue.h)("div", [(0, vue.h)("strong", "注意："), (0, vue.h)("span", "使用本功能时不能以任何方式观看直播（网页、APP、电视），否则可能无法获得任何亲密度。")])
					])
				}
			} },
			OtherTasks: {
				silverToCoin: {
					title: "银瓜子换硬币",
					message: () => (0, vue.h)("p", [(0, vue.h)("div", "把银瓜子兑换为硬币。"), (0, vue.h)("div", "具体兑换规则请点击直播间页面右下角的“电池图标→银瓜子商店”查看。")])
				},
				coinToSilver: {
					title: "硬币换银瓜子",
					message: () => (0, vue.h)("p", [(0, vue.h)("div", "把硬币兑换为银瓜子。"), (0, vue.h)("div", "具体兑换规则请点击直播间页面右下角的“电池图标→银瓜子商店”查看。")])
				},
				getYearVipPrivilege: {
					title: "领取年度大会员权益",
					message: () => (0, vue.h)("p", [(0, vue.h)("div", "自动领取年度大会员权益。"), (0, vue.h)("div", [
						(0, vue.h)("span", "具体权益请前往"),
						(0, vue.h)("a", {
							href: "https://account.bilibili.com/account/big/myPackage",
							rel: "noreferrer",
							target: "_blank"
						}, "卡券包"),
						(0, vue.h)("span", "查看。")
					])])
				}
			}
		},
		EnhanceExperience: {
			switchLiveStreamQuality: {
				title: "自动切换画质",
				message: () => (0, vue.h)("p", [(0, vue.h)("div", "打开直播间后自动把播放器切换到目标画质。"), (0, vue.h)("div", "如果目标画质不存在，先查找无HDR版本的画质，仍没有则使用B站的默认画质。")])
			},
			banp2p: {
				title: "禁用P2P",
				message: () => (0, vue.h)("p", [(0, vue.h)("div", "禁用直播流的P2P上传/下载"), (0, vue.h)("div", "B站使用WebRTC技术把许多浏览器点对点（P2P）地连接起来，实现视频流和音频流的传输。这样做是为了减轻B站服务器的压力，但是会占用你一定的上行带宽（大约几百KB每秒）。如果你不想被占用上行带宽，可以开启该功能。若开启后发现观看直播时有明显卡顿，请关闭。")])
			},
			noReport: {
				title: "拦截日志数据上报",
				message: () => (0, vue.h)("p", [(0, vue.h)("div", "禁止B站上报日志数据。"), (0, vue.h)("div", [
					(0, vue.h)("span", "B站会实时地上报大量日志信息，比如直播观看情况、代码报错等等。开启本功能后绝大多数日志上报都会被劫持或拦截并返回一个成功的响应。相比于带有广告拦截功能的浏览器拓展，比如"),
					(0, vue.h)("a", {
						href: "https://github.com/uBlockOrigin/uBOL-home",
						rel: "noreferrer",
						target: "_blank"
					}, "uBlock Origin Lite"),
					(0, vue.h)("span", "，本功能会通过劫持的方式从根源上阻止部分日志上报，并模拟成功的响应来尽可能地减少B站代码的报错。理论上来说这样做会有更好的性能表现。")
				])])
			},
			noSleep: {
				title: "屏蔽挂机检测",
				message: () => (0, vue.h)("p", [(0, vue.h)("div", "屏蔽B站直播间的挂机检测。"), (0, vue.h)("div", "如果长时间没有操作，会提示“检测到您已离开当前屏幕，倒计时后即将暂停播放”。此外切换标签页或把浏览器切到后台导致直播间页面不可见时，播放器可能会自动切换到低画质或暂停播放。开启本功能即可避免这类情况。")])
			},
			invisibility: {
				title: "隐身入场",
				message: () => (0, vue.h)("p", [(0, vue.h)("div", "进入直播间时其他人不会收到提示，但还是会出现在高能用户榜单上。")])
			}
		},
		RemoveElement: {
			removePKBox: {
				title: "移除大乱斗元素",
				message: "移除直播间的大乱斗元素（进度条，弹出的提示等）。"
			},
			removeLiveWaterMark: {
				title: "移除直播间水印",
				message: "移除直播画面左上角的水印。"
			},
			removeShopPopover: {
				title: "移除直播间小橙车弹窗",
				message: "移除直播间左上角的小橙车弹窗。"
			},
			removeGameParty: {
				title: "移除直播间幻星派对标志",
				message: "移除直播间右下角的幻星派对标志。"
			},
			removeGiftPopover: {
				title: "移除礼物赠送提示弹窗",
				message: "移除直播间右下角的礼物赠送提示弹窗（赠送一个牛蛙牛蛙支持主播）和粉丝勋章过期后随机出现在聊天框上的送礼点亮勋章提醒（你和xxx的灯牌已熄灭，一键点亮（1电池））。"
			},
			removeMicPopover: {
				title: "移除连麦状态提示",
				message: "移除直播间左上角的连麦提示弹窗（连线功能只能在手机端使用，快使用手机登录吧～）。"
			},
			removeComboCard: {
				title: "移除直播间相同弹幕连续提示",
				message: "移除直播间相同弹幕连续提示。"
			},
			removeHeaderStuff: {
				title: "移除直播画面上方杂项",
				message: () => (0, vue.h)("p", [(0, vue.h)("div", "移除直播画面上方各种杂七杂八的东西，比如排行榜、活动轮播图等。"), (0, vue.h)("div", [(0, vue.h)("strong", "注意："), (0, vue.h)("span", "超能粉丝节活动入口会被该功能移除。")])])
			},
			removeFlipView: {
				title: "移除礼物栏下方广告",
				message: "移除礼物栏下方广告。"
			},
			removeLiveMosaic: {
				title: "移除直播间马赛克",
				message: "移除部分直播间特有的马赛克。"
			}
		}
	};
	var MainSiteTasks_default = (0, vue.defineComponent)({
		__name: "MainSiteTasks",
		setup(__props) {
			const moduleStore = useModuleStore();
			const config = moduleStore.moduleConfig.DailyTasks.MainSiteTasks;
			const status = moduleStore.moduleStatus.DailyTasks.MainSiteTasks;
			const reset = moduleStore.moduleReset.DailyTasks.MainSiteTasks;
			return (_ctx, _cache) => {
				const _component_el_switch = (0, vue.resolveComponent)("el-switch");
				const _component_Info = (0, vue.resolveComponent)("Info");
				const _component_TaskStatus = (0, vue.resolveComponent)("TaskStatus");
				const _component_el_space = (0, vue.resolveComponent)("el-space");
				const _component_el_row = (0, vue.resolveComponent)("el-row");
				const _component_el_option = (0, vue.resolveComponent)("el-option");
				const _component_el_select = (0, vue.resolveComponent)("el-select");
				const _component_el_text = (0, vue.resolveComponent)("el-text");
				const _component_el_divider = (0, vue.resolveComponent)("el-divider");
				const _component_el_link = (0, vue.resolveComponent)("el-link");
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", null, [
					(0, vue.createVNode)(_component_el_row, null, {
						default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
							wrap: "",
							size: [8, 0]
						}, {
							default: (0, vue.withCtx)(() => [
								(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).login.enabled,
									"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(config).login.enabled = $event),
									"active-text": "每日登录"
								}, null, 8, ["modelValue"]),
								(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.MainSiteTasks.login }, null, 8, ["item"]),
								(0, vue.createVNode)(_component_TaskStatus, {
									status: (0, vue.unref)(status).login,
									onClick: (0, vue.unref)(reset).login
								}, null, 8, ["status", "onClick"])
							]),
							_: 1
						})]),
						_: 1
					}),
					(0, vue.createVNode)(_component_el_row, null, {
						default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
							wrap: "",
							size: [8, 0]
						}, {
							default: (0, vue.withCtx)(() => [
								(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).watch.enabled,
									"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(config).watch.enabled = $event),
									"active-text": "每日观看视频"
								}, null, 8, ["modelValue"]),
								(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.MainSiteTasks.watch }, null, 8, ["item"]),
								(0, vue.createVNode)(_component_TaskStatus, {
									status: (0, vue.unref)(status).watch,
									onClick: (0, vue.unref)(reset).watch
								}, null, 8, ["status", "onClick"])
							]),
							_: 1
						})]),
						_: 1
					}),
					(0, vue.createVNode)(_component_el_row, null, {
						default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
							wrap: "",
							size: [8, 0]
						}, {
							default: (0, vue.withCtx)(() => [
								(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).coin.enabled,
									"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(config).coin.enabled = $event),
									"active-text": "每日投币"
								}, null, 8, ["modelValue"]),
								(0, vue.createVNode)(_component_el_select, {
									modelValue: (0, vue.unref)(config).coin.num,
									"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => (0, vue.unref)(config).coin.num = $event),
									placeholder: "Select",
									style: { "width": "64px" }
								}, {
									default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(5, (i) => {
										return (0, vue.createVNode)(_component_el_option, {
											key: i,
											label: i,
											value: i
										}, null, 8, ["label", "value"]);
									}), 64))]),
									_: 1
								}, 8, ["modelValue"]),
								(0, vue.createVNode)(_component_el_text, null, {
									default: (0, vue.withCtx)(() => [..._cache[5] || (_cache[5] = [(0, vue.createTextVNode)("个", -1)])]),
									_: 1
								}),
								(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.MainSiteTasks.coin }, null, 8, ["item"]),
								(0, vue.createVNode)(_component_TaskStatus, {
									status: (0, vue.unref)(status).coin,
									onClick: (0, vue.unref)(reset).coin
								}, null, 8, ["status", "onClick"])
							]),
							_: 1
						})]),
						_: 1
					}),
					(0, vue.createVNode)(_component_el_row, null, {
						default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
							wrap: "",
							size: [8, 0]
						}, {
							default: (0, vue.withCtx)(() => [
								(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).share.enabled,
									"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => (0, vue.unref)(config).share.enabled = $event),
									"active-text": "每日分享视频"
								}, null, 8, ["modelValue"]),
								(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.MainSiteTasks.share }, null, 8, ["item"]),
								(0, vue.createVNode)(_component_TaskStatus, {
									status: (0, vue.unref)(status).share,
									onClick: (0, vue.unref)(reset).share
								}, null, 8, ["status", "onClick"])
							]),
							_: 1
						})]),
						_: 1
					}),
					(0, vue.createVNode)(_component_el_divider),
					(0, vue.createVNode)(_component_el_row, null, {
						default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_text, null, {
							default: (0, vue.withCtx)(() => [
								(0, vue.createVNode)(_component_el_text, null, {
									default: (0, vue.withCtx)(() => [..._cache[6] || (_cache[6] = [(0, vue.createTextVNode)("  主站每日任务的完成情况可在", -1)])]),
									_: 1
								}),
								(0, vue.createVNode)(_component_el_link, {
									rel: "noreferrer",
									type: "primary",
									href: "https://account.bilibili.com/account/home",
									target: "_blank",
									style: { "vertical-align": "unset" }
								}, {
									default: (0, vue.withCtx)(() => [..._cache[7] || (_cache[7] = [(0, vue.createTextVNode)("个人中心", -1)])]),
									_: 1
								}),
								(0, vue.createVNode)(_component_el_text, null, {
									default: (0, vue.withCtx)(() => [..._cache[8] || (_cache[8] = [(0, vue.createTextVNode)("查看。", -1)])]),
									_: 1
								}),
								(0, vue.createVNode)(_component_el_text, null, {
									default: (0, vue.withCtx)(() => [..._cache[9] || (_cache[9] = [(0, vue.createTextVNode)("数据更新可能有一定的延时。", -1)])]),
									_: 1
								})
							]),
							_: 1
						})]),
						_: 1
					})
				]);
			};
		}
	});
	var _hoisted_1$1 = { class: "avatar-wrap" };
	var __default__ = (0, vue.defineComponent)({ components: {
		MainSiteTasks: MainSiteTasks_default,
		LiveTasks: _plugin_vue_export_helper_default((0, vue.defineComponent)({
			__name: "LiveTasks",
			setup(__props) {
				const TASK_LABELS = {
					light: "点亮熄灭勋章",
					like: "点赞",
					danmu: "发弹幕",
					watch: "观看直播"
				};
				const moduleStore = useModuleStore();
				const biliStore = useBiliStore();
				const uiStore = useUIStore();
				const emoticonMode = useExtStore().extConfig.emoticonMode;
				const emoticonModeOptions = [
					{
						label: "优先表情包（失败回退文字）",
						value: "prefer"
					},
					{
						label: "仅表情包",
						value: "only"
					},
					{
						label: "仅文字弹幕",
						value: "text"
					}
				];
				const medalTableMaxHeight = screen.height * .55;
				const danmuTableMaxHeight = screen.height * .5;
				const config = moduleStore.moduleConfig.DailyTasks.LiveTasks;
				const status = moduleStore.moduleStatus.DailyTasks.LiveTasks;
				const reset = moduleStore.moduleReset.DailyTasks.LiveTasks;
				const medalDanmuPanelVisible = (0, vue.ref)(false);
				const currentEditingDanmuTask = (0, vue.ref)("light");
				const danmuTableData = (0, vue.computed)(() => config.medalTasks[currentEditingDanmuTask.value].danmuList.map((danmu) => {
					return { content: danmu };
				}));
				const handleOpenDanmuPanel = (key) => {
					currentEditingDanmuTask.value = key;
					medalDanmuPanelVisible.value = true;
				};
				const handleEditDanmu = (index, content) => {
					element_plus.ElMessageBox.prompt("请输入弹幕内容", "修改弹幕", {
						confirmButtonText: "确认",
						cancelButtonText: "取消",
						inputPattern: /^.{1,30}$/,
						inputErrorMessage: "弹幕内容不得为空且长度不能超过30",
						inputValue: content,
						lockScroll: false
					}).then(({ value }) => {
						config.medalTasks[currentEditingDanmuTask.value].danmuList[index] = value;
					}).catch(() => {});
				};
				const handleDeleteDanmu = (index) => {
					const list = config.medalTasks[currentEditingDanmuTask.value].danmuList;
					if (list.length === 1) {
						element_plus.ElMessage.warning({
							message: "至少要有一条弹幕",
							appendTo: ".el-dialog"
						});
						return;
					}
					list.splice(index, 1);
				};
				const handleAddDanmu = () => {
					element_plus.ElMessageBox.prompt("请输入新增的弹幕内容", "新增弹幕", {
						confirmButtonText: "确认",
						cancelButtonText: "取消",
						inputPattern: /^.{1,30}$/,
						inputErrorMessage: "弹幕内容不得为空且长度不能超过30",
						lockScroll: false
					}).then(({ value }) => {
						config.medalTasks[currentEditingDanmuTask.value].danmuList.push(value);
					}).catch(() => {});
				};
				const medalInfoPanelVisible = (0, vue.ref)(false);
				const currentEditingTask = (0, vue.ref)("light");
				const currentTaskConfig = (0, vue.computed)(() => config.medalTasks[currentEditingTask.value]);
				const currentTaskLabel = (0, vue.computed)(() => TASK_LABELS[currentEditingTask.value]);
				const currentTaskIsSortMode = (0, vue.computed)({
					get() {
						return uiStore.uiConfig.medalInfoPanelIsSortMode[currentEditingTask.value];
					},
					set(newValue) {
						uiStore.uiConfig.medalInfoPanelIsSortMode[currentEditingTask.value] = newValue;
					}
				});
				const medalInfoTableData = (0, vue.computed)({
					get() {
						const medals = biliStore.filteredFansMedals.map((medal) => ({
							avatar: medal.anchor_info.avatar,
							nick_name: medal.anchor_info.nick_name,
							medal_name: medal.medal.medal_name,
							medal_level: medal.medal.level,
							roomid: medal.room_info.room_id
						}));
						if (currentTaskIsSortMode.value) {
							const taskConf = currentTaskConfig.value;
							const filteredMedals = medals.filter((medal) => taskConf.isWhiteList ? taskConf.roomidList.includes(medal.roomid) : !taskConf.roomidList.includes(medal.roomid));
							const orderMap = arrayToMap(taskConf.roomidList);
							return filteredMedals.sort((a, b) => orderMap.get(a.roomid) - orderMap.get(b.roomid));
						}
						return medals;
					},
					set(newValue) {
						currentTaskConfig.value.roomidList = newValue.map((row) => row.roomid);
					}
				});
				const medalInfoLoading = (0, vue.ref)(false);
				let unwatchFansMedals = () => {};
				const handleEditList = async (key) => {
					currentEditingTask.value = key;
					medalInfoPanelVisible.value = true;
					if (!biliStore.fansMedals) {
						medalInfoLoading.value = true;
						unwatchFansMedals = (0, vue.watch)(() => biliStore.fansMedals, async () => {
							await (0, vue.nextTick)();
							refreshSelection();
						}, { once: true });
						if (!biliStore.fansMedalsMeta.status) moduleStore.rerunModule("Default_FansMedals", true);
					} else {
						await (0, vue.nextTick)();
						refreshSelection();
					}
				};
				const medalInfoTableRef = (0, vue.ref)();
				const refreshSelection = () => {
					medalInfoLoading.value = false;
					if (medalInfoTableData.value.length === 0 || currentTaskIsSortMode.value) return;
					medalInfoTableRef.value?.clearSelection();
					currentTaskConfig.value.roomidList.forEach((roomid) => {
						const row = medalInfoTableData.value.find((row) => row.roomid === roomid);
						if (row) medalInfoTableRef.value?.toggleRowSelection(row, true);
					});
				};
				function handleSelect(selection) {
					currentTaskConfig.value.roomidList = selection.map((row) => row.roomid);
				}
				function handleRowClick(row) {
					if (currentTaskIsSortMode.value) return;
					medalInfoTableRef.value?.toggleRowSelection(row);
					const selection = medalInfoTableRef.value?.getSelectionRows() ?? [];
					currentTaskConfig.value.roomidList = selection.map((row) => row.roomid);
				}
				return (_ctx, _cache) => {
					const _component_el_switch = (0, vue.resolveComponent)("el-switch");
					const _component_el_button = (0, vue.resolveComponent)("el-button");
					const _component_Info = (0, vue.resolveComponent)("Info");
					const _component_TaskStatus = (0, vue.resolveComponent)("TaskStatus");
					const _component_el_space = (0, vue.resolveComponent)("el-space");
					const _component_el_row = (0, vue.resolveComponent)("el-row");
					const _component_el_icon = (0, vue.resolveComponent)("el-icon");
					const _component_el_text = (0, vue.resolveComponent)("el-text");
					const _component_el_option = (0, vue.resolveComponent)("el-option");
					const _component_el_select = (0, vue.resolveComponent)("el-select");
					const _component_el_divider = (0, vue.resolveComponent)("el-divider");
					const _component_el_input_number = (0, vue.resolveComponent)("el-input-number");
					const _component_el_link = (0, vue.resolveComponent)("el-link");
					const _component_el_table_column = (0, vue.resolveComponent)("el-table-column");
					const _component_el_dialog = (0, vue.resolveComponent)("el-dialog");
					const _component_el_image = (0, vue.resolveComponent)("el-image");
					const _directive_loading = (0, vue.resolveDirective)("loading");
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", null, [
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).medalTasks.light.enabled,
										"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(config).medalTasks.light.enabled = $event),
										"active-text": "点亮熄灭勋章"
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_el_button, {
										type: "primary",
										size: "small",
										icon: (0, vue.unref)(_element_plus_icons_vue.Edit),
										onClick: _cache[1] || (_cache[1] = ($event) => handleOpenDanmuPanel("light"))
									}, {
										default: (0, vue.withCtx)(() => [..._cache[35] || (_cache[35] = [(0, vue.createTextVNode)("编辑弹幕 ", -1)])]),
										_: 1
									}, 8, ["icon"]),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.light }, null, 8, ["item"]),
									(0, vue.createVNode)(_component_TaskStatus, {
										status: (0, vue.unref)(status).medalTasks.light,
										onClick: (0, vue.unref)(reset).medalTasks.light
									}, null, 8, ["status", "onClick"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_icon, { color: "var(--el-text-color-secondary)" }, {
										default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(_element_plus_icons_vue.SemiSelect))]),
										_: 1
									}),
									(0, vue.createVNode)(_component_el_text, null, {
										default: (0, vue.withCtx)(() => [..._cache[36] || (_cache[36] = [(0, vue.createTextVNode)("弹幕模式", -1)])]),
										_: 1
									}),
									(0, vue.createVNode)(_component_el_select, {
										modelValue: (0, vue.unref)(emoticonMode).light,
										"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(emoticonMode).light = $event),
										size: "small",
										style: { "width": "205px" }
									}, {
										default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(emoticonModeOptions, (opt) => {
											return (0, vue.createVNode)(_component_el_option, {
												key: opt.value,
												label: opt.label,
												value: opt.value
											}, null, 8, ["label", "value"]);
										}), 64))]),
										_: 1
									}, 8, ["modelValue"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).medalTasks.light.isWhiteList,
										"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => (0, vue.unref)(config).medalTasks.light.isWhiteList = $event),
										"active-text": "白名单",
										"inactive-text": "黑名单",
										onChange: _cache[4] || (_cache[4] = (val) => !val && ((0, vue.unref)(uiStore).uiConfig.medalInfoPanelIsSortMode.light = false))
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_el_button, {
										type: "primary",
										size: "small",
										icon: (0, vue.unref)(_element_plus_icons_vue.Edit),
										onClick: _cache[5] || (_cache[5] = ($event) => handleEditList("light"))
									}, {
										default: (0, vue.withCtx)(() => [..._cache[37] || (_cache[37] = [(0, vue.createTextVNode)("编辑名单 ", -1)])]),
										_: 1
									}, 8, ["icon"]),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.list }, null, 8, ["item"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_divider),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).medalTasks.like.enabled,
										"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => (0, vue.unref)(config).medalTasks.like.enabled = $event),
										"active-text": "点赞"
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.like }, null, 8, ["item"]),
									(0, vue.createVNode)(_component_TaskStatus, {
										status: (0, vue.unref)(status).medalTasks.like,
										onClick: (0, vue.unref)(reset).medalTasks.like
									}, null, 8, ["status", "onClick"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_icon, { color: "var(--el-text-color-secondary)" }, {
										default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(_element_plus_icons_vue.SemiSelect))]),
										_: 1
									}),
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).medalTasks.like.useTargetRounds,
										"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => (0, vue.unref)(config).medalTasks.like.useTargetRounds = $event),
										"inactive-text": "跟随每日上限",
										"active-text": "完成目标轮次"
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_el_input_number, {
										class: "round-input",
										modelValue: (0, vue.unref)(config).medalTasks.like.targetRounds,
										"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => (0, vue.unref)(config).medalTasks.like.targetRounds = $event),
										min: 1,
										step: 1,
										"step-strictly": "",
										controls: false,
										disabled: !(0, vue.unref)(config).medalTasks.like.useTargetRounds
									}, null, 8, ["modelValue", "disabled"]),
									(0, vue.createVNode)(_component_el_text, null, {
										default: (0, vue.withCtx)(() => [..._cache[38] || (_cache[38] = [(0, vue.createTextVNode)("轮", -1)])]),
										_: 1
									}),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.rounds }, null, 8, ["item"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_icon, { color: "var(--el-text-color-secondary)" }, {
										default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(_element_plus_icons_vue.SemiSelect))]),
										_: 1
									}),
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).medalTasks.like.waitUntilLiving,
										"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => (0, vue.unref)(config).medalTasks.like.waitUntilLiving = $event),
										"active-text": "等待开播后再点赞"
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.likeWaitUntilLiving }, null, 8, ["item"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).medalTasks.like.isWhiteList,
										"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => (0, vue.unref)(config).medalTasks.like.isWhiteList = $event),
										"active-text": "白名单",
										"inactive-text": "黑名单",
										onChange: _cache[11] || (_cache[11] = (val) => !val && ((0, vue.unref)(uiStore).uiConfig.medalInfoPanelIsSortMode.like = false))
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_el_button, {
										type: "primary",
										size: "small",
										icon: (0, vue.unref)(_element_plus_icons_vue.Edit),
										onClick: _cache[12] || (_cache[12] = ($event) => handleEditList("like"))
									}, {
										default: (0, vue.withCtx)(() => [..._cache[39] || (_cache[39] = [(0, vue.createTextVNode)("编辑名单 ", -1)])]),
										_: 1
									}, 8, ["icon"]),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.list }, null, 8, ["item"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_divider),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).medalTasks.danmu.enabled,
										"onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => (0, vue.unref)(config).medalTasks.danmu.enabled = $event),
										"active-text": "发弹幕"
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_el_button, {
										type: "primary",
										size: "small",
										icon: (0, vue.unref)(_element_plus_icons_vue.Edit),
										onClick: _cache[14] || (_cache[14] = ($event) => handleOpenDanmuPanel("danmu"))
									}, {
										default: (0, vue.withCtx)(() => [..._cache[40] || (_cache[40] = [(0, vue.createTextVNode)("编辑弹幕 ", -1)])]),
										_: 1
									}, 8, ["icon"]),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.danmu }, null, 8, ["item"]),
									(0, vue.createVNode)(_component_TaskStatus, {
										status: (0, vue.unref)(status).medalTasks.danmu,
										onClick: (0, vue.unref)(reset).medalTasks.danmu
									}, null, 8, ["status", "onClick"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_icon, { color: "var(--el-text-color-secondary)" }, {
										default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(_element_plus_icons_vue.SemiSelect))]),
										_: 1
									}),
									(0, vue.createVNode)(_component_el_text, null, {
										default: (0, vue.withCtx)(() => [..._cache[41] || (_cache[41] = [(0, vue.createTextVNode)("弹幕模式", -1)])]),
										_: 1
									}),
									(0, vue.createVNode)(_component_el_select, {
										modelValue: (0, vue.unref)(emoticonMode).danmu,
										"onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => (0, vue.unref)(emoticonMode).danmu = $event),
										size: "small",
										style: { "width": "205px" }
									}, {
										default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(emoticonModeOptions, (opt) => {
											return (0, vue.createVNode)(_component_el_option, {
												key: opt.value,
												label: opt.label,
												value: opt.value
											}, null, 8, ["label", "value"]);
										}), 64))]),
										_: 1
									}, 8, ["modelValue"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_icon, { color: "var(--el-text-color-secondary)" }, {
										default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(_element_plus_icons_vue.SemiSelect))]),
										_: 1
									}),
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).medalTasks.danmu.useTargetRounds,
										"onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => (0, vue.unref)(config).medalTasks.danmu.useTargetRounds = $event),
										"inactive-text": "跟随每日上限",
										"active-text": "完成目标轮次"
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_el_input_number, {
										class: "round-input",
										modelValue: (0, vue.unref)(config).medalTasks.danmu.targetRounds,
										"onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => (0, vue.unref)(config).medalTasks.danmu.targetRounds = $event),
										min: 1,
										step: 1,
										"step-strictly": "",
										controls: false,
										disabled: !(0, vue.unref)(config).medalTasks.danmu.useTargetRounds
									}, null, 8, ["modelValue", "disabled"]),
									(0, vue.createVNode)(_component_el_text, null, {
										default: (0, vue.withCtx)(() => [..._cache[42] || (_cache[42] = [(0, vue.createTextVNode)("轮", -1)])]),
										_: 1
									}),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.rounds }, null, 8, ["item"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_icon, { color: "var(--el-text-color-secondary)" }, {
									default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(_element_plus_icons_vue.SemiSelect))]),
									_: 1
								}), (0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).medalTasks.danmu.onlyWhenNotLiving,
									"onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => (0, vue.unref)(config).medalTasks.danmu.onlyWhenNotLiving = $event),
									"active-text": "仅在未开播的直播间发弹幕"
								}, null, 8, ["modelValue"])]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_icon, { color: "var(--el-text-color-secondary)" }, {
										default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(_element_plus_icons_vue.SemiSelect))]),
										_: 1
									}),
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).medalTasks.danmu.waitUntilNotLiving,
										"onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => (0, vue.unref)(config).medalTasks.danmu.waitUntilNotLiving = $event),
										"active-text": "等待下播后再发弹幕",
										disabled: !(0, vue.unref)(config).medalTasks.danmu.onlyWhenNotLiving
									}, null, 8, ["modelValue", "disabled"]),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.danmuWaitUntilNotLiving }, null, 8, ["item"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).medalTasks.danmu.isWhiteList,
										"onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => (0, vue.unref)(config).medalTasks.danmu.isWhiteList = $event),
										"active-text": "白名单",
										"inactive-text": "黑名单",
										onChange: _cache[21] || (_cache[21] = (val) => !val && ((0, vue.unref)(uiStore).uiConfig.medalInfoPanelIsSortMode.danmu = false))
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_el_button, {
										type: "primary",
										size: "small",
										icon: (0, vue.unref)(_element_plus_icons_vue.Edit),
										onClick: _cache[22] || (_cache[22] = ($event) => handleEditList("danmu"))
									}, {
										default: (0, vue.withCtx)(() => [..._cache[43] || (_cache[43] = [(0, vue.createTextVNode)("编辑名单 ", -1)])]),
										_: 1
									}, 8, ["icon"]),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.list }, null, 8, ["item"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_divider),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).medalTasks.watch.enabled,
										"onUpdate:modelValue": _cache[23] || (_cache[23] = ($event) => (0, vue.unref)(config).medalTasks.watch.enabled = $event),
										"active-text": "观看直播"
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.watch }, null, 8, ["item"]),
									(0, vue.createVNode)(_component_TaskStatus, {
										status: (0, vue.unref)(status).medalTasks.watch,
										onClick: (0, vue.unref)(reset).medalTasks.watch
									}, null, 8, ["status", "onClick"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_icon, { color: "var(--el-text-color-secondary)" }, {
										default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(_element_plus_icons_vue.SemiSelect))]),
										_: 1
									}),
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).medalTasks.watch.useTargetRounds,
										"onUpdate:modelValue": _cache[24] || (_cache[24] = ($event) => (0, vue.unref)(config).medalTasks.watch.useTargetRounds = $event),
										"inactive-text": "跟随每日上限",
										"active-text": "完成目标轮次"
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_el_input_number, {
										class: "round-input",
										modelValue: (0, vue.unref)(config).medalTasks.watch.targetRounds,
										"onUpdate:modelValue": _cache[25] || (_cache[25] = ($event) => (0, vue.unref)(config).medalTasks.watch.targetRounds = $event),
										min: 1,
										step: 1,
										"step-strictly": "",
										controls: false,
										disabled: !(0, vue.unref)(config).medalTasks.watch.useTargetRounds
									}, null, 8, ["modelValue", "disabled"]),
									(0, vue.createVNode)(_component_el_text, null, {
										default: (0, vue.withCtx)(() => [..._cache[44] || (_cache[44] = [(0, vue.createTextVNode)("轮", -1)])]),
										_: 1
									}),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.rounds }, null, 8, ["item"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).medalTasks.watch.isWhiteList,
										"onUpdate:modelValue": _cache[26] || (_cache[26] = ($event) => (0, vue.unref)(config).medalTasks.watch.isWhiteList = $event),
										"active-text": "白名单",
										"inactive-text": "黑名单",
										onChange: _cache[27] || (_cache[27] = (val) => !val && ((0, vue.unref)(uiStore).uiConfig.medalInfoPanelIsSortMode.watch = false))
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_el_button, {
										type: "primary",
										size: "small",
										icon: (0, vue.unref)(_element_plus_icons_vue.Edit),
										onClick: _cache[28] || (_cache[28] = ($event) => handleEditList("watch"))
									}, {
										default: (0, vue.withCtx)(() => [..._cache[45] || (_cache[45] = [(0, vue.createTextVNode)("编辑名单 ", -1)])]),
										_: 1
									}, 8, ["icon"]),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.list }, null, 8, ["item"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_divider),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [
								(0, vue.createVNode)(_component_el_text, null, {
									default: (0, vue.withCtx)(() => [..._cache[46] || (_cache[46] = [(0, vue.createTextVNode)("粉丝团任务相关信息可在", -1)])]),
									_: 1
								}),
								(0, vue.createVNode)(_component_el_link, {
									rel: "noreferrer",
									type: "primary",
									href: "https://link.bilibili.com/p/help/index#/audience-fans-medal",
									target: "_blank"
								}, {
									default: (0, vue.withCtx)(() => [..._cache[47] || (_cache[47] = [(0, vue.createTextVNode)("帮助中心 ", -1)])]),
									_: 1
								}),
								(0, vue.createVNode)(_component_el_text, null, {
									default: (0, vue.withCtx)(() => [..._cache[48] || (_cache[48] = [(0, vue.createTextVNode)("查看。", -1)])]),
									_: 1
								})
							]),
							_: 1
						}),
						_cache[52] || (_cache[52] = (0, vue.createElementVNode)("br", null, null, -1)),
						(0, vue.createVNode)(_component_el_dialog, {
							modelValue: medalDanmuPanelVisible.value,
							"onUpdate:modelValue": _cache[29] || (_cache[29] = ($event) => medalDanmuPanelVisible.value = $event),
							title: `编辑弹幕内容 - ${TASK_LABELS[currentEditingDanmuTask.value]}`,
							"lock-scroll": false,
							width: "40%"
						}, {
							footer: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_button, {
								type: "primary",
								onClick: handleAddDanmu
							}, {
								default: (0, vue.withCtx)(() => [..._cache[51] || (_cache[51] = [(0, vue.createTextVNode)("新增弹幕", -1)])]),
								_: 1
							})]),
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(element_plus.ElTable), {
								data: danmuTableData.value,
								"max-height": danmuTableMaxHeight
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_table_column, {
										type: "index",
										width: "80"
									}),
									(0, vue.createVNode)(_component_el_table_column, {
										prop: "content",
										label: "弹幕内容"
									}),
									(0, vue.createVNode)(_component_el_table_column, {
										label: "操作",
										width: "220",
										align: "center"
									}, {
										default: (0, vue.withCtx)((scope) => [(0, vue.createVNode)(_component_el_button, {
											text: "",
											icon: (0, vue.unref)(_element_plus_icons_vue.Edit),
											onClick: ($event) => handleEditDanmu(scope.$index, scope.row.content)
										}, {
											default: (0, vue.withCtx)(() => [..._cache[49] || (_cache[49] = [(0, vue.createTextVNode)(" 修改 ", -1)])]),
											_: 1
										}, 8, ["icon", "onClick"]), (0, vue.createVNode)(_component_el_button, {
											text: "",
											icon: (0, vue.unref)(_element_plus_icons_vue.Delete),
											type: "danger",
											onClick: ($event) => handleDeleteDanmu(scope.$index)
										}, {
											default: (0, vue.withCtx)(() => [..._cache[50] || (_cache[50] = [(0, vue.createTextVNode)(" 删除 ", -1)])]),
											_: 1
										}, 8, ["icon", "onClick"])]),
										_: 1
									})
								]),
								_: 1
							}, 8, ["data"])]),
							_: 1
						}, 8, ["modelValue", "title"]),
						(0, vue.createVNode)(_component_el_dialog, {
							modelValue: medalInfoPanelVisible.value,
							"onUpdate:modelValue": _cache[34] || (_cache[34] = ($event) => medalInfoPanelVisible.value = $event),
							title: `编辑粉丝勋章名单 - ${currentTaskLabel.value}`,
							"lock-scroll": false,
							onClose: (0, vue.unref)(unwatchFansMedals)
						}, {
							footer: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_switch, {
								modelValue: currentTaskIsSortMode.value,
								"onUpdate:modelValue": _cache[32] || (_cache[32] = ($event) => currentTaskIsSortMode.value = $event),
								disabled: !currentTaskConfig.value.isWhiteList,
								"inactive-text": "常规模式",
								"active-text": "排序模式",
								onChange: _cache[33] || (_cache[33] = (val) => !val && (0, vue.nextTick)(() => refreshSelection()))
							}, null, 8, ["modelValue", "disabled"])]),
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(vue_draggable_plus.VueDraggable), {
								modelValue: medalInfoTableData.value,
								"onUpdate:modelValue": _cache[31] || (_cache[31] = ($event) => medalInfoTableData.value = $event),
								target: "#draggable-fans-medal-table table tbody",
								disabled: !currentTaskIsSortMode.value,
								animation: 150,
								"scroll-sensitivity": 36,
								"scroll-speed": 8
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(element_plus.ElTable), {
									id: "draggable-fans-medal-table",
									ref_key: "medalInfoTableRef",
									ref: medalInfoTableRef,
									data: medalInfoTableData.value,
									"max-height": medalTableMaxHeight,
									"empty-text": "没有粉丝勋章",
									"row-key": (row) => row.roomid.toString(),
									onSelect: handleSelect,
									onSelectAll: handleSelect,
									onRowClick: handleRowClick
								}, {
									default: (0, vue.withCtx)(() => [
										!currentTaskIsSortMode.value ? ((0, vue.openBlock)(), (0, vue.createBlock)(_component_el_table_column, {
											key: 0,
											type: "selection",
											align: "center",
											width: "80"
										})) : ((0, vue.openBlock)(), (0, vue.createBlock)(_component_el_table_column, {
											key: 1,
											type: "index",
											align: "center",
											width: "80"
										})),
										(0, vue.createVNode)(_component_el_table_column, {
											prop: "avatar",
											label: "头像",
											width: "100"
										}, {
											default: (0, vue.withCtx)((scope) => [(0, vue.createElementVNode)("div", _hoisted_1$1, [(0, vue.createVNode)(_component_el_image, {
												src: scope.row.avatar,
												loading: "lazy",
												referrerpolicy: "origin",
												class: "avatar"
											}, {
												error: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_image, {
													src: "//i0.hdslb.com/bfs/face/member/noface.jpg",
													referrerpolicy: "origin",
													class: "avatar"
												})]),
												_: 1
											}, 8, ["src"])])]),
											_: 1
										}),
										(0, vue.createVNode)(_component_el_table_column, {
											prop: "nick_name",
											label: "昵称"
										}),
										(0, vue.createVNode)(_component_el_table_column, {
											prop: "medal_name",
											label: "粉丝勋章"
										}),
										(0, vue.createVNode)(_component_el_table_column, {
											prop: "medal_level",
											label: "等级",
											width: "80"
										}),
										(0, vue.createVNode)(_component_el_table_column, {
											prop: "roomid",
											label: "房间号"
										}, {
											default: (0, vue.withCtx)((scope) => [(0, vue.createVNode)(_component_el_link, {
												href: "https://live.bilibili.com/" + scope.row.roomid + "?visit_id=",
												rel: "noreferrer",
												type: "primary",
												target: "_blank",
												onClick: _cache[30] || (_cache[30] = (0, vue.withModifiers)(() => {}, ["stop"]))
											}, {
												default: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)(scope.row.roomid), 1)]),
												_: 2
											}, 1032, ["href"])]),
											_: 1
										})
									]),
									_: 1
								}, 8, ["data", "row-key"])), [[_directive_loading, medalInfoLoading.value]])]),
								_: 1
							}, 8, ["modelValue", "disabled"])]),
							_: 1
						}, 8, [
							"modelValue",
							"title",
							"onClose"
						])
					]);
				};
			}
		}), [["__scopeId", "data-v-8e054db6"]]),
		OtherTasks: (0, vue.defineComponent)({
			__name: "OtherTasks",
			setup(__props) {
				const moduleStore = useModuleStore();
				const config = moduleStore.moduleConfig.DailyTasks.OtherTasks;
				const status = moduleStore.moduleStatus.DailyTasks.OtherTasks;
				const reset = moduleStore.moduleReset.DailyTasks.OtherTasks;
				return (_ctx, _cache) => {
					const _component_el_switch = (0, vue.resolveComponent)("el-switch");
					const _component_Info = (0, vue.resolveComponent)("Info");
					const _component_TaskStatus = (0, vue.resolveComponent)("TaskStatus");
					const _component_el_space = (0, vue.resolveComponent)("el-space");
					const _component_el_row = (0, vue.resolveComponent)("el-row");
					const _component_el_text = (0, vue.resolveComponent)("el-text");
					const _component_el_option = (0, vue.resolveComponent)("el-option");
					const _component_el_select = (0, vue.resolveComponent)("el-select");
					const _component_el_divider = (0, vue.resolveComponent)("el-divider");
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", null, [
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, { wrap: "" }, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).silverToCoin.enabled,
										"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(config).silverToCoin.enabled = $event),
										"active-text": "银瓜子换硬币"
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.OtherTasks.silverToCoin }, null, 8, ["item"]),
									(0, vue.createVNode)(_component_TaskStatus, {
										status: (0, vue.unref)(status).silverToCoin,
										onClick: (0, vue.unref)(reset).silverToCoin
									}, null, 8, ["status", "onClick"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).coinToSilver.enabled,
										"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(config).coinToSilver.enabled = $event),
										"active-text": "硬币换银瓜子"
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_el_text, null, {
										default: (0, vue.withCtx)(() => [..._cache[4] || (_cache[4] = [(0, vue.createTextVNode)("花费硬币", -1)])]),
										_: 1
									}),
									(0, vue.createVNode)(_component_el_select, {
										modelValue: (0, vue.unref)(config).coinToSilver.num,
										"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(config).coinToSilver.num = $event),
										placeholder: "Select",
										style: { "width": "64px" }
									}, {
										default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(50, (i) => {
											return (0, vue.createVNode)(_component_el_option, {
												key: i,
												label: i,
												value: i
											}, null, 8, ["label", "value"]);
										}), 64))]),
										_: 1
									}, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_el_text, null, {
										default: (0, vue.withCtx)(() => [..._cache[5] || (_cache[5] = [(0, vue.createTextVNode)("个", -1)])]),
										_: 1
									}),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.OtherTasks.coinToSilver }, null, 8, ["item"]),
									(0, vue.createVNode)(_component_TaskStatus, {
										status: (0, vue.unref)(status).coinToSilver,
										onClick: (0, vue.unref)(reset).coinToSilver
									}, null, 8, ["status", "onClick"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).getYearVipPrivilege.enabled,
										"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => (0, vue.unref)(config).getYearVipPrivilege.enabled = $event),
										"active-text": "领取年度大会员权益"
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).DailyTasks.OtherTasks.getYearVipPrivilege }, null, 8, ["item"]),
									(0, vue.createVNode)(_component_TaskStatus, {
										status: (0, vue.unref)(status).getYearVipPrivilege,
										onClick: (0, vue.unref)(reset).getYearVipPrivilege
									}, null, 8, ["status", "onClick"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_divider)
					]);
				};
			}
		}),
		EnhanceExperience: (0, vue.defineComponent)({
			__name: "EnhanceExperience",
			setup(__props) {
				const config = useModuleStore().moduleConfig.EnhanceExperience;
				const qualityDescList = [
					"原画（HDR）",
					"原画",
					"蓝光",
					"超清",
					"高清"
				];
				if (!qualityDescList.includes(config.switchLiveStreamQuality.qualityDesc)) config.switchLiveStreamQuality.qualityDesc = "原画";
				return (_ctx, _cache) => {
					const _component_el_switch = (0, vue.resolveComponent)("el-switch");
					const _component_el_option = (0, vue.resolveComponent)("el-option");
					const _component_el_select = (0, vue.resolveComponent)("el-select");
					const _component_Info = (0, vue.resolveComponent)("Info");
					const _component_el_space = (0, vue.resolveComponent)("el-space");
					const _component_el_row = (0, vue.resolveComponent)("el-row");
					const _component_el_divider = (0, vue.resolveComponent)("el-divider");
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", null, [
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [
									(0, vue.createVNode)(_component_el_switch, {
										modelValue: (0, vue.unref)(config).switchLiveStreamQuality.enabled,
										"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(config).switchLiveStreamQuality.enabled = $event),
										"active-text": "自动切换画质"
									}, null, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_el_select, {
										modelValue: (0, vue.unref)(config).switchLiveStreamQuality.qualityDesc,
										"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(config).switchLiveStreamQuality.qualityDesc = $event),
										placeholder: "Select",
										style: { "width": "140px" }
									}, {
										default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(qualityDescList, (i) => {
											return (0, vue.createVNode)(_component_el_option, {
												key: i,
												label: i,
												value: i
											}, null, 8, ["label", "value"]);
										}), 64))]),
										_: 1
									}, 8, ["modelValue"]),
									(0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).EnhanceExperience.switchLiveStreamQuality }, null, 8, ["item"])
								]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).banp2p.enabled,
									"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(config).banp2p.enabled = $event),
									"active-text": "禁用P2P"
								}, null, 8, ["modelValue"]), (0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).EnhanceExperience.banp2p }, null, 8, ["item"])]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).noReport.enabled,
									"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => (0, vue.unref)(config).noReport.enabled = $event),
									"active-text": "拦截日志数据上报"
								}, null, 8, ["modelValue"]), (0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).EnhanceExperience.noReport }, null, 8, ["item"])]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).noSleep.enabled,
									"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => (0, vue.unref)(config).noSleep.enabled = $event),
									"active-text": "屏蔽挂机检测"
								}, null, 8, ["modelValue"]), (0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).EnhanceExperience.noSleep }, null, 8, ["item"])]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).invisibility.enabled,
									"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => (0, vue.unref)(config).invisibility.enabled = $event),
									"active-text": "隐身入场"
								}, null, 8, ["modelValue"]), (0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).EnhanceExperience.invisibility }, null, 8, ["item"])]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_divider)
					]);
				};
			}
		}),
		RemoveElement: (0, vue.defineComponent)({
			__name: "RemoveElement",
			setup(__props) {
				const config = useModuleStore().moduleConfig.RemoveElement;
				return (_ctx, _cache) => {
					const _component_el_switch = (0, vue.resolveComponent)("el-switch");
					const _component_Info = (0, vue.resolveComponent)("Info");
					const _component_el_space = (0, vue.resolveComponent)("el-space");
					const _component_el_row = (0, vue.resolveComponent)("el-row");
					const _component_el_divider = (0, vue.resolveComponent)("el-divider");
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", null, [
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).removePKBox.enabled,
									"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(config).removePKBox.enabled = $event),
									"active-text": "移除大乱斗元素"
								}, null, 8, ["modelValue"]), (0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).RemoveElement.removePKBox }, null, 8, ["item"])]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).removeLiveWaterMark.enabled,
									"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(config).removeLiveWaterMark.enabled = $event),
									"active-text": "移除直播间水印"
								}, null, 8, ["modelValue"]), (0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).RemoveElement.removeLiveWaterMark }, null, 8, ["item"])]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).removeShopPopover.enabled,
									"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(config).removeShopPopover.enabled = $event),
									"active-text": "移除直播间小橙车弹窗"
								}, null, 8, ["modelValue"]), (0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).RemoveElement.removeShopPopover }, null, 8, ["item"])]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).removeGameParty.enabled,
									"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => (0, vue.unref)(config).removeGameParty.enabled = $event),
									"active-text": "移除直播间幻星派对标志"
								}, null, 8, ["modelValue"]), (0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).RemoveElement.removeGameParty }, null, 8, ["item"])]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).removeGiftPopover.enabled,
									"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => (0, vue.unref)(config).removeGiftPopover.enabled = $event),
									"active-text": "移除礼物赠送提示弹窗"
								}, null, 8, ["modelValue"]), (0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).RemoveElement.removeGiftPopover }, null, 8, ["item"])]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).removeMicPopover.enabled,
									"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => (0, vue.unref)(config).removeMicPopover.enabled = $event),
									"active-text": "移除连麦状态提示"
								}, null, 8, ["modelValue"]), (0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).RemoveElement.removeMicPopover }, null, 8, ["item"])]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).removeComboCard.enabled,
									"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => (0, vue.unref)(config).removeComboCard.enabled = $event),
									"active-text": "移除直播间相同弹幕连续提示"
								}, null, 8, ["modelValue"]), (0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).RemoveElement.removeComboCard }, null, 8, ["item"])]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).removeHeaderStuff.enabled,
									"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => (0, vue.unref)(config).removeHeaderStuff.enabled = $event),
									"active-text": "移除直播画面上方杂项"
								}, null, 8, ["modelValue"]), (0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).RemoveElement.removeHeaderStuff }, null, 8, ["item"])]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).removeFlipView.enabled,
									"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => (0, vue.unref)(config).removeFlipView.enabled = $event),
									"active-text": "移除礼物栏下方广告"
								}, null, 8, ["modelValue"]), (0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).RemoveElement.removeFlipView }, null, 8, ["item"])]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_row, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
								wrap: "",
								size: [8, 0]
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_switch, {
									modelValue: (0, vue.unref)(config).removeLiveMosaic.enabled,
									"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => (0, vue.unref)(config).removeLiveMosaic.enabled = $event),
									"active-text": "移除直播间马赛克"
								}, null, 8, ["modelValue"]), (0, vue.createVNode)(_component_Info, { item: (0, vue.unref)(helpInfo).RemoveElement.removeLiveMosaic }, null, 8, ["item"])]),
								_: 1
							})]),
							_: 1
						}),
						(0, vue.createVNode)(_component_el_divider)
					]);
				};
			}
		}),
		ScriptSettings: _plugin_vue_export_helper_default((0, vue.defineComponent)({
			__name: "ScriptSettings",
			setup(__props) {
				const uiConfig = useUIStore().uiConfig;
				return (_ctx, _cache) => {
					const _component_el_text = (0, vue.resolveComponent)("el-text");
					const _component_el_slider = (0, vue.resolveComponent)("el-slider");
					const _component_el_space = (0, vue.resolveComponent)("el-space");
					const _component_el_row = (0, vue.resolveComponent)("el-row");
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", null, [(0, vue.createVNode)(_component_el_row, { align: "middle" }, {
						default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_space, {
							wrap: "",
							size: [16, 0]
						}, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_text, { class: "label-text" }, {
								default: (0, vue.withCtx)(() => [..._cache[1] || (_cache[1] = [(0, vue.createTextVNode)("控制面板宽度", -1)])]),
								_: 1
							}), (0, vue.createVNode)(_component_el_slider, {
								modelValue: (0, vue.unref)(uiConfig).panelWidthPercent,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(uiConfig).panelWidthPercent = $event),
								style: { "width": "150px" },
								class: "slider",
								min: 30,
								max: 60
							}, null, 8, ["modelValue"])]),
							_: 1
						})]),
						_: 1
					})]);
				};
			}
		}), [["__scopeId", "data-v-0ed6e292"]])
	} });
	var PanelMain_default = _plugin_vue_export_helper_default((0, vue.defineComponent)({
		...__default__,
		__name: "PanelMain",
		setup(__props) {
			const uiStore = useUIStore();
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createBlock)(vue.Transition, { mode: "out-in" }, {
					default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)(vue.KeepAlive, null, [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)((0, vue.unref)(uiStore).uiConfig.activeMenuIndex)))], 1024))]),
					_: 1
				});
			};
		}
	}), [["__scopeId", "data-v-d6458ff9"]]);
	var App_default = _plugin_vue_export_helper_default((0, vue.defineComponent)({
		__name: "App",
		setup(__props) {
			const uiStore = useUIStore();
			const logger = new Logger("App.vue");
			const isShowPanel = uiStore.uiConfig.isShowPanel;
			uiStore.uiConfig.isShowPanel = false;
			let button = null;
			let buttonAnchor = null;
			function updateButtonPosition() {
				if (!button || !buttonAnchor) return;
				button.style.left = `${buttonAnchor.offsetLeft + buttonAnchor.offsetWidth + 15}px`;
			}
			function syncLivePlayerRect() {
				const rect = livePlayer.getBoundingClientRect();
				uiStore.livePlayerRect.top = rect.top;
				uiStore.livePlayerRect.left = rect.left;
				uiStore.livePlayerRect.height = rect.height;
				uiStore.livePlayerRect.width = rect.width;
				uiStore.windowScrollPosition.x = _unsafeWindow.scrollX;
				uiStore.windowScrollPosition.y = _unsafeWindow.scrollY;
			}
			function buttonOnClick() {
				uiStore.changeShowPanel();
				if (button) button.innerText = uiStore.isShowPanelButtonText;
			}
			const throttleButtonOnClick = lodash.default.throttle(buttonOnClick, 300);
			const livePlayer = dq(".player-section");
			if (livePlayer) {
				syncLivePlayerRect();
				waitForElement(dq("#player-ctnr"), "#head-info-vm > .header-left", 1e4).then((anchor) => {
					buttonAnchor = anchor;
					button = dce("button");
					button.setAttribute("class", "blth-btn");
					button.onclick = throttleButtonOnClick;
					button.innerText = uiStore.isShowPanelButtonText;
					buttonAnchor.after(button);
					updateButtonPosition();
					new ResizeObserver(() => updateButtonPosition()).observe(buttonAnchor);
				}).catch((e) => logger.error(e));
				if (!isSelfTopFrame()) (0, hotkeys_js.default)("alt+b", { element: topFrameDocumentElement() }, throttleButtonOnClick);
				(0, hotkeys_js.default)("alt+b", throttleButtonOnClick);
				window.addEventListener("resize", () => syncLivePlayerRect());
				const observer = new MutationObserver(() => syncLivePlayerRect());
				observer.observe(document.body, { attributes: true });
				observer.observe(document.documentElement, { attributes: true });
				if (isShowPanel) uiStore.uiConfig.isShowPanel = true;
			} else logger.error("livePlayer not found");
			return (_ctx, _cache) => {
				const _component_el_header = (0, vue.resolveComponent)("el-header");
				const _component_el_aside = (0, vue.resolveComponent)("el-aside");
				const _component_el_scrollbar = (0, vue.resolveComponent)("el-scrollbar");
				const _component_el_main = (0, vue.resolveComponent)("el-main");
				const _component_el_container = (0, vue.resolveComponent)("el-container");
				const _component_el_collapse_transition = (0, vue.resolveComponent)("el-collapse-transition");
				return (0, vue.openBlock)(), (0, vue.createBlock)(_component_el_collapse_transition, null, {
					default: (0, vue.withCtx)(() => [(0, vue.withDirectives)((0, vue.createVNode)(_component_el_container, {
						style: (0, vue.normalizeStyle)((0, vue.unref)(uiStore).panelStyle),
						class: "base"
					}, {
						default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_header, { class: "header" }, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(PanelHeader_default)]),
							_: 1
						}), (0, vue.createVNode)(_component_el_container, null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_aside, { class: "aside" }, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(PanelAside_default)]),
								_: 1
							}), (0, vue.createVNode)(_component_el_main, { class: "main" }, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_scrollbar, { height: (0, vue.unref)(uiStore).scrollBarHeight }, {
									default: (0, vue.withCtx)(() => [(0, vue.createVNode)(PanelMain_default, { class: "panel-main" })]),
									_: 1
								}, 8, ["height"])]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					}, 8, ["style"]), [[vue.vShow, (0, vue.unref)(uiStore).uiConfig.isShowPanel]])]),
					_: 1
				});
			};
		}
	}), [["__scopeId", "data-v-6d8e3cff"]]);
	var cssLoader = (name) => _GM_addStyle(_GM_getResourceText(name));
	cssLoader("element-plus/dist/index.css");
	_css("/*! Modified from element-plus/theme-chalk/dark/css-vars.css */\nhtml[lab-style*=dark]{--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;--lightningcss-light: ;--lightningcss-dark:initial;--el-color-primary:#409eff;--el-color-primary-light-3:#3375b9;--el-color-primary-light-5:#2a598a;--el-color-primary-light-7:#213d5b;--el-color-primary-light-8:#1d3043;--el-color-primary-light-9:#18222b;--el-color-primary-dark-2:#66b1ff;--el-color-success:#67c23a;--el-color-success-light-3:#4e8e2f;--el-color-success-light-5:#3e6b27;--el-color-success-light-7:#2d481f;--el-color-success-light-8:#25371c;--el-color-success-light-9:#1c2518;--el-color-success-dark-2:#85ce61;--el-color-warning:#e6a23c;--el-color-warning-light-3:#a77730;--el-color-warning-light-5:#7d5b28;--el-color-warning-light-7:#533f20;--el-color-warning-light-8:#3e301c;--el-color-warning-light-9:#292218;--el-color-warning-dark-2:#ebb563;--el-color-danger:#f56c6c;--el-color-danger-light-3:#b25252;--el-color-danger-light-5:#854040;--el-color-danger-light-7:#582e2e;--el-color-danger-light-8:#412626;--el-color-danger-light-9:#2a1d1d;--el-color-danger-dark-2:#f78989;--el-color-error:#f56c6c;--el-color-error-light-3:#b25252;--el-color-error-light-5:#854040;--el-color-error-light-7:#582e2e;--el-color-error-light-8:#412626;--el-color-error-light-9:#2a1d1d;--el-color-error-dark-2:#f78989;--el-color-info:#909399;--el-color-info-light-3:#6b6d71;--el-color-info-light-5:#525457;--el-color-info-light-7:#393a3c;--el-color-info-light-8:#2d2d2f;--el-color-info-light-9:#202121;--el-color-info-dark-2:#a6a9ad;--el-box-shadow:0px 12px 32px 4px #0000005c, 0px 8px 20px #000000b8;--el-box-shadow-light:0px 0px 12px #000000b8;--el-box-shadow-lighter:0px 0px 6px #000000b8;--el-box-shadow-dark:0px 16px 48px 16px #000000b8, 0px 12px 32px #000, 0px 8px 16px -8px #000;--el-bg-color-page:#0a0a0a;--el-bg-color:#141414;--el-bg-color-overlay:#1d1e1f;--el-text-color-primary:#e5eaf3;--el-text-color-regular:#cfd3dc;--el-text-color-secondary:#a3a6ad;--el-text-color-placeholder:#8d9095;--el-text-color-disabled:#6c6e72;--el-border-color-darker:#636466;--el-border-color-dark:#58585b;--el-border-color:#4c4d4f;--el-border-color-light:#414243;--el-border-color-lighter:#363637;--el-border-color-extra-light:#2b2b2c;--el-fill-color-darker:#424243;--el-fill-color-dark:#39393a;--el-fill-color:#303030;--el-fill-color-light:#262727;--el-fill-color-lighter:#1d1d1d;--el-fill-color-extra-light:#191919;--el-fill-color-blank:#141414;--el-mask-color:#000c;--el-mask-color-extra-light:#0000004d}html[lab-style*=dark] .el-button{--el-button-disabled-text-color:#ffffff80}html[lab-style*=dark] .el-card{--el-card-bg-color:var(--el-bg-color-overlay);--el-fill-color-blank:var(--el-card-bg-color)}html[lab-style*=dark] .el-empty{--el-empty-fill-color-0:var(--el-color-black);--el-empty-fill-color-1:#4b4b52;--el-empty-fill-color-2:#36383d;--el-empty-fill-color-3:#1e1e20;--el-empty-fill-color-4:#262629;--el-empty-fill-color-5:#202124;--el-empty-fill-color-6:#212224;--el-empty-fill-color-7:#1b1c1f;--el-empty-fill-color-8:#1c1d1f;--el-empty-fill-color-9:#18181a}");
	var _sfc_main = {};
	var _hoisted_1 = {
		xmlns: "http://www.w3.org/2000/svg",
		width: "128",
		height: "128",
		class: "icon",
		viewBox: "0 0 1024 1024"
	};
	function _sfc_render(_ctx, _cache) {
		return (0, vue.openBlock)(), (0, vue.createElementBlock)("svg", _hoisted_1, [..._cache[0] || (_cache[0] = [(0, vue.createElementVNode)("path", { d: "M831.825 63.94H191.94c-70.692 0-128 57.308-128 128v639.885c0 70.692 57.308 128 128 128h639.885c70.692 0 128-57.308 128-128V191.94c0-70.692-57.308-128-128-128zM895.885 832a63.835 63.835 0 0 1-63.973 63.886H192.088c-17.112 0-33.27-6.575-45.372-18.676S127.88 849.112 127.88 832V192a64.236 64.236 0 0 1 64.208-64.12h639.824A64.038 64.038 0 0 1 895.885 192v640z" }, null, -1), (0, vue.createElementVNode)("path", { d: "M791.998 351.852H536a31.97 31.97 0 0 0 0 63.94h256a31.97 31.97 0 0 0 0-63.94zm0 256.121H536a31.97 31.97 0 0 0 0 63.94h256a31.97 31.97 0 0 0 0-63.94zm-447.996-79.975c-61.856 0-111.986 50.144-111.986 111.985S282.16 751.97 344.002 751.97s111.985-50.144 111.985-111.986-50.13-111.985-111.985-111.985zm33.982 145.982a48.045 48.045 0 1 1 14.088-33.982 47.746 47.746 0 0 1-14.088 33.986zm39.412-376.586L311.999 402.787l-41.391-41.395a31.97 31.97 0 1 0-45.213 45.213l63.997 64.002a31.97 31.97 0 0 0 45.214 0l128-128a31.97 31.97 0 0 0-45.21-45.213z" }, null, -1)])]);
	}
	var TasksIcon_default = _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render]]);
	var InfoIcon_default = _plugin_vue_export_helper_default((0, vue.defineComponent)({
		__name: "InfoIcon",
		props: { item: {} },
		setup(__props) {
			const props = __props;
			const open = () => {
				const { title, message } = props.item;
				(0, element_plus.ElMessageBox)({
					title,
					message,
					lockScroll: false,
					autofocus: true,
					confirmButtonText: "OK",
					customStyle: { "--el-messagebox-width": "28vw" }
				}).catch(() => {});
			};
			return (_ctx, _cache) => {
				const _component_el_icon = (0, vue.resolveComponent)("el-icon");
				return (0, vue.openBlock)(), (0, vue.createBlock)(_component_el_icon, {
					class: "info-icon",
					onClick: open
				}, {
					default: (0, vue.withCtx)(() => [..._cache[0] || (_cache[0] = [(0, vue.createElementVNode)("svg", {
						xmlns: "http://www.w3.org/2000/svg",
						width: "128",
						height: "128",
						class: "icon",
						viewBox: "0 0 1024 1024"
					}, [(0, vue.createElementVNode)("path", {
						fill: "#276BC0",
						d: "M512.67 959.47c-246.343 0-446.76-200.632-446.76-447.24S266.326 64.98 512.67 64.98s446.76 200.642 446.76 447.25-200.416 447.24-446.76 447.24zm0-829.04c-210.291 0-381.38 171.283-381.38 381.8s171.089 381.79 381.38 381.79 381.381-171.273 381.381-381.79-171.09-381.8-381.38-381.8z"
					}), (0, vue.createElementVNode)("path", {
						fill: "#276BC0",
						d: "M447.29 317.172a63.891 63.959 0 1 0 130.76 0 63.891 63.959 0 1 0-130.76 0Zm64.907 503.047c-30.093 0-54.235-24.416-54.235-54.541V482.062c0-30.126 24.142-54.541 54.235-54.541 30.094 0 54.236 24.416 54.236 54.541v283.616c0 30.125-24.142 54.54-54.236 54.54z"
					})], -1)])]),
					_: 1
				});
			};
		}
	}), [["__scopeId", "data-v-ac1f18ab"]]);
	var TaskStatusIcon_default = _plugin_vue_export_helper_default((0, vue.defineComponent)({
		__name: "TaskStatusIcon",
		props: { status: {} },
		emits: ["click"],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const throttleClick = lodash.default.throttle(() => emit("click"), 1e3);
			const isHovered = (0, vue.ref)(false);
			const isRunning = (0, vue.computed)(() => props.status === "running");
			const isDone = (0, vue.computed)(() => props.status === "done");
			const isError = (0, vue.computed)(() => props.status === "error");
			const iconComponent = (0, vue.computed)(() => {
				if (isRunning.value) return _element_plus_icons_vue.Loading;
				if (isDone.value) return isHovered.value ? _element_plus_icons_vue.Refresh : _element_plus_icons_vue.Select;
				if (isError.value) return _element_plus_icons_vue.CloseBold;
				return null;
			});
			(0, vue.watch)(() => props.status, () => isHovered.value = false);
			return (_ctx, _cache) => {
				const _component_el_icon = (0, vue.resolveComponent)("el-icon");
				return (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createBlock)(_component_el_icon, {
					class: (0, vue.normalizeClass)(["status-icon", {
						"is-loading": isRunning.value,
						done: isDone.value,
						error: isError.value,
						"is-hovered": isDone.value && isHovered.value
					}]),
					onMouseenter: _cache[0] || (_cache[0] = ($event) => isDone.value && (isHovered.value = true)),
					onMouseleave: _cache[1] || (_cache[1] = ($event) => isDone.value && (isHovered.value = false)),
					onClick: _cache[2] || (_cache[2] = ($event) => isDone.value && (0, vue.unref)(throttleClick)())
				}, {
					default: (0, vue.withCtx)(() => [isDone.value ? ((0, vue.openBlock)(), (0, vue.createBlock)(vue.Transition, {
						key: 0,
						name: "icon-fade",
						mode: "out-in"
					}, {
						default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(iconComponent.value)))]),
						_: 1
					})) : ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(iconComponent.value), { key: 1 }))]),
					_: 1
				}, 8, ["class"])), [[vue.vShow, __props.status]]);
			};
		}
	}), [["__scopeId", "data-v-16fb8116"]]);
	var icons_exports = __exportAll({
		Info: () => InfoIcon_default,
		TaskStatus: () => TaskStatusIcon_default,
		Tasks: () => TasksIcon_default
	});
	_css(".blth-btn{z-index:1003;color:#fff;cursor:pointer;background-color:#23ade5;border:none;border-radius:4px;padding:5px;font-size:small;line-height:10px;position:absolute;top:50%;transform:translateY(-50%);box-shadow:0 0 2px #00000075}.blth-btn:hover{background-color:#1097cc}.blth-btn:hover:active{background-color:#0e86b6;transform:translateY(calc(1px - 50%))}.el-message-box ul,ol{padding-left:1em!important}.el-message-box ul{list-style:initial!important}.el-message-box ol{list-style:decimal!important}@media screen and (width>=1930px){html[lab-style*=adaptive] .base{zoom:calc(15 / 16)}}@media screen and (width>=2058px){html[lab-style*=adaptive] .base{zoom:calc(3 / 4)}}@media screen and (width>=2570px){html[lab-style*=adaptive] .base{zoom:calc(2 / 3)}}@media screen and (width>=3210px){html[lab-style*=adaptive] .base{zoom:calc(1 / 2)}}@media screen and (width>=3850px){html[lab-style*=adaptive] .base{zoom:calc(15 / 32)}}");
	var logger = new Logger("Main");
	logger.log("document.readyState", document.readyState);
	var pinia$1 = (0, pinia.createPinia)();
	var cacheStore = useCacheStore(pinia$1);
	var moduleStore = useModuleStore(pinia$1);
	useExtStore(pinia$1);
	cacheStore.checkCurrentScriptType();
	logger.log("当前脚本的类型为", cacheStore.currentScriptType);
	if (cacheStore.currentScriptType === "Main") cacheStore.startMainBLTHAliveHeartBeat();
	moduleStore.loadModules("unknown");
	await(waitForMoment("document-body"));
	if (isTargetFrame()) {
		const app = (0, vue.createApp)(App_default);
		app.use(element_plus.default);
		app.use(pinia$1);
		for (const [key, component] of Object.entries(_element_plus_icons_vue)) app.component(key, component);
		for (const [key, component] of Object.entries(icons_exports)) app.component(key, component);
		moduleStore.loadModules("yes");
		await(waitForMoment("document-end"));
		const div = dce("div");
		div.id = "BLTH";
		document.body.append(div);
		app.mount(div);
	}
})(Vue, hotkeys, _, Pinia, CryptoJS, luxon, ah, ElementPlusIconsVue, ElementPlus, VueDraggablePlus);
