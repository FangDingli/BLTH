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
// @downloadURL     https://raw.githubusercontent.com/FangDingli/BLTH/master/dist/bilibili-live-tasks-helper.min.user.js
// @updateURL       https://raw.githubusercontent.com/FangDingli/BLTH/master/dist/bilibili-live-tasks-helper.meta.js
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
// @require         https://unpkg.com/pinia@4.1.0/dist/pinia.iife.prod.js
// @require         https://unpkg.com/luxon@3.7.2/build/global/luxon.min.js
// @require         https://unpkg.com/crypto-js@4.2.0/crypto-js.js
// @connect         api.bilibili.com
// @connect         api.live.bilibili.com
// @connect         api.vc.bilibili.com
// @connect         passport.bilibili.com
// @connect         live.bilibili.com
// @connect         live-trace.bilibili.com
// @grant           GM_addStyle
// @grant           GM_getValue
// @grant           GM_setValue
// @grant           GM_xmlhttpRequest
// @grant           unsafeWindow
// @run-at          document-start
// ==/UserScript==

(function(vue, pinia, crypto_js, luxon, ajax_hook) {
	"use strict";
	var __create = Object.create;
	var __defProp$1 = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __esmMin = (fn, res, err) => () => {
		if (err) throw err[0];
		try {
			return fn && (res = fn(fn = 0)), res;
		} catch (e) {
			throw err = [e], e;
		}
	};
	var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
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
	crypto_js = __toESM(crypto_js);
	var s, _css;
	var init__virtual_monkey_css = __esmMin((() => {
		s = new Set();
		_css = async (t) => {
			if (s.has(t)) return;
			s.add(t);
			((c) => {
				if (typeof GM_addStyle === "function") GM_addStyle(c);
				else (document.head || document.documentElement).appendChild(document.createElement("style")).append(c);
			})(t);
		};
	}));
	init__virtual_monkey_css();
	_css(" .blth-icon[data-v-17ef0251]{vertical-align:middle;flex-shrink:0;display:inline-block}.blth-icon--spin[data-v-17ef0251]{animation:1.1s linear infinite blth-spin-17ef0251}@keyframes blth-spin-17ef0251{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.blth-nav[data-v-afdfbed1]{flex-direction:column;gap:3px;width:146px;padding:10px 8px;transition:width .16s;display:flex}.blth-nav--collapsed[data-v-afdfbed1]{width:50px}.blth-nav__item[data-v-afdfbed1],.blth-nav__sub-item[data-v-afdfbed1]{width:100%;height:36px;color:var(--el-text-color-regular);text-align:left;cursor:pointer;background:0 0;border:none;border-radius:6px;align-items:center;gap:8px;padding:0 10px;font-family:inherit;font-size:13px;transition:background-color .15s,color .15s;display:flex}.blth-nav__sub-item[data-v-afdfbed1]{height:32px;padding-left:32px;font-size:12.5px}.blth-nav--collapsed .blth-nav__item[data-v-afdfbed1]{justify-content:center;padding:0}.blth-nav__item[data-v-afdfbed1]:hover,.blth-nav__sub-item[data-v-afdfbed1]:hover{color:var(--el-text-color-primary);background-color:var(--el-fill-color-light)}.blth-nav__item--group-active[data-v-afdfbed1]{color:var(--el-text-color-primary);font-weight:600}.blth-nav__item--active[data-v-afdfbed1],.blth-nav__sub-item--active[data-v-afdfbed1]{color:var(--el-color-primary);background-color:var(--el-color-primary-light-9);font-weight:600}.blth-nav__label[data-v-afdfbed1]{text-overflow:ellipsis;white-space:nowrap;flex:1;overflow:hidden}.blth-nav__chevron[data-v-afdfbed1]{color:var(--el-text-color-secondary);transition:transform .16s}.blth-nav__chevron--open[data-v-afdfbed1]{transform:rotate(180deg)}.blth-nav__subs[data-v-afdfbed1]{flex-direction:column;gap:2px;margin-top:2px;display:flex}.blth-header__toggle[data-v-734b40c2]{width:30px;height:30px;padding:0}.blth-header__title-group[data-v-734b40c2]{align-items:center;gap:10px;min-width:0;display:flex}.blth-header__title[data-v-734b40c2]{color:var(--el-text-color-primary);white-space:nowrap;font-size:16px;font-weight:700}.blth-info-btn[data-v-98e6fb89]{width:22px;height:22px;color:var(--el-color-primary);cursor:pointer;opacity:.85;background:0 0;border:none;border-radius:50%;justify-content:center;align-items:center;padding:0;transition:opacity .15s,background-color .15s;display:inline-flex}.blth-info-btn[data-v-98e6fb89]:hover{background-color:var(--el-color-primary-light-9);opacity:1}.blth-status[data-v-78ce2658]{border-radius:50%;justify-content:center;align-items:center;width:22px;height:22px;transition:color .15s,background-color .15s;display:inline-flex}.blth-status--running[data-v-78ce2658]{color:var(--el-text-color-secondary)}.blth-status--done[data-v-78ce2658]{color:var(--el-color-success)}.blth-status--hover[data-v-78ce2658]{color:var(--el-color-primary);cursor:pointer;background-color:var(--el-color-primary-light-9)}.blth-status--error[data-v-78ce2658]{color:var(--el-color-danger)}.blth-mm[data-v-347fbb1c]{flex-direction:column;gap:8px;display:flex}.blth-mm__banner[data-v-347fbb1c]{color:var(--el-text-color-regular);background-color:var(--el-color-primary-light-9);border:1px solid var(--el-color-primary-light-7);border-radius:6px;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:7px 12px;font-size:12px;display:flex}.blth-mm__stats[data-v-347fbb1c]{color:var(--el-text-color-secondary);font-size:12px}.blth-mm__toolbar[data-v-347fbb1c]{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.blth-mm__search[data-v-347fbb1c]{flex:1;min-width:200px}.blth-mm__sortbar[data-v-347fbb1c]{background-color:var(--el-fill-color-lighter);border:1px solid var(--el-border-color-lighter);border-radius:6px;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:6px 10px;display:flex}.blth-mm__sortbar-left[data-v-347fbb1c],.blth-mm__sortbar-right[data-v-347fbb1c]{flex-wrap:wrap;align-items:center;gap:6px;display:flex}.blth-mm__sortbar-label[data-v-347fbb1c]{color:var(--el-text-color-primary);font-size:12px;font-weight:600}.blth-mm__sortbar-tip[data-v-347fbb1c]{color:var(--el-text-color-secondary);font-size:12px}.blth-mm__warn-text[data-v-347fbb1c]{color:var(--el-color-warning);font-size:12px}.blth-mm__btn-icon[data-v-347fbb1c]{margin-right:3px}.blth-mm__grid[data-v-347fbb1c]{grid-template-columns:132px minmax(260px,1fr) repeat(4,92px);align-items:center;gap:6px;padding:0 12px;display:grid}.blth-mm__head[data-v-347fbb1c]{color:var(--el-text-color-regular);background-color:var(--el-fill-color-light);border:1px solid var(--el-border-color-lighter);border-bottom:none;border-radius:6px 6px 0 0;padding-top:8px;padding-bottom:8px;font-size:12px;font-weight:600}.blth-mm__head-check[data-v-347fbb1c]{cursor:pointer;-webkit-user-select:none;user-select:none;align-items:center;gap:4px;display:inline-flex}.blth-mm__head-meta[data-v-347fbb1c]{align-items:center;gap:4px;margin-top:4px;display:flex}.blth-mm__head-count[data-v-347fbb1c]{color:var(--el-text-color-secondary);font-size:11px;font-weight:400}.blth-mm__mode-tag[data-v-347fbb1c]{cursor:pointer;height:18px;padding:0 5px;font-size:11px;transition:opacity .15s}.blth-mm__mode-tag[data-v-347fbb1c]:hover{opacity:.82}.blth-mm__viewport[data-v-347fbb1c]{background-color:var(--el-bg-color);border:1px solid var(--el-border-color-lighter);border-radius:0 0 6px 6px;height:clamp(360px,60vh,720px);position:relative;overflow-y:auto}.blth-mm__spacer[data-v-347fbb1c]{width:100%;position:relative}.blth-mm__list[data-v-347fbb1c]{position:absolute;top:0;left:0;right:0}.blth-mm__row[data-v-347fbb1c]{border-bottom:1px solid var(--el-border-color-extra-light);transition:background-color .12s}.blth-mm__row[data-v-347fbb1c]:hover{background-color:var(--el-fill-color-light)}.blth-mm__col-rank[data-v-347fbb1c]{align-items:center;gap:5px;display:flex}.blth-mm__rank-tag[data-v-347fbb1c]{cursor:pointer;min-width:38px}.blth-mm__rank-input[data-v-347fbb1c]{width:46px}.blth-mm__rank-actions[data-v-347fbb1c]{align-items:center;gap:2px;display:inline-flex}.blth-mm__mini-btn[data-v-347fbb1c]{width:21px;height:21px;color:var(--el-text-color-regular);cursor:pointer;background-color:var(--el-bg-color);border:1px solid var(--el-border-color-light);border-radius:4px;justify-content:center;align-items:center;padding:0;font-family:inherit;font-size:11px;transition:color .15s,border-color .15s;display:inline-flex}.blth-mm__mini-btn[data-v-347fbb1c]:disabled{cursor:not-allowed;opacity:.35}.blth-mm__mini-btn[data-v-347fbb1c]:hover:not(:disabled){color:var(--el-color-primary);border-color:var(--el-color-primary)}.blth-mm__mini-btn--top[data-v-347fbb1c]{font-weight:500}.blth-mm__col-anchor[data-v-347fbb1c]{align-items:center;gap:10px;min-width:0;display:flex}.blth-mm__avatar[data-v-347fbb1c]{object-fit:cover;border:1px solid var(--el-border-color-lighter);border-radius:50%;flex-shrink:0;width:38px;height:38px}.blth-mm__anchor-meta[data-v-347fbb1c]{flex-direction:column;flex:1;gap:3px;min-width:0;display:flex}.blth-mm__anchor-line[data-v-347fbb1c]{align-items:center;gap:6px;min-width:0;display:flex}.blth-mm__nick[data-v-347fbb1c]{text-overflow:ellipsis;color:var(--el-text-color-primary);white-space:nowrap;font-size:13px;font-weight:500;overflow:hidden}.blth-mm__room-line[data-v-347fbb1c]{align-items:center;gap:6px;font-size:11.5px;display:flex}.blth-mm__ext-btn[data-v-347fbb1c]{color:var(--el-text-color-regular);background-color:var(--el-fill-color-light);border:1px solid var(--el-border-color-lighter);border-radius:4px;align-items:center;gap:3px;padding:1px 6px;font-size:11px;line-height:16px;text-decoration:none;transition:color .15s,border-color .15s;display:inline-flex}.blth-mm__ext-btn[data-v-347fbb1c]:hover{color:var(--el-color-primary);border-color:var(--el-color-primary)}.blth-mm__dim-text[data-v-347fbb1c]{color:var(--el-text-color-placeholder)}.blth-mm__col-task[data-v-347fbb1c]{flex-direction:column;justify-content:center;align-items:center;display:flex}.blth-mm__empty[data-v-347fbb1c]{height:240px;color:var(--el-text-color-secondary);justify-content:center;align-items:center;gap:8px;display:flex}.blth-mm__footer[data-v-347fbb1c]{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;width:100%;display:flex}.blth-mm__footer-tip[data-v-347fbb1c]{color:var(--el-text-color-secondary);font-size:12px}.blth-dp[data-v-e5b4a77a]{flex-direction:column;gap:12px;display:flex}.blth-dp__add-bar[data-v-e5b4a77a]{align-items:center;gap:8px;display:flex}.blth-dp__input[data-v-e5b4a77a]{flex:1}.blth-dp__btn-icon[data-v-e5b4a77a]{margin-right:4px}.blth-dp__list[data-v-e5b4a77a]{border:1px solid var(--el-border-color-lighter);border-radius:6px;max-height:320px;overflow-y:auto}.blth-dp__item[data-v-e5b4a77a]{border-bottom:1px solid var(--el-border-color-extra-light);align-items:center;gap:8px;padding:6px 10px;display:flex}.blth-dp__item[data-v-e5b4a77a]:last-child{border-bottom:none}.blth-dp__index[data-v-e5b4a77a]{min-width:24px;color:var(--el-text-color-secondary);text-align:center;font-size:12px}.blth-dp__content[data-v-e5b4a77a]{text-overflow:ellipsis;color:var(--el-text-color-primary);white-space:nowrap;flex:1;font-size:13px;overflow:hidden}.blth-dp__actions[data-v-e5b4a77a]{flex-shrink:0;gap:4px;display:flex}.blth-live[data-v-9eb4ed5d]{flex-direction:column;gap:10px;display:flex}.blth-live__hero[data-v-9eb4ed5d]{background-color:var(--el-bg-color-overlay);border:1px solid var(--el-border-color-lighter);border-radius:8px;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:12px 14px;display:flex}.blth-live__hero-actions[data-v-9eb4ed5d]{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.blth-live__hero-meta[data-v-9eb4ed5d]{align-items:center;gap:6px;display:flex}.blth-live__btn-icon[data-v-9eb4ed5d]{margin-right:4px}.blth-live__muted[data-v-9eb4ed5d]{color:var(--el-text-color-secondary);font-size:12px}.blth-live__count-badge[data-v-9eb4ed5d]{background-color:#ffffff38;border-radius:999px;margin-left:5px;padding:1px 6px;font-size:11px}.blth-live__field-label[data-v-9eb4ed5d]{color:var(--el-text-color-secondary);font-size:12.5px}.blth-live__summary-tag[data-v-9eb4ed5d]{cursor:pointer;margin-left:auto;transition:opacity .15s}.blth-live__summary-tag[data-v-9eb4ed5d]:hover{opacity:.82}.blth-live__round-input[data-v-9eb4ed5d]{width:58px}.blth-settings__label[data-v-2d5b4fc3]{color:var(--el-text-color-primary);font-size:13px}.blth-settings__slider[data-v-2d5b4fc3]{width:170px;margin:0 6px}.blth-view-fade-enter-active[data-v-37851a33]{transition:opacity .14s}.blth-view-fade-enter-from[data-v-37851a33],.blth-view-fade-leave-to[data-v-37851a33]{opacity:0}.blth-panel[data-v-027f1b31]{z-index:1003;color:var(--el-text-color-primary);background-color:var(--el-bg-color);border:1px solid var(--el-border-color-lighter);box-shadow:var(--el-box-shadow-light);flex-direction:column;display:flex;position:absolute;overflow:hidden}.blth-panel__header[data-v-027f1b31]{background-color:var(--el-bg-color-overlay);border-bottom:1px solid var(--el-border-color-light);flex-shrink:0;align-items:center;gap:10px;height:52px;padding:0 14px;display:flex}.blth-panel__body[data-v-027f1b31]{flex:1;min-height:0;display:flex}.blth-panel__aside[data-v-027f1b31]{background-color:var(--el-bg-color);border-right:1px solid var(--el-border-color-light);flex-shrink:0;overflow-y:auto}.blth-panel__main[data-v-027f1b31]{flex:1;min-width:0;padding:14px 16px;overflow-y:auto}.blth-panel-collapse-enter-active[data-v-027f1b31],.blth-panel-collapse-leave-active[data-v-027f1b31]{transition:opacity .16s}.blth-panel-collapse-enter-from[data-v-027f1b31],.blth-panel-collapse-leave-to[data-v-027f1b31]{opacity:0}\n/*$vite$:1*/ ");
	__commonJSMin(((exports, module) => {
		init__virtual_monkey_css();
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
		var _GM_getValue = (() => typeof GM_getValue != "undefined" ? GM_getValue : void 0)();
		var _GM_setValue = (() => typeof GM_setValue != "undefined" ? GM_setValue : void 0)();
		var _GM_xmlhttpRequest = (() => typeof GM_xmlhttpRequest != "undefined" ? GM_xmlhttpRequest : void 0)();
		var _unsafeWindow = (() => typeof unsafeWindow != "undefined" ? unsafeWindow : void 0)();
		function isPlainObject$2(value) {
			if (typeof value !== "object" || value === null) return false;
			const proto = Object.getPrototypeOf(value);
			return proto === Object.prototype || proto === null;
		}
		function isNil$1(value) {
			return value === null || value === void 0;
		}
		function isEmpty$1(value) {
			if (value == null) return true;
			if (Array.isArray(value) || typeof value === "string") return value.length === 0;
			if (value instanceof Map || value instanceof Set) return value.size === 0;
			if (typeof value === "object") return Object.keys(value).length === 0;
			return true;
		}
		function keys$1(object) {
			return object == null ? [] : Object.keys(object);
		}
		function pick$1(object, ...paths) {
			const result = {};
			if (object == null) return result;
			const keyList = paths.flat();
			for (const key of keyList) if (key in object) result[key] = object[key];
			return result;
		}
		function defaults(object, ...sources) {
			const target = object == null ? {} : object;
			for (const source of sources) {
				if (source == null) continue;
				for (const key of Object.keys(source)) if (target[key] === void 0) target[key] = source[key];
			}
			return target;
		}
		function clonePlainDeep(value) {
			if (isPlainObject$2(value)) {
				const out = {};
				for (const key of Object.keys(value)) out[key] = clonePlainDeep(value[key]);
				return out;
			}
			if (Array.isArray(value)) return value.map((item) => clonePlainDeep(item));
			return value;
		}
		function defaultsDeep(object, ...sources) {
			const target = object == null ? {} : object;
			for (const source of sources) {
				if (source == null) continue;
				for (const key of Object.keys(source)) {
					const targetVal = target[key];
					const sourceVal = source[key];
					if (targetVal === void 0) target[key] = isPlainObject$2(sourceVal) ? clonePlainDeep(sourceVal) : sourceVal;
					else if (isPlainObject$2(targetVal) && isPlainObject$2(sourceVal)) defaultsDeep(targetVal, sourceVal);
				}
			}
			return target;
		}
		function forOwn(object, iteratee) {
			if (object == null) return object;
			for (const key of Object.keys(object)) if (iteratee(object[key], key, object) === false) break;
			return object;
		}
		function forEach(collection, iteratee) {
			if (collection == null) return collection;
			if (Array.isArray(collection)) {
				for (let i = 0; i < collection.length; i++) if (iteratee(collection[i], i, collection) === false) break;
			} else for (const key of Object.keys(collection)) if (iteratee(collection[key], key, collection) === false) break;
			return collection;
		}
		function random(lower = 0, upper, floating) {
			let min = lower;
			let max = upper;
			let isFloat = Boolean(floating);
			if (max === void 0) {
				max = min;
				min = 0;
			}
			if (min > max) [min, max] = [max, min];
			if (isFloat || !Number.isInteger(min) || !Number.isInteger(max)) isFloat = true;
			if (isFloat) return min + Math.random() * (max - min);
			return Math.floor(Math.random() * (max - min + 1)) + min;
		}
		function shuffle(collection) {
			if (!collection) return [];
			const result = [...collection];
			for (let i = result.length - 1; i > 0; i--) {
				const j = Math.floor(Math.random() * (i + 1));
				[result[i], result[j]] = [result[j], result[i]];
			}
			return result;
		}
		function uniqBy(array, iteratee) {
			if (!array) return [];
			const seen = new Set();
			const result = [];
			const getKey = typeof iteratee === "function" ? iteratee : (item) => item[iteratee];
			for (const item of array) {
				const key = getKey(item);
				if (!seen.has(key)) {
					seen.add(key);
					result.push(item);
				}
			}
			return result;
		}
		function set(object, path, value) {
			if (object == null) return object;
			const segments = typeof path === "string" ? path.split(".").filter(Boolean) : path;
			if (segments.length === 0) return object;
			let current = object;
			for (let i = 0; i < segments.length - 1; i++) {
				const seg = segments[i];
				if (typeof current[seg] !== "object" || current[seg] === null) current[seg] = {};
				current = current[seg];
			}
			current[segments[segments.length - 1]] = value;
			return object;
		}
		function debounce$1(func, wait = 0, options = {}) {
			const leading = options.leading ?? false;
			const trailing = options.trailing ?? true;
			let timerId = null;
			let lastArgs = null;
			let lastThis = void 0;
			let invokedLeading = false;
			const invoke = () => {
				if (lastArgs !== null) {
					const args = lastArgs;
					const ctx = lastThis;
					lastArgs = null;
					lastThis = void 0;
					func.apply(ctx, args);
				}
			};
			const debounced = function(...args) {
				lastArgs = args;
				lastThis = this;
				const shouldCallLeading = leading && timerId === null;
				if (timerId !== null) clearTimeout(timerId);
				if (shouldCallLeading) {
					invokedLeading = true;
					invoke();
				} else invokedLeading = false;
				timerId = setTimeout(() => {
					timerId = null;
					if (trailing && (!invokedLeading || lastArgs !== null)) invoke();
					invokedLeading = false;
				}, wait);
			};
			debounced.cancel = () => {
				if (timerId !== null) {
					clearTimeout(timerId);
					timerId = null;
				}
				lastArgs = null;
				lastThis = void 0;
				invokedLeading = false;
			};
			return debounced;
		}
		function throttle(func, wait = 0, options = {}) {
			const leading = options.leading ?? true;
			const trailing = options.trailing ?? true;
			let lastCallTime = 0;
			let timerId = null;
			let lastArgs = null;
			let lastThis = void 0;
			const invoke = (time) => {
				lastCallTime = time;
				const args = lastArgs;
				const ctx = lastThis;
				lastArgs = null;
				lastThis = void 0;
				func.apply(ctx, args);
			};
			const throttled = function(...args) {
				const now = Date.now();
				if (!lastCallTime && !leading) lastCallTime = now;
				const remaining = wait - (now - lastCallTime);
				lastArgs = args;
				lastThis = this;
				if (remaining <= 0 || remaining > wait) {
					if (timerId !== null) {
						clearTimeout(timerId);
						timerId = null;
					}
					invoke(now);
				} else if (timerId === null && trailing) timerId = setTimeout(() => {
					timerId = null;
					if (lastArgs !== null) invoke(leading ? Date.now() : 0);
				}, remaining);
			};
			throttled.cancel = () => {
				if (timerId !== null) {
					clearTimeout(timerId);
					timerId = null;
				}
				lastCallTime = 0;
				lastArgs = null;
				lastThis = void 0;
			};
			return throttled;
		}
		var lodashShim = {
			isPlainObject: isPlainObject$2,
			isNil: isNil$1,
			isEmpty: isEmpty$1,
			keys: keys$1,
			pick: pick$1,
			defaults,
			defaultsDeep,
			forOwn,
			forEach,
			random,
			shuffle,
			uniqBy,
			set,
			debounce: debounce$1,
			throttle
		};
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
			lodashShim.forEach(json, (value, key) => formData.append(key, value.toString()));
			return formData;
		}
		function deepestIterate(obj, fn, path) {
			lodashShim.forOwn(obj, function(value, key) {
				const newPath = path ? path + "." + key : key;
				if (lodashShim.isPlainObject(value) && !lodashShim.isEmpty(value)) deepestIterate(value, fn, newPath);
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
		var Storage$1 = class {
			static mergeConfigs(currentConfig, defaultConfig) {
				const config = lodashShim.pick(currentConfig, lodashShim.keys(defaultConfig));
				lodashShim.defaults(config, defaultConfig);
				lodashShim.forOwn(config, (value, key, object) => {
					if (lodashShim.isPlainObject(value) && lodashShim.isPlainObject(defaultConfig[key]) && !lodashShim.isEmpty(defaultConfig[key])) object[key] = this.mergeConfigs(value, defaultConfig[key]);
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
			const cache = (0, vue.ref)(Storage$1.getCache());
			const currentScriptType = (0, vue.ref)("Main");
			function startMainBLTHAliveHeartBeat() {
				const heartBeatTimer = setInterval(() => {
					cache.value.lastAliveHeartBeatTime = tsm();
				}, 5e3);
				window.addEventListener("pagehide", () => {
					clearInterval(heartBeatTimer);
					const rawCache = (0, vue.toRaw)(cache.value);
					rawCache.lastAliveHeartBeatTime = 0;
					Storage$1.setCache(rawCache);
				});
			}
			function checkCurrentScriptType() {
				if (cache.value.lastAliveHeartBeatTime !== 0 && tsm() - cache.value.lastAliveHeartBeatTime < 8e3) currentScriptType.value = _unsafeWindow.top.__BLTH_MAIN_FLAG__ ? "SubMain" : "Other";
				else {
					const rawCache = (0, vue.toRaw)(cache.value);
					rawCache.lastAliveHeartBeatTime = tsm();
					Storage$1.setCache(rawCache);
					_unsafeWindow.top.__BLTH_MAIN_FLAG__ = "🚩";
					currentScriptType.value = "Main";
				}
			}
			(0, vue.watch)(cache, (newCache) => Storage$1.setCache(newCache), { deep: true });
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
					_GM_xmlhttpRequest(lodashShim.defaultsDeep(otherDetails, defaultDetails));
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
				if (lodashShim.isNil(data)) data = "";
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
					_GM_xmlhttpRequest(lodashShim.defaultsDeep(otherDetails, defaultDetails));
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
				videoHeartbeat: (aid, cid = 3e10, type = 3, sub_type = 0, dt = 2, play_type = 1, realtime = 61, played_time = 62, real_played_time = 62, refer_url = "https://t.bilibili.com/?tab=video", quality = 64, is_auto_qn = 0, video_duration = 180, last_play_progress_time = 62, max_play_progress_time = 62, outer = 0, statistics = "{\"appId\":100,\"platform\":5,\"abtest\":\"\",\"version\":\"\"}", mobi_app = "web", device = "web", platform = "web", cur_language_vt = "{}", perfer_type = "{}", play_mode = 1, spmid = "333.788.0.0", from_spmid = "333.1365.list.card_archive.click", session = random32Hash(), track_id = "", extra = `{"player_version":"4.9.76","video_dye_id":"${random32Hash()}","video_file_name":"${lodashShim.random(3e10, 4e10)}-1-${lodashShim.random(3e4, 4e4)}.m4s","play_method":1,"play_volume":1,"auto_play":0}`, web_location = 1315873) => {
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
							return lodashShim.uniqBy(fansMedalList, (item) => item.medal.medal_id);
						}
						await sleep(lodashShim.random(300, 500));
					}
					return lodashShim.uniqBy(fansMedalList, (item) => item.medal.medal_id);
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
					const response = await BAPI.main.videoHeartbeat(aid, lodashShim.random(3e10, 4e10));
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
				return lodashShim.random(600, 800);
			}
			static get TASK_INFO_REQUEST_DYNAMIC_DELAY() {
				return lodashShim.random(300, 500);
			}
			static WAIT_MEDAL_UPDATE_DELAY = 3e3;
			static get SEND_DANMU_DYNAMIC_INTERVAL() {
				return lodashShim.random(6e3, 8e3);
			}
			static get LIKE_DYNAMIC_INTERVAL() {
				return lodashShim.random(15e3, 2e4);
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
						await sleep(lodashShim.random(300, 500));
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
				const fetchers = preferMedalAPI ? [this.ROOM_LIVE_STATUS_FETCHERS[0], ...lodashShim.shuffle(this.ROOM_LIVE_STATUS_FETCHERS.slice(1))] : lodashShim.shuffle(this.ROOM_LIVE_STATUS_FETCHERS);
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
			(0, vue.watch)(extConfig, lodashShim.debounce((newConfig) => _GM_setValue(STORAGE_KEY, newConfig), 250, {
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
				const chosen = pool[lodashShim.random(0, pool.length - 1)];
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
		var logger = new Logger("ModuleStore");
		var allAndTopFrameModuleNames = [];
		var useModuleStore = (0, pinia.defineStore)("module", () => {
			const moduleConfig = (0, vue.ref)(Storage$1.getModuleConfig());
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
							logger.warn("【点赞】或【发弹幕】模块仍在运行中，无法重新运行【点亮熄灭勋章】模块");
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
								logger.error(`意外错误: ${error.message}`);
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
			(0, vue.watch)(moduleConfig, lodashShim.debounce((newModuleConfig) => Storage$1.setModuleConfig(newModuleConfig), 250, {
				leading: true,
				trailing: true
			}), { deep: true });
			(function clearStatus() {
				setTimeout(() => {
					deepestIterate(moduleStatus.value, (_value, path) => {
						lodashShim.set(moduleStatus.value, path, "");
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
				const mergedConfig = lodashShim.defaults({}, config, DEFAULT_CONFIG.getPlayer);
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
				const mergedConfig = lodashShim.defaults({}, config, DEFAULT_CONFIG.waitForLiveStatus);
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
			const uiConfig = (0, vue.ref)(Storage$1.getUiConfig());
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
			(0, vue.watch)(uiConfig, lodashShim.debounce((newUiConfig) => Storage$1.setUiConfig(newUiConfig), 350), { deep: true });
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
		var _hoisted_1$29 = ["width", "height"];
		var _hoisted_2$21 = {
			key: 10,
			d: "M20 6L9 17l-5-5"
		};
		var _hoisted_3$14 = {
			key: 19,
			d: "M6 9l6 6 6-6"
		};
		var _hoisted_4$11 = {
			key: 20,
			d: "M5 12h14"
		};
		var UiIcon_vue_vue_type_script_setup_true_lang_default = (0, vue.defineComponent)({
			__name: "UiIcon",
			props: {
				name: {},
				size: { default: 16 },
				spin: {
					type: Boolean,
					default: false
				}
			},
			setup(__props) {
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
						class: (0, vue.normalizeClass)(["blth-icon", { "blth-icon--spin": __props.spin }]),
						width: __props.size,
						height: __props.size,
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"stroke-linejoin": "round",
						"aria-hidden": "true"
					}, [__props.name === "tasks" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
						_cache[0] || (_cache[0] = (0, vue.createElementVNode)("rect", {
							x: "3",
							y: "4",
							width: "18",
							height: "16",
							rx: "2"
						}, null, -1)),
						_cache[1] || (_cache[1] = (0, vue.createElementVNode)("path", { d: "M7 9l2 2 4-4" }, null, -1)),
						_cache[2] || (_cache[2] = (0, vue.createElementVNode)("path", { d: "M7 15h10" }, null, -1))
					], 64)) : __props.name === "monitor" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [
						_cache[3] || (_cache[3] = (0, vue.createElementVNode)("rect", {
							x: "2",
							y: "3",
							width: "20",
							height: "14",
							rx: "2"
						}, null, -1)),
						_cache[4] || (_cache[4] = (0, vue.createElementVNode)("path", { d: "M8 21h8" }, null, -1)),
						_cache[5] || (_cache[5] = (0, vue.createElementVNode)("path", { d: "M12 17v4" }, null, -1))
					], 64)) : __props.name === "scissor" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 2 }, [_cache[6] || (_cache[6] = (0, vue.createStaticVNode)("<circle cx=\"6\" cy=\"6\" r=\"3\" data-v-17ef0251></circle><circle cx=\"6\" cy=\"18\" r=\"3\" data-v-17ef0251></circle><path d=\"M20 4L8.12 15.88\" data-v-17ef0251></path><path d=\"M14.47 14.48L20 20\" data-v-17ef0251></path><path d=\"M8.12 8.12L12 12\" data-v-17ef0251></path>", 5))], 64)) : __props.name === "setting" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 3 }, [_cache[7] || (_cache[7] = (0, vue.createElementVNode)("circle", {
						cx: "12",
						cy: "12",
						r: "3"
					}, null, -1)), _cache[8] || (_cache[8] = (0, vue.createElementVNode)("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" }, null, -1))], 64)) : __props.name === "expand" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 4 }, [
						_cache[9] || (_cache[9] = (0, vue.createElementVNode)("path", { d: "M3 6h18" }, null, -1)),
						_cache[10] || (_cache[10] = (0, vue.createElementVNode)("path", { d: "M9 12h12" }, null, -1)),
						_cache[11] || (_cache[11] = (0, vue.createElementVNode)("path", { d: "M3 18h18" }, null, -1)),
						_cache[12] || (_cache[12] = (0, vue.createElementVNode)("path", { d: "M3 9l3 3-3 3" }, null, -1))
					], 64)) : __props.name === "fold" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 5 }, [
						_cache[13] || (_cache[13] = (0, vue.createElementVNode)("path", { d: "M3 6h18" }, null, -1)),
						_cache[14] || (_cache[14] = (0, vue.createElementVNode)("path", { d: "M9 12h12" }, null, -1)),
						_cache[15] || (_cache[15] = (0, vue.createElementVNode)("path", { d: "M3 18h18" }, null, -1)),
						_cache[16] || (_cache[16] = (0, vue.createElementVNode)("path", { d: "M6 9l-3 3 3 3" }, null, -1))
					], 64)) : __props.name === "edit" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 6 }, [_cache[17] || (_cache[17] = (0, vue.createElementVNode)("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }, null, -1)), _cache[18] || (_cache[18] = (0, vue.createElementVNode)("path", { d: "M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" }, null, -1))], 64)) : __props.name === "delete" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 7 }, [_cache[19] || (_cache[19] = (0, vue.createStaticVNode)("<path d=\"M3 6h18\" data-v-17ef0251></path><path d=\"M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2\" data-v-17ef0251></path><path d=\"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6\" data-v-17ef0251></path><path d=\"M10 11v6\" data-v-17ef0251></path><path d=\"M14 11v6\" data-v-17ef0251></path>", 5))], 64)) : __props.name === "info" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 8 }, [
						_cache[20] || (_cache[20] = (0, vue.createElementVNode)("circle", {
							cx: "12",
							cy: "12",
							r: "9.5"
						}, null, -1)),
						_cache[21] || (_cache[21] = (0, vue.createElementVNode)("path", { d: "M12 16v-4" }, null, -1)),
						_cache[22] || (_cache[22] = (0, vue.createElementVNode)("path", { d: "M12 8h.01" }, null, -1))
					], 64)) : __props.name === "loading" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 9 }, [_cache[23] || (_cache[23] = (0, vue.createStaticVNode)("<path d=\"M12 2v4\" data-v-17ef0251></path><path d=\"M12 18v4\" data-v-17ef0251></path><path d=\"M4.93 4.93l2.83 2.83\" data-v-17ef0251></path><path d=\"M16.24 16.24l2.83 2.83\" data-v-17ef0251></path><path d=\"M2 12h4\" data-v-17ef0251></path><path d=\"M18 12h4\" data-v-17ef0251></path><path d=\"M4.93 19.07l2.83-2.83\" data-v-17ef0251></path><path d=\"M16.24 7.76l2.83-2.83\" data-v-17ef0251></path>", 8))], 64)) : __props.name === "check" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("path", _hoisted_2$21)) : __props.name === "close" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 11 }, [_cache[24] || (_cache[24] = (0, vue.createElementVNode)("path", { d: "M18 6L6 18" }, null, -1)), _cache[25] || (_cache[25] = (0, vue.createElementVNode)("path", { d: "M6 6l12 12" }, null, -1))], 64)) : __props.name === "refresh" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 12 }, [_cache[26] || (_cache[26] = (0, vue.createElementVNode)("path", { d: "M21 12a9 9 0 1 1-2.64-6.36" }, null, -1)), _cache[27] || (_cache[27] = (0, vue.createElementVNode)("path", { d: "M21 3v6h-6" }, null, -1))], 64)) : __props.name === "search" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 13 }, [_cache[28] || (_cache[28] = (0, vue.createElementVNode)("circle", {
						cx: "11",
						cy: "11",
						r: "7"
					}, null, -1)), _cache[29] || (_cache[29] = (0, vue.createElementVNode)("path", { d: "M21 21l-4.35-4.35" }, null, -1))], 64)) : __props.name === "pin" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 14 }, [_cache[30] || (_cache[30] = (0, vue.createElementVNode)("path", { d: "M12 17v5" }, null, -1)), _cache[31] || (_cache[31] = (0, vue.createElementVNode)("path", { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76z" }, null, -1))], 64)) : __props.name === "pin-filled" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 15 }, [_cache[32] || (_cache[32] = (0, vue.createElementVNode)("path", { d: "M12 17v5" }, null, -1)), _cache[33] || (_cache[33] = (0, vue.createElementVNode)("path", {
						fill: "currentColor",
						d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76z"
					}, null, -1))], 64)) : __props.name === "arrow-up" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 16 }, [_cache[34] || (_cache[34] = (0, vue.createElementVNode)("path", { d: "M12 19V5" }, null, -1)), _cache[35] || (_cache[35] = (0, vue.createElementVNode)("path", { d: "M5 12l7-7 7 7" }, null, -1))], 64)) : __props.name === "arrow-down" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 17 }, [_cache[36] || (_cache[36] = (0, vue.createElementVNode)("path", { d: "M12 5v14" }, null, -1)), _cache[37] || (_cache[37] = (0, vue.createElementVNode)("path", { d: "M19 12l-7 7-7-7" }, null, -1))], 64)) : __props.name === "plus" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 18 }, [_cache[38] || (_cache[38] = (0, vue.createElementVNode)("path", { d: "M12 5v14" }, null, -1)), _cache[39] || (_cache[39] = (0, vue.createElementVNode)("path", { d: "M5 12h14" }, null, -1))], 64)) : __props.name === "chevron-down" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("path", _hoisted_3$14)) : __props.name === "sub-branch" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("path", _hoisted_4$11)) : __props.name === "external-link" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 21 }, [
						_cache[40] || (_cache[40] = (0, vue.createElementVNode)("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }, null, -1)),
						_cache[41] || (_cache[41] = (0, vue.createElementVNode)("path", { d: "M15 3h6v6" }, null, -1)),
						_cache[42] || (_cache[42] = (0, vue.createElementVNode)("path", { d: "M10 14L21 3" }, null, -1))
					], 64)) : __props.name === "medal" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 22 }, [_cache[43] || (_cache[43] = (0, vue.createElementVNode)("circle", {
						cx: "12",
						cy: "9",
						r: "5"
					}, null, -1)), _cache[44] || (_cache[44] = (0, vue.createElementVNode)("path", { d: "M8.5 13.5L7 22l5-2.5L17 22l-1.5-8.5" }, null, -1))], 64)) : __props.name === "user" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 23 }, [_cache[45] || (_cache[45] = (0, vue.createElementVNode)("circle", {
						cx: "12",
						cy: "8",
						r: "4"
					}, null, -1)), _cache[46] || (_cache[46] = (0, vue.createElementVNode)("path", { d: "M5 20a7 7 0 0 1 14 0" }, null, -1))], 64)) : (0, vue.createCommentVNode)("", true)], 10, _hoisted_1$29);
				};
			}
		});
		var _plugin_vue_export_helper_default$1 = (sfc, props) => {
			const target = sfc.__vccOpts || sfc;
			for (const [key, val] of props) target[key] = val;
			return target;
		};
		var UiIcon_default = _plugin_vue_export_helper_default$1(UiIcon_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-17ef0251"]]);
		var _hoisted_1$28 = {
			key: 0,
			class: "blth-nav__group"
		};
		var _hoisted_2$20 = ["title", "onClick"];
		var _hoisted_3$13 = {
			key: 0,
			class: "blth-nav__label"
		};
		var _hoisted_4$10 = {
			key: 0,
			class: "blth-nav__subs"
		};
		var _hoisted_5$8 = ["onClick"];
		var _hoisted_6$6 = ["title", "onClick"];
		var _hoisted_7$5 = {
			key: 0,
			class: "blth-nav__label"
		};
		var PanelAside_default = _plugin_vue_export_helper_default$1((0, vue.defineComponent)({
			__name: "PanelAside",
			setup(__props) {
				const uiStore = useUIStore();
				const dailyTasksOpen = (0, vue.ref)(true);
				const items = [
					{
						icon: "tasks",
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
						icon: "monitor",
						title: "体验优化",
						index: "EnhanceExperience"
					},
					{
						icon: "scissor",
						title: "移除元素",
						index: "RemoveElement"
					},
					{
						icon: "setting",
						title: "设置",
						index: "ScriptSettings"
					}
				];
				function isGroupActive(item) {
					return Boolean(item.subs?.some((sub) => sub.index === uiStore.uiConfig.activeMenuIndex));
				}
				function handleGroupClick(item) {
					if (uiStore.uiConfig.isCollapse) {
						uiStore.changeCollapse();
						dailyTasksOpen.value = true;
						if (!isGroupActive(item) && item.subs?.[0]) uiStore.setActiveMenuIndex(item.subs[0].index);
						return;
					}
					dailyTasksOpen.value = !dailyTasksOpen.value;
				}
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("nav", { class: (0, vue.normalizeClass)(["blth-nav", { "blth-nav--collapsed": (0, vue.unref)(uiStore).uiConfig.isCollapse }]) }, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(items, (item) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: item.index }, [item.subs ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$28, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: (0, vue.normalizeClass)(["blth-nav__item", { "blth-nav__item--group-active": isGroupActive(item) }]),
							title: item.title,
							onClick: ($event) => handleGroupClick(item)
						}, [
							(0, vue.createVNode)(UiIcon_default, {
								name: item.icon,
								size: 16
							}, null, 8, ["name"]),
							!(0, vue.unref)(uiStore).uiConfig.isCollapse ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_3$13, (0, vue.toDisplayString)(item.title), 1)) : (0, vue.createCommentVNode)("", true),
							!(0, vue.unref)(uiStore).uiConfig.isCollapse ? ((0, vue.openBlock)(), (0, vue.createBlock)(UiIcon_default, {
								key: 1,
								name: "chevron-down",
								size: 14,
								class: (0, vue.normalizeClass)(["blth-nav__chevron", { "blth-nav__chevron--open": dailyTasksOpen.value }])
							}, null, 8, ["class"])) : (0, vue.createCommentVNode)("", true)
						], 10, _hoisted_2$20), !(0, vue.unref)(uiStore).uiConfig.isCollapse && dailyTasksOpen.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_4$10, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(item.subs, (sub) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: sub.index,
								type: "button",
								class: (0, vue.normalizeClass)(["blth-nav__sub-item", { "blth-nav__sub-item--active": (0, vue.unref)(uiStore).uiConfig.activeMenuIndex === sub.index }]),
								onClick: ($event) => (0, vue.unref)(uiStore).setActiveMenuIndex(sub.index)
							}, (0, vue.toDisplayString)(sub.title), 11, _hoisted_5$8);
						}), 128))])) : (0, vue.createCommentVNode)("", true)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 1,
							type: "button",
							class: (0, vue.normalizeClass)(["blth-nav__item", { "blth-nav__item--active": (0, vue.unref)(uiStore).uiConfig.activeMenuIndex === item.index }]),
							title: item.title,
							onClick: ($event) => (0, vue.unref)(uiStore).setActiveMenuIndex(item.index)
						}, [(0, vue.createVNode)(UiIcon_default, {
							name: item.icon,
							size: 16
						}, null, 8, ["name"]), !(0, vue.unref)(uiStore).uiConfig.isCollapse ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_7$5, (0, vue.toDisplayString)(item.title), 1)) : (0, vue.createCommentVNode)("", true)], 10, _hoisted_6$6))], 64);
					}), 64))], 2);
				};
			}
		}), [["__scopeId", "data-v-afdfbed1"]]);
		var EVENT_CODE = {
			tab: "Tab",
			enter: "Enter",
			space: "Space",
			left: "ArrowLeft",
			up: "ArrowUp",
			right: "ArrowRight",
			down: "ArrowDown",
			esc: "Escape",
			delete: "Delete",
			backspace: "Backspace",
			numpadEnter: "NumpadEnter",
			pageUp: "PageUp",
			pageDown: "PageDown",
			home: "Home",
			end: "End"
		};
		var UPDATE_MODEL_EVENT = "update:modelValue";
		var CHANGE_EVENT = "change";
		var INPUT_EVENT = "input";
		var componentSizes = [
			"",
			"default",
			"small",
			"large"
		];
		var NOOP = () => {};
		var hasOwnProperty$14 = Object.prototype.hasOwnProperty;
		var hasOwn = (val, key) => hasOwnProperty$14.call(val, key);
		var isArray$1 = Array.isArray;
		var isFunction$1 = (val) => typeof val === "function";
		var isString = (val) => typeof val === "string";
		var isObject$2 = (val) => val !== null && typeof val === "object";
		var isPromise = (val) => {
			return (isObject$2(val) || isFunction$1(val)) && isFunction$1(val.then) && isFunction$1(val.catch);
		};
		var objectToString$1 = Object.prototype.toString;
		var toTypeString = (value) => objectToString$1.call(value);
		var isPlainObject$1 = (val) => toTypeString(val) === "[object Object]";
		var cacheStringFunction$1 = (fn) => {
			const cache = Object.create(null);
			return ((str) => {
				return cache[str] || (cache[str] = fn(str));
			});
		};
		var camelizeRE$1 = /-\w/g;
		var camelize$1 = cacheStringFunction$1((str) => {
			return str.replace(camelizeRE$1, (c) => c.slice(1).toUpperCase());
		});
		var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
		var freeSelf = typeof self == "object" && self && self.Object === Object && self;
		var root = freeGlobal || freeSelf || Function("return this")();
		var Symbol$1 = root.Symbol;
		var objectProto$4 = Object.prototype;
		var hasOwnProperty$13 = objectProto$4.hasOwnProperty;
		var nativeObjectToString$1 = objectProto$4.toString;
		var symToStringTag$1 = Symbol$1 ? Symbol$1.toStringTag : void 0;
		function getRawTag(value) {
			var isOwn = hasOwnProperty$13.call(value, symToStringTag$1), tag = value[symToStringTag$1];
			try {
				value[symToStringTag$1] = void 0;
				var unmasked = true;
			} catch (e) {}
			var result = nativeObjectToString$1.call(value);
			if (unmasked) {
				if (isOwn) value[symToStringTag$1] = tag;
				else delete value[symToStringTag$1];
			}
			return result;
		}
		var nativeObjectToString = Object.prototype.toString;
		function objectToString(value) {
			return nativeObjectToString.call(value);
		}
		var nullTag = "[object Null]";
		var undefinedTag = "[object Undefined]";
		var symToStringTag = Symbol$1 ? Symbol$1.toStringTag : void 0;
		function baseGetTag(value) {
			if (value == null) return value === void 0 ? undefinedTag : nullTag;
			return symToStringTag && symToStringTag in Object(value) ? getRawTag(value) : objectToString(value);
		}
		function isObjectLike(value) {
			return value != null && typeof value == "object";
		}
		var symbolTag$3 = "[object Symbol]";
		function isSymbol(value) {
			return typeof value == "symbol" || isObjectLike(value) && baseGetTag(value) == symbolTag$3;
		}
		function arrayMap(array, iteratee) {
			var index = -1, length = array == null ? 0 : array.length, result = Array(length);
			while (++index < length) result[index] = iteratee(array[index], index, array);
			return result;
		}
		var isArray = Array.isArray;
		var INFINITY$2 = 1 / 0;
		var symbolProto$2 = Symbol$1 ? Symbol$1.prototype : void 0;
		var symbolToString = symbolProto$2 ? symbolProto$2.toString : void 0;
		function baseToString(value) {
			if (typeof value == "string") return value;
			if (isArray(value)) return arrayMap(value, baseToString) + "";
			if (isSymbol(value)) return symbolToString ? symbolToString.call(value) : "";
			var result = value + "";
			return result == "0" && 1 / value == -INFINITY$2 ? "-0" : result;
		}
		var reWhitespace = /\s/;
		function trimmedEndIndex(string) {
			var index = string.length;
			while (index-- && reWhitespace.test(string.charAt(index)));
			return index;
		}
		var reTrimStart = /^\s+/;
		function baseTrim(string) {
			return string ? string.slice(0, trimmedEndIndex(string) + 1).replace(reTrimStart, "") : string;
		}
		function isObject$1(value) {
			var type = typeof value;
			return value != null && (type == "object" || type == "function");
		}
		var NAN = NaN;
		var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
		var reIsBinary = /^0b[01]+$/i;
		var reIsOctal = /^0o[0-7]+$/i;
		var freeParseInt = parseInt;
		function toNumber(value) {
			if (typeof value == "number") return value;
			if (isSymbol(value)) return NAN;
			if (isObject$1(value)) {
				var other = typeof value.valueOf == "function" ? value.valueOf() : value;
				value = isObject$1(other) ? other + "" : other;
			}
			if (typeof value != "string") return value === 0 ? value : +value;
			value = baseTrim(value);
			var isBinary = reIsBinary.test(value);
			return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
		}
		var INFINITY$1 = 1 / 0;
		var MAX_INTEGER = 17976931348623157e292;
		function toFinite(value) {
			if (!value) return value === 0 ? value : 0;
			value = toNumber(value);
			if (value === INFINITY$1 || value === -INFINITY$1) return (value < 0 ? -1 : 1) * MAX_INTEGER;
			return value === value ? value : 0;
		}
		function toInteger(value) {
			var result = toFinite(value), remainder = result % 1;
			return result === result ? remainder ? result - remainder : result : 0;
		}
		function identity(value) {
			return value;
		}
		var asyncTag = "[object AsyncFunction]";
		var funcTag$2 = "[object Function]";
		var genTag$1 = "[object GeneratorFunction]";
		var proxyTag = "[object Proxy]";
		function isFunction(value) {
			if (!isObject$1(value)) return false;
			var tag = baseGetTag(value);
			return tag == funcTag$2 || tag == genTag$1 || tag == asyncTag || tag == proxyTag;
		}
		var coreJsData = root["__core-js_shared__"];
		var maskSrcKey = function() {
			var uid = /[^.]+$/.exec(coreJsData && coreJsData.keys && coreJsData.keys.IE_PROTO || "");
			return uid ? "Symbol(src)_1." + uid : "";
		}();
		function isMasked(func) {
			return !!maskSrcKey && maskSrcKey in func;
		}
		var funcToString$2 = Function.prototype.toString;
		function toSource(func) {
			if (func != null) {
				try {
					return funcToString$2.call(func);
				} catch (e) {}
				try {
					return func + "";
				} catch (e) {}
			}
			return "";
		}
		var reRegExpChar = /[\\^$.*+?()[\]{}|]/g;
		var reIsHostCtor = /^\[object .+?Constructor\]$/;
		var funcProto$1 = Function.prototype;
		var objectProto$3 = Object.prototype;
		var funcToString$1 = funcProto$1.toString;
		var hasOwnProperty$12 = objectProto$3.hasOwnProperty;
		var reIsNative = RegExp("^" + funcToString$1.call(hasOwnProperty$12).replace(reRegExpChar, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
		function baseIsNative(value) {
			if (!isObject$1(value) || isMasked(value)) return false;
			return (isFunction(value) ? reIsNative : reIsHostCtor).test(toSource(value));
		}
		function getValue(object, key) {
			return object == null ? void 0 : object[key];
		}
		function getNative(object, key) {
			var value = getValue(object, key);
			return baseIsNative(value) ? value : void 0;
		}
		var WeakMap$1 = getNative(root, "WeakMap");
		var objectCreate = Object.create;
		var baseCreate = function() {
			function object() {}
			return function(proto) {
				if (!isObject$1(proto)) return {};
				if (objectCreate) return objectCreate(proto);
				object.prototype = proto;
				var result = new object();
				object.prototype = void 0;
				return result;
			};
		}();
		function apply(func, thisArg, args) {
			switch (args.length) {
				case 0: return func.call(thisArg);
				case 1: return func.call(thisArg, args[0]);
				case 2: return func.call(thisArg, args[0], args[1]);
				case 3: return func.call(thisArg, args[0], args[1], args[2]);
			}
			return func.apply(thisArg, args);
		}
		function copyArray(source, array) {
			var index = -1, length = source.length;
			array || (array = Array(length));
			while (++index < length) array[index] = source[index];
			return array;
		}
		var HOT_COUNT = 800;
		var HOT_SPAN = 16;
		var nativeNow = Date.now;
		function shortOut(func) {
			var count = 0, lastCalled = 0;
			return function() {
				var stamp = nativeNow(), remaining = HOT_SPAN - (stamp - lastCalled);
				lastCalled = stamp;
				if (remaining > 0) {
					if (++count >= HOT_COUNT) return arguments[0];
				} else count = 0;
				return func.apply(void 0, arguments);
			};
		}
		function constant(value) {
			return function() {
				return value;
			};
		}
		var defineProperty = function() {
			try {
				var func = getNative(Object, "defineProperty");
				func({}, "", {});
				return func;
			} catch (e) {}
		}();
		var setToString = shortOut(!defineProperty ? identity : function(func, string) {
			return defineProperty(func, "toString", {
				"configurable": true,
				"enumerable": false,
				"value": constant(string),
				"writable": true
			});
		});
		function arrayEach(array, iteratee) {
			var index = -1, length = array == null ? 0 : array.length;
			while (++index < length) if (iteratee(array[index], index, array) === false) break;
			return array;
		}
		function baseFindIndex(array, predicate, fromIndex, fromRight) {
			var length = array.length, index = fromIndex + (fromRight ? 1 : -1);
			while (fromRight ? index-- : ++index < length) if (predicate(array[index], index, array)) return index;
			return -1;
		}
		var MAX_SAFE_INTEGER$1 = 9007199254740991;
		var reIsUint = /^(?:0|[1-9]\d*)$/;
		function isIndex(value, length) {
			var type = typeof value;
			length = length == null ? MAX_SAFE_INTEGER$1 : length;
			return !!length && (type == "number" || type != "symbol" && reIsUint.test(value)) && value > -1 && value % 1 == 0 && value < length;
		}
		function baseAssignValue(object, key, value) {
			if (key == "__proto__" && defineProperty) defineProperty(object, key, {
				"configurable": true,
				"enumerable": true,
				"value": value,
				"writable": true
			});
			else object[key] = value;
		}
		function eq(value, other) {
			return value === other || value !== value && other !== other;
		}
		var hasOwnProperty$11 = Object.prototype.hasOwnProperty;
		function assignValue(object, key, value) {
			var objValue = object[key];
			if (!(hasOwnProperty$11.call(object, key) && eq(objValue, value)) || value === void 0 && !(key in object)) baseAssignValue(object, key, value);
		}
		function copyObject(source, props, object, customizer) {
			var isNew = !object;
			object || (object = {});
			var index = -1, length = props.length;
			while (++index < length) {
				var key = props[index];
				var newValue = customizer ? customizer(object[key], source[key], key, object, source) : void 0;
				if (newValue === void 0) newValue = source[key];
				if (isNew) baseAssignValue(object, key, newValue);
				else assignValue(object, key, newValue);
			}
			return object;
		}
		var nativeMax$2 = Math.max;
		function overRest(func, start, transform) {
			start = nativeMax$2(start === void 0 ? func.length - 1 : start, 0);
			return function() {
				var args = arguments, index = -1, length = nativeMax$2(args.length - start, 0), array = Array(length);
				while (++index < length) array[index] = args[start + index];
				index = -1;
				var otherArgs = Array(start + 1);
				while (++index < start) otherArgs[index] = args[index];
				otherArgs[start] = transform(array);
				return apply(func, this, otherArgs);
			};
		}
		var MAX_SAFE_INTEGER = 9007199254740991;
		function isLength(value) {
			return typeof value == "number" && value > -1 && value % 1 == 0 && value <= MAX_SAFE_INTEGER;
		}
		function isArrayLike(value) {
			return value != null && isLength(value.length) && !isFunction(value);
		}
		var objectProto$2 = Object.prototype;
		function isPrototype(value) {
			var Ctor = value && value.constructor;
			return value === (typeof Ctor == "function" && Ctor.prototype || objectProto$2);
		}
		function baseTimes(n, iteratee) {
			var index = -1, result = Array(n);
			while (++index < n) result[index] = iteratee(index);
			return result;
		}
		var argsTag$3 = "[object Arguments]";
		function baseIsArguments(value) {
			return isObjectLike(value) && baseGetTag(value) == argsTag$3;
		}
		var objectProto$1 = Object.prototype;
		var hasOwnProperty$10 = objectProto$1.hasOwnProperty;
		var propertyIsEnumerable$1 = objectProto$1.propertyIsEnumerable;
		var isArguments = baseIsArguments(function() {
			return arguments;
		}()) ? baseIsArguments : function(value) {
			return isObjectLike(value) && hasOwnProperty$10.call(value, "callee") && !propertyIsEnumerable$1.call(value, "callee");
		};
		function stubFalse() {
			return false;
		}
		var freeExports$2 = typeof exports == "object" && exports && !exports.nodeType && exports;
		var freeModule$2 = freeExports$2 && typeof module == "object" && module && !module.nodeType && module;
		var Buffer$2 = freeModule$2 && freeModule$2.exports === freeExports$2 ? root.Buffer : void 0;
		var isBuffer = (Buffer$2 ? Buffer$2.isBuffer : void 0) || stubFalse;
		var argsTag$2 = "[object Arguments]";
		var arrayTag$2 = "[object Array]";
		var boolTag$3 = "[object Boolean]";
		var dateTag$3 = "[object Date]";
		var errorTag$2 = "[object Error]";
		var funcTag$1 = "[object Function]";
		var mapTag$5 = "[object Map]";
		var numberTag$3 = "[object Number]";
		var objectTag$4 = "[object Object]";
		var regexpTag$3 = "[object RegExp]";
		var setTag$5 = "[object Set]";
		var stringTag$3 = "[object String]";
		var weakMapTag$2 = "[object WeakMap]";
		var arrayBufferTag$3 = "[object ArrayBuffer]";
		var dataViewTag$4 = "[object DataView]";
		var float32Tag$2 = "[object Float32Array]";
		var float64Tag$2 = "[object Float64Array]";
		var int8Tag$2 = "[object Int8Array]";
		var int16Tag$2 = "[object Int16Array]";
		var int32Tag$2 = "[object Int32Array]";
		var uint8Tag$2 = "[object Uint8Array]";
		var uint8ClampedTag$2 = "[object Uint8ClampedArray]";
		var uint16Tag$2 = "[object Uint16Array]";
		var uint32Tag$2 = "[object Uint32Array]";
		var typedArrayTags = {};
		typedArrayTags[float32Tag$2] = typedArrayTags[float64Tag$2] = typedArrayTags[int8Tag$2] = typedArrayTags[int16Tag$2] = typedArrayTags[int32Tag$2] = typedArrayTags[uint8Tag$2] = typedArrayTags[uint8ClampedTag$2] = typedArrayTags[uint16Tag$2] = typedArrayTags[uint32Tag$2] = true;
		typedArrayTags[argsTag$2] = typedArrayTags[arrayTag$2] = typedArrayTags[arrayBufferTag$3] = typedArrayTags[boolTag$3] = typedArrayTags[dataViewTag$4] = typedArrayTags[dateTag$3] = typedArrayTags[errorTag$2] = typedArrayTags[funcTag$1] = typedArrayTags[mapTag$5] = typedArrayTags[numberTag$3] = typedArrayTags[objectTag$4] = typedArrayTags[regexpTag$3] = typedArrayTags[setTag$5] = typedArrayTags[stringTag$3] = typedArrayTags[weakMapTag$2] = false;
		function baseIsTypedArray(value) {
			return isObjectLike(value) && isLength(value.length) && !!typedArrayTags[baseGetTag(value)];
		}
		function baseUnary(func) {
			return function(value) {
				return func(value);
			};
		}
		var freeExports$1 = typeof exports == "object" && exports && !exports.nodeType && exports;
		var freeModule$1 = freeExports$1 && typeof module == "object" && module && !module.nodeType && module;
		var freeProcess = freeModule$1 && freeModule$1.exports === freeExports$1 && freeGlobal.process;
		var nodeUtil = function() {
			try {
				var types = freeModule$1 && freeModule$1.require && freeModule$1.require("util").types;
				if (types) return types;
				return freeProcess && freeProcess.binding && freeProcess.binding("util");
			} catch (e) {}
		}();
		var nodeIsTypedArray = nodeUtil && nodeUtil.isTypedArray;
		var isTypedArray = nodeIsTypedArray ? baseUnary(nodeIsTypedArray) : baseIsTypedArray;
		var hasOwnProperty$9 = Object.prototype.hasOwnProperty;
		function arrayLikeKeys(value, inherited) {
			var isArr = isArray(value), isArg = !isArr && isArguments(value), isBuff = !isArr && !isArg && isBuffer(value), isType = !isArr && !isArg && !isBuff && isTypedArray(value), skipIndexes = isArr || isArg || isBuff || isType, result = skipIndexes ? baseTimes(value.length, String) : [], length = result.length;
			for (var key in value) if ((inherited || hasOwnProperty$9.call(value, key)) && !(skipIndexes && (key == "length" || isBuff && (key == "offset" || key == "parent") || isType && (key == "buffer" || key == "byteLength" || key == "byteOffset") || isIndex(key, length)))) result.push(key);
			return result;
		}
		function overArg(func, transform) {
			return function(arg) {
				return func(transform(arg));
			};
		}
		var nativeKeys = overArg(Object.keys, Object);
		var hasOwnProperty$8 = Object.prototype.hasOwnProperty;
		function baseKeys(object) {
			if (!isPrototype(object)) return nativeKeys(object);
			var result = [];
			for (var key in Object(object)) if (hasOwnProperty$8.call(object, key) && key != "constructor") result.push(key);
			return result;
		}
		function keys(object) {
			return isArrayLike(object) ? arrayLikeKeys(object) : baseKeys(object);
		}
		function nativeKeysIn(object) {
			var result = [];
			if (object != null) for (var key in Object(object)) result.push(key);
			return result;
		}
		var hasOwnProperty$7 = Object.prototype.hasOwnProperty;
		function baseKeysIn(object) {
			if (!isObject$1(object)) return nativeKeysIn(object);
			var isProto = isPrototype(object), result = [];
			for (var key in object) if (!(key == "constructor" && (isProto || !hasOwnProperty$7.call(object, key)))) result.push(key);
			return result;
		}
		function keysIn(object) {
			return isArrayLike(object) ? arrayLikeKeys(object, true) : baseKeysIn(object);
		}
		var reIsDeepProp = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/;
		var reIsPlainProp = /^\w*$/;
		function isKey(value, object) {
			if (isArray(value)) return false;
			var type = typeof value;
			if (type == "number" || type == "symbol" || type == "boolean" || value == null || isSymbol(value)) return true;
			return reIsPlainProp.test(value) || !reIsDeepProp.test(value) || object != null && value in Object(object);
		}
		var nativeCreate = getNative(Object, "create");
		function hashClear() {
			this.__data__ = nativeCreate ? nativeCreate(null) : {};
			this.size = 0;
		}
		function hashDelete(key) {
			var result = this.has(key) && delete this.__data__[key];
			this.size -= result ? 1 : 0;
			return result;
		}
		var HASH_UNDEFINED$2 = "__lodash_hash_undefined__";
		var hasOwnProperty$6 = Object.prototype.hasOwnProperty;
		function hashGet(key) {
			var data = this.__data__;
			if (nativeCreate) {
				var result = data[key];
				return result === HASH_UNDEFINED$2 ? void 0 : result;
			}
			return hasOwnProperty$6.call(data, key) ? data[key] : void 0;
		}
		var hasOwnProperty$5 = Object.prototype.hasOwnProperty;
		function hashHas(key) {
			var data = this.__data__;
			return nativeCreate ? data[key] !== void 0 : hasOwnProperty$5.call(data, key);
		}
		var HASH_UNDEFINED$1 = "__lodash_hash_undefined__";
		function hashSet(key, value) {
			var data = this.__data__;
			this.size += this.has(key) ? 0 : 1;
			data[key] = nativeCreate && value === void 0 ? HASH_UNDEFINED$1 : value;
			return this;
		}
		function Hash(entries) {
			var index = -1, length = entries == null ? 0 : entries.length;
			this.clear();
			while (++index < length) {
				var entry = entries[index];
				this.set(entry[0], entry[1]);
			}
		}
		Hash.prototype.clear = hashClear;
		Hash.prototype["delete"] = hashDelete;
		Hash.prototype.get = hashGet;
		Hash.prototype.has = hashHas;
		Hash.prototype.set = hashSet;
		function listCacheClear() {
			this.__data__ = [];
			this.size = 0;
		}
		function assocIndexOf(array, key) {
			var length = array.length;
			while (length--) if (eq(array[length][0], key)) return length;
			return -1;
		}
		var splice = Array.prototype.splice;
		function listCacheDelete(key) {
			var data = this.__data__, index = assocIndexOf(data, key);
			if (index < 0) return false;
			if (index == data.length - 1) data.pop();
			else splice.call(data, index, 1);
			--this.size;
			return true;
		}
		function listCacheGet(key) {
			var data = this.__data__, index = assocIndexOf(data, key);
			return index < 0 ? void 0 : data[index][1];
		}
		function listCacheHas(key) {
			return assocIndexOf(this.__data__, key) > -1;
		}
		function listCacheSet(key, value) {
			var data = this.__data__, index = assocIndexOf(data, key);
			if (index < 0) {
				++this.size;
				data.push([key, value]);
			} else data[index][1] = value;
			return this;
		}
		function ListCache(entries) {
			var index = -1, length = entries == null ? 0 : entries.length;
			this.clear();
			while (++index < length) {
				var entry = entries[index];
				this.set(entry[0], entry[1]);
			}
		}
		ListCache.prototype.clear = listCacheClear;
		ListCache.prototype["delete"] = listCacheDelete;
		ListCache.prototype.get = listCacheGet;
		ListCache.prototype.has = listCacheHas;
		ListCache.prototype.set = listCacheSet;
		var Map$1 = getNative(root, "Map");
		function mapCacheClear() {
			this.size = 0;
			this.__data__ = {
				"hash": new Hash(),
				"map": new (Map$1 || ListCache)(),
				"string": new Hash()
			};
		}
		function isKeyable(value) {
			var type = typeof value;
			return type == "string" || type == "number" || type == "symbol" || type == "boolean" ? value !== "__proto__" : value === null;
		}
		function getMapData(map, key) {
			var data = map.__data__;
			return isKeyable(key) ? data[typeof key == "string" ? "string" : "hash"] : data.map;
		}
		function mapCacheDelete(key) {
			var result = getMapData(this, key)["delete"](key);
			this.size -= result ? 1 : 0;
			return result;
		}
		function mapCacheGet(key) {
			return getMapData(this, key).get(key);
		}
		function mapCacheHas(key) {
			return getMapData(this, key).has(key);
		}
		function mapCacheSet(key, value) {
			var data = getMapData(this, key), size = data.size;
			data.set(key, value);
			this.size += data.size == size ? 0 : 1;
			return this;
		}
		function MapCache(entries) {
			var index = -1, length = entries == null ? 0 : entries.length;
			this.clear();
			while (++index < length) {
				var entry = entries[index];
				this.set(entry[0], entry[1]);
			}
		}
		MapCache.prototype.clear = mapCacheClear;
		MapCache.prototype["delete"] = mapCacheDelete;
		MapCache.prototype.get = mapCacheGet;
		MapCache.prototype.has = mapCacheHas;
		MapCache.prototype.set = mapCacheSet;
		var FUNC_ERROR_TEXT$1 = "Expected a function";
		function memoize(func, resolver) {
			if (typeof func != "function" || resolver != null && typeof resolver != "function") throw new TypeError(FUNC_ERROR_TEXT$1);
			var memoized = function() {
				var args = arguments, key = resolver ? resolver.apply(this, args) : args[0], cache = memoized.cache;
				if (cache.has(key)) return cache.get(key);
				var result = func.apply(this, args);
				memoized.cache = cache.set(key, result) || cache;
				return result;
			};
			memoized.cache = new (memoize.Cache || MapCache)();
			return memoized;
		}
		memoize.Cache = MapCache;
		var MAX_MEMOIZE_SIZE = 500;
		function memoizeCapped(func) {
			var result = memoize(func, function(key) {
				if (cache.size === MAX_MEMOIZE_SIZE) cache.clear();
				return key;
			});
			var cache = result.cache;
			return result;
		}
		var rePropName = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g;
		var reEscapeChar = /\\(\\)?/g;
		var stringToPath = memoizeCapped(function(string) {
			var result = [];
			if (string.charCodeAt(0) === 46) result.push("");
			string.replace(rePropName, function(match, number, quote, subString) {
				result.push(quote ? subString.replace(reEscapeChar, "$1") : number || match);
			});
			return result;
		});
		function toString$1(value) {
			return value == null ? "" : baseToString(value);
		}
		function castPath(value, object) {
			if (isArray(value)) return value;
			return isKey(value, object) ? [value] : stringToPath(toString$1(value));
		}
		var INFINITY = 1 / 0;
		function toKey(value) {
			if (typeof value == "string" || isSymbol(value)) return value;
			var result = value + "";
			return result == "0" && 1 / value == -INFINITY ? "-0" : result;
		}
		function baseGet(object, path) {
			path = castPath(path, object);
			var index = 0, length = path.length;
			while (object != null && index < length) object = object[toKey(path[index++])];
			return index && index == length ? object : void 0;
		}
		function get(object, path, defaultValue) {
			var result = object == null ? void 0 : baseGet(object, path);
			return result === void 0 ? defaultValue : result;
		}
		function arrayPush(array, values) {
			var index = -1, length = values.length, offset = array.length;
			while (++index < length) array[offset + index] = values[index];
			return array;
		}
		var spreadableSymbol = Symbol$1 ? Symbol$1.isConcatSpreadable : void 0;
		function isFlattenable(value) {
			return isArray(value) || isArguments(value) || !!(spreadableSymbol && value && value[spreadableSymbol]);
		}
		function baseFlatten(array, depth, predicate, isStrict, result) {
			var index = -1, length = array.length;
			predicate || (predicate = isFlattenable);
			result || (result = []);
			while (++index < length) {
				var value = array[index];
				if (depth > 0 && predicate(value)) {
					if (depth > 1) baseFlatten(value, depth - 1, predicate, isStrict, result);
					else arrayPush(result, value);
				} else if (!isStrict) result[result.length] = value;
			}
			return result;
		}
		function flatten(array) {
			return (array == null ? 0 : array.length) ? baseFlatten(array, 1) : [];
		}
		function flatRest(func) {
			return setToString(overRest(func, void 0, flatten), func + "");
		}
		var getPrototype = overArg(Object.getPrototypeOf, Object);
		var objectTag$3 = "[object Object]";
		var funcProto = Function.prototype;
		var objectProto = Object.prototype;
		var funcToString = funcProto.toString;
		var hasOwnProperty$4 = objectProto.hasOwnProperty;
		var objectCtorString = funcToString.call(Object);
		function isPlainObject(value) {
			if (!isObjectLike(value) || baseGetTag(value) != objectTag$3) return false;
			var proto = getPrototype(value);
			if (proto === null) return true;
			var Ctor = hasOwnProperty$4.call(proto, "constructor") && proto.constructor;
			return typeof Ctor == "function" && Ctor instanceof Ctor && funcToString.call(Ctor) == objectCtorString;
		}
		function baseSlice(array, start, end) {
			var index = -1, length = array.length;
			if (start < 0) start = -start > length ? 0 : length + start;
			end = end > length ? length : end;
			if (end < 0) end += length;
			length = start > end ? 0 : end - start >>> 0;
			start >>>= 0;
			var result = Array(length);
			while (++index < length) result[index] = array[index + start];
			return result;
		}
		function castArray$1() {
			if (!arguments.length) return [];
			var value = arguments[0];
			return isArray(value) ? value : [value];
		}
		function baseClamp(number, lower, upper) {
			if (number === number) {
				if (upper !== void 0) number = number <= upper ? number : upper;
				if (lower !== void 0) number = number >= lower ? number : lower;
			}
			return number;
		}
		function clamp(number, lower, upper) {
			if (upper === void 0) {
				upper = lower;
				lower = void 0;
			}
			if (upper !== void 0) {
				upper = toNumber(upper);
				upper = upper === upper ? upper : 0;
			}
			if (lower !== void 0) {
				lower = toNumber(lower);
				lower = lower === lower ? lower : 0;
			}
			return baseClamp(toNumber(number), lower, upper);
		}
		function stackClear() {
			this.__data__ = new ListCache();
			this.size = 0;
		}
		function stackDelete(key) {
			var data = this.__data__, result = data["delete"](key);
			this.size = data.size;
			return result;
		}
		function stackGet(key) {
			return this.__data__.get(key);
		}
		function stackHas(key) {
			return this.__data__.has(key);
		}
		var LARGE_ARRAY_SIZE = 200;
		function stackSet(key, value) {
			var data = this.__data__;
			if (data instanceof ListCache) {
				var pairs = data.__data__;
				if (!Map$1 || pairs.length < LARGE_ARRAY_SIZE - 1) {
					pairs.push([key, value]);
					this.size = ++data.size;
					return this;
				}
				data = this.__data__ = new MapCache(pairs);
			}
			data.set(key, value);
			this.size = data.size;
			return this;
		}
		function Stack(entries) {
			var data = this.__data__ = new ListCache(entries);
			this.size = data.size;
		}
		Stack.prototype.clear = stackClear;
		Stack.prototype["delete"] = stackDelete;
		Stack.prototype.get = stackGet;
		Stack.prototype.has = stackHas;
		Stack.prototype.set = stackSet;
		function baseAssign(object, source) {
			return object && copyObject(source, keys(source), object);
		}
		function baseAssignIn(object, source) {
			return object && copyObject(source, keysIn(source), object);
		}
		var freeExports = typeof exports == "object" && exports && !exports.nodeType && exports;
		var freeModule = freeExports && typeof module == "object" && module && !module.nodeType && module;
		var Buffer$1 = freeModule && freeModule.exports === freeExports ? root.Buffer : void 0;
		var allocUnsafe = Buffer$1 ? Buffer$1.allocUnsafe : void 0;
		function cloneBuffer(buffer, isDeep) {
			if (isDeep) return buffer.slice();
			var length = buffer.length, result = allocUnsafe ? allocUnsafe(length) : new buffer.constructor(length);
			buffer.copy(result);
			return result;
		}
		function arrayFilter(array, predicate) {
			var index = -1, length = array == null ? 0 : array.length, resIndex = 0, result = [];
			while (++index < length) {
				var value = array[index];
				if (predicate(value, index, array)) result[resIndex++] = value;
			}
			return result;
		}
		function stubArray() {
			return [];
		}
		var propertyIsEnumerable = Object.prototype.propertyIsEnumerable;
		var nativeGetSymbols = Object.getOwnPropertySymbols;
		var getSymbols = !nativeGetSymbols ? stubArray : function(object) {
			if (object == null) return [];
			object = Object(object);
			return arrayFilter(nativeGetSymbols(object), function(symbol) {
				return propertyIsEnumerable.call(object, symbol);
			});
		};
		function copySymbols(source, object) {
			return copyObject(source, getSymbols(source), object);
		}
		var getSymbolsIn = !Object.getOwnPropertySymbols ? stubArray : function(object) {
			var result = [];
			while (object) {
				arrayPush(result, getSymbols(object));
				object = getPrototype(object);
			}
			return result;
		};
		function copySymbolsIn(source, object) {
			return copyObject(source, getSymbolsIn(source), object);
		}
		function baseGetAllKeys(object, keysFunc, symbolsFunc) {
			var result = keysFunc(object);
			return isArray(object) ? result : arrayPush(result, symbolsFunc(object));
		}
		function getAllKeys(object) {
			return baseGetAllKeys(object, keys, getSymbols);
		}
		function getAllKeysIn(object) {
			return baseGetAllKeys(object, keysIn, getSymbolsIn);
		}
		var DataView = getNative(root, "DataView");
		var Promise$1 = getNative(root, "Promise");
		var Set$1 = getNative(root, "Set");
		var mapTag$4 = "[object Map]";
		var objectTag$2 = "[object Object]";
		var promiseTag = "[object Promise]";
		var setTag$4 = "[object Set]";
		var weakMapTag$1 = "[object WeakMap]";
		var dataViewTag$3 = "[object DataView]";
		var dataViewCtorString = toSource(DataView);
		var mapCtorString = toSource(Map$1);
		var promiseCtorString = toSource(Promise$1);
		var setCtorString = toSource(Set$1);
		var weakMapCtorString = toSource(WeakMap$1);
		var getTag = baseGetTag;
		if (DataView && getTag(new DataView(new ArrayBuffer(1))) != dataViewTag$3 || Map$1 && getTag(new Map$1()) != mapTag$4 || Promise$1 && getTag(Promise$1.resolve()) != promiseTag || Set$1 && getTag(new Set$1()) != setTag$4 || WeakMap$1 && getTag(new WeakMap$1()) != weakMapTag$1) getTag = function(value) {
			var result = baseGetTag(value), Ctor = result == objectTag$2 ? value.constructor : void 0, ctorString = Ctor ? toSource(Ctor) : "";
			if (ctorString) switch (ctorString) {
				case dataViewCtorString: return dataViewTag$3;
				case mapCtorString: return mapTag$4;
				case promiseCtorString: return promiseTag;
				case setCtorString: return setTag$4;
				case weakMapCtorString: return weakMapTag$1;
			}
			return result;
		};
		var _getTag_default = getTag;
		var hasOwnProperty$3 = Object.prototype.hasOwnProperty;
		function initCloneArray(array) {
			var length = array.length, result = new array.constructor(length);
			if (length && typeof array[0] == "string" && hasOwnProperty$3.call(array, "index")) {
				result.index = array.index;
				result.input = array.input;
			}
			return result;
		}
		var Uint8Array$1 = root.Uint8Array;
		function cloneArrayBuffer(arrayBuffer) {
			var result = new arrayBuffer.constructor(arrayBuffer.byteLength);
			new Uint8Array$1(result).set(new Uint8Array$1(arrayBuffer));
			return result;
		}
		function cloneDataView(dataView, isDeep) {
			var buffer = isDeep ? cloneArrayBuffer(dataView.buffer) : dataView.buffer;
			return new dataView.constructor(buffer, dataView.byteOffset, dataView.byteLength);
		}
		var reFlags = /\w*$/;
		function cloneRegExp(regexp) {
			var result = new regexp.constructor(regexp.source, reFlags.exec(regexp));
			result.lastIndex = regexp.lastIndex;
			return result;
		}
		var symbolProto$1 = Symbol$1 ? Symbol$1.prototype : void 0;
		var symbolValueOf$1 = symbolProto$1 ? symbolProto$1.valueOf : void 0;
		function cloneSymbol(symbol) {
			return symbolValueOf$1 ? Object(symbolValueOf$1.call(symbol)) : {};
		}
		function cloneTypedArray(typedArray, isDeep) {
			var buffer = isDeep ? cloneArrayBuffer(typedArray.buffer) : typedArray.buffer;
			return new typedArray.constructor(buffer, typedArray.byteOffset, typedArray.length);
		}
		var boolTag$2 = "[object Boolean]";
		var dateTag$2 = "[object Date]";
		var mapTag$3 = "[object Map]";
		var numberTag$2 = "[object Number]";
		var regexpTag$2 = "[object RegExp]";
		var setTag$3 = "[object Set]";
		var stringTag$2 = "[object String]";
		var symbolTag$2 = "[object Symbol]";
		var arrayBufferTag$2 = "[object ArrayBuffer]";
		var dataViewTag$2 = "[object DataView]";
		var float32Tag$1 = "[object Float32Array]";
		var float64Tag$1 = "[object Float64Array]";
		var int8Tag$1 = "[object Int8Array]";
		var int16Tag$1 = "[object Int16Array]";
		var int32Tag$1 = "[object Int32Array]";
		var uint8Tag$1 = "[object Uint8Array]";
		var uint8ClampedTag$1 = "[object Uint8ClampedArray]";
		var uint16Tag$1 = "[object Uint16Array]";
		var uint32Tag$1 = "[object Uint32Array]";
		function initCloneByTag(object, tag, isDeep) {
			var Ctor = object.constructor;
			switch (tag) {
				case arrayBufferTag$2: return cloneArrayBuffer(object);
				case boolTag$2:
				case dateTag$2: return new Ctor(+object);
				case dataViewTag$2: return cloneDataView(object, isDeep);
				case float32Tag$1:
				case float64Tag$1:
				case int8Tag$1:
				case int16Tag$1:
				case int32Tag$1:
				case uint8Tag$1:
				case uint8ClampedTag$1:
				case uint16Tag$1:
				case uint32Tag$1: return cloneTypedArray(object, isDeep);
				case mapTag$3: return new Ctor();
				case numberTag$2:
				case stringTag$2: return new Ctor(object);
				case regexpTag$2: return cloneRegExp(object);
				case setTag$3: return new Ctor();
				case symbolTag$2: return cloneSymbol(object);
			}
		}
		function initCloneObject(object) {
			return typeof object.constructor == "function" && !isPrototype(object) ? baseCreate(getPrototype(object)) : {};
		}
		var mapTag$2 = "[object Map]";
		function baseIsMap(value) {
			return isObjectLike(value) && _getTag_default(value) == mapTag$2;
		}
		var nodeIsMap = nodeUtil && nodeUtil.isMap;
		var isMap = nodeIsMap ? baseUnary(nodeIsMap) : baseIsMap;
		var setTag$2 = "[object Set]";
		function baseIsSet(value) {
			return isObjectLike(value) && _getTag_default(value) == setTag$2;
		}
		var nodeIsSet = nodeUtil && nodeUtil.isSet;
		var isSet = nodeIsSet ? baseUnary(nodeIsSet) : baseIsSet;
		var CLONE_DEEP_FLAG$1 = 1;
		var CLONE_FLAT_FLAG$1 = 2;
		var CLONE_SYMBOLS_FLAG$1 = 4;
		var argsTag$1 = "[object Arguments]";
		var arrayTag$1 = "[object Array]";
		var boolTag$1 = "[object Boolean]";
		var dateTag$1 = "[object Date]";
		var errorTag$1 = "[object Error]";
		var funcTag = "[object Function]";
		var genTag = "[object GeneratorFunction]";
		var mapTag$1 = "[object Map]";
		var numberTag$1 = "[object Number]";
		var objectTag$1 = "[object Object]";
		var regexpTag$1 = "[object RegExp]";
		var setTag$1 = "[object Set]";
		var stringTag$1 = "[object String]";
		var symbolTag$1 = "[object Symbol]";
		var weakMapTag = "[object WeakMap]";
		var arrayBufferTag$1 = "[object ArrayBuffer]";
		var dataViewTag$1 = "[object DataView]";
		var float32Tag = "[object Float32Array]";
		var float64Tag = "[object Float64Array]";
		var int8Tag = "[object Int8Array]";
		var int16Tag = "[object Int16Array]";
		var int32Tag = "[object Int32Array]";
		var uint8Tag = "[object Uint8Array]";
		var uint8ClampedTag = "[object Uint8ClampedArray]";
		var uint16Tag = "[object Uint16Array]";
		var uint32Tag = "[object Uint32Array]";
		var cloneableTags = {};
		cloneableTags[argsTag$1] = cloneableTags[arrayTag$1] = cloneableTags[arrayBufferTag$1] = cloneableTags[dataViewTag$1] = cloneableTags[boolTag$1] = cloneableTags[dateTag$1] = cloneableTags[float32Tag] = cloneableTags[float64Tag] = cloneableTags[int8Tag] = cloneableTags[int16Tag] = cloneableTags[int32Tag] = cloneableTags[mapTag$1] = cloneableTags[numberTag$1] = cloneableTags[objectTag$1] = cloneableTags[regexpTag$1] = cloneableTags[setTag$1] = cloneableTags[stringTag$1] = cloneableTags[symbolTag$1] = cloneableTags[uint8Tag] = cloneableTags[uint8ClampedTag] = cloneableTags[uint16Tag] = cloneableTags[uint32Tag] = true;
		cloneableTags[errorTag$1] = cloneableTags[funcTag] = cloneableTags[weakMapTag] = false;
		function baseClone(value, bitmask, customizer, key, object, stack) {
			var result, isDeep = bitmask & CLONE_DEEP_FLAG$1, isFlat = bitmask & CLONE_FLAT_FLAG$1, isFull = bitmask & CLONE_SYMBOLS_FLAG$1;
			if (customizer) result = object ? customizer(value, key, object, stack) : customizer(value);
			if (result !== void 0) return result;
			if (!isObject$1(value)) return value;
			var isArr = isArray(value);
			if (isArr) {
				result = initCloneArray(value);
				if (!isDeep) return copyArray(value, result);
			} else {
				var tag = _getTag_default(value), isFunc = tag == funcTag || tag == genTag;
				if (isBuffer(value)) return cloneBuffer(value, isDeep);
				if (tag == objectTag$1 || tag == argsTag$1 || isFunc && !object) {
					result = isFlat || isFunc ? {} : initCloneObject(value);
					if (!isDeep) return isFlat ? copySymbolsIn(value, baseAssignIn(result, value)) : copySymbols(value, baseAssign(result, value));
				} else {
					if (!cloneableTags[tag]) return object ? value : {};
					result = initCloneByTag(value, tag, isDeep);
				}
			}
			stack || (stack = new Stack());
			var stacked = stack.get(value);
			if (stacked) return stacked;
			stack.set(value, result);
			if (isSet(value)) value.forEach(function(subValue) {
				result.add(baseClone(subValue, bitmask, customizer, subValue, value, stack));
			});
			else if (isMap(value)) value.forEach(function(subValue, key) {
				result.set(key, baseClone(subValue, bitmask, customizer, key, value, stack));
			});
			var props = isArr ? void 0 : (isFull ? isFlat ? getAllKeysIn : getAllKeys : isFlat ? keysIn : keys)(value);
			arrayEach(props || value, function(subValue, key) {
				if (props) {
					key = subValue;
					subValue = value[key];
				}
				assignValue(result, key, baseClone(subValue, bitmask, customizer, key, value, stack));
			});
			return result;
		}
		var HASH_UNDEFINED = "__lodash_hash_undefined__";
		function setCacheAdd(value) {
			this.__data__.set(value, HASH_UNDEFINED);
			return this;
		}
		function setCacheHas(value) {
			return this.__data__.has(value);
		}
		function SetCache(values) {
			var index = -1, length = values == null ? 0 : values.length;
			this.__data__ = new MapCache();
			while (++index < length) this.add(values[index]);
		}
		SetCache.prototype.add = SetCache.prototype.push = setCacheAdd;
		SetCache.prototype.has = setCacheHas;
		function arraySome(array, predicate) {
			var index = -1, length = array == null ? 0 : array.length;
			while (++index < length) if (predicate(array[index], index, array)) return true;
			return false;
		}
		function cacheHas(cache, key) {
			return cache.has(key);
		}
		var COMPARE_PARTIAL_FLAG$5 = 1;
		var COMPARE_UNORDERED_FLAG$3 = 2;
		function equalArrays(array, other, bitmask, customizer, equalFunc, stack) {
			var isPartial = bitmask & COMPARE_PARTIAL_FLAG$5, arrLength = array.length, othLength = other.length;
			if (arrLength != othLength && !(isPartial && othLength > arrLength)) return false;
			var arrStacked = stack.get(array);
			var othStacked = stack.get(other);
			if (arrStacked && othStacked) return arrStacked == other && othStacked == array;
			var index = -1, result = true, seen = bitmask & COMPARE_UNORDERED_FLAG$3 ? new SetCache() : void 0;
			stack.set(array, other);
			stack.set(other, array);
			while (++index < arrLength) {
				var arrValue = array[index], othValue = other[index];
				if (customizer) var compared = isPartial ? customizer(othValue, arrValue, index, other, array, stack) : customizer(arrValue, othValue, index, array, other, stack);
				if (compared !== void 0) {
					if (compared) continue;
					result = false;
					break;
				}
				if (seen) {
					if (!arraySome(other, function(othValue, othIndex) {
						if (!cacheHas(seen, othIndex) && (arrValue === othValue || equalFunc(arrValue, othValue, bitmask, customizer, stack))) return seen.push(othIndex);
					})) {
						result = false;
						break;
					}
				} else if (!(arrValue === othValue || equalFunc(arrValue, othValue, bitmask, customizer, stack))) {
					result = false;
					break;
				}
			}
			stack["delete"](array);
			stack["delete"](other);
			return result;
		}
		function mapToArray(map) {
			var index = -1, result = Array(map.size);
			map.forEach(function(value, key) {
				result[++index] = [key, value];
			});
			return result;
		}
		function setToArray(set) {
			var index = -1, result = Array(set.size);
			set.forEach(function(value) {
				result[++index] = value;
			});
			return result;
		}
		var COMPARE_PARTIAL_FLAG$4 = 1;
		var COMPARE_UNORDERED_FLAG$2 = 2;
		var boolTag = "[object Boolean]";
		var dateTag = "[object Date]";
		var errorTag = "[object Error]";
		var mapTag = "[object Map]";
		var numberTag = "[object Number]";
		var regexpTag = "[object RegExp]";
		var setTag = "[object Set]";
		var stringTag = "[object String]";
		var symbolTag = "[object Symbol]";
		var arrayBufferTag = "[object ArrayBuffer]";
		var dataViewTag = "[object DataView]";
		var symbolProto = Symbol$1 ? Symbol$1.prototype : void 0;
		var symbolValueOf = symbolProto ? symbolProto.valueOf : void 0;
		function equalByTag(object, other, tag, bitmask, customizer, equalFunc, stack) {
			switch (tag) {
				case dataViewTag:
					if (object.byteLength != other.byteLength || object.byteOffset != other.byteOffset) return false;
					object = object.buffer;
					other = other.buffer;
				case arrayBufferTag:
					if (object.byteLength != other.byteLength || !equalFunc(new Uint8Array$1(object), new Uint8Array$1(other))) return false;
					return true;
				case boolTag:
				case dateTag:
				case numberTag: return eq(+object, +other);
				case errorTag: return object.name == other.name && object.message == other.message;
				case regexpTag:
				case stringTag: return object == other + "";
				case mapTag: var convert = mapToArray;
				case setTag:
					var isPartial = bitmask & COMPARE_PARTIAL_FLAG$4;
					convert || (convert = setToArray);
					if (object.size != other.size && !isPartial) return false;
					var stacked = stack.get(object);
					if (stacked) return stacked == other;
					bitmask |= COMPARE_UNORDERED_FLAG$2;
					stack.set(object, other);
					var result = equalArrays(convert(object), convert(other), bitmask, customizer, equalFunc, stack);
					stack["delete"](object);
					return result;
				case symbolTag: if (symbolValueOf) return symbolValueOf.call(object) == symbolValueOf.call(other);
			}
			return false;
		}
		var COMPARE_PARTIAL_FLAG$3 = 1;
		var hasOwnProperty$2 = Object.prototype.hasOwnProperty;
		function equalObjects(object, other, bitmask, customizer, equalFunc, stack) {
			var isPartial = bitmask & COMPARE_PARTIAL_FLAG$3, objProps = getAllKeys(object), objLength = objProps.length;
			if (objLength != getAllKeys(other).length && !isPartial) return false;
			var index = objLength;
			while (index--) {
				var key = objProps[index];
				if (!(isPartial ? key in other : hasOwnProperty$2.call(other, key))) return false;
			}
			var objStacked = stack.get(object);
			var othStacked = stack.get(other);
			if (objStacked && othStacked) return objStacked == other && othStacked == object;
			var result = true;
			stack.set(object, other);
			stack.set(other, object);
			var skipCtor = isPartial;
			while (++index < objLength) {
				key = objProps[index];
				var objValue = object[key], othValue = other[key];
				if (customizer) var compared = isPartial ? customizer(othValue, objValue, key, other, object, stack) : customizer(objValue, othValue, key, object, other, stack);
				if (!(compared === void 0 ? objValue === othValue || equalFunc(objValue, othValue, bitmask, customizer, stack) : compared)) {
					result = false;
					break;
				}
				skipCtor || (skipCtor = key == "constructor");
			}
			if (result && !skipCtor) {
				var objCtor = object.constructor, othCtor = other.constructor;
				if (objCtor != othCtor && "constructor" in object && "constructor" in other && !(typeof objCtor == "function" && objCtor instanceof objCtor && typeof othCtor == "function" && othCtor instanceof othCtor)) result = false;
			}
			stack["delete"](object);
			stack["delete"](other);
			return result;
		}
		var COMPARE_PARTIAL_FLAG$2 = 1;
		var argsTag = "[object Arguments]";
		var arrayTag = "[object Array]";
		var objectTag = "[object Object]";
		var hasOwnProperty$1 = Object.prototype.hasOwnProperty;
		function baseIsEqualDeep(object, other, bitmask, customizer, equalFunc, stack) {
			var objIsArr = isArray(object), othIsArr = isArray(other), objTag = objIsArr ? arrayTag : _getTag_default(object), othTag = othIsArr ? arrayTag : _getTag_default(other);
			objTag = objTag == argsTag ? objectTag : objTag;
			othTag = othTag == argsTag ? objectTag : othTag;
			var objIsObj = objTag == objectTag, othIsObj = othTag == objectTag, isSameTag = objTag == othTag;
			if (isSameTag && isBuffer(object)) {
				if (!isBuffer(other)) return false;
				objIsArr = true;
				objIsObj = false;
			}
			if (isSameTag && !objIsObj) {
				stack || (stack = new Stack());
				return objIsArr || isTypedArray(object) ? equalArrays(object, other, bitmask, customizer, equalFunc, stack) : equalByTag(object, other, objTag, bitmask, customizer, equalFunc, stack);
			}
			if (!(bitmask & COMPARE_PARTIAL_FLAG$2)) {
				var objIsWrapped = objIsObj && hasOwnProperty$1.call(object, "__wrapped__"), othIsWrapped = othIsObj && hasOwnProperty$1.call(other, "__wrapped__");
				if (objIsWrapped || othIsWrapped) {
					var objUnwrapped = objIsWrapped ? object.value() : object, othUnwrapped = othIsWrapped ? other.value() : other;
					stack || (stack = new Stack());
					return equalFunc(objUnwrapped, othUnwrapped, bitmask, customizer, stack);
				}
			}
			if (!isSameTag) return false;
			stack || (stack = new Stack());
			return equalObjects(object, other, bitmask, customizer, equalFunc, stack);
		}
		function baseIsEqual(value, other, bitmask, customizer, stack) {
			if (value === other) return true;
			if (value == null || other == null || !isObjectLike(value) && !isObjectLike(other)) return value !== value && other !== other;
			return baseIsEqualDeep(value, other, bitmask, customizer, baseIsEqual, stack);
		}
		var COMPARE_PARTIAL_FLAG$1 = 1;
		var COMPARE_UNORDERED_FLAG$1 = 2;
		function baseIsMatch(object, source, matchData, customizer) {
			var index = matchData.length, length = index, noCustomizer = !customizer;
			if (object == null) return !length;
			object = Object(object);
			while (index--) {
				var data = matchData[index];
				if (noCustomizer && data[2] ? data[1] !== object[data[0]] : !(data[0] in object)) return false;
			}
			while (++index < length) {
				data = matchData[index];
				var key = data[0], objValue = object[key], srcValue = data[1];
				if (noCustomizer && data[2]) {
					if (objValue === void 0 && !(key in object)) return false;
				} else {
					var stack = new Stack();
					if (customizer) var result = customizer(objValue, srcValue, key, object, source, stack);
					if (!(result === void 0 ? baseIsEqual(srcValue, objValue, COMPARE_PARTIAL_FLAG$1 | COMPARE_UNORDERED_FLAG$1, customizer, stack) : result)) return false;
				}
			}
			return true;
		}
		function isStrictComparable(value) {
			return value === value && !isObject$1(value);
		}
		function getMatchData(object) {
			var result = keys(object), length = result.length;
			while (length--) {
				var key = result[length], value = object[key];
				result[length] = [
					key,
					value,
					isStrictComparable(value)
				];
			}
			return result;
		}
		function matchesStrictComparable(key, srcValue) {
			return function(object) {
				if (object == null) return false;
				return object[key] === srcValue && (srcValue !== void 0 || key in Object(object));
			};
		}
		function baseMatches(source) {
			var matchData = getMatchData(source);
			if (matchData.length == 1 && matchData[0][2]) return matchesStrictComparable(matchData[0][0], matchData[0][1]);
			return function(object) {
				return object === source || baseIsMatch(object, source, matchData);
			};
		}
		function baseHasIn(object, key) {
			return object != null && key in Object(object);
		}
		function hasPath(object, path, hasFunc) {
			path = castPath(path, object);
			var index = -1, length = path.length, result = false;
			while (++index < length) {
				var key = toKey(path[index]);
				if (!(result = object != null && hasFunc(object, key))) break;
				object = object[key];
			}
			if (result || ++index != length) return result;
			length = object == null ? 0 : object.length;
			return !!length && isLength(length) && isIndex(key, length) && (isArray(object) || isArguments(object));
		}
		function hasIn(object, path) {
			return object != null && hasPath(object, path, baseHasIn);
		}
		var COMPARE_PARTIAL_FLAG = 1;
		var COMPARE_UNORDERED_FLAG = 2;
		function baseMatchesProperty(path, srcValue) {
			if (isKey(path) && isStrictComparable(srcValue)) return matchesStrictComparable(toKey(path), srcValue);
			return function(object) {
				var objValue = get(object, path);
				return objValue === void 0 && objValue === srcValue ? hasIn(object, path) : baseIsEqual(srcValue, objValue, COMPARE_PARTIAL_FLAG | COMPARE_UNORDERED_FLAG);
			};
		}
		function baseProperty(key) {
			return function(object) {
				return object == null ? void 0 : object[key];
			};
		}
		function basePropertyDeep(path) {
			return function(object) {
				return baseGet(object, path);
			};
		}
		function property(path) {
			return isKey(path) ? baseProperty(toKey(path)) : basePropertyDeep(path);
		}
		function baseIteratee(value) {
			if (typeof value == "function") return value;
			if (value == null) return identity;
			if (typeof value == "object") return isArray(value) ? baseMatchesProperty(value[0], value[1]) : baseMatches(value);
			return property(value);
		}
		var now = function() {
			return root.Date.now();
		};
		var FUNC_ERROR_TEXT = "Expected a function";
		var nativeMax$1 = Math.max;
		var nativeMin$1 = Math.min;
		function debounce(func, wait, options) {
			var lastArgs, lastThis, maxWait, result, timerId, lastCallTime, lastInvokeTime = 0, leading = false, maxing = false, trailing = true;
			if (typeof func != "function") throw new TypeError(FUNC_ERROR_TEXT);
			wait = toNumber(wait) || 0;
			if (isObject$1(options)) {
				leading = !!options.leading;
				maxing = "maxWait" in options;
				maxWait = maxing ? nativeMax$1(toNumber(options.maxWait) || 0, wait) : maxWait;
				trailing = "trailing" in options ? !!options.trailing : trailing;
			}
			function invokeFunc(time) {
				var args = lastArgs, thisArg = lastThis;
				lastArgs = lastThis = void 0;
				lastInvokeTime = time;
				result = func.apply(thisArg, args);
				return result;
			}
			function leadingEdge(time) {
				lastInvokeTime = time;
				timerId = setTimeout(timerExpired, wait);
				return leading ? invokeFunc(time) : result;
			}
			function remainingWait(time) {
				var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime, timeWaiting = wait - timeSinceLastCall;
				return maxing ? nativeMin$1(timeWaiting, maxWait - timeSinceLastInvoke) : timeWaiting;
			}
			function shouldInvoke(time) {
				var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime;
				return lastCallTime === void 0 || timeSinceLastCall >= wait || timeSinceLastCall < 0 || maxing && timeSinceLastInvoke >= maxWait;
			}
			function timerExpired() {
				var time = now();
				if (shouldInvoke(time)) return trailingEdge(time);
				timerId = setTimeout(timerExpired, remainingWait(time));
			}
			function trailingEdge(time) {
				timerId = void 0;
				if (trailing && lastArgs) return invokeFunc(time);
				lastArgs = lastThis = void 0;
				return result;
			}
			function cancel() {
				if (timerId !== void 0) clearTimeout(timerId);
				lastInvokeTime = 0;
				lastArgs = lastCallTime = lastThis = timerId = void 0;
			}
			function flush() {
				return timerId === void 0 ? result : trailingEdge(now());
			}
			function debounced() {
				var time = now(), isInvoking = shouldInvoke(time);
				lastArgs = arguments;
				lastThis = this;
				lastCallTime = time;
				if (isInvoking) {
					if (timerId === void 0) return leadingEdge(lastCallTime);
					if (maxing) {
						clearTimeout(timerId);
						timerId = setTimeout(timerExpired, wait);
						return invokeFunc(lastCallTime);
					}
				}
				if (timerId === void 0) timerId = setTimeout(timerExpired, wait);
				return result;
			}
			debounced.cancel = cancel;
			debounced.flush = flush;
			return debounced;
		}
		function last(array) {
			var length = array == null ? 0 : array.length;
			return length ? array[length - 1] : void 0;
		}
		var nativeMax = Math.max;
		var nativeMin = Math.min;
		function findLastIndex(array, predicate, fromIndex) {
			var length = array == null ? 0 : array.length;
			if (!length) return -1;
			var index = length - 1;
			if (fromIndex !== void 0) {
				index = toInteger(fromIndex);
				index = fromIndex < 0 ? nativeMax(length + index, 0) : nativeMin(index, length - 1);
			}
			return baseFindIndex(array, baseIteratee(predicate, 3), index, true);
		}
		function fromPairs(pairs) {
			var index = -1, length = pairs == null ? 0 : pairs.length, result = {};
			while (++index < length) {
				var pair = pairs[index];
				baseAssignValue(result, pair[0], pair[1]);
			}
			return result;
		}
		function parent(object, path) {
			return path.length < 2 ? object : baseGet(object, baseSlice(path, 0, -1));
		}
		function isEqual(value, other) {
			return baseIsEqual(value, other);
		}
		function isNil(value) {
			return value == null;
		}
		function isUndefined$1(value) {
			return value === void 0;
		}
		var hasOwnProperty = Object.prototype.hasOwnProperty;
		function baseUnset(object, path) {
			path = castPath(path, object);
			var index = -1, length = path.length;
			if (!length) return true;
			while (++index < length) {
				var key = toKey(path[index]);
				if (key === "__proto__" && !hasOwnProperty.call(object, "__proto__")) return false;
				if ((key === "constructor" || key === "prototype") && index < length - 1) return false;
			}
			var obj = parent(object, path);
			return obj == null || delete obj[toKey(last(path))];
		}
		function customOmitClone(value) {
			return isPlainObject(value) ? void 0 : value;
		}
		var CLONE_DEEP_FLAG = 1;
		var CLONE_FLAT_FLAG = 2;
		var CLONE_SYMBOLS_FLAG = 4;
		var omit = flatRest(function(object, paths) {
			var result = {};
			if (object == null) return result;
			var isDeep = false;
			paths = arrayMap(paths, function(path) {
				path = castPath(path, object);
				isDeep || (isDeep = path.length > 1);
				return path;
			});
			copyObject(object, getAllKeysIn(object), result);
			if (isDeep) result = baseClone(result, CLONE_DEEP_FLAG | CLONE_FLAT_FLAG | CLONE_SYMBOLS_FLAG, customOmitClone);
			var length = paths.length;
			while (length--) baseUnset(result, paths[length]);
			return result;
		});
		function baseSet(object, path, value, customizer) {
			if (!isObject$1(object)) return object;
			path = castPath(path, object);
			var index = -1, length = path.length, lastIndex = length - 1, nested = object;
			while (nested != null && ++index < length) {
				var key = toKey(path[index]), newValue = value;
				if (key === "__proto__" || key === "constructor" || key === "prototype") return object;
				if (index != lastIndex) {
					var objValue = nested[key];
					newValue = customizer ? customizer(objValue, key, nested) : void 0;
					if (newValue === void 0) newValue = isObject$1(objValue) ? objValue : isIndex(path[index + 1]) ? [] : {};
				}
				assignValue(nested, key, newValue);
				nested = nested[key];
			}
			return object;
		}
		function basePickBy(object, paths, predicate) {
			var index = -1, length = paths.length, result = {};
			while (++index < length) {
				var path = paths[index], value = baseGet(object, path);
				if (predicate(value, path)) baseSet(result, castPath(path, object), value);
			}
			return result;
		}
		function basePick(object, paths) {
			return basePickBy(object, paths, function(value, path) {
				return hasIn(object, path);
			});
		}
		var pick = flatRest(function(object, paths) {
			return object == null ? {} : basePick(object, paths);
		});
		var isUndefined = (val) => val === void 0;
		var isBoolean = (val) => typeof val === "boolean";
		var isNumber = (val) => typeof val === "number";
		var isEmpty = (val) => !val && val !== 0 || isArray$1(val) && val.length === 0 || isObject$2(val) && !Object.keys(val).length;
		var isElement$1 = (e) => {
			if (typeof Element === "undefined") return false;
			return e instanceof Element;
		};
		var isPropAbsent = (prop) => isNil(prop);
		var isStringNumber = (val) => {
			if (!isString(val)) return false;
			return !Number.isNaN(Number(val));
		};
		var keysOf = (arr) => Object.keys(arr);
		var epPropKey = "__epPropKey";
		var definePropType = (val) => val;
		var isEpProp = (val) => isObject$2(val) && !!val["__epPropKey"];
		var buildProp = (prop, key) => {
			if (!isObject$2(prop) || isEpProp(prop)) return prop;
			const { values, required, default: defaultValue, type, validator } = prop;
			const epProp = {
				type,
				required: !!required,
				validator: values || validator ? (val) => {
					let valid = false;
					let allowedValues = [];
					if (values) {
						allowedValues = Array.from(values);
						if (hasOwn(prop, "default")) allowedValues.push(defaultValue);
						valid ||= allowedValues.includes(val);
					}
					if (validator) valid ||= validator(val);
					if (!valid && allowedValues.length > 0) {
						const allowValuesText = [...new Set(allowedValues)].map((value) => JSON.stringify(value)).join(", ");
						(0, vue.warn)(`Invalid prop: validation failed${key ? ` for prop "${key}"` : ""}. Expected one of [${allowValuesText}], got value ${JSON.stringify(val)}.`);
					}
					return valid;
				} : void 0,
				[epPropKey]: true
			};
			if (hasOwn(prop, "default")) epProp.default = defaultValue;
			return epProp;
		};
		var buildProps = (props) => fromPairs(Object.entries(props).map(([key, option]) => [key, buildProp(option, key)]));
		var ElementPlusError = class extends Error {
			constructor(m) {
				super(m);
				this.name = "ElementPlusError";
			}
		};
		function throwError(scope, m) {
			throw new ElementPlusError(`[${scope}] ${m}`);
		}
		function debugWarn(scope, message) {
			{
				const error = isString(scope) ? new ElementPlusError(`[${scope}] ${message}`) : scope;
				console.warn(error);
			}
		}
		var DEFAULT_EXCLUDE_KEYS = ["class", "style"];
		var LISTENER_PREFIX = /^on[A-Z]/;
		var useAttrs$1 = (params = {}) => {
			const { excludeListeners = false, excludeKeys } = params;
			const allExcludeKeys = (0, vue.computed)(() => {
				return (excludeKeys?.value || []).concat(DEFAULT_EXCLUDE_KEYS);
			});
			const instance = (0, vue.getCurrentInstance)();
			if (!instance) {
				debugWarn("use-attrs", "getCurrentInstance() returned null. useAttrs() must be called at the top of a setup function");
				return (0, vue.computed)(() => ({}));
			}
			return (0, vue.computed)(() => fromPairs(Object.entries(instance.proxy?.$attrs).filter(([key]) => !allExcludeKeys.value.includes(key) && !(excludeListeners && LISTENER_PREFIX.test(key)))));
		};
		function computedEager(fn, options) {
			var _options$flush;
			const result = (0, vue.shallowRef)();
			(0, vue.watchEffect)(() => {
				result.value = fn();
			}, {
				...options,
				flush: (_options$flush = options === null || options === void 0 ? void 0 : options.flush) !== null && _options$flush !== void 0 ? _options$flush : "sync"
			});
			return (0, vue.readonly)(result);
		}
		function tryOnScopeDispose(fn, failSilently) {
			if ((0, vue.getCurrentScope)()) {
				(0, vue.onScopeDispose)(fn, failSilently);
				return true;
			}
			return false;
		}
		var isClient = typeof window !== "undefined" && typeof document !== "undefined";
		typeof WorkerGlobalScope !== "undefined" && globalThis instanceof WorkerGlobalScope;
		var notNullish = (val) => val != null;
		var toString = Object.prototype.toString;
		var isObject = (val) => toString.call(val) === "[object Object]";
		var noop = () => {};
		var isIOS = getIsIOS();
		function getIsIOS() {
			var _window, _window2, _window3;
			return isClient && !!((_window = window) === null || _window === void 0 || (_window = _window.navigator) === null || _window === void 0 ? void 0 : _window.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((_window2 = window) === null || _window2 === void 0 || (_window2 = _window2.navigator) === null || _window2 === void 0 ? void 0 : _window2.maxTouchPoints) > 2 && /iPad|Macintosh/.test((_window3 = window) === null || _window3 === void 0 ? void 0 : _window3.navigator.userAgent));
		}
		function createFilterWrapper(filter, fn) {
			function wrapper(...args) {
				return new Promise((resolve, reject) => {
					Promise.resolve(filter(() => fn.apply(this, args), {
						fn,
						thisArg: this,
						args
					})).then(resolve).catch(reject);
				});
			}
			if ("cancel" in filter) Object.assign(wrapper, {
				cancel: filter.cancel,
				flush: filter.flush,
				isPending: filter.isPending
			});
			return wrapper;
		}
		function debounceFilter(ms, options = {}) {
			let timer;
			let maxTimer;
			let lastRejector = noop;
			let lastResolve = noop;
			const _pending = (0, vue.shallowRef)(false);
			const _clearTimeout = (timer) => {
				clearTimeout(timer);
				lastRejector();
				lastRejector = noop;
			};
			let lastInvoker;
			const handler = (invoke) => {
				const duration = (0, vue.toValue)(ms);
				const maxDuration = (0, vue.toValue)(options.maxWait);
				if (timer) _clearTimeout(timer);
				if (duration <= 0 || maxDuration !== void 0 && maxDuration <= 0) {
					if (maxTimer) {
						_clearTimeout(maxTimer);
						maxTimer = void 0;
					}
					_pending.value = false;
					return Promise.resolve(invoke());
				}
				_pending.value = true;
				return new Promise((resolve, reject) => {
					lastRejector = options.rejectOnCancel ? reject : resolve;
					lastResolve = resolve;
					lastInvoker = invoke;
					if (maxDuration && !maxTimer) maxTimer = setTimeout(() => {
						if (timer) _clearTimeout(timer);
						maxTimer = void 0;
						_pending.value = false;
						resolve(lastInvoker());
					}, maxDuration);
					timer = setTimeout(() => {
						if (maxTimer) _clearTimeout(maxTimer);
						maxTimer = void 0;
						_pending.value = false;
						resolve(invoke());
					}, duration);
				});
			};
			return Object.assign(handler, {
				cancel: () => {
					if (timer) {
						_clearTimeout(timer);
						timer = void 0;
					}
					if (maxTimer) {
						_clearTimeout(maxTimer);
						maxTimer = void 0;
					}
					_pending.value = false;
					lastResolve = noop;
				},
				flush: () => {
					if (_pending.value) {
						if (timer) {
							clearTimeout(timer);
							timer = void 0;
						}
						if (maxTimer) {
							clearTimeout(maxTimer);
							maxTimer = void 0;
						}
						_pending.value = false;
						const resolve = lastResolve;
						lastRejector = noop;
						lastResolve = noop;
						resolve(lastInvoker());
					}
				},
				isPending: (0, vue.shallowReadonly)(_pending)
			});
		}
		function toArray(value) {
			return Array.isArray(value) ? value : [value];
		}
		function useDebounceFn(fn, ms = 200, options = {}) {
			return createFilterWrapper(debounceFilter(ms, options), fn);
		}
		function useTimeoutFn(cb, interval, options = {}) {
			const { immediate = true, immediateCallback = false } = options;
			const isPending = (0, vue.shallowRef)(false);
			let timer;
			function clear() {
				if (timer) {
					clearTimeout(timer);
					timer = void 0;
				}
			}
			function stop() {
				isPending.value = false;
				clear();
			}
			function start(...args) {
				if (immediateCallback) cb();
				clear();
				isPending.value = true;
				timer = setTimeout(() => {
					isPending.value = false;
					timer = void 0;
					cb(...args);
				}, (0, vue.toValue)(interval));
			}
			if (immediate) {
				isPending.value = true;
				if (isClient) start();
			}
			tryOnScopeDispose(stop);
			return {
				isPending: (0, vue.shallowReadonly)(isPending),
				start,
				stop
			};
		}
		function watchImmediate(source, cb, options) {
			return (0, vue.watch)(source, cb, {
				...options,
				immediate: true
			});
		}
		var defaultWindow = isClient ? window : void 0;
		isClient && window.document;
		isClient && window.navigator;
		isClient && window.location;
		function unrefElement(elRef) {
			var _$el;
			const plain = (0, vue.toValue)(elRef);
			return (_$el = plain === null || plain === void 0 ? void 0 : plain.$el) !== null && _$el !== void 0 ? _$el : plain;
		}
		function useEventListener(...args) {
			const register = (el, event, listener, options) => {
				el.addEventListener(event, listener, options);
				return () => el.removeEventListener(event, listener, options);
			};
			const firstParamTargets = (0, vue.computed)(() => {
				const test = toArray((0, vue.toValue)(args[0])).filter((e) => e != null);
				return test.every((e) => typeof e !== "string") ? test : void 0;
			});
			return watchImmediate(() => {
				var _firstParamTargets$va, _firstParamTargets$va2;
				return [
					(_firstParamTargets$va = (_firstParamTargets$va2 = firstParamTargets.value) === null || _firstParamTargets$va2 === void 0 ? void 0 : _firstParamTargets$va2.map((e) => unrefElement(e))) !== null && _firstParamTargets$va !== void 0 ? _firstParamTargets$va : [defaultWindow].filter((e) => e != null),
					toArray((0, vue.toValue)(firstParamTargets.value ? args[1] : args[0])),
					toArray((0, vue.unref)(firstParamTargets.value ? args[2] : args[1])),
					(0, vue.toValue)(firstParamTargets.value ? args[3] : args[2])
				];
			}, ([raw_targets, raw_events, raw_listeners, raw_options], _, onCleanup) => {
				if (!(raw_targets === null || raw_targets === void 0 ? void 0 : raw_targets.length) || !(raw_events === null || raw_events === void 0 ? void 0 : raw_events.length) || !(raw_listeners === null || raw_listeners === void 0 ? void 0 : raw_listeners.length)) return;
				const optionsClone = isObject(raw_options) ? { ...raw_options } : raw_options;
				const cleanups = raw_targets.flatMap((el) => raw_events.flatMap((event) => raw_listeners.map((listener) => register(el, event, listener, optionsClone))));
				onCleanup(() => {
					cleanups.forEach((fn) => fn());
				});
			}, { flush: "post" });
		}
		var _iOSWorkaround = false;
		function onClickOutside(target, handler, options = {}) {
			const { window = defaultWindow, ignore = [], capture = true, detectIframe = false, controls = false } = options;
			if (!window) return controls ? {
				stop: noop,
				cancel: noop,
				trigger: noop
			} : noop;
			if (isIOS && !_iOSWorkaround) {
				_iOSWorkaround = true;
				const listenerOptions = { passive: true };
				Array.from(window.document.body.children).forEach((el) => el.addEventListener("click", noop, listenerOptions));
				window.document.documentElement.addEventListener("click", noop, listenerOptions);
			}
			let shouldListen = true;
			const shouldIgnore = (event) => {
				return (0, vue.toValue)(ignore).some((target) => {
					if (typeof target === "string") return Array.from(window.document.querySelectorAll(target)).some((el) => el === event.target || event.composedPath().includes(el));
					else {
						const el = unrefElement(target);
						return el && (event.target === el || event.composedPath().includes(el));
					}
				});
			};
			function hasMultipleRoots(target) {
				const vm = (0, vue.toValue)(target);
				return vm && vm.$.subTree.shapeFlag === 16;
			}
			function checkMultipleRoots(target, event) {
				const vm = (0, vue.toValue)(target);
				const children = vm.$.subTree && vm.$.subTree.children;
				if (children == null || !Array.isArray(children)) return false;
				return children.some((child) => child.el === event.target || event.composedPath().includes(child.el));
			}
			const listener = (event) => {
				const el = unrefElement(target);
				if (event.target == null) return;
				if (!(el instanceof Element) && hasMultipleRoots(target) && checkMultipleRoots(target, event)) return;
				if (!el || el === event.target || event.composedPath().includes(el)) return;
				if ("detail" in event && event.detail === 0) shouldListen = !shouldIgnore(event);
				if (!shouldListen) {
					shouldListen = true;
					return;
				}
				handler(event);
			};
			let isProcessingClick = false;
			const cleanup = [
				useEventListener(window, "click", (event) => {
					if (!isProcessingClick) {
						isProcessingClick = true;
						setTimeout(() => {
							isProcessingClick = false;
						}, 0);
						listener(event);
					}
				}, {
					passive: true,
					capture
				}),
				useEventListener(window, "pointerdown", (e) => {
					const el = unrefElement(target);
					shouldListen = !shouldIgnore(e) && !!(el && !e.composedPath().includes(el));
				}, { passive: true }),
				detectIframe && useEventListener(window, "blur", (event) => {
					setTimeout(() => {
						const el = unrefElement(target);
						let activeEl = window.document.activeElement;
						while (activeEl === null || activeEl === void 0 ? void 0 : activeEl.shadowRoot) activeEl = activeEl.shadowRoot.activeElement;
						if ((activeEl === null || activeEl === void 0 ? void 0 : activeEl.tagName) === "IFRAME" && !(el === null || el === void 0 ? void 0 : el.contains(window.document.activeElement))) handler(event);
					}, 0);
				}, { passive: true })
			].filter(Boolean);
			const stop = () => cleanup.forEach((fn) => fn());
			if (controls) return {
				stop,
				cancel: () => {
					shouldListen = false;
				},
				trigger: (event) => {
					shouldListen = true;
					listener(event);
					shouldListen = false;
				}
			};
			return stop;
		}
		function useMounted() {
			const isMounted = (0, vue.shallowRef)(false);
			const instance = (0, vue.getCurrentInstance)();
			if (instance) (0, vue.onMounted)(() => {
				isMounted.value = true;
			}, instance);
			return isMounted;
		}
		function useSupported(callback) {
			const isMounted = useMounted();
			return (0, vue.computed)(() => {
				isMounted.value;
				return Boolean(callback());
			});
		}
		function useMutationObserver(target, callback, options = {}) {
			const { window = defaultWindow, ...mutationOptions } = options;
			let observer;
			const isSupported = useSupported(() => window && "MutationObserver" in window);
			const cleanup = () => {
				if (observer) {
					observer.disconnect();
					observer = void 0;
				}
			};
			const targets = (0, vue.computed)(() => {
				const items = toArray((0, vue.toValue)(target)).map(unrefElement).filter(notNullish);
				return new Set(items);
			});
			const stopWatch = (0, vue.watch)(targets, (newTargets) => {
				cleanup();
				if (isSupported.value && newTargets.size) {
					observer = new MutationObserver(callback);
					newTargets.forEach((el) => observer.observe(el, mutationOptions));
				}
			}, {
				immediate: true,
				flush: "post"
			});
			const takeRecords = () => {
				return observer === null || observer === void 0 ? void 0 : observer.takeRecords();
			};
			const stop = () => {
				stopWatch();
				cleanup();
			};
			tryOnScopeDispose(stop);
			return {
				isSupported,
				stop,
				takeRecords
			};
		}
		function onElementRemoval(target, callback, options = {}) {
			const { window = defaultWindow, document = window === null || window === void 0 ? void 0 : window.document, flush = "sync" } = options;
			if (!window || !document) return noop;
			let stopFn;
			const cleanupAndUpdate = (fn) => {
				stopFn === null || stopFn === void 0 || stopFn();
				stopFn = fn;
			};
			const stopWatch = (0, vue.watchEffect)(() => {
				const el = unrefElement(target);
				if (el) {
					const { stop } = useMutationObserver(document, (mutationsList) => {
						if (mutationsList.map((mutation) => [...mutation.removedNodes]).flat().some((node) => node === el || node.contains(el))) callback(mutationsList);
					}, {
						window,
						childList: true,
						subtree: true
					});
					cleanupAndUpdate(stop);
				}
			}, { flush });
			const stopHandle = () => {
				stopWatch();
				cleanupAndUpdate();
			};
			tryOnScopeDispose(stopHandle);
			return stopHandle;
		}
		function useActiveElement(options = {}) {
			var _options$document;
			const { window = defaultWindow, deep = true, triggerOnRemoval = false } = options;
			const document = (_options$document = options.document) !== null && _options$document !== void 0 ? _options$document : window === null || window === void 0 ? void 0 : window.document;
			const getDeepActiveElement = () => {
				let element = document === null || document === void 0 ? void 0 : document.activeElement;
				if (deep) {
					var _element$shadowRoot;
					while (element === null || element === void 0 ? void 0 : element.shadowRoot) element = element === null || element === void 0 || (_element$shadowRoot = element.shadowRoot) === null || _element$shadowRoot === void 0 ? void 0 : _element$shadowRoot.activeElement;
				}
				return element;
			};
			const activeElement = (0, vue.shallowRef)();
			const trigger = () => {
				activeElement.value = getDeepActiveElement();
			};
			if (window) {
				const listenerOptions = {
					capture: true,
					passive: true
				};
				useEventListener(window, "blur", (event) => {
					if (event.relatedTarget !== null) return;
					trigger();
				}, listenerOptions);
				useEventListener(window, "focus", trigger, listenerOptions);
			}
			if (triggerOnRemoval) onElementRemoval(activeElement, trigger, { document });
			trigger();
			return activeElement;
		}
		function useResizeObserver(target, callback, options = {}) {
			const { window = defaultWindow, ...observerOptions } = options;
			let observer;
			const isSupported = useSupported(() => window && "ResizeObserver" in window);
			const cleanup = () => {
				if (observer) {
					observer.disconnect();
					observer = void 0;
				}
			};
			const targets = (0, vue.computed)(() => {
				const _targets = (0, vue.toValue)(target);
				return Array.isArray(_targets) ? _targets.map((el) => unrefElement(el)) : [unrefElement(_targets)];
			});
			const stopWatch = (0, vue.watch)(targets, (els) => {
				cleanup();
				if (isSupported.value && window) {
					observer = new ResizeObserver(callback);
					for (const _el of els) if (_el instanceof Element) observer.observe(_el, observerOptions);
				}
			}, {
				immediate: true,
				flush: "post"
			});
			const stop = () => {
				cleanup();
				stopWatch();
			};
			tryOnScopeDispose(stop);
			return {
				isSupported,
				stop
			};
		}
		function useCalcInputWidth() {
			const calculatorRef = (0, vue.shallowRef)();
			const calculatorWidth = (0, vue.ref)(0);
			const inputStyle = (0, vue.computed)(() => ({ minWidth: `${Math.max(calculatorWidth.value, 11)}px` }));
			const resetCalculatorWidth = () => {
				calculatorWidth.value = calculatorRef.value?.getBoundingClientRect().width ?? 0;
			};
			useResizeObserver(calculatorRef, resetCalculatorWidth);
			return {
				calculatorRef,
				calculatorWidth,
				inputStyle
			};
		}
		var useDeprecated = ({ from, replacement, scope, version, ref, type = "API" }, condition) => {
			(0, vue.watch)(() => (0, vue.unref)(condition), (val) => {
				if (val) debugWarn(scope, `[${type}] ${from} is about to be deprecated in version ${version}, please use ${replacement} instead.
For more detail, please visit: ${ref}
`);
			}, { immediate: true });
		};
		var isShadowRoot$1 = (e) => {
			if (typeof ShadowRoot === "undefined") return false;
			return e instanceof ShadowRoot;
		};
		var isHTMLElement$1 = (e) => {
			if (typeof Element === "undefined") return false;
			return e instanceof Element;
		};
		var isFocusable = (element) => {
			if (element.tabIndex > 0 || element.tabIndex === 0 && element.getAttribute("tabIndex") !== null) return true;
			if (element.tabIndex < 0 || element.hasAttribute("disabled") || element.getAttribute("aria-disabled") === "true") return false;
			switch (element.nodeName) {
				case "A": return !!element.href && element.rel !== "ignore";
				case "INPUT": return !(element.type === "hidden" || element.type === "file");
				case "BUTTON":
				case "SELECT":
				case "TEXTAREA": return true;
				default: return false;
			}
		};
		var focusElement = (el, options) => {
			if (!el || !el.focus) return;
			let cleanup = false;
			if (isHTMLElement$1(el) && !isFocusable(el) && !el.getAttribute("tabindex")) {
				el.setAttribute("tabindex", "-1");
				cleanup = true;
			}
			el.focus(options);
			if (isHTMLElement$1(el) && cleanup) el.removeAttribute("tabindex");
		};
		var isFirefox = () => isClient && /firefox/i.test(window.navigator.userAgent);
		var isAndroid = () => isClient && /android/i.test(window.navigator.userAgent);
		var escapeStringRegexp = (string = "") => string.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
		var SCOPE$2 = "utils/dom/style";
		var classNameToArray = (cls = "") => cls.split(" ").filter((item) => !!item.trim());
		var hasClass = (el, cls) => {
			if (!el || !cls) return false;
			if (cls.includes(" ")) throw new Error("className should not contain space.");
			return el.classList.contains(cls);
		};
		var addClass = (el, cls) => {
			if (!el || !cls.trim()) return;
			el.classList.add(...classNameToArray(cls));
		};
		var removeClass = (el, cls) => {
			if (!el || !cls.trim()) return;
			el.classList.remove(...classNameToArray(cls));
		};
		var getStyle = (element, styleName) => {
			if (!isClient || !element || !styleName || isShadowRoot$1(element)) return "";
			let key = camelize$1(styleName);
			if (key === "float") key = "cssFloat";
			try {
				const style = element.style[key];
				if (style) return style;
				const computed = document.defaultView?.getComputedStyle(element, "");
				return computed ? computed[key] : "";
			} catch {
				return element.style[key];
			}
		};
		function addUnit(value, defaultUnit = "px") {
			if (!value && value !== 0) return "";
			if (isNumber(value) || isStringNumber(value)) return `${value}${defaultUnit}`;
			else if (isString(value)) return value;
			debugWarn(SCOPE$2, "binding value must be a string or number");
		}
		var useDraggable = (targetRef, dragRef, draggable, overflow) => {
			const transform = {
				offsetX: 0,
				offsetY: 0
			};
			const isDragging = (0, vue.ref)(false);
			const adjustPosition = (moveX, moveY) => {
				if (targetRef.value) {
					const { offsetX, offsetY } = transform;
					const targetRect = targetRef.value.getBoundingClientRect();
					const targetLeft = Math.max(targetRect.left, 0);
					const targetTop = Math.max(targetRect.top, 0);
					const targetWidth = targetRect.width;
					const targetHeight = targetRect.height;
					const clientWidth = document.documentElement.clientWidth;
					const clientHeight = document.documentElement.clientHeight;
					const minLeft = -targetLeft + offsetX;
					const minTop = -targetTop + offsetY;
					const maxLeft = clientWidth - targetLeft - targetWidth + offsetX;
					const maxTop = clientHeight - targetTop - (targetHeight < clientHeight ? targetHeight : 0) + offsetY;
					if (!overflow?.value) {
						moveX = clamp(moveX, minLeft, maxLeft);
						moveY = clamp(moveY, minTop, maxTop);
					}
					transform.offsetX = moveX;
					transform.offsetY = moveY;
					targetRef.value.style.transform = `translate(${addUnit(moveX)}, ${addUnit(moveY)})`;
				}
			};
			const onMousedown = (e) => {
				const downX = e.clientX;
				const downY = e.clientY;
				const { offsetX, offsetY } = transform;
				const onMousemove = (e) => {
					if (!isDragging.value) isDragging.value = true;
					const moveX = offsetX + e.clientX - downX;
					const moveY = offsetY + e.clientY - downY;
					adjustPosition(moveX, moveY);
				};
				const onMouseup = () => {
					isDragging.value = false;
					document.removeEventListener("mousemove", onMousemove);
					document.removeEventListener("mouseup", onMouseup);
				};
				document.addEventListener("mousemove", onMousemove);
				document.addEventListener("mouseup", onMouseup);
			};
			const onDraggable = () => {
				if (dragRef.value && targetRef.value) {
					dragRef.value.addEventListener("mousedown", onMousedown);
					window.addEventListener("resize", updatePosition);
				}
			};
			const offDraggable = () => {
				if (dragRef.value && targetRef.value) {
					dragRef.value.removeEventListener("mousedown", onMousedown);
					window.removeEventListener("resize", updatePosition);
				}
			};
			const resetPosition = () => {
				transform.offsetX = 0;
				transform.offsetY = 0;
				if (targetRef.value) targetRef.value.style.transform = "";
			};
			const updatePosition = () => {
				const { offsetX, offsetY } = transform;
				adjustPosition(offsetX, offsetY);
			};
			(0, vue.onMounted)(() => {
				(0, vue.watchEffect)(() => {
					if (draggable.value) onDraggable();
					else offDraggable();
				});
			});
			(0, vue.onBeforeUnmount)(() => {
				offDraggable();
			});
			return {
				isDragging,
				resetPosition,
				updatePosition
			};
		};
		var en_default = {
			name: "en",
			el: {
				breadcrumb: { label: "Breadcrumb" },
				colorpicker: {
					confirm: "OK",
					clear: "Clear",
					defaultLabel: "color picker",
					description: "current color is {color}. press enter to select a new color.",
					alphaLabel: "pick alpha value",
					alphaDescription: "alpha {alpha}, current color is {color}",
					hueLabel: "pick hue value",
					hueDescription: "hue {hue}, current color is {color}",
					svLabel: "pick saturation and brightness value",
					svDescription: "saturation {saturation}, brightness {brightness}, current color is {color}",
					predefineDescription: "select {value} as the color"
				},
				datepicker: {
					now: "Now",
					today: "Today",
					cancel: "Cancel",
					clear: "Clear",
					confirm: "OK",
					dateTablePrompt: "Use the arrow keys and enter to select the day of the month",
					monthTablePrompt: "Use the arrow keys and enter to select the month",
					quarterTablePrompt: "Use the arrow keys and enter to select the quarter",
					yearTablePrompt: "Use the arrow keys and enter to select the year",
					selectedDate: "Selected date",
					selectDate: "Select date",
					selectTime: "Select time",
					startDate: "Start Date",
					startTime: "Start Time",
					endDate: "End Date",
					endTime: "End Time",
					prevYear: "Previous Year",
					nextYear: "Next Year",
					prevMonth: "Previous Month",
					nextMonth: "Next Month",
					year: "",
					month1: "January",
					month2: "February",
					month3: "March",
					month4: "April",
					month5: "May",
					month6: "June",
					month7: "July",
					month8: "August",
					month9: "September",
					month10: "October",
					month11: "November",
					month12: "December",
					weeks: {
						sun: "Sun",
						mon: "Mon",
						tue: "Tue",
						wed: "Wed",
						thu: "Thu",
						fri: "Fri",
						sat: "Sat"
					},
					weeksFull: {
						sun: "Sunday",
						mon: "Monday",
						tue: "Tuesday",
						wed: "Wednesday",
						thu: "Thursday",
						fri: "Friday",
						sat: "Saturday"
					},
					months: {
						jan: "Jan",
						feb: "Feb",
						mar: "Mar",
						apr: "Apr",
						may: "May",
						jun: "Jun",
						jul: "Jul",
						aug: "Aug",
						sep: "Sep",
						oct: "Oct",
						nov: "Nov",
						dec: "Dec"
					}
				},
				input: { characters: "{count} / {max} characters" },
				inputNumber: {
					decrease: "decrease number",
					increase: "increase number"
				},
				select: {
					loading: "Loading",
					noMatch: "No matching data",
					noData: "No data",
					placeholder: "Select"
				},
				mention: { loading: "Loading" },
				dropdown: { toggleDropdown: "Toggle Dropdown" },
				cascader: {
					noMatch: "No matching data",
					loading: "Loading",
					placeholder: "Select",
					noData: "No data"
				},
				pagination: {
					goto: "Go to",
					pagesize: "/page",
					total: "Total {total}",
					pageClassifier: "",
					page: "Page",
					prev: "Go to previous page",
					next: "Go to next page",
					currentPage: "page {pager}",
					prevPages: "Previous {pager} pages",
					nextPages: "Next {pager} pages",
					deprecationWarning: "Deprecated usages detected, please refer to the el-pagination documentation for more details"
				},
				dialog: { close: "Close this dialog" },
				drawer: { close: "Close this dialog" },
				messagebox: {
					title: "Message",
					confirm: "OK",
					cancel: "Cancel",
					error: "Illegal input",
					close: "Close this dialog"
				},
				upload: {
					deleteTip: "press delete to remove",
					delete: "Delete",
					preview: "Preview",
					continue: "Continue"
				},
				slider: {
					defaultLabel: "slider between {min} and {max}",
					defaultRangeStartLabel: "pick start value",
					defaultRangeEndLabel: "pick end value"
				},
				table: {
					emptyText: "No Data",
					confirmFilter: "Confirm",
					resetFilter: "Reset",
					clearFilter: "All",
					sumText: "Sum",
					selectAllLabel: "Select all rows",
					selectRowLabel: "Select this row",
					expandRowLabel: "Expand this row",
					collapseRowLabel: "Collapse this row",
					sortLabel: "Sort by {column}",
					filterLabel: "Filter by {column}"
				},
				tag: { close: "Close this tag" },
				tour: {
					next: "Next",
					previous: "Previous",
					finish: "Finish",
					close: "Close this dialog"
				},
				tree: { emptyText: "No Data" },
				transfer: {
					noMatch: "No matching data",
					noData: "No data",
					titles: ["List 1", "List 2"],
					filterPlaceholder: "Enter keyword",
					noCheckedFormat: "{total} items",
					hasCheckedFormat: "{checked}/{total} checked"
				},
				image: { error: "FAILED" },
				pageHeader: { title: "Back" },
				popconfirm: {
					confirmButtonText: "Yes",
					cancelButtonText: "No"
				},
				carousel: {
					leftArrow: "Carousel arrow left",
					rightArrow: "Carousel arrow right",
					indicator: "Carousel switch to index {index}"
				},
				inputOTP: {
					groupLabel: "OTP Input",
					defaultLabel: "Please enter OTP character {index}"
				}
			}
		};
		var buildTranslator = (locale) => (path, option) => translate(path, option, (0, vue.unref)(locale));
		var translate = (path, option, locale) => get(locale, path, path).replace(/\{(\w+)\}/g, (_, key) => `${option?.[key] ?? `{${key}}`}`);
		var buildLocaleContext = (locale) => {
			return {
				lang: (0, vue.computed)(() => (0, vue.unref)(locale).name),
				locale: (0, vue.isRef)(locale) ? locale : (0, vue.ref)(locale),
				t: buildTranslator(locale)
			};
		};
		var localeContextKey = Symbol("localeContextKey");
		var useLocale = (localeOverrides) => {
			const locale = localeOverrides || (0, vue.inject)(localeContextKey, (0, vue.ref)());
			return buildLocaleContext((0, vue.computed)(() => locale.value || en_default));
		};
		var statePrefix = "is-";
		var _bem = (namespace, block, blockSuffix, element, modifier) => {
			let cls = `${namespace}-${block}`;
			if (blockSuffix) cls += `-${blockSuffix}`;
			if (element) cls += `__${element}`;
			if (modifier) cls += `--${modifier}`;
			return cls;
		};
		var namespaceContextKey = Symbol("namespaceContextKey");
		var useGetDerivedNamespace = (namespaceOverrides) => {
			const derivedNamespace = namespaceOverrides || ((0, vue.getCurrentInstance)() ? (0, vue.inject)(namespaceContextKey, (0, vue.ref)("el")) : (0, vue.ref)("el"));
			return (0, vue.computed)(() => {
				return (0, vue.unref)(derivedNamespace) || "el";
			});
		};
		var useNamespace = (block, namespaceOverrides) => {
			const namespace = useGetDerivedNamespace(namespaceOverrides);
			const b = (blockSuffix = "") => _bem(namespace.value, block, blockSuffix, "", "");
			const e = (element) => element ? _bem(namespace.value, block, "", element, "") : "";
			const m = (modifier) => modifier ? _bem(namespace.value, block, "", "", modifier) : "";
			const be = (blockSuffix, element) => blockSuffix && element ? _bem(namespace.value, block, blockSuffix, element, "") : "";
			const em = (element, modifier) => element && modifier ? _bem(namespace.value, block, "", element, modifier) : "";
			const bm = (blockSuffix, modifier) => blockSuffix && modifier ? _bem(namespace.value, block, blockSuffix, "", modifier) : "";
			const bem = (blockSuffix, element, modifier) => blockSuffix && element && modifier ? _bem(namespace.value, block, blockSuffix, element, modifier) : "";
			const is = (name, ...args) => {
				const state = args.length >= 1 ? args[0] : true;
				return name && state ? `${statePrefix}${name}` : "";
			};
			const cssVar = (object) => {
				const styles = {};
				for (const key in object) if (object[key]) styles[`--${namespace.value}-${key}`] = object[key];
				return styles;
			};
			const cssVarBlock = (object) => {
				const styles = {};
				for (const key in object) if (object[key]) styles[`--${namespace.value}-${block}-${key}`] = object[key];
				return styles;
			};
			const cssVarName = (name) => `--${namespace.value}-${name}`;
			const cssVarBlockName = (name) => `--${namespace.value}-${block}-${name}`;
			return {
				namespace,
				b,
				e,
				m,
				be,
				em,
				bm,
				bem,
				is,
				cssVar,
				cssVarName,
				cssVarBlock,
				cssVarBlockName
			};
		};
		var rAF = (fn) => isClient ? window.requestAnimationFrame(fn) : setTimeout(fn, 16);
		var cAF = (handle) => isClient ? window.cancelAnimationFrame(handle) : clearTimeout(handle);
		var scrollBarWidth;
		var getScrollBarWidth = (namespace) => {
			if (!isClient) return 0;
			if (scrollBarWidth !== void 0) return scrollBarWidth;
			const outer = document.createElement("div");
			outer.className = `${namespace}-scrollbar__wrap`;
			outer.style.visibility = "hidden";
			outer.style.width = "100px";
			outer.style.position = "absolute";
			outer.style.top = "-9999px";
			document.body.appendChild(outer);
			const widthNoScroll = outer.offsetWidth;
			outer.style.overflow = "scroll";
			const inner = document.createElement("div");
			inner.style.width = "100%";
			outer.appendChild(inner);
			const widthWithScroll = inner.offsetWidth;
			outer.parentNode?.removeChild(outer);
			scrollBarWidth = widthNoScroll - widthWithScroll;
			return scrollBarWidth;
		};
		function scrollIntoView(container, selected) {
			if (!isClient) return;
			if (!selected) {
				container.scrollTop = 0;
				return;
			}
			const offsetParents = [];
			let pointer = selected.offsetParent;
			while (pointer !== null && container !== pointer && container.contains(pointer)) {
				offsetParents.push(pointer);
				pointer = pointer.offsetParent;
			}
			const top = selected.offsetTop + offsetParents.reduce((prev, curr) => prev + curr.offsetTop, 0);
			const bottom = top + selected.offsetHeight;
			const viewRectTop = container.scrollTop;
			const viewRectBottom = viewRectTop + container.clientHeight;
			if (top < viewRectTop) container.scrollTop = top;
			else if (bottom > viewRectBottom) container.scrollTop = bottom - container.clientHeight;
		}
		var useLockscreen = (trigger, options = {}) => {
			if (!(0, vue.isRef)(trigger)) throwError("[useLockscreen]", "You need to pass a ref param to this function");
			const ns = options.ns || useNamespace("popup");
			const hiddenCls = (0, vue.computed)(() => ns.bm("parent", "hidden"));
			let scrollBarWidth = 0;
			let withoutHiddenClass = false;
			let bodyWidth = "0";
			let cleaned = false;
			const cleanup = () => {
				if (cleaned) return;
				cleaned = true;
				setTimeout(() => {
					if (typeof document === "undefined") return;
					if (withoutHiddenClass && document) {
						document.body.style.width = bodyWidth;
						removeClass(document.body, hiddenCls.value);
					}
				}, 200);
			};
			(0, vue.watch)(trigger, (val) => {
				if (!val) {
					cleanup();
					return;
				}
				cleaned = false;
				withoutHiddenClass = !hasClass(document.body, hiddenCls.value);
				if (withoutHiddenClass) {
					bodyWidth = document.body.style.width;
					addClass(document.body, hiddenCls.value);
				}
				scrollBarWidth = getScrollBarWidth(ns.namespace.value);
				const bodyHasOverflow = document.documentElement.clientHeight < document.body.scrollHeight;
				const bodyOverflowY = getStyle(document.body, "overflowY");
				if (scrollBarWidth > 0 && (bodyHasOverflow || bodyOverflowY === "scroll") && withoutHiddenClass) document.body.style.width = `calc(100% - ${scrollBarWidth}px)`;
			});
			(0, vue.onScopeDispose)(() => cleanup());
		};
		var composeEventHandlers = (theirsHandler, oursHandler, { checkForDefaultPrevented = true } = {}) => {
			const handleEvent = (event) => {
				const shouldPrevent = theirsHandler?.(event);
				if (checkForDefaultPrevented === false || !shouldPrevent) return oursHandler?.(event);
			};
			return handleEvent;
		};
		var getEventCode = (event) => {
			if (event.code && event.code !== "Unidentified") return event.code;
			const key = getEventKey(event);
			if (key) {
				if (Object.values(EVENT_CODE).includes(key)) return key;
				switch (key) {
					case " ": return EVENT_CODE.space;
					default: return "";
				}
			}
			return "";
		};
		var getEventKey = (event) => {
			let key = event.key && event.key !== "Unidentified" ? event.key : "";
			if (!key && event.type === "keyup" && isAndroid()) {
				const target = event.target;
				key = target.value.charAt(target.selectionStart - 1);
			}
			return key;
		};
		var _prop = buildProp({
			type: definePropType(Boolean),
			default: null
		});
		var _event = buildProp({ type: definePropType(Function) });
		var createModelToggleComposable = (name) => {
			const updateEventKey = `update:${name}`;
			const updateEventKeyRaw = `onUpdate:${name}`;
			const useModelToggleEmits = [updateEventKey];
			const useModelToggleProps = {
				[name]: _prop,
				[updateEventKeyRaw]: _event
			};
			const useModelToggle = ({ indicator, toggleReason, shouldHideWhenRouteChanges, shouldProceed, onShow, onHide }) => {
				const instance = (0, vue.getCurrentInstance)();
				const { emit } = instance;
				const props = instance.props;
				const hasUpdateHandler = (0, vue.computed)(() => isFunction$1(props[updateEventKeyRaw]));
				const isModelBindingAbsent = (0, vue.computed)(() => props[name] === null);
				const doShow = (event) => {
					if (indicator.value === true) return;
					indicator.value = true;
					if (toggleReason) toggleReason.value = event;
					if (isFunction$1(onShow)) onShow(event);
				};
				const doHide = (event) => {
					if (indicator.value === false) return;
					indicator.value = false;
					if (toggleReason) toggleReason.value = event;
					if (isFunction$1(onHide)) onHide(event);
				};
				const show = (event) => {
					if (props.disabled === true || isFunction$1(shouldProceed) && !shouldProceed()) return;
					const shouldEmit = hasUpdateHandler.value && isClient;
					if (shouldEmit) emit(updateEventKey, true);
					if (isModelBindingAbsent.value || !shouldEmit) doShow(event);
				};
				const hide = (event) => {
					if (props.disabled === true || !isClient) return;
					const shouldEmit = hasUpdateHandler.value && isClient;
					if (shouldEmit) emit(updateEventKey, false);
					if (isModelBindingAbsent.value || !shouldEmit) doHide(event);
				};
				const onChange = (val) => {
					if (!isBoolean(val)) return;
					if (props.disabled && val) {
						if (hasUpdateHandler.value) emit(updateEventKey, false);
					} else if (indicator.value !== val) {
						if (val) doShow();
						else doHide();
					}
				};
				const toggle = () => {
					if (indicator.value) hide();
					else show();
				};
				(0, vue.watch)(() => props[name], onChange);
				if (shouldHideWhenRouteChanges && instance.appContext.config.globalProperties.$route !== void 0) (0, vue.watch)(() => ({ ...instance.proxy.$route }), () => {
					if (shouldHideWhenRouteChanges.value && indicator.value) hide();
				});
				(0, vue.onMounted)(() => {
					onChange(props[name]);
				});
				return {
					hide,
					show,
					toggle,
					hasUpdateHandler
				};
			};
			return {
				useModelToggle,
				useModelToggleProps,
				useModelToggleEmits
			};
		};
		var { useModelToggle, useModelToggleProps, useModelToggleEmits } = createModelToggleComposable("modelValue");
		var useProp = (name) => {
			const vm = (0, vue.getCurrentInstance)();
			return (0, vue.computed)(() => (vm?.proxy?.$props)?.[name]);
		};
		var W = "bottom";
		var T = "right";
		var P = "left";
		var me = "auto";
		var Q = [
			"top",
			W,
			T,
			P
		];
		var Y = "start";
		var Ye = "clippingParents";
		var je = "viewport";
		var ee = "popper";
		var Ge = "reference";
		var De = Q.reduce(function(e, t) {
			return e.concat([t + "-" + Y, t + "-end"]);
		}, []);
		var Ee = [].concat(Q, [me]).reduce(function(e, t) {
			return e.concat([
				t,
				t + "-" + Y,
				t + "-end"
			]);
		}, []);
		var it = [
			"beforeRead",
			"read",
			"afterRead",
			"beforeMain",
			"main",
			"afterMain",
			"beforeWrite",
			"write",
			"afterWrite"
		];
		function V(e) {
			return e ? (e.nodeName || "").toLowerCase() : null;
		}
		function B(e) {
			if (e == null) return window;
			if (e.toString() !== "[object Window]") {
				var t = e.ownerDocument;
				return t && t.defaultView || window;
			}
			return e;
		}
		function G(e) {
			return e instanceof B(e).Element || e instanceof Element;
		}
		function R(e) {
			return e instanceof B(e).HTMLElement || e instanceof HTMLElement;
		}
		function Ae(e) {
			if (typeof ShadowRoot == "undefined") return !1;
			return e instanceof B(e).ShadowRoot || e instanceof ShadowRoot;
		}
		function Tt(e) {
			var t = e.state;
			Object.keys(t.elements).forEach(function(n) {
				var r = t.styles[n] || {}, o = t.attributes[n] || {}, a = t.elements[n];
				!R(a) || !V(a) || (Object.assign(a.style, r), Object.keys(o).forEach(function(c) {
					var s = o[c];
					s === !1 ? a.removeAttribute(c) : a.setAttribute(c, s === !0 ? "" : s);
				}));
			});
		}
		function Bt(e) {
			var t = e.state, n = {
				popper: {
					position: t.options.strategy,
					left: "0",
					top: "0",
					margin: "0"
				},
				arrow: { position: "absolute" },
				reference: {}
			};
			return Object.assign(t.elements.popper.style, n.popper), t.styles = n, t.elements.arrow && Object.assign(t.elements.arrow.style, n.arrow), function() {
				Object.keys(t.elements).forEach(function(r) {
					var o = t.elements[r], a = t.attributes[r] || {}, s = Object.keys(t.styles.hasOwnProperty(r) ? t.styles[r] : n[r]).reduce(function(i, f) {
						return i[f] = "", i;
					}, {});
					!R(o) || !V(o) || (Object.assign(o.style, s), Object.keys(a).forEach(function(i) {
						o.removeAttribute(i);
					}));
				});
			};
		}
		var ke = {
			name: "applyStyles",
			enabled: !0,
			phase: "write",
			fn: Tt,
			effect: Bt,
			requires: ["computeStyles"]
		};
		function C(e) {
			return e.split("-")[0];
		}
		var J = Math.max;
		var ve = Math.min;
		var te = Math.round;
		function Le() {
			var e = navigator.userAgentData;
			return e != null && e.brands && Array.isArray(e.brands) ? e.brands.map(function(t) {
				return t.brand + "/" + t.version;
			}).join(" ") : navigator.userAgent;
		}
		function at() {
			return !/^((?!chrome|android).)*safari/i.test(Le());
		}
		function ne(e, t, n) {
			t === void 0 && (t = !1), n === void 0 && (n = !1);
			var r = e.getBoundingClientRect(), o = 1, a = 1;
			t && R(e) && (o = e.offsetWidth > 0 && te(r.width) / e.offsetWidth || 1, a = e.offsetHeight > 0 && te(r.height) / e.offsetHeight || 1);
			var s = (G(e) ? B(e) : window).visualViewport, i = !at() && n, f = (r.left + (i && s ? s.offsetLeft : 0)) / o, u = (r.top + (i && s ? s.offsetTop : 0)) / a, m = r.width / o, h = r.height / a;
			return {
				width: m,
				height: h,
				top: u,
				right: f + m,
				bottom: u + h,
				left: f,
				x: f,
				y: u
			};
		}
		function Pe(e) {
			var t = ne(e), n = e.offsetWidth, r = e.offsetHeight;
			return Math.abs(t.width - n) <= 1 && (n = t.width), Math.abs(t.height - r) <= 1 && (r = t.height), {
				x: e.offsetLeft,
				y: e.offsetTop,
				width: n,
				height: r
			};
		}
		function st(e, t) {
			var n = t.getRootNode && t.getRootNode();
			if (e.contains(t)) return !0;
			if (n && Ae(n)) {
				var r = t;
				do {
					if (r && e.isSameNode(r)) return !0;
					r = r.parentNode || r.host;
				} while (r);
			}
			return !1;
		}
		function I(e) {
			return B(e).getComputedStyle(e);
		}
		function Rt(e) {
			return [
				"table",
				"td",
				"th"
			].indexOf(V(e)) >= 0;
		}
		function N(e) {
			return ((G(e) ? e.ownerDocument : e.document) || window.document).documentElement;
		}
		function ye(e) {
			return V(e) === "html" ? e : e.assignedSlot || e.parentNode || (Ae(e) ? e.host : null) || N(e);
		}
		function ft(e) {
			return !R(e) || I(e).position === "fixed" ? null : e.offsetParent;
		}
		function Ht(e) {
			var t = /firefox/i.test(Le());
			if (/Trident/i.test(Le()) && R(e)) {
				if (I(e).position === "fixed") return null;
			}
			var o = ye(e);
			for (Ae(o) && (o = o.host); R(o) && ["html", "body"].indexOf(V(o)) < 0;) {
				var a = I(o);
				if (a.transform !== "none" || a.perspective !== "none" || a.contain === "paint" || ["transform", "perspective"].indexOf(a.willChange) !== -1 || t && a.willChange === "filter" || t && a.filter && a.filter !== "none") return o;
				o = o.parentNode;
			}
			return null;
		}
		function se(e) {
			for (var t = B(e), n = ft(e); n && Rt(n) && I(n).position === "static";) n = ft(n);
			return n && (V(n) === "html" || V(n) === "body" && I(n).position === "static") ? t : n || Ht(e) || t;
		}
		function Me(e) {
			return ["top", "bottom"].indexOf(e) >= 0 ? "x" : "y";
		}
		function fe(e, t, n) {
			return J(e, ve(t, n));
		}
		function St(e, t, n) {
			var r = fe(e, t, n);
			return r > n ? n : r;
		}
		function ct() {
			return {
				top: 0,
				right: 0,
				bottom: 0,
				left: 0
			};
		}
		function ut(e) {
			return Object.assign({}, ct(), e);
		}
		function pt(e, t) {
			return t.reduce(function(n, r) {
				return n[r] = e, n;
			}, {});
		}
		var Vt = function(e, t) {
			return e = typeof e == "function" ? e(Object.assign({}, t.rects, { placement: t.placement })) : e, ut(typeof e != "number" ? e : pt(e, Q));
		};
		function Ct(e) {
			var t, n = e.state, r = e.name, o = e.options, a = n.elements.arrow, c = n.modifiersData.popperOffsets, s = C(n.placement), i = Me(s), u = ["left", "right"].indexOf(s) >= 0 ? "height" : "width";
			if (!(!a || !c)) {
				var m = Vt(o.padding, n), h = Pe(a), l = i === "y" ? "top" : P, g = i === "y" ? W : T, p = n.rects.reference[u] + n.rects.reference[i] - c[i] - n.rects.popper[u], y = c[i] - n.rects.reference[i], b = se(a), x = b ? i === "y" ? b.clientHeight || 0 : b.clientWidth || 0 : 0, O = p / 2 - y / 2, d = m[l], v = x - h[u] - m[g], w = x / 2 - h[u] / 2 + O, $ = fe(d, w, v), j = i;
				n.modifiersData[r] = (t = {}, t[j] = $, t.centerOffset = $ - w, t);
			}
		}
		function qt(e) {
			var t = e.state, r = e.options.element, o = r === void 0 ? "[data-popper-arrow]" : r;
			o != null && (typeof o == "string" && (o = t.elements.popper.querySelector(o), !o) || st(t.elements.popper, o) && (t.elements.arrow = o));
		}
		var lt = {
			name: "arrow",
			enabled: !0,
			phase: "main",
			fn: Ct,
			effect: qt,
			requires: ["popperOffsets"],
			requiresIfExists: ["preventOverflow"]
		};
		function re(e) {
			return e.split("-")[1];
		}
		var It = {
			top: "auto",
			right: "auto",
			bottom: "auto",
			left: "auto"
		};
		function Nt(e, t) {
			var n = e.x, r = e.y, o = t.devicePixelRatio || 1;
			return {
				x: te(n * o) / o || 0,
				y: te(r * o) / o || 0
			};
		}
		function dt(e) {
			var t, n = e.popper, r = e.popperRect, o = e.placement, a = e.variation, c = e.offsets, s = e.position, i = e.gpuAcceleration, f = e.adaptive, u = e.roundOffsets, m = e.isFixed, h = c.x, l = h === void 0 ? 0 : h, g = c.y, p = g === void 0 ? 0 : g, y = typeof u == "function" ? u({
				x: l,
				y: p
			}) : {
				x: l,
				y: p
			};
			l = y.x, p = y.y;
			var b = c.hasOwnProperty("x"), x = c.hasOwnProperty("y"), O = P, d = "top", v = window;
			if (f) {
				var w = se(n), $ = "clientHeight", j = "clientWidth";
				if (w === B(n) && (w = N(n), I(w).position !== "static" && s === "absolute" && ($ = "scrollHeight", j = "scrollWidth")), w = w, o === "top" || (o === "left" || o === "right") && a === "end") {
					d = W;
					var D = m && w === v && v.visualViewport ? v.visualViewport.height : w[$];
					p -= D - r.height, p *= i ? 1 : -1;
				}
				if (o === "left" || (o === "top" || o === "bottom") && a === "end") {
					O = T;
					var E = m && w === v && v.visualViewport ? v.visualViewport.width : w[j];
					l -= E - r.width, l *= i ? 1 : -1;
				}
			}
			var A = Object.assign({ position: s }, f && It), H = u === !0 ? Nt({
				x: l,
				y: p
			}, B(n)) : {
				x: l,
				y: p
			};
			if (l = H.x, p = H.y, i) {
				var k;
				return Object.assign({}, A, (k = {}, k[d] = x ? "0" : "", k[O] = b ? "0" : "", k.transform = (v.devicePixelRatio || 1) <= 1 ? "translate(" + l + "px, " + p + "px)" : "translate3d(" + l + "px, " + p + "px, 0)", k));
			}
			return Object.assign({}, A, (t = {}, t[d] = x ? p + "px" : "", t[O] = b ? l + "px" : "", t.transform = "", t));
		}
		function Ft(e) {
			var t = e.state, n = e.options, r = n.gpuAcceleration, o = r === void 0 ? !0 : r, a = n.adaptive, c = a === void 0 ? !0 : a, s = n.roundOffsets, i = s === void 0 ? !0 : s, f = {
				placement: C(t.placement),
				variation: re(t.placement),
				popper: t.elements.popper,
				popperRect: t.rects.popper,
				gpuAcceleration: o,
				isFixed: t.options.strategy === "fixed"
			};
			t.modifiersData.popperOffsets != null && (t.styles.popper = Object.assign({}, t.styles.popper, dt(Object.assign({}, f, {
				offsets: t.modifiersData.popperOffsets,
				position: t.options.strategy,
				adaptive: c,
				roundOffsets: i
			})))), t.modifiersData.arrow != null && (t.styles.arrow = Object.assign({}, t.styles.arrow, dt(Object.assign({}, f, {
				offsets: t.modifiersData.arrow,
				position: "absolute",
				adaptive: !1,
				roundOffsets: i
			})))), t.attributes.popper = Object.assign({}, t.attributes.popper, { "data-popper-placement": t.placement });
		}
		var We = {
			name: "computeStyles",
			enabled: !0,
			phase: "beforeWrite",
			fn: Ft,
			data: {}
		};
		var ge = { passive: !0 };
		function Ut(e) {
			var t = e.state, n = e.instance, r = e.options, o = r.scroll, a = o === void 0 ? !0 : o, c = r.resize, s = c === void 0 ? !0 : c, i = B(t.elements.popper), f = [].concat(t.scrollParents.reference, t.scrollParents.popper);
			return a && f.forEach(function(u) {
				u.addEventListener("scroll", n.update, ge);
			}), s && i.addEventListener("resize", n.update, ge), function() {
				a && f.forEach(function(u) {
					u.removeEventListener("scroll", n.update, ge);
				}), s && i.removeEventListener("resize", n.update, ge);
			};
		}
		var Te = {
			name: "eventListeners",
			enabled: !0,
			phase: "write",
			fn: function() {},
			effect: Ut,
			data: {}
		};
		var _t = {
			left: "right",
			right: "left",
			bottom: "top",
			top: "bottom"
		};
		function be(e) {
			return e.replace(/left|right|bottom|top/g, function(t) {
				return _t[t];
			});
		}
		var zt = {
			start: "end",
			end: "start"
		};
		function ht(e) {
			return e.replace(/start|end/g, function(t) {
				return zt[t];
			});
		}
		function Be(e) {
			var t = B(e);
			return {
				scrollLeft: t.pageXOffset,
				scrollTop: t.pageYOffset
			};
		}
		function Re(e) {
			return ne(N(e)).left + Be(e).scrollLeft;
		}
		function Xt(e, t) {
			var n = B(e), r = N(e), o = n.visualViewport, a = r.clientWidth, c = r.clientHeight, s = 0, i = 0;
			if (o) {
				a = o.width, c = o.height;
				var f = at();
				(f || !f && t === "fixed") && (s = o.offsetLeft, i = o.offsetTop);
			}
			return {
				width: a,
				height: c,
				x: s + Re(e),
				y: i
			};
		}
		function Yt(e) {
			var t, n = N(e), r = Be(e), o = (t = e.ownerDocument) == null ? void 0 : t.body, a = J(n.scrollWidth, n.clientWidth, o ? o.scrollWidth : 0, o ? o.clientWidth : 0), c = J(n.scrollHeight, n.clientHeight, o ? o.scrollHeight : 0, o ? o.clientHeight : 0), s = -r.scrollLeft + Re(e), i = -r.scrollTop;
			return I(o || n).direction === "rtl" && (s += J(n.clientWidth, o ? o.clientWidth : 0) - a), {
				width: a,
				height: c,
				x: s,
				y: i
			};
		}
		function He(e) {
			var t = I(e), n = t.overflow, r = t.overflowX, o = t.overflowY;
			return /auto|scroll|overlay|hidden/.test(n + o + r);
		}
		function mt(e) {
			return [
				"html",
				"body",
				"#document"
			].indexOf(V(e)) >= 0 ? e.ownerDocument.body : R(e) && He(e) ? e : mt(ye(e));
		}
		function ce(e, t) {
			var n;
			t === void 0 && (t = []);
			var r = mt(e), o = r === ((n = e.ownerDocument) == null ? void 0 : n.body), a = B(r), c = o ? [a].concat(a.visualViewport || [], He(r) ? r : []) : r, s = t.concat(c);
			return o ? s : s.concat(ce(ye(c)));
		}
		function Se(e) {
			return Object.assign({}, e, {
				left: e.x,
				top: e.y,
				right: e.x + e.width,
				bottom: e.y + e.height
			});
		}
		function Gt(e, t) {
			var n = ne(e, !1, t === "fixed");
			return n.top = n.top + e.clientTop, n.left = n.left + e.clientLeft, n.bottom = n.top + e.clientHeight, n.right = n.left + e.clientWidth, n.width = e.clientWidth, n.height = e.clientHeight, n.x = n.left, n.y = n.top, n;
		}
		function vt(e, t, n) {
			return t === "viewport" ? Se(Xt(e, n)) : G(t) ? Gt(t, n) : Se(Yt(N(e)));
		}
		function Jt(e) {
			var t = ce(ye(e)), r = ["absolute", "fixed"].indexOf(I(e).position) >= 0 && R(e) ? se(e) : e;
			return G(r) ? t.filter(function(o) {
				return G(o) && st(o, r) && V(o) !== "body";
			}) : [];
		}
		function Kt(e, t, n, r) {
			var o = t === "clippingParents" ? Jt(e) : [].concat(t), a = [].concat(o, [n]), c = a[0], s = a.reduce(function(i, f) {
				var u = vt(e, f, r);
				return i.top = J(u.top, i.top), i.right = ve(u.right, i.right), i.bottom = ve(u.bottom, i.bottom), i.left = J(u.left, i.left), i;
			}, vt(e, c, r));
			return s.width = s.right - s.left, s.height = s.bottom - s.top, s.x = s.left, s.y = s.top, s;
		}
		function yt(e) {
			var t = e.reference, n = e.element, r = e.placement, o = r ? C(r) : null, a = r ? re(r) : null, c = t.x + t.width / 2 - n.width / 2, s = t.y + t.height / 2 - n.height / 2, i;
			switch (o) {
				case "top":
					i = {
						x: c,
						y: t.y - n.height
					};
					break;
				case W:
					i = {
						x: c,
						y: t.y + t.height
					};
					break;
				case T:
					i = {
						x: t.x + t.width,
						y: s
					};
					break;
				case P:
					i = {
						x: t.x - n.width,
						y: s
					};
					break;
				default: i = {
					x: t.x,
					y: t.y
				};
			}
			var f = o ? Me(o) : null;
			if (f != null) {
				var u = f === "y" ? "height" : "width";
				switch (a) {
					case Y:
						i[f] = i[f] - (t[u] / 2 - n[u] / 2);
						break;
					case "end": i[f] = i[f] + (t[u] / 2 - n[u] / 2);
				}
			}
			return i;
		}
		function oe(e, t) {
			t === void 0 && (t = {});
			var n = t, r = n.placement, o = r === void 0 ? e.placement : r, a = n.strategy, c = a === void 0 ? e.strategy : a, s = n.boundary, i = s === void 0 ? Ye : s, f = n.rootBoundary, u = f === void 0 ? je : f, m = n.elementContext, h = m === void 0 ? ee : m, l = n.altBoundary, g = l === void 0 ? !1 : l, p = n.padding, y = p === void 0 ? 0 : p, b = ut(typeof y != "number" ? y : pt(y, Q)), x = h === "popper" ? Ge : ee, O = e.rects.popper, d = e.elements[g ? x : h], v = Kt(G(d) ? d : d.contextElement || N(e.elements.popper), i, u, c), w = ne(e.elements.reference), $ = yt({
				reference: w,
				element: O,
				placement: o
			}), j = Se(Object.assign({}, O, $)), D = h === "popper" ? j : w, E = {
				top: v.top - D.top + b.top,
				bottom: D.bottom - v.bottom + b.bottom,
				left: v.left - D.left + b.left,
				right: D.right - v.right + b.right
			}, A = e.modifiersData.offset;
			if (h === "popper" && A) {
				var H = A[o];
				Object.keys(E).forEach(function(k) {
					var F = ["right", "bottom"].indexOf(k) >= 0 ? 1 : -1, U = ["top", "bottom"].indexOf(k) >= 0 ? "y" : "x";
					E[k] += H[U] * F;
				});
			}
			return E;
		}
		function Qt(e, t) {
			t === void 0 && (t = {});
			var n = t, r = n.placement, o = n.boundary, a = n.rootBoundary, c = n.padding, s = n.flipVariations, i = n.allowedAutoPlacements, f = i === void 0 ? Ee : i, u = re(r), m = u ? s ? De : De.filter(function(g) {
				return re(g) === u;
			}) : Q, h = m.filter(function(g) {
				return f.indexOf(g) >= 0;
			});
			h.length === 0 && (h = m);
			var l = h.reduce(function(g, p) {
				return g[p] = oe(e, {
					placement: p,
					boundary: o,
					rootBoundary: a,
					padding: c
				})[C(p)], g;
			}, {});
			return Object.keys(l).sort(function(g, p) {
				return l[g] - l[p];
			});
		}
		function Zt(e) {
			if (C(e) === "auto") return [];
			var t = be(e);
			return [
				ht(e),
				t,
				ht(t)
			];
		}
		function en(e) {
			var t = e.state, n = e.options, r = e.name;
			if (!t.modifiersData[r]._skip) {
				for (var o = n.mainAxis, a = o === void 0 ? !0 : o, c = n.altAxis, s = c === void 0 ? !0 : c, i = n.fallbackPlacements, f = n.padding, u = n.boundary, m = n.rootBoundary, h = n.altBoundary, l = n.flipVariations, g = l === void 0 ? !0 : l, p = n.allowedAutoPlacements, y = t.options.placement, x = C(y) === y, O = i || (x || !g ? [be(y)] : Zt(y)), d = [y].concat(O).reduce(function(z, q) {
					return z.concat(C(q) === "auto" ? Qt(t, {
						placement: q,
						boundary: u,
						rootBoundary: m,
						padding: f,
						flipVariations: g,
						allowedAutoPlacements: p
					}) : q);
				}, []), v = t.rects.reference, w = t.rects.popper, $ = new Map(), j = !0, D = d[0], E = 0; E < d.length; E++) {
					var A = d[E], H = C(A), k = re(A) === Y, F = ["top", W].indexOf(H) >= 0, U = F ? "width" : "height", M = oe(t, {
						placement: A,
						boundary: u,
						rootBoundary: m,
						altBoundary: h,
						padding: f
					}), S = F ? k ? T : P : k ? W : "top";
					v[U] > w[U] && (S = be(S));
					var ue = be(S), _ = [];
					if (a && _.push(M[H] <= 0), s && _.push(M[S] <= 0, M[ue] <= 0), _.every(function(z) {
						return z;
					})) {
						D = A, j = !1;
						break;
					}
					$.set(A, _);
				}
				if (j) {
					for (var pe = g ? 3 : 1, xe = function(z) {
						var q = d.find(function(de) {
							var ae = $.get(de);
							if (ae) return ae.slice(0, z).every(function(K) {
								return K;
							});
						});
						if (q) return D = q, "break";
					}, ie = pe; ie > 0; ie--) if (xe(ie) === "break") break;
				}
				t.placement !== D && (t.modifiersData[r]._skip = !0, t.placement = D, t.reset = !0);
			}
		}
		var gt = {
			name: "flip",
			enabled: !0,
			phase: "main",
			fn: en,
			requiresIfExists: ["offset"],
			data: { _skip: !1 }
		};
		function bt(e, t, n) {
			return n === void 0 && (n = {
				x: 0,
				y: 0
			}), {
				top: e.top - t.height - n.y,
				right: e.right - t.width + n.x,
				bottom: e.bottom - t.height + n.y,
				left: e.left - t.width - n.x
			};
		}
		function wt(e) {
			return [
				"top",
				T,
				W,
				P
			].some(function(t) {
				return e[t] >= 0;
			});
		}
		function tn(e) {
			var t = e.state, n = e.name, r = t.rects.reference, o = t.rects.popper, a = t.modifiersData.preventOverflow, c = oe(t, { elementContext: "reference" }), s = oe(t, { altBoundary: !0 }), i = bt(c, r), f = bt(s, o, a), u = wt(i), m = wt(f);
			t.modifiersData[n] = {
				referenceClippingOffsets: i,
				popperEscapeOffsets: f,
				isReferenceHidden: u,
				hasPopperEscaped: m
			}, t.attributes.popper = Object.assign({}, t.attributes.popper, {
				"data-popper-reference-hidden": u,
				"data-popper-escaped": m
			});
		}
		var xt = {
			name: "hide",
			enabled: !0,
			phase: "main",
			requiresIfExists: ["preventOverflow"],
			fn: tn
		};
		function nn(e, t, n) {
			var r = C(e), o = ["left", "top"].indexOf(r) >= 0 ? -1 : 1, a = typeof n == "function" ? n(Object.assign({}, t, { placement: e })) : n, c = a[0], s = a[1];
			return c = c || 0, s = (s || 0) * o, ["left", "right"].indexOf(r) >= 0 ? {
				x: s,
				y: c
			} : {
				x: c,
				y: s
			};
		}
		function rn(e) {
			var t = e.state, n = e.options, r = e.name, o = n.offset, a = o === void 0 ? [0, 0] : o, c = Ee.reduce(function(u, m) {
				return u[m] = nn(m, t.rects, a), u;
			}, {}), s = c[t.placement], i = s.x, f = s.y;
			t.modifiersData.popperOffsets != null && (t.modifiersData.popperOffsets.x += i, t.modifiersData.popperOffsets.y += f), t.modifiersData[r] = c;
		}
		var Ot = {
			name: "offset",
			enabled: !0,
			phase: "main",
			requires: ["popperOffsets"],
			fn: rn
		};
		function on(e) {
			var t = e.state, n = e.name;
			t.modifiersData[n] = yt({
				reference: t.rects.reference,
				element: t.rects.popper,
				placement: t.placement
			});
		}
		var Ve = {
			name: "popperOffsets",
			enabled: !0,
			phase: "read",
			fn: on,
			data: {}
		};
		function an(e) {
			return e === "x" ? "y" : "x";
		}
		function sn(e) {
			var t = e.state, n = e.options, r = e.name, o = n.mainAxis, a = o === void 0 ? !0 : o, c = n.altAxis, s = c === void 0 ? !1 : c, i = n.boundary, f = n.rootBoundary, u = n.altBoundary, m = n.padding, h = n.tether, l = h === void 0 ? !0 : h, g = n.tetherOffset, p = g === void 0 ? 0 : g, y = oe(t, {
				boundary: i,
				rootBoundary: f,
				padding: m,
				altBoundary: u
			}), b = C(t.placement), x = re(t.placement), O = !x, d = Me(b), v = an(d), w = t.modifiersData.popperOffsets, $ = t.rects.reference, j = t.rects.popper, D = typeof p == "function" ? p(Object.assign({}, t.rects, { placement: t.placement })) : p, E = typeof D == "number" ? {
				mainAxis: D,
				altAxis: D
			} : Object.assign({
				mainAxis: 0,
				altAxis: 0
			}, D), A = t.modifiersData.offset ? t.modifiersData.offset[t.placement] : null, H = {
				x: 0,
				y: 0
			};
			if (w) {
				if (a) {
					var k, F = d === "y" ? "top" : P, U = d === "y" ? W : T, M = d === "y" ? "height" : "width", S = w[d], ue = S + y[F], _ = S - y[U], pe = l ? -j[M] / 2 : 0, xe = x === "start" ? $[M] : j[M], ie = x === "start" ? -j[M] : -$[M], le = t.elements.arrow, z = l && le ? Pe(le) : {
						width: 0,
						height: 0
					}, q = t.modifiersData["arrow#persistent"] ? t.modifiersData["arrow#persistent"].padding : ct(), de = q[F], ae = q[U], K = fe(0, $[M], z[M]), Et = O ? $[M] / 2 - pe - K - de - E.mainAxis : xe - K - de - E.mainAxis, At = O ? -$[M] / 2 + pe + K + ae + E.mainAxis : ie + K + ae + E.mainAxis, Oe = t.elements.arrow && se(t.elements.arrow), kt = Oe ? d === "y" ? Oe.clientTop || 0 : Oe.clientLeft || 0 : 0, Ce = (k = A == null ? void 0 : A[d]) != null ? k : 0, Lt = S + Et - Ce - kt, Pt = S + At - Ce, qe = fe(l ? ve(ue, Lt) : ue, S, l ? J(_, Pt) : _);
					w[d] = qe, H[d] = qe - S;
				}
				if (s) {
					var Ie, Mt = d === "x" ? "top" : P, Wt = d === "x" ? W : T, X = w[v], he = v === "y" ? "height" : "width", Ne = X + y[Mt], Fe = X - y[Wt], $e = ["top", P].indexOf(b) !== -1, Ue = (Ie = A == null ? void 0 : A[v]) != null ? Ie : 0, _e = $e ? Ne : X - $[he] - j[he] - Ue + E.altAxis, ze = $e ? X + $[he] + j[he] - Ue - E.altAxis : Fe, Xe = l && $e ? St(_e, X, ze) : fe(l ? _e : Ne, X, l ? ze : Fe);
					w[v] = Xe, H[v] = Xe - X;
				}
				t.modifiersData[r] = H;
			}
		}
		var $t = {
			name: "preventOverflow",
			enabled: !0,
			phase: "main",
			fn: sn,
			requiresIfExists: ["offset"]
		};
		function fn(e) {
			return {
				scrollLeft: e.scrollLeft,
				scrollTop: e.scrollTop
			};
		}
		function cn(e) {
			return e === B(e) || !R(e) ? Be(e) : fn(e);
		}
		function un(e) {
			var t = e.getBoundingClientRect(), n = te(t.width) / e.offsetWidth || 1, r = te(t.height) / e.offsetHeight || 1;
			return n !== 1 || r !== 1;
		}
		function pn(e, t, n) {
			n === void 0 && (n = !1);
			var r = R(t), o = R(t) && un(t), a = N(t), c = ne(e, o, n), s = {
				scrollLeft: 0,
				scrollTop: 0
			}, i = {
				x: 0,
				y: 0
			};
			return (r || !r && !n) && ((V(t) !== "body" || He(a)) && (s = cn(t)), R(t) ? (i = ne(t, !0), i.x += t.clientLeft, i.y += t.clientTop) : a && (i.x = Re(a))), {
				x: c.left + s.scrollLeft - i.x,
				y: c.top + s.scrollTop - i.y,
				width: c.width,
				height: c.height
			};
		}
		function ln(e) {
			var t = new Map(), n = new Set(), r = [];
			e.forEach(function(a) {
				t.set(a.name, a);
			});
			function o(a) {
				n.add(a.name);
				[].concat(a.requires || [], a.requiresIfExists || []).forEach(function(s) {
					if (!n.has(s)) {
						var i = t.get(s);
						i && o(i);
					}
				}), r.push(a);
			}
			return e.forEach(function(a) {
				n.has(a.name) || o(a);
			}), r;
		}
		function dn(e) {
			var t = ln(e);
			return it.reduce(function(n, r) {
				return n.concat(t.filter(function(o) {
					return o.phase === r;
				}));
			}, []);
		}
		function hn(e) {
			var t;
			return function() {
				return t || (t = new Promise(function(n) {
					Promise.resolve().then(function() {
						t = void 0, n(e());
					});
				})), t;
			};
		}
		function mn(e) {
			var t = e.reduce(function(n, r) {
				var o = n[r.name];
				return n[r.name] = o ? Object.assign({}, o, r, {
					options: Object.assign({}, o.options, r.options),
					data: Object.assign({}, o.data, r.data)
				}) : r, n;
			}, {});
			return Object.keys(t).map(function(n) {
				return t[n];
			});
		}
		var jt = {
			placement: "bottom",
			modifiers: [],
			strategy: "absolute"
		};
		function Dt() {
			for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
			return !t.some(function(r) {
				return !(r && typeof r.getBoundingClientRect == "function");
			});
		}
		function we(e) {
			e === void 0 && (e = {});
			var t = e, n = t.defaultModifiers, r = n === void 0 ? [] : n, o = t.defaultOptions, a = o === void 0 ? jt : o;
			return function(c, s, i) {
				i === void 0 && (i = a);
				var f = {
					placement: "bottom",
					orderedModifiers: [],
					options: Object.assign({}, jt, a),
					modifiersData: {},
					elements: {
						reference: c,
						popper: s
					},
					attributes: {},
					styles: {}
				}, u = [], m = !1, h = {
					state: f,
					setOptions: function(p) {
						var y = typeof p == "function" ? p(f.options) : p;
						g(), f.options = Object.assign({}, a, f.options, y), f.scrollParents = {
							reference: G(c) ? ce(c) : c.contextElement ? ce(c.contextElement) : [],
							popper: ce(s)
						};
						var b = dn(mn([].concat(r, f.options.modifiers)));
						return f.orderedModifiers = b.filter(function(x) {
							return x.enabled;
						}), l(), h.update();
					},
					forceUpdate: function() {
						if (!m) {
							var p = f.elements, y = p.reference, b = p.popper;
							if (Dt(y, b)) {
								f.rects = {
									reference: pn(y, se(b), f.options.strategy === "fixed"),
									popper: Pe(b)
								}, f.reset = !1, f.placement = f.options.placement, f.orderedModifiers.forEach(function(j) {
									return f.modifiersData[j.name] = Object.assign({}, j.data);
								});
								for (var x = 0; x < f.orderedModifiers.length; x++) {
									if (f.reset === !0) {
										f.reset = !1, x = -1;
										continue;
									}
									var O = f.orderedModifiers[x], d = O.fn, v = O.options, w = v === void 0 ? {} : v, $ = O.name;
									typeof d == "function" && (f = d({
										state: f,
										options: w,
										name: $,
										instance: h
									}) || f);
								}
							}
						}
					},
					update: hn(function() {
						return new Promise(function(p) {
							h.forceUpdate(), p(f);
						});
					}),
					destroy: function() {
						g(), m = !0;
					}
				};
				if (!Dt(c, s)) return h;
				h.setOptions(i).then(function(p) {
					!m && i.onFirstUpdate && i.onFirstUpdate(p);
				});
				function l() {
					f.orderedModifiers.forEach(function(p) {
						var y = p.name, b = p.options, x = b === void 0 ? {} : b, O = p.effect;
						if (typeof O == "function") {
							var d = O({
								state: f,
								name: y,
								instance: h,
								options: x
							}), v = function() {};
							u.push(d || v);
						}
					});
				}
				function g() {
					u.forEach(function(p) {
						return p();
					}), u = [];
				}
				return h;
			};
		}
		we();
		we({ defaultModifiers: [
			Te,
			Ve,
			We,
			ke
		] });
		var wn = we({ defaultModifiers: [
			Te,
			Ve,
			We,
			ke,
			Ot,
			gt,
			$t,
			lt,
			xt
		] });
		var usePopper = (referenceElementRef, popperElementRef, opts = {}) => {
			const stateUpdater = {
				name: "updateState",
				enabled: true,
				phase: "write",
				fn: ({ state }) => {
					const derivedState = deriveState(state);
					Object.assign(states.value, derivedState);
				},
				requires: ["computeStyles"]
			};
			const options = (0, vue.computed)(() => {
				const { onFirstUpdate, placement, strategy, modifiers } = (0, vue.unref)(opts);
				return {
					onFirstUpdate,
					placement: placement || "bottom",
					strategy: strategy || "absolute",
					modifiers: [
						...modifiers || [],
						stateUpdater,
						{
							name: "applyStyles",
							enabled: false
						}
					]
				};
			});
			const instanceRef = (0, vue.shallowRef)();
			const states = (0, vue.ref)({
				styles: {
					popper: {
						position: (0, vue.unref)(options).strategy,
						left: "0",
						top: "0"
					},
					arrow: { position: "absolute" }
				},
				attributes: {}
			});
			const destroy = () => {
				if (!instanceRef.value) return;
				instanceRef.value.destroy();
				instanceRef.value = void 0;
			};
			(0, vue.watch)(options, (newOptions) => {
				const instance = (0, vue.unref)(instanceRef);
				if (instance) instance.setOptions(newOptions);
			}, { deep: true });
			(0, vue.watch)([referenceElementRef, popperElementRef], ([referenceElement, popperElement]) => {
				destroy();
				if (!referenceElement || !popperElement) return;
				instanceRef.value = wn(referenceElement, popperElement, (0, vue.unref)(options));
			});
			(0, vue.onBeforeUnmount)(() => {
				destroy();
			});
			return {
				state: (0, vue.computed)(() => ({ ...(0, vue.unref)(instanceRef)?.state || {} })),
				styles: (0, vue.computed)(() => (0, vue.unref)(states).styles),
				attributes: (0, vue.computed)(() => (0, vue.unref)(states).attributes),
				update: () => (0, vue.unref)(instanceRef)?.update(),
				forceUpdate: () => (0, vue.unref)(instanceRef)?.forceUpdate(),
				instanceRef: (0, vue.computed)(() => (0, vue.unref)(instanceRef))
			};
		};
		function deriveState(state) {
			const elements = Object.keys(state.elements);
			return {
				styles: fromPairs(elements.map((element) => [element, state.styles[element] || {}])),
				attributes: fromPairs(elements.map((element) => [element, state.attributes[element]]))
			};
		}
		var useSameTarget = (handleClick) => {
			if (!handleClick) return {
				onClick: NOOP,
				onMousedown: NOOP,
				onMouseup: NOOP
			};
			let mousedownTarget = false;
			let mouseupTarget = false;
			const onClick = (e) => {
				if (mousedownTarget && mouseupTarget) handleClick(e);
				mousedownTarget = mouseupTarget = false;
			};
			const onMousedown = (e) => {
				mousedownTarget = e.target === e.currentTarget;
			};
			const onMouseup = (e) => {
				mouseupTarget = e.target === e.currentTarget;
			};
			return {
				onClick,
				onMousedown,
				onMouseup
			};
		};
		function useTimeout() {
			let timeoutHandle;
			const registerTimeout = (fn, delay) => {
				cancelTimeout();
				timeoutHandle = globalThis.setTimeout(fn, delay);
			};
			const cancelTimeout = () => {
				if (timeoutHandle === void 0) return;
				globalThis.clearTimeout(timeoutHandle);
				timeoutHandle = void 0;
			};
			tryOnScopeDispose(() => cancelTimeout());
			return {
				registerTimeout,
				cancelTimeout
			};
		}
		var defaultIdInjection = {
			prefix: Math.floor(Math.random() * 1e4),
			current: 0
		};
		var ID_INJECTION_KEY = Symbol("elIdInjection");
		var useIdInjection = () => {
			return (0, vue.getCurrentInstance)() ? (0, vue.inject)(ID_INJECTION_KEY, defaultIdInjection) : defaultIdInjection;
		};
		var useId = (deterministicId) => {
			const idInjection = useIdInjection();
			if (!isClient && idInjection === defaultIdInjection) debugWarn("IdInjection", `Looks like you are using server rendering, you must provide a id provider to ensure the hydration process to be succeed
usage: app.provide(ID_INJECTION_KEY, {
  prefix: number,
  current: number,
})`);
			const namespace = useGetDerivedNamespace();
			return computedEager(() => (0, vue.unref)(deterministicId) || `${namespace.value}-id-${idInjection.prefix}-${idInjection.current++}`);
		};
		var registeredEscapeHandlers = [];
		var cachedHandler = (event) => {
			if (getEventCode(event) === EVENT_CODE.esc) registeredEscapeHandlers.forEach((registeredHandler) => registeredHandler(event));
		};
		var useEscapeKeydown = (handler) => {
			(0, vue.onMounted)(() => {
				if (registeredEscapeHandlers.length === 0) document.addEventListener("keydown", cachedHandler);
				if (isClient) registeredEscapeHandlers.push(handler);
			});
			(0, vue.onBeforeUnmount)(() => {
				registeredEscapeHandlers = registeredEscapeHandlers.filter((registeredHandler) => registeredHandler !== handler);
				if (registeredEscapeHandlers.length === 0) {
					if (isClient) document.removeEventListener("keydown", cachedHandler);
				}
			});
		};
		var usePopperContainerId = () => {
			const namespace = useGetDerivedNamespace();
			const idInjection = useIdInjection();
			const id = (0, vue.computed)(() => {
				return `${namespace.value}-popper-container-${idInjection.prefix}`;
			});
			return {
				id,
				selector: (0, vue.computed)(() => `#${id.value}`)
			};
		};
		var createContainer = (id) => {
			const container = document.createElement("div");
			container.id = id;
			document.body.appendChild(container);
			return container;
		};
		var usePopperContainer = () => {
			const { id, selector } = usePopperContainerId();
			(0, vue.onBeforeMount)(() => {
				if (!isClient) return;
				if (!document.body.querySelector(selector.value)) createContainer(id.value);
			});
			return {
				id,
				selector
			};
		};
		var useDelayedToggleProps = buildProps({
			showAfter: {
				type: Number,
				default: 0
			},
			hideAfter: {
				type: Number,
				default: 200
			},
			autoClose: {
				type: Number,
				default: 0
			}
		});
		var useDelayedTogglePropsDefaults = {
			showAfter: 0,
			hideAfter: 200,
			autoClose: 0
		};
		var useDelayedToggle = ({ showAfter, hideAfter, autoClose, open, close }) => {
			const { registerTimeout } = useTimeout();
			const { registerTimeout: registerTimeoutForAutoClose, cancelTimeout: cancelTimeoutForAutoClose } = useTimeout();
			const onOpen = (event, delay = (0, vue.unref)(showAfter)) => {
				registerTimeout(() => {
					open(event);
					const _autoClose = (0, vue.unref)(autoClose);
					if (isNumber(_autoClose) && _autoClose > 0) registerTimeoutForAutoClose(() => {
						close(event);
					}, _autoClose);
				}, delay);
			};
			const onClose = (event, delay = (0, vue.unref)(hideAfter)) => {
				cancelTimeoutForAutoClose();
				registerTimeout(() => {
					close(event);
				}, delay);
			};
			return {
				onOpen,
				onClose
			};
		};
		var FORWARD_REF_INJECTION_KEY = Symbol("elForwardRef");
		var useForwardRef = (forwardRef) => {
			const setForwardRef = ((el) => {
				forwardRef.value = el;
			});
			(0, vue.provide)(FORWARD_REF_INJECTION_KEY, { setForwardRef });
		};
		var useForwardRefDirective = (setForwardRef) => {
			return {
				mounted(el) {
					setForwardRef(el);
				},
				updated(el) {
					setForwardRef(el);
				},
				unmounted() {
					setForwardRef(null);
				}
			};
		};
		var initial = { current: 0 };
		var zIndex = (0, vue.ref)(0);
		var defaultInitialZIndex = 2e3;
		var ZINDEX_INJECTION_KEY = Symbol("elZIndexContextKey");
		var zIndexContextKey = Symbol("zIndexContextKey");
		var useZIndex = (zIndexOverrides) => {
			const increasingInjection = (0, vue.getCurrentInstance)() ? (0, vue.inject)(ZINDEX_INJECTION_KEY, initial) : initial;
			const zIndexInjection = zIndexOverrides || ((0, vue.getCurrentInstance)() ? (0, vue.inject)(zIndexContextKey, void 0) : void 0);
			const initialZIndex = (0, vue.computed)(() => {
				const zIndexFromInjection = (0, vue.unref)(zIndexInjection);
				return isNumber(zIndexFromInjection) ? zIndexFromInjection : defaultInitialZIndex;
			});
			const currentZIndex = (0, vue.computed)(() => initialZIndex.value + zIndex.value);
			const nextZIndex = () => {
				increasingInjection.current++;
				zIndex.value = increasingInjection.current;
				return currentZIndex.value;
			};
			if (!isClient && !(0, vue.inject)(ZINDEX_INJECTION_KEY)) debugWarn("ZIndexInjection", `Looks like you are using server rendering, you must provide a z-index provider to ensure the hydration process to be succeed
usage: app.provide(ZINDEX_INJECTION_KEY, { current: 0 })`);
			return {
				initialZIndex,
				currentZIndex,
				nextZIndex
			};
		};
		var min = Math.min;
		var max = Math.max;
		var round = Math.round;
		var createCoords = (v) => ({
			x: v,
			y: v
		});
		function rectToClientRect(rect) {
			const { x, y, width, height } = rect;
			return {
				width,
				height,
				top: y,
				left: x,
				right: x + width,
				bottom: y + height,
				x,
				y
			};
		}
		function hasWindow() {
			return typeof window !== "undefined";
		}
		function getNodeName(node) {
			if (isNode(node)) return (node.nodeName || "").toLowerCase();
			return "#document";
		}
		function getWindow(node) {
			var _node$ownerDocument;
			return (node == null || (_node$ownerDocument = node.ownerDocument) == null ? void 0 : _node$ownerDocument.defaultView) || window;
		}
		function getDocumentElement(node) {
			var _ref;
			return (_ref = (isNode(node) ? node.ownerDocument : node.document) || window.document) == null ? void 0 : _ref.documentElement;
		}
		function isNode(value) {
			if (!hasWindow()) return false;
			return value instanceof Node || value instanceof getWindow(value).Node;
		}
		function isElement(value) {
			if (!hasWindow()) return false;
			return value instanceof Element || value instanceof getWindow(value).Element;
		}
		function isHTMLElement(value) {
			if (!hasWindow()) return false;
			return value instanceof HTMLElement || value instanceof getWindow(value).HTMLElement;
		}
		function isShadowRoot(value) {
			if (!hasWindow() || typeof ShadowRoot === "undefined") return false;
			return value instanceof ShadowRoot || value instanceof getWindow(value).ShadowRoot;
		}
		function isOverflowElement(element) {
			const { overflow, overflowX, overflowY, display } = getComputedStyle$1(element);
			return /auto|scroll|overlay|hidden|clip/.test(overflow + overflowY + overflowX) && display !== "inline" && display !== "contents";
		}
		function isTableElement(element) {
			return /^(table|td|th)$/.test(getNodeName(element));
		}
		function isTopLayer(element) {
			try {
				if (element.matches(":popover-open")) return true;
			} catch (_e) {}
			try {
				return element.matches(":modal");
			} catch (_e) {
				return false;
			}
		}
		var willChangeRe = /transform|translate|scale|rotate|perspective|filter/;
		var containRe = /paint|layout|strict|content/;
		var isNotNone = (value) => !!value && value !== "none";
		var isWebKitValue;
		function isContainingBlock(elementOrCss) {
			const css = isElement(elementOrCss) ? getComputedStyle$1(elementOrCss) : elementOrCss;
			return isNotNone(css.transform) || isNotNone(css.translate) || isNotNone(css.scale) || isNotNone(css.rotate) || isNotNone(css.perspective) || !isWebKit() && (isNotNone(css.backdropFilter) || isNotNone(css.filter)) || willChangeRe.test(css.willChange || "") || containRe.test(css.contain || "");
		}
		function getContainingBlock(element) {
			let currentNode = getParentNode(element);
			while (isHTMLElement(currentNode) && !isLastTraversableNode(currentNode)) {
				if (isContainingBlock(currentNode)) return currentNode;
				else if (isTopLayer(currentNode)) return null;
				currentNode = getParentNode(currentNode);
			}
			return null;
		}
		function isWebKit() {
			if (isWebKitValue == null) isWebKitValue = typeof CSS !== "undefined" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
			return isWebKitValue;
		}
		function isLastTraversableNode(node) {
			return /^(html|body|#document)$/.test(getNodeName(node));
		}
		function getComputedStyle$1(element) {
			return getWindow(element).getComputedStyle(element);
		}
		function getNodeScroll(element) {
			if (isElement(element)) return {
				scrollLeft: element.scrollLeft,
				scrollTop: element.scrollTop
			};
			return {
				scrollLeft: element.scrollX,
				scrollTop: element.scrollY
			};
		}
		function getParentNode(node) {
			if (getNodeName(node) === "html") return node;
			const result = node.assignedSlot || node.parentNode || isShadowRoot(node) && node.host || getDocumentElement(node);
			return isShadowRoot(result) ? result.host : result;
		}
		function getNearestOverflowAncestor(node) {
			const parentNode = getParentNode(node);
			if (isLastTraversableNode(parentNode)) return (node.ownerDocument || node).body;
			if (isHTMLElement(parentNode) && isOverflowElement(parentNode)) return parentNode;
			return getNearestOverflowAncestor(parentNode);
		}
		function getOverflowAncestors(node, list, traverseIframes) {
			var _node$ownerDocument2;
			if (list === void 0) list = [];
			if (traverseIframes === void 0) traverseIframes = true;
			const scrollableAncestor = getNearestOverflowAncestor(node);
			const isBody = scrollableAncestor === ((_node$ownerDocument2 = node.ownerDocument) == null ? void 0 : _node$ownerDocument2.body);
			const win = getWindow(scrollableAncestor);
			if (isBody) {
				const frameElement = getFrameElement(win);
				return list.concat(win, win.visualViewport || [], isOverflowElement(scrollableAncestor) ? scrollableAncestor : [], frameElement && traverseIframes ? getOverflowAncestors(frameElement) : []);
			} else return list.concat(scrollableAncestor, getOverflowAncestors(scrollableAncestor, [], traverseIframes));
		}
		function getFrameElement(win) {
			return win.parent && Object.getPrototypeOf(win.parent) ? win.frameElement : null;
		}
		function getCssDimensions(element) {
			const css = getComputedStyle$1(element);
			let width = parseFloat(css.width) || 0;
			let height = parseFloat(css.height) || 0;
			const hasOffset = isHTMLElement(element);
			const offsetWidth = hasOffset ? element.offsetWidth : width;
			const offsetHeight = hasOffset ? element.offsetHeight : height;
			const shouldFallback = round(width) !== offsetWidth || round(height) !== offsetHeight;
			if (shouldFallback) {
				width = offsetWidth;
				height = offsetHeight;
			}
			return {
				width,
				height,
				$: shouldFallback
			};
		}
		function unwrapElement(element) {
			return !isElement(element) ? element.contextElement : element;
		}
		function getScale(element) {
			const domElement = unwrapElement(element);
			if (!isHTMLElement(domElement)) return createCoords(1);
			const rect = domElement.getBoundingClientRect();
			const { width, height, $ } = getCssDimensions(domElement);
			let x = ($ ? round(rect.width) : rect.width) / width;
			let y = ($ ? round(rect.height) : rect.height) / height;
			if (!x || !Number.isFinite(x)) x = 1;
			if (!y || !Number.isFinite(y)) y = 1;
			return {
				x,
				y
			};
		}
		var noOffsets = createCoords(0);
		function getVisualOffsets(element) {
			const win = getWindow(element);
			if (!isWebKit() || !win.visualViewport) return noOffsets;
			return {
				x: win.visualViewport.offsetLeft,
				y: win.visualViewport.offsetTop
			};
		}
		function shouldAddVisualOffsets(element, isFixed, floatingOffsetParent) {
			if (isFixed === void 0) isFixed = false;
			return !!floatingOffsetParent && isFixed && floatingOffsetParent === getWindow(element);
		}
		function getBoundingClientRect(element, includeScale, isFixedStrategy, offsetParent) {
			if (includeScale === void 0) includeScale = false;
			if (isFixedStrategy === void 0) isFixedStrategy = false;
			const clientRect = element.getBoundingClientRect();
			const domElement = unwrapElement(element);
			let scale = createCoords(1);
			if (includeScale) {
				if (offsetParent) {
					if (isElement(offsetParent)) scale = getScale(offsetParent);
				} else scale = getScale(element);
			}
			const visualOffsets = shouldAddVisualOffsets(domElement, isFixedStrategy, offsetParent) ? getVisualOffsets(domElement) : createCoords(0);
			let x = (clientRect.left + visualOffsets.x) / scale.x;
			let y = (clientRect.top + visualOffsets.y) / scale.y;
			let width = clientRect.width / scale.x;
			let height = clientRect.height / scale.y;
			if (domElement && offsetParent) {
				const win = getWindow(domElement);
				const offsetWin = isElement(offsetParent) ? getWindow(offsetParent) : offsetParent;
				let currentWin = win;
				let currentIFrame = getFrameElement(currentWin);
				while (currentIFrame && offsetWin !== currentWin) {
					const iframeScale = getScale(currentIFrame);
					const iframeRect = currentIFrame.getBoundingClientRect();
					const css = getComputedStyle$1(currentIFrame);
					const left = iframeRect.left + (currentIFrame.clientLeft + parseFloat(css.paddingLeft)) * iframeScale.x;
					const top = iframeRect.top + (currentIFrame.clientTop + parseFloat(css.paddingTop)) * iframeScale.y;
					x *= iframeScale.x;
					y *= iframeScale.y;
					width *= iframeScale.x;
					height *= iframeScale.y;
					x += left;
					y += top;
					currentWin = getWindow(currentIFrame);
					currentIFrame = getFrameElement(currentWin);
				}
			}
			return rectToClientRect({
				width,
				height,
				x,
				y
			});
		}
		function getWindowScrollBarX(element, rect) {
			const leftScroll = getNodeScroll(element).scrollLeft;
			if (!rect) return getBoundingClientRect(getDocumentElement(element)).left + leftScroll;
			return rect.left + leftScroll;
		}
		function getHTMLOffset(documentElement, scroll) {
			const htmlRect = documentElement.getBoundingClientRect();
			return {
				x: htmlRect.left + scroll.scrollLeft - getWindowScrollBarX(documentElement, htmlRect),
				y: htmlRect.top + scroll.scrollTop
			};
		}
		function convertOffsetParentRelativeRectToViewportRelativeRect(_ref) {
			let { elements, rect, offsetParent, strategy } = _ref;
			const isFixed = strategy === "fixed";
			const documentElement = getDocumentElement(offsetParent);
			const topLayer = elements ? isTopLayer(elements.floating) : false;
			if (offsetParent === documentElement || topLayer && isFixed) return rect;
			let scroll = {
				scrollLeft: 0,
				scrollTop: 0
			};
			let scale = createCoords(1);
			const offsets = createCoords(0);
			const isOffsetParentAnElement = isHTMLElement(offsetParent);
			if (isOffsetParentAnElement || !isFixed) {
				if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) scroll = getNodeScroll(offsetParent);
				if (isOffsetParentAnElement) {
					const offsetRect = getBoundingClientRect(offsetParent);
					scale = getScale(offsetParent);
					offsets.x = offsetRect.x + offsetParent.clientLeft;
					offsets.y = offsetRect.y + offsetParent.clientTop;
				}
			}
			const htmlOffset = documentElement && !isOffsetParentAnElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
			return {
				width: rect.width * scale.x,
				height: rect.height * scale.y,
				x: rect.x * scale.x - scroll.scrollLeft * scale.x + offsets.x + htmlOffset.x,
				y: rect.y * scale.y - scroll.scrollTop * scale.y + offsets.y + htmlOffset.y
			};
		}
		function getClientRects(element) {
			return element.getClientRects ? Array.from(element.getClientRects()) : [];
		}
		function getDocumentRect(html) {
			const scroll = getNodeScroll(html);
			const body = html.ownerDocument.body;
			const width = max(html.scrollWidth, html.clientWidth, body.scrollWidth, body.clientWidth);
			const height = max(html.scrollHeight, html.clientHeight, body.scrollHeight, body.clientHeight);
			let x = -scroll.scrollLeft + getWindowScrollBarX(html);
			const y = -scroll.scrollTop;
			if (getComputedStyle$1(body).direction === "rtl") x += max(html.clientWidth, body.clientWidth) - width;
			return {
				width,
				height,
				x,
				y
			};
		}
		var SCROLLBAR_MAX = 25;
		function getViewportRect(element, strategy, rootBoundary) {
			if (rootBoundary === void 0) rootBoundary = "viewport";
			const isLayoutViewport = rootBoundary === "layoutViewport";
			const win = getWindow(element);
			const html = getDocumentElement(element);
			const visualViewport = win.visualViewport;
			let width = html.clientWidth;
			let height = html.clientHeight;
			let x = 0;
			let y = 0;
			if (visualViewport) {
				const layoutRelativeClientCoords = !isWebKit() || strategy === "fixed";
				if (isLayoutViewport) {
					if (!layoutRelativeClientCoords) {
						x = -visualViewport.offsetLeft;
						y = -visualViewport.offsetTop;
					}
				} else {
					width = visualViewport.width;
					height = visualViewport.height;
					if (layoutRelativeClientCoords) {
						x = visualViewport.offsetLeft;
						y = visualViewport.offsetTop;
					}
				}
			}
			if (getWindowScrollBarX(html) <= 0) {
				const doc = html.ownerDocument;
				const body = doc.body;
				const bodyStyles = getComputedStyle(body);
				const bodyMarginInline = doc.compatMode === "CSS1Compat" ? parseFloat(bodyStyles.marginLeft) + parseFloat(bodyStyles.marginRight) || 0 : 0;
				const reservedWidth = Math.abs(html.clientWidth - body.clientWidth - bodyMarginInline);
				const gutter = getComputedStyle(html).scrollbarGutter === "stable both-edges" ? reservedWidth / 2 : reservedWidth;
				if (gutter <= SCROLLBAR_MAX) width -= gutter;
			}
			return {
				width,
				height,
				x,
				y
			};
		}
		function getInnerBoundingClientRect(element, strategy) {
			const clientRect = getBoundingClientRect(element, true, strategy === "fixed");
			const top = clientRect.top + element.clientTop;
			const left = clientRect.left + element.clientLeft;
			const scale = getScale(element);
			return {
				width: element.clientWidth * scale.x,
				height: element.clientHeight * scale.y,
				x: left * scale.x,
				y: top * scale.y
			};
		}
		function getClientRectFromClippingAncestor(element, clippingAncestor, strategy) {
			let rect;
			if (clippingAncestor === "viewport" || clippingAncestor === "layoutViewport") rect = getViewportRect(element, strategy, clippingAncestor);
			else if (clippingAncestor === "document") rect = getDocumentRect(getDocumentElement(element));
			else if (isElement(clippingAncestor)) rect = getInnerBoundingClientRect(clippingAncestor, strategy);
			else {
				const visualOffsets = getVisualOffsets(element);
				rect = {
					x: clippingAncestor.x - visualOffsets.x,
					y: clippingAncestor.y - visualOffsets.y,
					width: clippingAncestor.width,
					height: clippingAncestor.height
				};
			}
			return rectToClientRect(rect);
		}
		function getClippingElementAncestors(element, cache) {
			const cachedResult = cache.get(element);
			if (cachedResult) return cachedResult;
			let result = getOverflowAncestors(element, [], false).filter((el) => isElement(el) && getNodeName(el) !== "body");
			let lastKeptComputedStyle = null;
			const elementIsFixed = getComputedStyle$1(element).position === "fixed";
			let currentNode = elementIsFixed ? getParentNode(element) : element;
			while (isElement(currentNode) && !isLastTraversableNode(currentNode)) {
				const computedStyle = getComputedStyle$1(currentNode);
				const currentNodeIsContaining = isContainingBlock(currentNode);
				const lastPosition = lastKeptComputedStyle ? lastKeptComputedStyle.position : elementIsFixed ? "fixed" : "";
				if (!currentNodeIsContaining && (lastPosition === "fixed" || lastPosition === "absolute" && computedStyle.position === "static")) result = result.filter((ancestor) => ancestor !== currentNode);
				else lastKeptComputedStyle = computedStyle;
				currentNode = getParentNode(currentNode);
			}
			cache.set(element, result);
			return result;
		}
		function getClippingRect(_ref) {
			let { element, boundary, rootBoundary, strategy } = _ref;
			const clippingAncestors = [...boundary === "clippingAncestors" ? isTopLayer(element) ? [] : getClippingElementAncestors(element, this._c) : [].concat(boundary), rootBoundary];
			const firstRect = getClientRectFromClippingAncestor(element, clippingAncestors[0], strategy);
			let top = firstRect.top;
			let right = firstRect.right;
			let bottom = firstRect.bottom;
			let left = firstRect.left;
			for (let i = 1; i < clippingAncestors.length; i++) {
				const rect = getClientRectFromClippingAncestor(element, clippingAncestors[i], strategy);
				top = max(rect.top, top);
				right = min(rect.right, right);
				bottom = min(rect.bottom, bottom);
				left = max(rect.left, left);
			}
			return {
				width: right - left,
				height: bottom - top,
				x: left,
				y: top
			};
		}
		function getDimensions(element) {
			const { width, height } = getCssDimensions(element);
			return {
				width,
				height
			};
		}
		function getRectRelativeToOffsetParent(element, offsetParent, strategy) {
			const isOffsetParentAnElement = isHTMLElement(offsetParent);
			const documentElement = getDocumentElement(offsetParent);
			const isFixed = strategy === "fixed";
			const rect = getBoundingClientRect(element, true, isFixed, offsetParent);
			let scroll = {
				scrollLeft: 0,
				scrollTop: 0
			};
			const offsets = createCoords(0);
			if (isOffsetParentAnElement || !isFixed) {
				if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) scroll = getNodeScroll(offsetParent);
				if (isOffsetParentAnElement) {
					const offsetRect = getBoundingClientRect(offsetParent, true, isFixed, offsetParent);
					offsets.x = offsetRect.x + offsetParent.clientLeft;
					offsets.y = offsetRect.y + offsetParent.clientTop;
				}
			}
			if (!isOffsetParentAnElement && documentElement) offsets.x = getWindowScrollBarX(documentElement);
			const htmlOffset = documentElement && !isOffsetParentAnElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
			return {
				x: rect.left + scroll.scrollLeft - offsets.x - htmlOffset.x,
				y: rect.top + scroll.scrollTop - offsets.y - htmlOffset.y,
				width: rect.width,
				height: rect.height
			};
		}
		function isStaticPositioned(element) {
			return getComputedStyle$1(element).position === "static";
		}
		function getTrueOffsetParent(element, polyfill) {
			if (!isHTMLElement(element) || getComputedStyle$1(element).position === "fixed") return null;
			if (polyfill) return polyfill(element);
			let rawOffsetParent = element.offsetParent;
			if (getDocumentElement(element) === rawOffsetParent) rawOffsetParent = rawOffsetParent.ownerDocument.body;
			return rawOffsetParent;
		}
		function getOffsetParent(element, polyfill) {
			const win = getWindow(element);
			if (isTopLayer(element)) return win;
			if (!isHTMLElement(element)) {
				let svgOffsetParent = getParentNode(element);
				while (svgOffsetParent && !isLastTraversableNode(svgOffsetParent)) {
					if (isElement(svgOffsetParent) && !isStaticPositioned(svgOffsetParent)) return svgOffsetParent;
					svgOffsetParent = getParentNode(svgOffsetParent);
				}
				return win;
			}
			let offsetParent = getTrueOffsetParent(element, polyfill);
			while (offsetParent && isTableElement(offsetParent) && isStaticPositioned(offsetParent)) offsetParent = getTrueOffsetParent(offsetParent, polyfill);
			if (offsetParent && isLastTraversableNode(offsetParent) && isStaticPositioned(offsetParent) && !isContainingBlock(offsetParent)) return win;
			return offsetParent || getContainingBlock(element) || win;
		}
		var getElementRects = async function(data) {
			const getOffsetParentFn = this.getOffsetParent || getOffsetParent;
			const getDimensionsFn = this.getDimensions;
			const floatingDimensions = await getDimensionsFn(data.floating);
			return {
				reference: getRectRelativeToOffsetParent(data.reference, await getOffsetParentFn(data.floating), data.strategy),
				floating: {
					x: 0,
					y: 0,
					width: floatingDimensions.width,
					height: floatingDimensions.height
				}
			};
		};
		function isRTL(element) {
			return getComputedStyle$1(element).direction === "rtl";
		}
		var platform = {
			convertOffsetParentRelativeRectToViewportRelativeRect,
			getDocumentElement,
			getClippingRect,
			getOffsetParent,
			getElementRects,
			getClientRects,
			getDimensions,
			getScale,
			isElement,
			isRTL
		};
		function useCursor(input) {
			let selectionInfo;
			function recordCursor() {
				if (input.value == void 0) return;
				const { selectionStart, selectionEnd, value } = input.value;
				if (selectionStart == null || selectionEnd == null) return;
				selectionInfo = {
					selectionStart,
					selectionEnd,
					value,
					beforeTxt: value.slice(0, Math.max(0, selectionStart)),
					afterTxt: value.slice(Math.max(0, selectionEnd))
				};
			}
			function setCursor() {
				if (input.value == void 0 || selectionInfo == void 0) return;
				const { value } = input.value;
				const { beforeTxt, afterTxt, selectionStart } = selectionInfo;
				if (beforeTxt == void 0 || afterTxt == void 0 || selectionStart == void 0) return;
				let startPos = value.length;
				if (value.endsWith(afterTxt)) startPos = value.length - afterTxt.length;
				else if (value.startsWith(beforeTxt)) startPos = beforeTxt.length;
				else {
					const beforeLastChar = beforeTxt[selectionStart - 1];
					const newIndex = value.indexOf(beforeLastChar, selectionStart - 1);
					if (newIndex !== -1) startPos = newIndex + 1;
				}
				input.value.setSelectionRange(startPos, startPos);
			}
			return [recordCursor, setCursor];
		}
		var flattedChildren = (children) => {
			const vNodes = isArray$1(children) ? children : [children];
			const result = [];
			vNodes.forEach((child) => {
				if (isArray$1(child)) result.push(...flattedChildren(child));
				else if ((0, vue.isVNode)(child) && child.component?.subTree) result.push(child, ...flattedChildren(child.component.subTree));
				else if ((0, vue.isVNode)(child) && isArray$1(child.children)) result.push(...flattedChildren(child.children));
				else if ((0, vue.isVNode)(child) && child.shapeFlag === 2) result.push(...flattedChildren(child.type()));
				else result.push(child);
			});
			return result;
		};
		var useSizeProp = buildProp({
			type: String,
			values: componentSizes,
			required: false
		});
		var SIZE_INJECTION_KEY = Symbol("size");
		var useGlobalSize = () => {
			const injectedSize = (0, vue.inject)(SIZE_INJECTION_KEY, {});
			return (0, vue.computed)(() => {
				return (0, vue.unref)(injectedSize.size) || "";
			});
		};
		function useFocusController(target, { disabled, beforeFocus, afterFocus, beforeBlur, afterBlur } = {}) {
			const { emit } = (0, vue.getCurrentInstance)();
			const wrapperRef = (0, vue.shallowRef)();
			const isFocused = (0, vue.ref)(false);
			const handleFocus = (event) => {
				const cancelFocus = isFunction$1(beforeFocus) ? beforeFocus(event) : false;
				if ((0, vue.unref)(disabled) || isFocused.value || cancelFocus) return;
				isFocused.value = true;
				emit("focus", event);
				afterFocus?.();
			};
			const handleBlur = (event) => {
				const cancelBlur = isFunction$1(beforeBlur) ? beforeBlur(event) : false;
				if (event.relatedTarget && wrapperRef.value?.contains(event.relatedTarget) || cancelBlur) return;
				isFocused.value = false;
				emit("blur", event);
				afterBlur?.();
			};
			const handleClick = (event) => {
				if ((0, vue.unref)(disabled) || isFocusable(event.target) || wrapperRef.value?.contains(document.activeElement) && wrapperRef.value !== document.activeElement) return;
				target.value?.focus();
			};
			(0, vue.watch)([wrapperRef, () => (0, vue.unref)(disabled)], ([el, disabled]) => {
				if (!el) return;
				if (disabled) el.removeAttribute("tabindex");
				else el.setAttribute("tabindex", "-1");
			});
			useEventListener(wrapperRef, "focus", handleFocus, true);
			useEventListener(wrapperRef, "blur", handleBlur, true);
			useEventListener(wrapperRef, "click", handleClick, true);
			return {
				isFocused,
				wrapperRef,
				handleFocus,
				handleBlur
			};
		}
		function useComposition({ afterComposition, emit }) {
			const isComposing = (0, vue.ref)(false);
			const handleCompositionStart = (event) => {
				emit?.("compositionstart", event);
				isComposing.value = true;
			};
			const handleCompositionUpdate = (event) => {
				emit?.("compositionupdate", event);
				isComposing.value = true;
			};
			const handleCompositionEnd = (event) => {
				emit?.("compositionend", event);
				if (isComposing.value) {
					isComposing.value = false;
					(0, vue.nextTick)(() => afterComposition(event));
				}
			};
			const handleComposition = (event) => {
				event.type === "compositionend" ? handleCompositionEnd(event) : handleCompositionUpdate(event);
			};
			return {
				isComposing,
				handleComposition,
				handleCompositionStart,
				handleCompositionUpdate,
				handleCompositionEnd
			};
		}
		var emptyValuesContextKey = Symbol("emptyValuesContextKey");
		var SCOPE$1 = "use-empty-values";
		var DEFAULT_EMPTY_VALUES = [
			"",
			void 0,
			null
		];
		var useEmptyValuesProps = buildProps({
			emptyValues: Array,
			valueOnClear: {
				type: definePropType([
					String,
					Number,
					Boolean,
					Function
				]),
				default: void 0,
				validator: (val) => {
					val = isFunction$1(val) ? val() : val;
					if (isArray$1(val)) return val.every((item) => !item);
					return !val;
				}
			}
		});
		var useEmptyValues = (props, defaultValue) => {
			const config = (0, vue.getCurrentInstance)() ? (0, vue.inject)(emptyValuesContextKey, (0, vue.ref)({})) : (0, vue.ref)({});
			const emptyValues = (0, vue.computed)(() => props.emptyValues || config.value.emptyValues || DEFAULT_EMPTY_VALUES);
			const valueOnClear = (0, vue.computed)(() => {
				if (isFunction$1(props.valueOnClear)) return props.valueOnClear();
				else if (props.valueOnClear !== void 0) return props.valueOnClear;
				else if (isFunction$1(config.value.valueOnClear)) return config.value.valueOnClear();
				else if (config.value.valueOnClear !== void 0) return config.value.valueOnClear;
				return defaultValue !== void 0 ? defaultValue : void 0;
			});
			const isEmptyValue = (value) => {
				let result = true;
				if (isArray$1(value)) result = emptyValues.value.some((emptyValue) => {
					return isEqual(value, emptyValue);
				});
				else result = emptyValues.value.includes(value);
				return result;
			};
			if (!isEmptyValue(valueOnClear.value)) debugWarn(SCOPE$1, "value-on-clear should be a value of empty-values");
			return {
				emptyValues,
				valueOnClear,
				isEmptyValue
			};
		};
		var ariaProps = buildProps({
			ariaLabel: String,
			ariaOrientation: {
				type: String,
				values: [
					"horizontal",
					"vertical",
					"undefined"
				]
			},
			ariaControls: String
		});
		var useAriaProps = (arias) => {
			return pick(ariaProps, arias);
		};
		var withPropsDefaultsSetter = (target) => {
			const _p = target.props;
			const props = isArray$1(_p) ? fromPairs(_p.map((key) => [key, {}])) : _p;
			target.setPropsDefaults = (defaults) => {
				if (!props) return;
				for (const [key, value] of Object.entries(defaults)) {
					const prop = props[key];
					if (!hasOwn(props, key)) continue;
					if (isPlainObject(prop)) {
						props[key] = {
							...prop,
							default: value
						};
						continue;
					}
					props[key] = {
						type: prop,
						default: value
					};
				}
				target.props = props;
			};
		};
		var withInstall = (main, extra) => {
			main.install = (app) => {
				for (const comp of [main, ...Object.values(extra ?? {})]) app.component(comp.name, comp);
			};
			if (extra) for (const [key, comp] of Object.entries(extra)) main[key] = comp;
			withPropsDefaultsSetter(main);
			return main;
		};
		var withInstallFunction = (fn, name) => {
			fn.install = (app) => {
				fn._context = app._context;
				app.config.globalProperties[name] = fn;
			};
			return fn;
		};
		var withNoopInstall = (component) => {
			component.install = NOOP;
			withPropsDefaultsSetter(component);
			return component;
		};
		var arrow_down_default = (0, vue.defineComponent)({
			name: "ArrowDown",
			__name: "arrow-down",
			setup(__props) {
				return (_ctx, _cache) => ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					viewBox: "0 0 1024 1024"
				}, [(0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "M831.872 340.864 512 652.672 192.128 340.864a30.59 30.59 0 0 0-42.752 0 29.12 29.12 0 0 0 0 41.6L489.664 714.24a32 32 0 0 0 44.672 0l340.288-331.712a29.12 29.12 0 0 0 0-41.728 30.59 30.59 0 0 0-42.752 0z"
				})]));
			}
		});
		var arrow_up_default = (0, vue.defineComponent)({
			name: "ArrowUp",
			__name: "arrow-up",
			setup(__props) {
				return (_ctx, _cache) => ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					viewBox: "0 0 1024 1024"
				}, [(0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "m488.832 344.32-339.84 356.672a32 32 0 0 0 0 44.16l.384.384a29.44 29.44 0 0 0 42.688 0l320-335.872 319.872 335.872a29.44 29.44 0 0 0 42.688 0l.384-.384a32 32 0 0 0 0-44.16L535.168 344.32a32 32 0 0 0-46.336 0"
				})]));
			}
		});
		var circle_check_default = (0, vue.defineComponent)({
			name: "CircleCheck",
			__name: "circle-check",
			setup(__props) {
				return (_ctx, _cache) => ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					viewBox: "0 0 1024 1024"
				}, [(0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "M512 896a384 384 0 1 0 0-768 384 384 0 0 0 0 768m0 64a448 448 0 1 1 0-896 448 448 0 0 1 0 896"
				}), (0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "M745.344 361.344a32 32 0 0 1 45.312 45.312l-288 288a32 32 0 0 1-45.312 0l-160-160a32 32 0 1 1 45.312-45.312L480 626.752z"
				})]));
			}
		});
		var circle_close_filled_default = (0, vue.defineComponent)({
			name: "CircleCloseFilled",
			__name: "circle-close-filled",
			setup(__props) {
				return (_ctx, _cache) => ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					viewBox: "0 0 1024 1024"
				}, [(0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 393.664L407.936 353.6a38.4 38.4 0 1 0-54.336 54.336L457.664 512 353.6 616.064a38.4 38.4 0 1 0 54.336 54.336L512 566.336 616.064 670.4a38.4 38.4 0 1 0 54.336-54.336L566.336 512 670.4 407.936a38.4 38.4 0 1 0-54.336-54.336z"
				})]));
			}
		});
		var circle_close_default = (0, vue.defineComponent)({
			name: "CircleClose",
			__name: "circle-close",
			setup(__props) {
				return (_ctx, _cache) => ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					viewBox: "0 0 1024 1024"
				}, [(0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "m466.752 512-90.496-90.496a32 32 0 0 1 45.248-45.248L512 466.752l90.496-90.496a32 32 0 1 1 45.248 45.248L557.248 512l90.496 90.496a32 32 0 1 1-45.248 45.248L512 557.248l-90.496 90.496a32 32 0 0 1-45.248-45.248z"
				}), (0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "M512 896a384 384 0 1 0 0-768 384 384 0 0 0 0 768m0 64a448 448 0 1 1 0-896 448 448 0 0 1 0 896"
				})]));
			}
		});
		var close_default = (0, vue.defineComponent)({
			name: "Close",
			__name: "close",
			setup(__props) {
				return (_ctx, _cache) => ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					viewBox: "0 0 1024 1024"
				}, [(0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "M764.288 214.592 512 466.88 259.712 214.592a31.936 31.936 0 0 0-45.12 45.12L466.752 512 214.528 764.224a31.936 31.936 0 1 0 45.12 45.184L512 557.184l252.288 252.288a31.936 31.936 0 0 0 45.12-45.12L557.12 512.064l252.288-252.352a31.936 31.936 0 1 0-45.12-45.184z"
				})]));
			}
		});
		var hide_default = (0, vue.defineComponent)({
			name: "Hide",
			__name: "hide",
			setup(__props) {
				return (_ctx, _cache) => ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					viewBox: "0 0 1024 1024"
				}, [(0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "M876.8 156.8c0-9.6-3.2-16-9.6-22.4s-12.8-9.6-22.4-9.6-16 3.2-22.4 9.6L736 220.8c-64-32-137.6-51.2-224-60.8-160 16-288 73.6-377.6 176S0 496 0 512s48 73.6 134.4 176c22.4 25.6 44.8 48 73.6 67.2l-86.4 89.6c-6.4 6.4-9.6 12.8-9.6 22.4s3.2 16 9.6 22.4 12.8 9.6 22.4 9.6 16-3.2 22.4-9.6l704-710.4c3.2-6.4 6.4-12.8 6.4-22.4m-646.4 528Q115.2 579.2 76.8 512q43.2-72 153.6-172.8C304 272 400 230.4 512 224c64 3.2 124.8 19.2 176 44.8l-54.4 54.4C598.4 300.8 560 288 512 288c-64 0-115.2 22.4-160 64s-64 96-64 160c0 48 12.8 89.6 35.2 124.8L256 707.2c-9.6-6.4-19.2-16-25.6-22.4m140.8-96Q352 555.2 352 512c0-44.8 16-83.2 48-112s67.2-48 112-48c28.8 0 54.4 6.4 73.6 19.2zM889.599 336c-12.8-16-28.8-28.8-41.6-41.6l-48 48c73.6 67.2 124.8 124.8 150.4 169.6q-43.2 72-153.6 172.8c-73.6 67.2-172.8 108.8-284.8 115.2-51.2-3.2-99.2-12.8-140.8-28.8l-48 48c57.6 22.4 118.4 38.4 188.8 44.8 160-16 288-73.6 377.6-176S1024 528 1024 512s-48.001-73.6-134.401-176"
				}), (0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "M511.998 672c-12.8 0-25.6-3.2-38.4-6.4l-51.2 51.2c28.8 12.8 57.6 19.2 89.6 19.2 64 0 115.2-22.4 160-64 41.6-41.6 64-96 64-160 0-32-6.4-64-19.2-89.6l-51.2 51.2c3.2 12.8 6.4 25.6 6.4 38.4 0 44.8-16 83.2-48 112s-67.2 48-112 48"
				})]));
			}
		});
		var info_filled_default = (0, vue.defineComponent)({
			name: "InfoFilled",
			__name: "info-filled",
			setup(__props) {
				return (_ctx, _cache) => ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					viewBox: "0 0 1024 1024"
				}, [(0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "M512 64a448 448 0 1 1 0 896.064A448 448 0 0 1 512 64m67.2 275.072c33.28 0 60.288-23.104 60.288-57.344s-27.072-57.344-60.288-57.344c-33.28 0-60.16 23.104-60.16 57.344s26.88 57.344 60.16 57.344M590.912 699.2c0-6.848 2.368-24.64 1.024-34.752l-52.608 60.544c-10.88 11.456-24.512 19.392-30.912 17.28a12.99 12.99 0 0 1-8.256-14.72l87.68-276.992c7.168-35.136-12.544-67.2-54.336-71.296-44.096 0-108.992 44.736-148.48 101.504 0 6.784-1.28 23.68.064 33.792l52.544-60.608c10.88-11.328 23.552-19.328 29.952-17.152a12.8 12.8 0 0 1 7.808 16.128L388.48 728.576c-10.048 32.256 8.96 63.872 55.04 71.04 67.84 0 107.904-43.648 147.456-100.416z"
				})]));
			}
		});
		var loading_default = (0, vue.defineComponent)({
			name: "Loading",
			__name: "loading",
			setup(__props) {
				return (_ctx, _cache) => ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					viewBox: "0 0 1024 1024"
				}, [(0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "M512 64a32 32 0 0 1 32 32v192a32 32 0 0 1-64 0V96a32 32 0 0 1 32-32m0 640a32 32 0 0 1 32 32v192a32 32 0 1 1-64 0V736a32 32 0 0 1 32-32m448-192a32 32 0 0 1-32 32H736a32 32 0 1 1 0-64h192a32 32 0 0 1 32 32m-640 0a32 32 0 0 1-32 32H96a32 32 0 0 1 0-64h192a32 32 0 0 1 32 32M195.2 195.2a32 32 0 0 1 45.248 0L376.32 331.008a32 32 0 0 1-45.248 45.248L195.2 240.448a32 32 0 0 1 0-45.248m452.544 452.544a32 32 0 0 1 45.248 0L828.8 783.552a32 32 0 0 1-45.248 45.248L647.744 692.992a32 32 0 0 1 0-45.248M828.8 195.264a32 32 0 0 1 0 45.184L692.992 376.32a32 32 0 0 1-45.248-45.248l135.808-135.808a32 32 0 0 1 45.248 0m-452.544 452.48a32 32 0 0 1 0 45.248L240.448 828.8a32 32 0 0 1-45.248-45.248l135.808-135.808a32 32 0 0 1 45.248 0"
				})]));
			}
		});
		var minus_default = (0, vue.defineComponent)({
			name: "Minus",
			__name: "minus",
			setup(__props) {
				return (_ctx, _cache) => ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					viewBox: "0 0 1024 1024"
				}, [(0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "M128 544h768a32 32 0 1 0 0-64H128a32 32 0 0 0 0 64"
				})]));
			}
		});
		var plus_default = (0, vue.defineComponent)({
			name: "Plus",
			__name: "plus",
			setup(__props) {
				return (_ctx, _cache) => ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					viewBox: "0 0 1024 1024"
				}, [(0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "M480 480V128a32 32 0 0 1 64 0v352h352a32 32 0 1 1 0 64H544v352a32 32 0 1 1-64 0V544H128a32 32 0 0 1 0-64z"
				})]));
			}
		});
		var success_filled_default = (0, vue.defineComponent)({
			name: "SuccessFilled",
			__name: "success-filled",
			setup(__props) {
				return (_ctx, _cache) => ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					viewBox: "0 0 1024 1024"
				}, [(0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m-55.808 536.384-99.52-99.584a38.4 38.4 0 1 0-54.336 54.336l126.72 126.72a38.27 38.27 0 0 0 54.336 0l262.4-262.464a38.4 38.4 0 1 0-54.272-54.336z"
				})]));
			}
		});
		var view_default = (0, vue.defineComponent)({
			name: "View",
			__name: "view",
			setup(__props) {
				return (_ctx, _cache) => ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					viewBox: "0 0 1024 1024"
				}, [(0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "M512 160c320 0 512 352 512 352S832 864 512 864 0 512 0 512s192-352 512-352m0 64c-225.28 0-384.128 208.064-436.8 288 52.608 79.872 211.456 288 436.8 288 225.28 0 384.128-208.064 436.8-288-52.608-79.872-211.456-288-436.8-288m0 64a224 224 0 1 1 0 448 224 224 0 0 1 0-448m0 64a160.19 160.19 0 0 0-160 160c0 88.192 71.744 160 160 160s160-71.808 160-160-71.744-160-160-160"
				})]));
			}
		});
		var warning_filled_default = (0, vue.defineComponent)({
			name: "WarningFilled",
			__name: "warning-filled",
			setup(__props) {
				return (_ctx, _cache) => ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					viewBox: "0 0 1024 1024"
				}, [(0, vue.createElementVNode)("path", {
					fill: "currentColor",
					d: "M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 192a58.43 58.43 0 0 0-58.24 63.744l23.36 256.384a35.072 35.072 0 0 0 69.76 0l23.296-256.384A58.43 58.43 0 0 0 512 256m0 512a51.2 51.2 0 1 0 0-102.4 51.2 51.2 0 0 0 0 102.4"
				})]));
			}
		});
		var iconPropType = definePropType([
			String,
			Object,
			Function
		]);
		var CloseComponents = { Close: close_default };
		var TypeComponents = {
			Close: close_default,
			SuccessFilled: success_filled_default,
			InfoFilled: info_filled_default,
			WarningFilled: warning_filled_default,
			CircleCloseFilled: circle_close_filled_default
		};
		var TypeComponentsMap = {
			primary: info_filled_default,
			success: success_filled_default,
			warning: warning_filled_default,
			error: circle_close_filled_default,
			info: info_filled_default
		};
		var ValidateComponentsMap = {
			validating: loading_default,
			success: circle_check_default,
			error: circle_close_default
		};
		var iconProps = buildProps({
			size: { type: definePropType([Number, String]) },
			color: { type: String }
		});
		var ElIcon = withInstall((0, vue.defineComponent)({
			name: "ElIcon",
			inheritAttrs: false,
			__name: "icon",
			props: iconProps,
			setup(__props) {
				const props = __props;
				const ns = useNamespace("icon");
				const style = (0, vue.computed)(() => {
					const { size, color } = props;
					const fontSize = addUnit(size);
					if (!fontSize && !color) return {};
					return {
						fontSize,
						"--color": color
					};
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("i", (0, vue.mergeProps)({
						class: (0, vue.unref)(ns).b(),
						style: style.value
					}, _ctx.$attrs), [(0, vue.renderSlot)(_ctx.$slots, "default")], 16);
				};
			}
		}));
		var popperProps = buildProps({ role: {
			type: String,
			values: [
				"dialog",
				"grid",
				"group",
				"listbox",
				"menu",
				"navigation",
				"tooltip",
				"tree"
			],
			default: "tooltip"
		} });
		var POPPER_INJECTION_KEY = Symbol("popper");
		var POPPER_CONTENT_INJECTION_KEY = Symbol("popperContent");
		var arrow_default = (0, vue.defineComponent)({
			name: "ElPopperArrow",
			inheritAttrs: false,
			__name: "arrow",
			setup(__props, { expose: __expose }) {
				const ns = useNamespace("popper");
				const { arrowRef, arrowStyle } = (0, vue.inject)(POPPER_CONTENT_INJECTION_KEY, void 0);
				(0, vue.onBeforeUnmount)(() => {
					arrowRef.value = void 0;
				});
				__expose({ arrowRef });
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						ref_key: "arrowRef",
						ref: arrowRef,
						class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("arrow")),
						style: (0, vue.normalizeStyle)((0, vue.unref)(arrowStyle)),
						"data-popper-arrow": ""
					}, null, 6);
				};
			}
		});
		var popperTriggerProps = buildProps({
			virtualRef: { type: definePropType(Object) },
			virtualTriggering: Boolean,
			onMouseenter: { type: definePropType(Function) },
			onMouseleave: { type: definePropType(Function) },
			onClick: { type: definePropType(Function) },
			onKeydown: { type: definePropType(Function) },
			onFocus: { type: definePropType(Function) },
			onBlur: { type: definePropType(Function) },
			onContextmenu: { type: definePropType(Function) },
			id: String,
			open: Boolean
		});
		var NAME = "ElOnlyChild";
		var OnlyChild = (0, vue.defineComponent)({
			name: NAME,
			setup(_, { slots, attrs }) {
				const forwardRefDirective = useForwardRefDirective((0, vue.inject)(FORWARD_REF_INJECTION_KEY)?.setForwardRef ?? NOOP);
				return () => {
					const defaultSlot = slots.default?.(attrs);
					if (!defaultSlot) return null;
					const [firstLegitNode, length] = findFirstLegitChild(defaultSlot);
					if (!firstLegitNode) {
						debugWarn(NAME, "no valid child node found");
						return null;
					}
					if (length > 1) debugWarn(NAME, "requires exact only one valid child.");
					return (0, vue.withDirectives)((0, vue.cloneVNode)(firstLegitNode, attrs), [[forwardRefDirective]]);
				};
			}
		});
		function findFirstLegitChild(node) {
			if (!node) return [null, 0];
			const children = node;
			const len = children.filter((c) => c.type !== vue.Comment).length;
			for (const child of children) {
				if (isObject$2(child)) switch (child.type) {
					case vue.Comment: continue;
					case vue.Text:
					case "svg": return [wrapTextContent(child), len];
					case vue.Fragment: return findFirstLegitChild(child.children);
					default: return [child, len];
				}
				return [wrapTextContent(child), len];
			}
			return [null, 0];
		}
		function wrapTextContent(s) {
			const ns = useNamespace("only-child");
			return (0, vue.createVNode)("span", { "class": ns.e("content") }, [s]);
		}
		var trigger_default$1 = (0, vue.defineComponent)({
			name: "ElPopperTrigger",
			inheritAttrs: false,
			__name: "trigger",
			props: popperTriggerProps,
			setup(__props, { expose: __expose }) {
				const props = __props;
				const { role, triggerRef } = (0, vue.inject)(POPPER_INJECTION_KEY, void 0);
				useForwardRef(triggerRef);
				const ariaControls = (0, vue.computed)(() => {
					return ariaHaspopup.value ? props.id : void 0;
				});
				const ariaDescribedby = (0, vue.computed)(() => {
					if (role && role.value === "tooltip") return props.open && props.id ? props.id : void 0;
				});
				const ariaHaspopup = (0, vue.computed)(() => {
					if (role && role.value !== "tooltip") return role.value;
				});
				const ariaExpanded = (0, vue.computed)(() => {
					return ariaHaspopup.value ? `${props.open}` : void 0;
				});
				let virtualTriggerAriaStopWatch = void 0;
				const TRIGGER_ELE_EVENTS = [
					"onMouseenter",
					"onMouseleave",
					"onClick",
					"onKeydown",
					"onFocus",
					"onBlur",
					"onContextmenu"
				];
				(0, vue.onMounted)(() => {
					(0, vue.watch)(() => props.virtualRef, (virtualEl) => {
						if (virtualEl) triggerRef.value = unrefElement(virtualEl);
					}, { immediate: true });
					(0, vue.watch)(triggerRef, (el, prevEl) => {
						virtualTriggerAriaStopWatch?.();
						virtualTriggerAriaStopWatch = void 0;
						if (isElement$1(prevEl)) TRIGGER_ELE_EVENTS.forEach((eventName) => {
							const handler = props[eventName];
							if (handler) prevEl.removeEventListener(eventName.slice(2).toLowerCase(), handler, ["onFocus", "onBlur"].includes(eventName));
						});
						if (isElement$1(el)) {
							TRIGGER_ELE_EVENTS.forEach((eventName) => {
								const handler = props[eventName];
								if (handler) el.addEventListener(eventName.slice(2).toLowerCase(), handler, ["onFocus", "onBlur"].includes(eventName));
							});
							if (isFocusable(el)) virtualTriggerAriaStopWatch = (0, vue.watch)([
								ariaControls,
								ariaDescribedby,
								ariaHaspopup,
								ariaExpanded
							], (watches) => {
								[
									"aria-controls",
									"aria-describedby",
									"aria-haspopup",
									"aria-expanded"
								].forEach((key, idx) => {
									isNil(watches[idx]) ? el.removeAttribute(key) : el.setAttribute(key, watches[idx]);
								});
							}, { immediate: true });
						}
						if (isElement$1(prevEl) && isFocusable(prevEl)) [
							"aria-controls",
							"aria-describedby",
							"aria-haspopup",
							"aria-expanded"
						].forEach((key) => prevEl.removeAttribute(key));
					}, { immediate: true });
				});
				(0, vue.onBeforeUnmount)(() => {
					virtualTriggerAriaStopWatch?.();
					virtualTriggerAriaStopWatch = void 0;
					if (triggerRef.value && isElement$1(triggerRef.value)) {
						const el = triggerRef.value;
						TRIGGER_ELE_EVENTS.forEach((eventName) => {
							const handler = props[eventName];
							if (handler) el.removeEventListener(eventName.slice(2).toLowerCase(), handler, ["onFocus", "onBlur"].includes(eventName));
						});
						triggerRef.value = void 0;
					}
				});
				__expose({ triggerRef });
				return (_ctx, _cache) => {
					return !__props.virtualTriggering ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(OnlyChild), (0, vue.mergeProps)({ key: 0 }, _ctx.$attrs, {
						"aria-controls": ariaControls.value,
						"aria-describedby": ariaDescribedby.value,
						"aria-expanded": ariaExpanded.value,
						"aria-haspopup": ariaHaspopup.value
					}), {
						default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "default")]),
						_: 3
					}, 16, [
						"aria-controls",
						"aria-describedby",
						"aria-expanded",
						"aria-haspopup"
					])) : (0, vue.createCommentVNode)("v-if", true);
				};
			}
		});
		var popperArrowProps = buildProps({ arrowOffset: {
			type: Number,
			default: 5
		} });
		var popperArrowPropsDefaults = { arrowOffset: 5 };
		var popperContentProps = buildProps({
			...buildProps({
				boundariesPadding: {
					type: Number,
					default: 0
				},
				fallbackPlacements: {
					type: definePropType(Array),
					default: void 0
				},
				gpuAcceleration: {
					type: Boolean,
					default: true
				},
				offset: {
					type: Number,
					default: 12
				},
				placement: {
					type: String,
					values: Ee,
					default: "bottom"
				},
				popperOptions: {
					type: definePropType(Object),
					default: () => ({})
				},
				strategy: {
					type: String,
					values: ["fixed", "absolute"],
					default: "absolute"
				}
			}),
			...popperArrowProps,
			id: String,
			style: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: void 0
			},
			className: { type: definePropType([
				String,
				Array,
				Object,
				Boolean
			]) },
			effect: {
				type: definePropType(String),
				default: "dark"
			},
			visible: Boolean,
			enterable: {
				type: Boolean,
				default: true
			},
			pure: Boolean,
			focusOnShow: Boolean,
			trapping: Boolean,
			popperClass: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: void 0
			},
			popperStyle: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: void 0
			},
			referenceEl: { type: definePropType(Object) },
			triggerTargetEl: { type: definePropType(Object) },
			stopPopperMouseEvent: {
				type: Boolean,
				default: true
			},
			virtualTriggering: Boolean,
			zIndex: Number,
			...useAriaProps(["ariaLabel"]),
			loop: Boolean
		});
		var popperContentPropsDefaults = {
			boundariesPadding: 0,
			gpuAcceleration: true,
			offset: 12,
			placement: "bottom",
			popperOptions: () => ({}),
			strategy: "absolute",
			...popperArrowPropsDefaults,
			effect: "dark",
			enterable: true,
			stopPopperMouseEvent: true,
			visible: false,
			pure: false,
			focusOnShow: false,
			trapping: false,
			virtualTriggering: false,
			loop: false,
			style: void 0,
			popperStyle: void 0,
			popperClass: void 0
		};
		var popperContentEmits = {
			mouseenter: (evt) => evt instanceof MouseEvent,
			mouseleave: (evt) => evt instanceof MouseEvent,
			focus: () => true,
			blur: () => true,
			close: () => true
		};
		var formContextKey = Symbol("formContextKey");
		var formItemContextKey = Symbol("formItemContextKey");
		var useFormSize = (fallback, ignore = {}) => {
			const emptyRef = (0, vue.ref)(void 0);
			const size = ignore.prop ? emptyRef : useProp("size");
			const globalConfig = ignore.global ? emptyRef : useGlobalSize();
			const form = ignore.form ? { size: void 0 } : (0, vue.inject)(formContextKey, void 0);
			const formItem = ignore.formItem ? { size: void 0 } : (0, vue.inject)(formItemContextKey, void 0);
			return (0, vue.computed)(() => size.value || (0, vue.unref)(fallback) || formItem?.size || form?.size || globalConfig.value || "");
		};
		var useFormDisabled = (fallback) => {
			const disabled = useProp("disabled");
			const form = (0, vue.inject)(formContextKey, void 0);
			return (0, vue.computed)(() => {
				return disabled.value ?? (0, vue.unref)(fallback) ?? form?.disabled ?? false;
			});
		};
		var useFormItem = () => {
			return {
				form: (0, vue.inject)(formContextKey, void 0),
				formItem: (0, vue.inject)(formItemContextKey, void 0)
			};
		};
		var useFormItemInputId = (props, { formItemContext, disableIdGeneration, disableIdManagement }) => {
			if (!disableIdGeneration) disableIdGeneration = (0, vue.ref)(false);
			if (!disableIdManagement) disableIdManagement = (0, vue.ref)(false);
			const instance = (0, vue.getCurrentInstance)();
			const inLabel = () => {
				let parent = instance?.parent;
				while (parent) {
					if (parent.type.name === "ElFormItem") return false;
					if (parent.type.name === "ElLabelWrap") return true;
					parent = parent.parent;
				}
				return false;
			};
			const inputId = (0, vue.ref)();
			let idUnwatch = void 0;
			const isLabeledByFormItem = (0, vue.computed)(() => {
				return !!(!(props.label || props.ariaLabel) && formItemContext && formItemContext.inputIds && formItemContext.inputIds?.length <= 1);
			});
			(0, vue.onMounted)(() => {
				idUnwatch = (0, vue.watch)([(0, vue.toRef)(props, "id"), disableIdGeneration], ([id, disableIdGeneration]) => {
					const newId = id ?? (!disableIdGeneration ? useId().value : void 0);
					if (newId !== inputId.value) {
						if (formItemContext?.removeInputId && !inLabel()) {
							inputId.value && formItemContext.removeInputId(inputId.value);
							if (!disableIdManagement?.value && !disableIdGeneration && newId) formItemContext.addInputId(newId);
						}
						inputId.value = newId;
					}
				}, { immediate: true });
			});
			(0, vue.onUnmounted)(() => {
				idUnwatch && idUnwatch();
				if (formItemContext?.removeInputId) inputId.value && formItemContext.removeInputId(inputId.value);
			});
			return {
				isLabeledByFormItem,
				inputId
			};
		};
		var castArray = (arr) => {
			if (!arr && arr !== 0) return [];
			return isArray$1(arr) ? arr : [arr];
		};
		var FOCUS_AFTER_TRAPPED = "focus-trap.focus-after-trapped";
		var FOCUS_AFTER_RELEASED = "focus-trap.focus-after-released";
		var FOCUSOUT_PREVENTED = "focus-trap.focusout-prevented";
		var FOCUS_AFTER_TRAPPED_OPTS = {
			cancelable: true,
			bubbles: false
		};
		var FOCUSOUT_PREVENTED_OPTS = {
			cancelable: true,
			bubbles: false
		};
		var ON_TRAP_FOCUS_EVT = "focusAfterTrapped";
		var ON_RELEASE_FOCUS_EVT = "focusAfterReleased";
		var FOCUS_TRAP_INJECTION_KEY = Symbol("elFocusTrap");
		var focusReason = (0, vue.ref)();
		var lastUserFocusTimestamp = (0, vue.ref)(0);
		var lastAutomatedFocusTimestamp = (0, vue.ref)(0);
		var focusReasonUserCount = 0;
		var obtainAllFocusableElements = (element) => {
			const nodes = [];
			const walker = document.createTreeWalker(element, NodeFilter.SHOW_ELEMENT, { acceptNode: (node) => {
				const isHiddenInput = node.tagName === "INPUT" && node.type === "hidden";
				if (node.disabled || node.hidden || isHiddenInput) return NodeFilter.FILTER_SKIP;
				return node.tabIndex >= 0 || node === document.activeElement ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
			} });
			while (walker.nextNode()) nodes.push(walker.currentNode);
			return nodes;
		};
		var getVisibleElement = (elements, container) => {
			for (const element of elements) if (!isHidden(element, container)) return element;
		};
		var isHidden = (element, container) => {
			if (getComputedStyle(element).visibility === "hidden") return true;
			while (element) {
				if (container && element === container) return false;
				if (getComputedStyle(element).display === "none") return true;
				element = element.parentElement;
			}
			return false;
		};
		var getEdges = (container) => {
			const focusable = obtainAllFocusableElements(container);
			return [getVisibleElement(focusable, container), getVisibleElement(focusable.reverse(), container)];
		};
		var isSelectable = (element) => {
			return element instanceof HTMLInputElement && "select" in element;
		};
		var tryFocus = (element, shouldSelect) => {
			if (element) {
				const prevFocusedElement = document.activeElement;
				focusElement(element, { preventScroll: true });
				lastAutomatedFocusTimestamp.value = window.performance.now();
				if (element !== prevFocusedElement && isSelectable(element) && shouldSelect) element.select();
			}
		};
		function removeFromStack(list, item) {
			const copy = [...list];
			const idx = list.indexOf(item);
			if (idx !== -1) copy.splice(idx, 1);
			return copy;
		}
		var createFocusableStack = () => {
			let stack = [];
			const push = (layer) => {
				const currentLayer = stack[0];
				if (currentLayer && layer !== currentLayer) currentLayer.pause();
				stack = removeFromStack(stack, layer);
				stack.unshift(layer);
			};
			const remove = (layer) => {
				stack = removeFromStack(stack, layer);
				stack[0]?.resume?.();
			};
			return {
				push,
				remove
			};
		};
		var focusFirstDescendant = (elements, shouldSelect = false) => {
			const prevFocusedElement = document.activeElement;
			for (const element of elements) {
				tryFocus(element, shouldSelect);
				if (document.activeElement !== prevFocusedElement) return;
			}
		};
		var focusableStack = createFocusableStack();
		var isFocusCausedByUserEvent = () => {
			return lastUserFocusTimestamp.value > lastAutomatedFocusTimestamp.value;
		};
		var notifyFocusReasonPointer = () => {
			focusReason.value = "pointer";
			lastUserFocusTimestamp.value = window.performance.now();
		};
		var notifyFocusReasonKeydown = () => {
			focusReason.value = "keyboard";
			lastUserFocusTimestamp.value = window.performance.now();
		};
		var useFocusReason = () => {
			(0, vue.onMounted)(() => {
				if (focusReasonUserCount === 0) {
					document.addEventListener("mousedown", notifyFocusReasonPointer);
					document.addEventListener("touchstart", notifyFocusReasonPointer);
					document.addEventListener("keydown", notifyFocusReasonKeydown);
				}
				focusReasonUserCount++;
			});
			(0, vue.onBeforeUnmount)(() => {
				focusReasonUserCount--;
				if (focusReasonUserCount <= 0) {
					document.removeEventListener("mousedown", notifyFocusReasonPointer);
					document.removeEventListener("touchstart", notifyFocusReasonPointer);
					document.removeEventListener("keydown", notifyFocusReasonKeydown);
				}
			});
			return {
				focusReason,
				lastUserFocusTimestamp,
				lastAutomatedFocusTimestamp
			};
		};
		var createFocusOutPreventedEvent = (detail) => {
			return new CustomEvent(FOCUSOUT_PREVENTED, {
				...FOCUSOUT_PREVENTED_OPTS,
				detail
			});
		};
		var focus_trap_vue_vue_type_script_lang_default = (0, vue.defineComponent)({
			name: "ElFocusTrap",
			inheritAttrs: false,
			props: {
				loop: Boolean,
				trapped: Boolean,
				focusTrapEl: Object,
				focusStartEl: {
					type: [Object, String],
					default: "first"
				}
			},
			emits: [
				ON_TRAP_FOCUS_EVT,
				ON_RELEASE_FOCUS_EVT,
				"focusin",
				"focusout",
				"focusout-prevented",
				"release-requested"
			],
			setup(props, { emit }) {
				const forwardRef = (0, vue.ref)();
				let lastFocusBeforeTrapped;
				let lastFocusAfterTrapped;
				const { focusReason } = useFocusReason();
				useEscapeKeydown((event) => {
					if (props.trapped && !focusLayer.paused) emit("release-requested", event);
				});
				const focusLayer = {
					paused: false,
					pause() {
						this.paused = true;
					},
					resume() {
						this.paused = false;
					}
				};
				const onKeydown = (e) => {
					if (!props.loop && !props.trapped) return;
					if (focusLayer.paused) return;
					const { altKey, ctrlKey, metaKey, currentTarget, shiftKey } = e;
					const { loop } = props;
					const isTabbing = getEventCode(e) === EVENT_CODE.tab && !altKey && !ctrlKey && !metaKey;
					const currentFocusingEl = document.activeElement;
					if (isTabbing && currentFocusingEl) {
						const container = currentTarget;
						const [first, last] = getEdges(container);
						if (!(first && last)) {
							if (currentFocusingEl === container) {
								const focusoutPreventedEvent = createFocusOutPreventedEvent({ focusReason: focusReason.value });
								emit("focusout-prevented", focusoutPreventedEvent);
								if (!focusoutPreventedEvent.defaultPrevented) e.preventDefault();
							}
						} else if (!shiftKey && currentFocusingEl === last) {
							const focusoutPreventedEvent = createFocusOutPreventedEvent({ focusReason: focusReason.value });
							emit("focusout-prevented", focusoutPreventedEvent);
							if (!focusoutPreventedEvent.defaultPrevented) {
								e.preventDefault();
								if (loop) tryFocus(first, true);
							}
						} else if (shiftKey && [first, container].includes(currentFocusingEl)) {
							const focusoutPreventedEvent = createFocusOutPreventedEvent({ focusReason: focusReason.value });
							emit("focusout-prevented", focusoutPreventedEvent);
							if (!focusoutPreventedEvent.defaultPrevented) {
								e.preventDefault();
								if (loop) tryFocus(last, true);
							}
						}
					}
				};
				(0, vue.provide)(FOCUS_TRAP_INJECTION_KEY, {
					focusTrapRef: forwardRef,
					onKeydown
				});
				(0, vue.watch)(() => props.focusTrapEl, (focusTrapEl) => {
					if (focusTrapEl) forwardRef.value = focusTrapEl;
				}, { immediate: true });
				(0, vue.watch)([forwardRef], ([forwardRef], [oldForwardRef]) => {
					if (forwardRef) {
						forwardRef.addEventListener("keydown", onKeydown);
						forwardRef.addEventListener("focusin", onFocusIn);
						forwardRef.addEventListener("focusout", onFocusOut);
					}
					if (oldForwardRef) {
						oldForwardRef.removeEventListener("keydown", onKeydown);
						oldForwardRef.removeEventListener("focusin", onFocusIn);
						oldForwardRef.removeEventListener("focusout", onFocusOut);
					}
				});
				const trapOnFocus = (e) => {
					emit(ON_TRAP_FOCUS_EVT, e);
				};
				const releaseOnFocus = (e) => emit(ON_RELEASE_FOCUS_EVT, e);
				const onFocusIn = (e) => {
					const trapContainer = (0, vue.unref)(forwardRef);
					if (!trapContainer) return;
					const target = e.target;
					const relatedTarget = e.relatedTarget;
					const isFocusedInTrap = target && trapContainer.contains(target);
					if (!props.trapped) {
						if (!(relatedTarget && trapContainer.contains(relatedTarget))) lastFocusBeforeTrapped = relatedTarget;
					}
					if (isFocusedInTrap) emit("focusin", e);
					if (focusLayer.paused) return;
					if (props.trapped) {
						if (isFocusedInTrap) lastFocusAfterTrapped = target;
						else tryFocus(lastFocusAfterTrapped, true);
					}
				};
				const onFocusOut = (e) => {
					const trapContainer = (0, vue.unref)(forwardRef);
					if (focusLayer.paused || !trapContainer) return;
					if (props.trapped) {
						const relatedTarget = e.relatedTarget;
						if (!isNil(relatedTarget) && !trapContainer.contains(relatedTarget)) setTimeout(() => {
							if (!focusLayer.paused && props.trapped) {
								const focusoutPreventedEvent = createFocusOutPreventedEvent({ focusReason: focusReason.value });
								emit("focusout-prevented", focusoutPreventedEvent);
								if (!focusoutPreventedEvent.defaultPrevented) tryFocus(lastFocusAfterTrapped, true);
							}
						}, 0);
					} else {
						const target = e.target;
						if (!(target && trapContainer.contains(target))) emit("focusout", e);
					}
				};
				async function startTrap() {
					await (0, vue.nextTick)();
					const trapContainer = (0, vue.unref)(forwardRef);
					if (trapContainer) {
						focusableStack.push(focusLayer);
						const prevFocusedElement = trapContainer.contains(document.activeElement) ? lastFocusBeforeTrapped : document.activeElement;
						lastFocusBeforeTrapped = prevFocusedElement;
						if (!trapContainer.contains(prevFocusedElement)) {
							const focusEvent = new Event(FOCUS_AFTER_TRAPPED, FOCUS_AFTER_TRAPPED_OPTS);
							trapContainer.addEventListener(FOCUS_AFTER_TRAPPED, trapOnFocus);
							trapContainer.dispatchEvent(focusEvent);
							if (!focusEvent.defaultPrevented) (0, vue.nextTick)(() => {
								let focusStartEl = props.focusStartEl;
								if (!isString(focusStartEl)) {
									tryFocus(focusStartEl);
									if (document.activeElement !== focusStartEl) focusStartEl = "first";
								}
								if (focusStartEl === "first") focusFirstDescendant(obtainAllFocusableElements(trapContainer), true);
								if (document.activeElement === prevFocusedElement || focusStartEl === "container") tryFocus(trapContainer);
							});
						}
					}
				}
				function stopTrap() {
					const trapContainer = (0, vue.unref)(forwardRef);
					if (trapContainer) {
						trapContainer.removeEventListener(FOCUS_AFTER_TRAPPED, trapOnFocus);
						const releasedEvent = new CustomEvent(FOCUS_AFTER_RELEASED, {
							...FOCUS_AFTER_TRAPPED_OPTS,
							detail: { focusReason: focusReason.value }
						});
						trapContainer.addEventListener(FOCUS_AFTER_RELEASED, releaseOnFocus);
						trapContainer.dispatchEvent(releasedEvent);
						if (!releasedEvent.defaultPrevented && (focusReason.value == "keyboard" || !isFocusCausedByUserEvent() || trapContainer.contains(document.activeElement))) tryFocus(lastFocusBeforeTrapped ?? document.body);
						trapContainer.removeEventListener(FOCUS_AFTER_RELEASED, releaseOnFocus);
						focusableStack.remove(focusLayer);
						lastFocusBeforeTrapped = null;
						lastFocusAfterTrapped = null;
					}
				}
				(0, vue.onMounted)(() => {
					if (props.trapped) startTrap();
					(0, vue.watch)(() => props.trapped, (trapped) => {
						if (trapped) startTrap();
						else stopTrap();
					});
				});
				(0, vue.onBeforeUnmount)(() => {
					if (props.trapped) stopTrap();
					if (forwardRef.value) {
						forwardRef.value.removeEventListener("keydown", onKeydown);
						forwardRef.value.removeEventListener("focusin", onFocusIn);
						forwardRef.value.removeEventListener("focusout", onFocusOut);
						forwardRef.value = void 0;
					}
					lastFocusBeforeTrapped = null;
					lastFocusAfterTrapped = null;
				});
				return { onKeydown };
			}
		});
		var _plugin_vue_export_helper_default = (sfc, props) => {
			const target = sfc.__vccOpts || sfc;
			for (const [key, val] of props) target[key] = val;
			return target;
		};
		function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
			return (0, vue.renderSlot)(_ctx.$slots, "default", { handleKeydown: _ctx.onKeydown });
		}
		var focus_trap_default$1 = _plugin_vue_export_helper_default(focus_trap_vue_vue_type_script_lang_default, [["render", _sfc_render$4]]);
		var buildPopperOptions = (props, modifiers = []) => {
			const { placement, strategy, popperOptions } = props;
			const options = {
				placement,
				strategy,
				...popperOptions,
				modifiers: [...genModifiers(props), ...modifiers]
			};
			deriveExtraModifiers(options, popperOptions?.modifiers);
			return options;
		};
		var unwrapMeasurableEl = ($el) => {
			if (!isClient) return;
			return unrefElement($el);
		};
		function genModifiers(options) {
			const { offset, gpuAcceleration, fallbackPlacements } = options;
			return [
				{
					name: "offset",
					options: { offset: [0, offset ?? 12] }
				},
				{
					name: "preventOverflow",
					options: { padding: {
						top: 0,
						bottom: 0,
						left: 0,
						right: 0
					} }
				},
				{
					name: "flip",
					options: {
						padding: 5,
						fallbackPlacements
					}
				},
				{
					name: "computeStyles",
					options: { gpuAcceleration }
				}
			];
		}
		function deriveExtraModifiers(options, modifiers) {
			if (modifiers) options.modifiers = [...options.modifiers, ...modifiers ?? []];
		}
		var DEFAULT_ARROW_OFFSET = 0;
		var usePopperContent = (props) => {
			const { popperInstanceRef, contentRef, triggerRef, role } = (0, vue.inject)(POPPER_INJECTION_KEY, void 0);
			const arrowRef = (0, vue.ref)();
			const arrowOffset = (0, vue.computed)(() => props.arrowOffset);
			const eventListenerModifier = (0, vue.computed)(() => {
				return {
					name: "eventListeners",
					enabled: !!props.visible
				};
			});
			const arrowModifier = (0, vue.computed)(() => {
				const arrowEl = (0, vue.unref)(arrowRef);
				const offset = (0, vue.unref)(arrowOffset) ?? DEFAULT_ARROW_OFFSET;
				return {
					name: "arrow",
					enabled: !isUndefined$1(arrowEl),
					options: {
						element: arrowEl,
						padding: offset
					}
				};
			});
			const options = (0, vue.computed)(() => {
				return {
					onFirstUpdate: () => {
						update();
					},
					...buildPopperOptions(props, [(0, vue.unref)(arrowModifier), (0, vue.unref)(eventListenerModifier)])
				};
			});
			const computedReference = (0, vue.computed)(() => unwrapMeasurableEl(props.referenceEl) || (0, vue.unref)(triggerRef));
			const { attributes, state, styles, update, forceUpdate, instanceRef } = usePopper(computedReference, contentRef, options);
			(0, vue.watch)(instanceRef, (instance) => popperInstanceRef.value = instance, { flush: "sync" });
			(0, vue.onMounted)(() => {
				(0, vue.watch)(() => (0, vue.unref)(computedReference)?.getBoundingClientRect?.(), () => {
					update();
				});
			});
			let stopResizeObserver;
			(0, vue.watch)(() => props.visible, (visible) => {
				stopResizeObserver?.();
				stopResizeObserver = void 0;
				if (visible) stopResizeObserver = useResizeObserver(contentRef, update).stop;
			});
			(0, vue.onBeforeUnmount)(() => {
				popperInstanceRef.value = void 0;
				stopResizeObserver?.();
				stopResizeObserver = void 0;
			});
			return {
				attributes,
				arrowRef,
				contentRef,
				instanceRef,
				state,
				styles,
				role,
				forceUpdate,
				update
			};
		};
		var usePopperContentDOM = (props, { attributes, styles, role }) => {
			const { nextZIndex } = useZIndex();
			const ns = useNamespace("popper");
			const contentAttrs = (0, vue.computed)(() => (0, vue.unref)(attributes).popper);
			const contentZIndex = (0, vue.ref)(isNumber(props.zIndex) ? props.zIndex : nextZIndex());
			const contentClass = (0, vue.computed)(() => [
				ns.b(),
				ns.is("pure", props.pure),
				ns.is(props.effect),
				props.popperClass
			]);
			const contentStyle = (0, vue.computed)(() => {
				return [
					{ zIndex: (0, vue.unref)(contentZIndex) },
					(0, vue.unref)(styles).popper,
					props.popperStyle || {}
				];
			});
			const ariaModal = (0, vue.computed)(() => role.value === "dialog" ? "false" : void 0);
			const arrowStyle = (0, vue.computed)(() => (0, vue.unref)(styles).arrow || {});
			const updateZIndex = () => {
				contentZIndex.value = isNumber(props.zIndex) ? props.zIndex : nextZIndex();
			};
			return {
				ariaModal,
				arrowStyle,
				contentAttrs,
				contentClass,
				contentStyle,
				contentZIndex,
				updateZIndex
			};
		};
		var usePopperContentFocusTrap = (props, emit) => {
			const trapped = (0, vue.ref)(false);
			const focusStartRef = (0, vue.ref)();
			const onFocusAfterTrapped = () => {
				emit("focus");
			};
			const onFocusAfterReleased = (event) => {
				if (event.detail?.focusReason !== "pointer") {
					focusStartRef.value = "first";
					emit("blur");
				}
			};
			const onFocusInTrap = (event) => {
				if (props.visible && !trapped.value) {
					if (event.target) focusStartRef.value = event.target;
					trapped.value = true;
				}
			};
			const onFocusoutPrevented = (event) => {
				if (!props.trapping) {
					if (event.detail.focusReason === "pointer") event.preventDefault();
					trapped.value = false;
				}
			};
			const onReleaseRequested = () => {
				trapped.value = false;
				emit("close");
			};
			(0, vue.onBeforeUnmount)(() => {
				focusStartRef.value = void 0;
			});
			return {
				focusStartRef,
				trapped,
				onFocusAfterReleased,
				onFocusAfterTrapped,
				onFocusInTrap,
				onFocusoutPrevented,
				onReleaseRequested
			};
		};
		var content_default$1 = (0, vue.defineComponent)({
			name: "ElPopperContent",
			__name: "content",
			props: popperContentProps,
			emits: popperContentEmits,
			setup(__props, { expose: __expose, emit: __emit }) {
				const emit = __emit;
				const props = __props;
				const { focusStartRef, trapped, onFocusAfterReleased, onFocusAfterTrapped, onFocusInTrap, onFocusoutPrevented, onReleaseRequested } = usePopperContentFocusTrap(props, emit);
				const { attributes, arrowRef, contentRef, styles, instanceRef, role, update } = usePopperContent(props);
				const { ariaModal, arrowStyle, contentAttrs, contentClass, contentStyle, updateZIndex } = usePopperContentDOM(props, {
					styles,
					attributes,
					role
				});
				const formItemContext = (0, vue.inject)(formItemContextKey, void 0);
				(0, vue.provide)(POPPER_CONTENT_INJECTION_KEY, {
					arrowStyle,
					arrowRef
				});
				if (formItemContext) (0, vue.provide)(formItemContextKey, {
					...formItemContext,
					addInputId: NOOP,
					removeInputId: NOOP
				});
				let triggerTargetAriaStopWatch = void 0;
				const updatePopper = (shouldUpdateZIndex = true) => {
					update();
					shouldUpdateZIndex && updateZIndex();
				};
				const togglePopperAlive = () => {
					updatePopper(false);
					if (props.visible && props.focusOnShow) trapped.value = true;
					else if (props.visible === false) trapped.value = false;
				};
				(0, vue.onMounted)(() => {
					(0, vue.watch)(() => props.triggerTargetEl, (triggerTargetEl, prevTriggerTargetEl) => {
						triggerTargetAriaStopWatch?.();
						triggerTargetAriaStopWatch = void 0;
						const el = (0, vue.unref)(triggerTargetEl || contentRef.value);
						const prevEl = (0, vue.unref)(prevTriggerTargetEl || contentRef.value);
						if (isElement$1(el)) triggerTargetAriaStopWatch = (0, vue.watch)([
							role,
							() => props.ariaLabel,
							ariaModal,
							() => props.id
						], (watches) => {
							[
								"role",
								"aria-label",
								"aria-modal",
								"id"
							].forEach((key, idx) => {
								isNil(watches[idx]) ? el.removeAttribute(key) : el.setAttribute(key, watches[idx]);
							});
						}, { immediate: true });
						if (prevEl !== el && isElement$1(prevEl)) [
							"role",
							"aria-label",
							"aria-modal",
							"id"
						].forEach((key) => {
							prevEl.removeAttribute(key);
						});
					}, { immediate: true });
					(0, vue.watch)(() => props.visible, togglePopperAlive, { immediate: true });
				});
				(0, vue.onBeforeUnmount)(() => {
					triggerTargetAriaStopWatch?.();
					triggerTargetAriaStopWatch = void 0;
					contentRef.value = void 0;
				});
				__expose({
					popperContentRef: contentRef,
					popperInstanceRef: instanceRef,
					updatePopper,
					contentStyle
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", (0, vue.mergeProps)({
						ref_key: "contentRef",
						ref: contentRef
					}, (0, vue.unref)(contentAttrs), {
						style: (0, vue.unref)(contentStyle),
						class: (0, vue.unref)(contentClass),
						tabindex: "-1",
						onMouseenter: _cache[0] || (_cache[0] = (e) => _ctx.$emit("mouseenter", e)),
						onMouseleave: _cache[1] || (_cache[1] = (e) => _ctx.$emit("mouseleave", e))
					}), [(0, vue.createVNode)((0, vue.unref)(focus_trap_default$1), {
						loop: __props.loop,
						trapped: (0, vue.unref)(trapped),
						"trap-on-focus-in": true,
						"focus-trap-el": (0, vue.unref)(contentRef),
						"focus-start-el": (0, vue.unref)(focusStartRef),
						onFocusAfterTrapped: (0, vue.unref)(onFocusAfterTrapped),
						onFocusAfterReleased: (0, vue.unref)(onFocusAfterReleased),
						onFocusin: (0, vue.unref)(onFocusInTrap),
						onFocusoutPrevented: (0, vue.unref)(onFocusoutPrevented),
						onReleaseRequested: (0, vue.unref)(onReleaseRequested)
					}, {
						default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "default")]),
						_: 3
					}, 8, [
						"loop",
						"trapped",
						"focus-trap-el",
						"focus-start-el",
						"onFocusAfterTrapped",
						"onFocusAfterReleased",
						"onFocusin",
						"onFocusoutPrevented",
						"onReleaseRequested"
					])], 16);
				};
			}
		});
		var ElPopper = withInstall((0, vue.defineComponent)({
			name: "ElPopper",
			inheritAttrs: false,
			__name: "popper",
			props: popperProps,
			setup(__props, { expose: __expose }) {
				const props = __props;
				const popperProvides = {
					triggerRef: (0, vue.ref)(),
					popperInstanceRef: (0, vue.ref)(),
					contentRef: (0, vue.ref)(),
					referenceRef: (0, vue.ref)(),
					role: (0, vue.computed)(() => props.role)
				};
				__expose(popperProvides);
				(0, vue.provide)(POPPER_INJECTION_KEY, popperProvides);
				return (_ctx, _cache) => {
					return (0, vue.renderSlot)(_ctx.$slots, "default");
				};
			}
		}));
		({
			...useDelayedTogglePropsDefaults,
			...popperContentPropsDefaults
		});
		var useTooltipContentProps = buildProps({
			...useDelayedToggleProps,
			...popperContentProps,
			appendTo: { type: definePropType([String, Object]) },
			content: {
				type: String,
				default: ""
			},
			rawContent: Boolean,
			persistent: Boolean,
			visible: {
				type: definePropType(Boolean),
				default: null
			},
			transition: String,
			teleported: {
				type: Boolean,
				default: true
			},
			disabled: Boolean,
			...useAriaProps(["ariaLabel"])
		});
		var useTooltipTriggerProps = buildProps({
			...popperTriggerProps,
			disabled: Boolean,
			trigger: {
				type: definePropType([String, Array]),
				default: "hover"
			},
			triggerKeys: {
				type: definePropType(Array),
				default: () => [
					EVENT_CODE.enter,
					EVENT_CODE.numpadEnter,
					EVENT_CODE.space
				]
			},
			focusOnTarget: Boolean
		});
		var { useModelToggleProps: useTooltipModelToggleProps, useModelToggleEmits: useTooltipModelToggleEmits, useModelToggle: useTooltipModelToggle } = createModelToggleComposable("visible");
		var useTooltipProps = buildProps({
			...popperProps,
			...useTooltipModelToggleProps,
			...useTooltipContentProps,
			...useTooltipTriggerProps,
			...popperArrowProps,
			showArrow: {
				type: Boolean,
				default: true
			}
		});
		var tooltipEmits = [
			...useTooltipModelToggleEmits,
			"before-show",
			"before-hide",
			"show",
			"hide",
			"open",
			"close"
		];
		var TOOLTIP_INJECTION_KEY = Symbol("elTooltip");
		var isTriggerType = (trigger, type) => {
			if (isArray$1(trigger)) return trigger.includes(type);
			return trigger === type;
		};
		var whenTrigger = (trigger, type, handler) => {
			return (e) => {
				isTriggerType((0, vue.unref)(trigger), type) && handler(e);
			};
		};
		var trigger_default = (0, vue.defineComponent)({
			name: "ElTooltipTrigger",
			__name: "trigger",
			props: useTooltipTriggerProps,
			setup(__props, { expose: __expose }) {
				const props = __props;
				const ns = useNamespace("tooltip");
				const { controlled, id, open, onOpen, onClose, onToggle } = (0, vue.inject)(TOOLTIP_INJECTION_KEY, void 0);
				const triggerRef = (0, vue.ref)(null);
				const stopWhenControlledOrDisabled = () => {
					if ((0, vue.unref)(controlled) || props.disabled) return true;
				};
				const trigger = (0, vue.toRef)(props, "trigger");
				const onMouseenter = composeEventHandlers(stopWhenControlledOrDisabled, whenTrigger(trigger, "hover", (e) => {
					onOpen(e);
					if (props.focusOnTarget && e.target) (0, vue.nextTick)(() => {
						focusElement(e.target, { preventScroll: true });
					});
				}));
				const onMouseleave = composeEventHandlers(stopWhenControlledOrDisabled, whenTrigger(trigger, "hover", onClose));
				const onClick = composeEventHandlers(stopWhenControlledOrDisabled, whenTrigger(trigger, "click", (e) => {
					if (e.button === 0) onToggle(e);
				}));
				const onFocus = composeEventHandlers(stopWhenControlledOrDisabled, whenTrigger(trigger, "focus", onOpen));
				const onBlur = composeEventHandlers(stopWhenControlledOrDisabled, whenTrigger(trigger, "focus", onClose));
				const onContextMenu = composeEventHandlers(stopWhenControlledOrDisabled, whenTrigger(trigger, "contextmenu", (e) => {
					e.preventDefault();
					onToggle(e);
				}));
				const onKeydown = composeEventHandlers(stopWhenControlledOrDisabled, (e) => {
					const code = getEventCode(e);
					if (props.triggerKeys.includes(code)) {
						e.preventDefault();
						onToggle(e);
					}
				});
				__expose({ triggerRef });
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(trigger_default$1), {
						id: (0, vue.unref)(id),
						"virtual-ref": __props.virtualRef,
						open: (0, vue.unref)(open),
						"virtual-triggering": __props.virtualTriggering,
						class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("trigger")),
						onBlur: (0, vue.unref)(onBlur),
						onClick: (0, vue.unref)(onClick),
						onContextmenu: (0, vue.unref)(onContextMenu),
						onFocus: (0, vue.unref)(onFocus),
						onMouseenter: (0, vue.unref)(onMouseenter),
						onMouseleave: (0, vue.unref)(onMouseleave),
						onKeydown: (0, vue.unref)(onKeydown)
					}, {
						default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "default")]),
						_: 3
					}, 8, [
						"id",
						"virtual-ref",
						"open",
						"virtual-triggering",
						"class",
						"onBlur",
						"onClick",
						"onContextmenu",
						"onFocus",
						"onMouseenter",
						"onMouseleave",
						"onKeydown"
					]);
				};
			}
		});
		var content_default = (0, vue.defineComponent)({
			name: "ElTooltipContent",
			inheritAttrs: false,
			__name: "content",
			props: useTooltipContentProps,
			setup(__props, { expose: __expose }) {
				const props = __props;
				const { selector } = usePopperContainerId();
				const ns = useNamespace("tooltip");
				const contentRef = (0, vue.ref)();
				const popperContentRef = computedEager(() => contentRef.value?.popperContentRef);
				let stopHandle;
				const { controlled, id, open, trigger, onClose, onOpen, onShow, onHide, onBeforeShow, onBeforeHide } = (0, vue.inject)(TOOLTIP_INJECTION_KEY, void 0);
				const transitionClass = (0, vue.computed)(() => {
					return props.transition || `${ns.namespace.value}-fade-in-linear`;
				});
				const persistentRef = (0, vue.computed)(() => {
					return props.persistent;
				});
				(0, vue.onBeforeUnmount)(() => {
					stopHandle?.();
				});
				const shouldRender = (0, vue.computed)(() => {
					return (0, vue.unref)(persistentRef) ? true : (0, vue.unref)(open);
				});
				const shouldShow = (0, vue.computed)(() => {
					return props.disabled ? false : (0, vue.unref)(open);
				});
				const appendTo = (0, vue.computed)(() => {
					return props.appendTo || selector.value;
				});
				const contentStyle = (0, vue.computed)(() => props.style ?? {});
				const ariaHidden = (0, vue.ref)(true);
				const onTransitionLeave = () => {
					onHide();
					isFocusInsideContent() && focusElement(document.body, { preventScroll: true });
					ariaHidden.value = true;
				};
				const stopWhenControlled = () => {
					if ((0, vue.unref)(controlled)) return true;
				};
				const onContentEnter = composeEventHandlers(stopWhenControlled, () => {
					if (props.enterable && isTriggerType((0, vue.unref)(trigger), "hover")) onOpen();
				});
				const onContentLeave = composeEventHandlers(stopWhenControlled, () => {
					if (isTriggerType((0, vue.unref)(trigger), "hover")) onClose();
				});
				const onBeforeEnter = () => {
					contentRef.value?.updatePopper?.();
					onBeforeShow?.();
				};
				const onBeforeLeave = () => {
					onBeforeHide?.();
				};
				const onAfterShow = () => {
					onShow();
				};
				const onBlur = () => {
					if (!props.virtualTriggering) onClose();
				};
				const isFocusInsideContent = (event) => {
					const popperContent = contentRef.value?.popperContentRef;
					const activeElement = event?.relatedTarget || document.activeElement;
					return popperContent?.contains(activeElement);
				};
				(0, vue.watch)(() => (0, vue.unref)(open), (val) => {
					if (!val) stopHandle?.();
					else {
						ariaHidden.value = false;
						stopHandle = onClickOutside(popperContentRef, () => {
							if ((0, vue.unref)(controlled)) return;
							if (castArray((0, vue.unref)(trigger)).every((item) => {
								return item !== "hover" && item !== "focus";
							})) onClose();
						}, { detectIframe: true });
					}
				}, { flush: "post" });
				__expose({
					contentRef,
					isFocusInsideContent
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createBlock)(vue.Teleport, {
						disabled: !__props.teleported,
						to: appendTo.value
					}, [shouldRender.value || !ariaHidden.value ? ((0, vue.openBlock)(), (0, vue.createBlock)(vue.Transition, {
						key: 0,
						name: transitionClass.value,
						appear: !persistentRef.value,
						onAfterLeave: onTransitionLeave,
						onBeforeEnter,
						onAfterEnter: onAfterShow,
						onBeforeLeave,
						persisted: ""
					}, {
						default: (0, vue.withCtx)(() => [(0, vue.withDirectives)((0, vue.createVNode)((0, vue.unref)(content_default$1), (0, vue.mergeProps)({
							id: (0, vue.unref)(id),
							ref_key: "contentRef",
							ref: contentRef
						}, _ctx.$attrs, {
							"aria-label": __props.ariaLabel,
							"aria-hidden": ariaHidden.value,
							"boundaries-padding": __props.boundariesPadding,
							"fallback-placements": __props.fallbackPlacements,
							"gpu-acceleration": __props.gpuAcceleration,
							offset: __props.offset,
							placement: __props.placement,
							"popper-options": __props.popperOptions,
							"arrow-offset": __props.arrowOffset,
							strategy: __props.strategy,
							effect: __props.effect,
							enterable: __props.enterable,
							pure: __props.pure,
							"popper-class": __props.popperClass,
							"popper-style": [__props.popperStyle, contentStyle.value],
							"reference-el": __props.referenceEl,
							"trigger-target-el": __props.triggerTargetEl,
							visible: shouldShow.value,
							"z-index": __props.zIndex,
							loop: __props.loop,
							onMouseenter: (0, vue.unref)(onContentEnter),
							onMouseleave: (0, vue.unref)(onContentLeave),
							onBlur,
							onClose: (0, vue.unref)(onClose)
						}), {
							default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "default")]),
							_: 3
						}, 16, [
							"id",
							"aria-label",
							"aria-hidden",
							"boundaries-padding",
							"fallback-placements",
							"gpu-acceleration",
							"offset",
							"placement",
							"popper-options",
							"arrow-offset",
							"strategy",
							"effect",
							"enterable",
							"pure",
							"popper-class",
							"popper-style",
							"reference-el",
							"trigger-target-el",
							"visible",
							"z-index",
							"loop",
							"onMouseenter",
							"onMouseleave",
							"onClose"
						]), [[vue.vShow, shouldShow.value]])]),
						_: 3
					}, 8, ["name", "appear"])) : (0, vue.createCommentVNode)("v-if", true)], 8, ["disabled", "to"]);
				};
			}
		});
		var _hoisted_1$27 = ["innerHTML"];
		var _hoisted_2$19 = { key: 1 };
		var ElTooltip = withInstall((0, vue.defineComponent)({
			name: "ElTooltip",
			__name: "tooltip",
			props: useTooltipProps,
			emits: tooltipEmits,
			setup(__props, { expose: __expose, emit: __emit }) {
				const props = __props;
				const emit = __emit;
				usePopperContainer();
				const ns = useNamespace("tooltip");
				const id = useId();
				const popperRef = (0, vue.ref)();
				const contentRef = (0, vue.ref)();
				const updatePopper = () => {
					const popperComponent = (0, vue.unref)(popperRef);
					if (popperComponent) popperComponent.popperInstanceRef?.update();
				};
				const open = (0, vue.ref)(false);
				const toggleReason = (0, vue.ref)();
				const { show, hide, hasUpdateHandler } = useTooltipModelToggle({
					indicator: open,
					toggleReason
				});
				const { onOpen, onClose } = useDelayedToggle({
					showAfter: (0, vue.toRef)(props, "showAfter"),
					hideAfter: (0, vue.toRef)(props, "hideAfter"),
					autoClose: (0, vue.toRef)(props, "autoClose"),
					open: show,
					close: hide
				});
				const controlled = (0, vue.computed)(() => isBoolean(props.visible) && !hasUpdateHandler.value);
				const kls = (0, vue.computed)(() => {
					return [ns.b(), props.popperClass];
				});
				(0, vue.provide)(TOOLTIP_INJECTION_KEY, {
					controlled,
					id,
					open: (0, vue.readonly)(open),
					trigger: (0, vue.toRef)(props, "trigger"),
					onOpen,
					onClose,
					onToggle: (event) => {
						if ((0, vue.unref)(open)) onClose(event);
						else onOpen(event);
					},
					onShow: () => {
						emit("show", toggleReason.value);
					},
					onHide: () => {
						emit("hide", toggleReason.value);
					},
					onBeforeShow: () => {
						emit("before-show", toggleReason.value);
					},
					onBeforeHide: () => {
						emit("before-hide", toggleReason.value);
					},
					updatePopper
				});
				(0, vue.watch)(() => props.disabled, (disabled) => {
					if (disabled && open.value) open.value = false;
					if (!disabled && isBoolean(props.visible)) open.value = props.visible;
				});
				const isFocusInsideContent = (event) => {
					return contentRef.value?.isFocusInsideContent(event);
				};
				(0, vue.onDeactivated)(() => open.value && hide());
				(0, vue.onBeforeUnmount)(() => {
					toggleReason.value = void 0;
				});
				__expose({
					popperRef,
					contentRef,
					isFocusInsideContent,
					updatePopper,
					onOpen,
					onClose,
					hide
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElPopper), {
						ref_key: "popperRef",
						ref: popperRef,
						role: __props.role
					}, {
						default: (0, vue.withCtx)(() => [(0, vue.createVNode)(trigger_default, {
							disabled: __props.disabled,
							trigger: __props.trigger,
							"trigger-keys": __props.triggerKeys,
							"virtual-ref": __props.virtualRef,
							"virtual-triggering": __props.virtualTriggering,
							"focus-on-target": __props.focusOnTarget
						}, {
							default: (0, vue.withCtx)(() => [_ctx.$slots.default ? (0, vue.renderSlot)(_ctx.$slots, "default", { key: 0 }) : (0, vue.createCommentVNode)("v-if", true)]),
							_: 3
						}, 8, [
							"disabled",
							"trigger",
							"trigger-keys",
							"virtual-ref",
							"virtual-triggering",
							"focus-on-target"
						]), (0, vue.createVNode)(content_default, {
							ref_key: "contentRef",
							ref: contentRef,
							"aria-label": __props.ariaLabel,
							"boundaries-padding": __props.boundariesPadding,
							content: __props.content,
							disabled: __props.disabled,
							effect: __props.effect,
							enterable: __props.enterable,
							"fallback-placements": __props.fallbackPlacements,
							"hide-after": __props.hideAfter,
							"gpu-acceleration": __props.gpuAcceleration,
							offset: __props.offset,
							persistent: __props.persistent,
							"popper-class": kls.value,
							"popper-style": __props.popperStyle,
							placement: __props.placement,
							"popper-options": __props.popperOptions,
							"arrow-offset": __props.arrowOffset,
							pure: __props.pure,
							"raw-content": __props.rawContent,
							"reference-el": __props.referenceEl,
							"trigger-target-el": __props.triggerTargetEl,
							"show-after": __props.showAfter,
							strategy: __props.strategy,
							teleported: __props.teleported,
							transition: __props.transition,
							"virtual-triggering": __props.virtualTriggering,
							"z-index": __props.zIndex,
							"append-to": __props.appendTo,
							loop: __props.loop
						}, {
							default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "content", {}, () => [__props.rawContent ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: 0,
								innerHTML: __props.content
							}, null, 8, _hoisted_1$27)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_2$19, (0, vue.toDisplayString)(__props.content), 1))]), __props.showArrow ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(arrow_default), { key: 0 })) : (0, vue.createCommentVNode)("v-if", true)]),
							_: 3
						}, 8, [
							"aria-label",
							"boundaries-padding",
							"content",
							"disabled",
							"effect",
							"enterable",
							"fallback-placements",
							"hide-after",
							"gpu-acceleration",
							"offset",
							"persistent",
							"popper-class",
							"popper-style",
							"placement",
							"popper-options",
							"arrow-offset",
							"pure",
							"raw-content",
							"reference-el",
							"trigger-target-el",
							"show-after",
							"strategy",
							"teleported",
							"transition",
							"virtual-triggering",
							"z-index",
							"append-to",
							"loop"
						])]),
						_: 3
					}, 8, ["role"]);
				};
			}
		}));
		var mutable = (val) => val;
		var inputProps = buildProps({
			id: {
				type: String,
				default: void 0
			},
			size: useSizeProp,
			disabled: {
				type: Boolean,
				default: void 0
			},
			modelValue: {
				type: definePropType([
					String,
					Number,
					Object
				]),
				default: ""
			},
			modelModifiers: {
				type: definePropType(Object),
				default: () => ({})
			},
			maxlength: { type: [String, Number] },
			minlength: { type: [String, Number] },
			type: {
				type: definePropType(String),
				default: "text"
			},
			resize: {
				type: String,
				values: [
					"none",
					"both",
					"horizontal",
					"vertical"
				]
			},
			autosize: {
				type: definePropType([Boolean, Object]),
				default: false
			},
			autocomplete: {
				type: definePropType(String),
				default: "off"
			},
			formatter: { type: Function },
			parser: { type: Function },
			placeholder: { type: String },
			form: { type: String },
			readonly: Boolean,
			clearable: Boolean,
			clearIcon: {
				type: iconPropType,
				default: circle_close_default
			},
			showPassword: Boolean,
			showWordLimit: Boolean,
			wordLimitPosition: {
				type: String,
				values: ["inside", "outside"],
				default: "inside"
			},
			suffixIcon: { type: iconPropType },
			prefixIcon: { type: iconPropType },
			containerRole: {
				type: String,
				default: void 0
			},
			tabindex: {
				type: [String, Number],
				default: 0
			},
			validateEvent: {
				type: Boolean,
				default: true
			},
			inputStyle: {
				type: definePropType([
					Object,
					Array,
					String,
					Boolean
				]),
				default: () => mutable({})
			},
			countGraphemes: { type: definePropType(Function) },
			autofocus: Boolean,
			rows: {
				type: Number,
				default: 2
			},
			...useAriaProps(["ariaLabel"]),
			inputmode: {
				type: definePropType(String),
				default: void 0
			},
			name: String
		});
		var inputEmits = {
			[UPDATE_MODEL_EVENT]: (value) => isString(value),
			input: (value) => isString(value),
			change: (value, evt) => isString(value) && (evt instanceof Event || evt === void 0),
			focus: (evt) => evt instanceof FocusEvent,
			blur: (evt) => evt instanceof FocusEvent,
			clear: (evt) => evt === void 0 || evt instanceof MouseEvent,
			mouseleave: (evt) => evt instanceof MouseEvent,
			mouseenter: (evt) => evt instanceof MouseEvent,
			keydown: (evt) => evt instanceof Event,
			compositionstart: (evt) => evt instanceof CompositionEvent,
			compositionupdate: (evt) => evt instanceof CompositionEvent,
			compositionend: (evt) => evt instanceof CompositionEvent
		};
		(0, vue.markRaw)(circle_close_default);
		var hiddenTextarea = void 0;
		var HIDDEN_STYLE = {
			height: "0",
			visibility: "hidden",
			overflow: isFirefox() ? "" : "hidden",
			position: "absolute",
			"z-index": "-1000",
			top: "0",
			right: "0"
		};
		var CONTEXT_STYLE = [
			"letter-spacing",
			"line-height",
			"padding-top",
			"padding-bottom",
			"font-family",
			"font-weight",
			"font-size",
			"text-rendering",
			"text-transform",
			"width",
			"text-indent",
			"padding-left",
			"padding-right",
			"border-width",
			"box-sizing",
			"word-break"
		];
		var looseToNumber = (val) => {
			const n = Number.parseFloat(val);
			return Number.isNaN(n) ? val : n;
		};
		function calculateNodeStyling(targetElement) {
			const style = window.getComputedStyle(targetElement);
			const boxSizing = style.getPropertyValue("box-sizing");
			const paddingSize = Number.parseFloat(style.getPropertyValue("padding-bottom")) + Number.parseFloat(style.getPropertyValue("padding-top"));
			const borderSize = Number.parseFloat(style.getPropertyValue("border-bottom-width")) + Number.parseFloat(style.getPropertyValue("border-top-width"));
			return {
				contextStyle: CONTEXT_STYLE.map((name) => [name, style.getPropertyValue(name)]),
				paddingSize,
				borderSize,
				boxSizing
			};
		}
		function calcTextareaHeight(targetElement, minRows = 1, maxRows) {
			if (!hiddenTextarea) {
				hiddenTextarea = document.createElement("textarea");
				let hostNode = document.body;
				if (!isFirefox() && targetElement.parentNode) hostNode = targetElement.parentNode;
				hostNode.appendChild(hiddenTextarea);
			}
			const { paddingSize, borderSize, boxSizing, contextStyle } = calculateNodeStyling(targetElement);
			contextStyle.forEach(([key, value]) => hiddenTextarea?.style.setProperty(key, value));
			Object.entries(HIDDEN_STYLE).forEach(([key, value]) => hiddenTextarea?.style.setProperty(key, value, "important"));
			hiddenTextarea.value = targetElement.value || targetElement.placeholder || "";
			let height = hiddenTextarea.scrollHeight;
			const result = {};
			if (boxSizing === "border-box") height = height + borderSize;
			else if (boxSizing === "content-box") height = height - paddingSize;
			hiddenTextarea.value = "";
			const singleRowHeight = hiddenTextarea.scrollHeight - paddingSize;
			if (isNumber(minRows)) {
				let minHeight = singleRowHeight * minRows;
				if (boxSizing === "border-box") minHeight = minHeight + paddingSize + borderSize;
				height = Math.max(minHeight, height);
				result.minHeight = `${minHeight}px`;
			}
			if (isNumber(maxRows)) {
				let maxHeight = singleRowHeight * maxRows;
				if (boxSizing === "border-box") maxHeight = maxHeight + paddingSize + borderSize;
				height = Math.min(maxHeight, height);
			}
			result.height = `${height}px`;
			hiddenTextarea.parentNode?.removeChild(hiddenTextarea);
			hiddenTextarea = void 0;
			return result;
		}
		var _hoisted_1$26 = [
			"id",
			"name",
			"minlength",
			"maxlength",
			"type",
			"disabled",
			"readonly",
			"autocomplete",
			"tabindex",
			"aria-label",
			"placeholder",
			"form",
			"autofocus",
			"role",
			"inputmode"
		];
		var _hoisted_2$18 = ["aria-label"];
		var _hoisted_3$12 = [
			"id",
			"name",
			"minlength",
			"maxlength",
			"tabindex",
			"disabled",
			"readonly",
			"autocomplete",
			"aria-label",
			"placeholder",
			"form",
			"autofocus",
			"rows",
			"role",
			"inputmode"
		];
		var _hoisted_4$9 = ["aria-label"];
		var COMPONENT_NAME$6 = "ElInput";
		var ElInput = withInstall((0, vue.defineComponent)({
			name: COMPONENT_NAME$6,
			inheritAttrs: false,
			__name: "input",
			props: inputProps,
			emits: inputEmits,
			setup(__props, { expose: __expose, emit: __emit }) {
				const props = __props;
				const emit = __emit;
				const rawAttrs = (0, vue.useAttrs)();
				const slots = (0, vue.useSlots)();
				const containerKls = (0, vue.computed)(() => [
					props.type === "textarea" ? nsTextarea.b() : nsInput.b(),
					nsInput.m(inputSize.value),
					nsInput.is("disabled", inputDisabled.value),
					nsInput.is("exceed", inputExceed.value),
					{
						[nsInput.b("group")]: slots.prepend || slots.append,
						[nsInput.m("prefix")]: slots.prefix || props.prefixIcon,
						[nsInput.m("suffix")]: slots.suffix || props.suffixIcon || props.clearable || props.showPassword,
						[nsInput.bm("suffix", "password-clear")]: showClear.value && showPwdVisible.value,
						[nsInput.b("hidden")]: props.type === "hidden"
					},
					rawAttrs.class
				]);
				const wrapperKls = (0, vue.computed)(() => [nsInput.e("wrapper"), nsInput.is("focus", isFocused.value)]);
				const attrs = useAttrs$1();
				const maxlength = (0, vue.computed)(() => props.maxlength?.toString());
				const { form: elForm, formItem: elFormItem } = useFormItem();
				const { inputId } = useFormItemInputId(props, { formItemContext: elFormItem });
				const inputSize = useFormSize();
				const inputDisabled = useFormDisabled();
				const nsInput = useNamespace("input");
				const nsTextarea = useNamespace("textarea");
				const { t } = useLocale();
				const input = (0, vue.shallowRef)();
				const textarea = (0, vue.shallowRef)();
				const hovering = (0, vue.ref)(false);
				const passwordVisible = (0, vue.ref)(false);
				const countStyle = (0, vue.ref)();
				const clearIconStyle = (0, vue.ref)();
				const textareaCalcStyle = (0, vue.shallowRef)(props.inputStyle);
				const saveValue = (0, vue.ref)("");
				let passwordFocusValue;
				const textareaHeight = (0, vue.ref)();
				const _ref = (0, vue.computed)(() => input.value || textarea.value);
				const { wrapperRef, isFocused, handleFocus, handleBlur } = useFocusController(_ref, {
					disabled: inputDisabled,
					afterFocus() {
						if (props.showPassword) passwordFocusValue = _ref.value?.value;
					},
					beforeBlur(event) {
						if (props.showPassword) {
							const target = _ref.value;
							if (event.relatedTarget && target?.parentElement?.contains(event.relatedTarget)) return;
							const value = target?.value;
							if (!isNil(value) && !isNil(passwordFocusValue) && value !== passwordFocusValue) target?.dispatchEvent(new Event("change", { bubbles: true }));
							passwordFocusValue = void 0;
						}
					},
					afterBlur() {
						if (props.validateEvent) elFormItem?.validate?.("blur").catch(NOOP);
					}
				});
				const needStatusIcon = (0, vue.computed)(() => elForm?.statusIcon ?? false);
				const validateState = (0, vue.computed)(() => elFormItem?.validateState || "");
				const validateIcon = (0, vue.computed)(() => validateState.value && ValidateComponentsMap[validateState.value]);
				const passwordIcon = (0, vue.computed)(() => passwordVisible.value ? view_default : hide_default);
				const containerStyle = (0, vue.computed)(() => [rawAttrs.style]);
				const textareaStyle = (0, vue.computed)(() => [
					props.inputStyle,
					textareaCalcStyle.value,
					{ resize: props.resize },
					textareaHeight.value ? { height: textareaHeight.value } : void 0
				]);
				const nativeInputValue = (0, vue.computed)(() => isNil(props.modelValue) ? "" : String(props.modelValue));
				const renderClear = (0, vue.computed)(() => props.clearable && !inputDisabled.value && !props.readonly);
				const showClear = (0, vue.computed)(() => renderClear.value && !!nativeInputValue.value && (isFocused.value || hovering.value));
				const renderPassword = (0, vue.computed)(() => props.showPassword && !inputDisabled.value);
				const showPwdVisible = (0, vue.computed)(() => renderPassword.value && !!nativeInputValue.value);
				const isWordLimitVisible = (0, vue.computed)(() => props.showWordLimit && !!maxlength.value && (props.type === "text" || props.type === "textarea") && !inputDisabled.value && !props.readonly && !props.showPassword);
				const textLength = (0, vue.computed)(() => {
					if (props.countGraphemes && props.showWordLimit) return props.countGraphemes(nativeInputValue.value);
					return nativeInputValue.value.length;
				});
				const wordLimitLabel = (0, vue.computed)(() => t("el.input.characters", {
					count: textLength.value,
					max: maxlength.value ?? ""
				}));
				const inputExceed = (0, vue.computed)(() => !!isWordLimitVisible.value && textLength.value > Number(maxlength.value));
				const suffixVisible = (0, vue.computed)(() => !!slots.suffix || !!props.suffixIcon || props.clearable || props.showPassword || isWordLimitVisible.value || !!validateState.value && needStatusIcon.value);
				const hasModelModifiers = (0, vue.computed)(() => !!Object.keys(props.modelModifiers).length);
				const [recordCursor, setCursor] = useCursor(input);
				let rAFId;
				useResizeObserver(textarea, (entries) => {
					onceInitSizeTextarea();
					if (!isWordLimitVisible.value && !renderClear.value || props.resize !== "both" && props.resize !== "horizontal") return;
					const { width } = entries[0].target.getBoundingClientRect();
					const updateStyle = () => {
						rAFId = void 0;
						countStyle.value = { right: `calc(100% - ${width - 10}px)` };
						clearIconStyle.value = { right: `calc(100% - ${width - 11}px)` };
					};
					rAFId && cAF(rAFId);
					rAFId = rAF(updateStyle);
				});
				const resizeTextarea = () => {
					const { type, autosize } = props;
					if (!isClient || type !== "textarea" || !textarea.value) return;
					if (autosize) {
						const minRows = isObject$2(autosize) ? autosize.minRows : void 0;
						const maxRows = isObject$2(autosize) ? autosize.maxRows : void 0;
						const textareaStyle = calcTextareaHeight(textarea.value, minRows, maxRows);
						textareaCalcStyle.value = {
							overflowY: "hidden",
							...textareaStyle
						};
						(0, vue.nextTick)(() => {
							textarea.value.offsetHeight;
							textareaCalcStyle.value = textareaStyle;
						});
					} else textareaCalcStyle.value = { minHeight: calcTextareaHeight(textarea.value).minHeight };
				};
				const createOnceInitResize = (resizeTextarea) => {
					let isInit = false;
					return () => {
						if (isInit || !props.autosize) {
							if (props.resize !== "none") setTimeout(() => {
								textareaHeight.value = textarea.value?.style.height;
							});
							return;
						}
						if (!(textarea.value?.offsetParent === null)) {
							setTimeout(resizeTextarea);
							isInit = true;
						}
					};
				};
				const onceInitSizeTextarea = createOnceInitResize(resizeTextarea);
				const setNativeInputValue = () => {
					const input = _ref.value;
					const formatterValue = props.formatter ? props.formatter(nativeInputValue.value) : nativeInputValue.value;
					if (!input || input.value === formatterValue || props.type === "file") return;
					input.value = formatterValue;
				};
				const formatValue = (value) => {
					const { trim, number } = props.modelModifiers;
					if (trim) value = value.trim();
					if (number) value = `${looseToNumber(value)}`;
					if (props.formatter && props.parser) value = props.parser(value);
					return value;
				};
				const handleInput = async (event) => {
					if (isComposing.value) return;
					const { lazy } = props.modelModifiers;
					let { value } = event.target;
					let shouldForceNativeUpdate = false;
					if (lazy) {
						emit(INPUT_EVENT, value);
						return;
					}
					value = formatValue(value);
					if (props.countGraphemes && maxlength.value != null) {
						const limit = Number(maxlength.value);
						const graphemes = props.countGraphemes(value);
						const saveGraphemes = props.countGraphemes(saveValue.value);
						if (graphemes > limit && graphemes > saveGraphemes) {
							if (saveGraphemes > limit) {
								value = saveValue.value;
								shouldForceNativeUpdate = true;
							} else {
								const prevValue = saveValue.value;
								const nextValue = value;
								let prefixLen = 0;
								while (prefixLen < prevValue.length && prefixLen < nextValue.length && prevValue[prefixLen] === nextValue[prefixLen]) prefixLen++;
								let prevSuffixIndex = prevValue.length;
								let nextSuffixIndex = nextValue.length;
								while (prevSuffixIndex > prefixLen && nextSuffixIndex > prefixLen && prevValue[prevSuffixIndex - 1] === nextValue[nextSuffixIndex - 1]) {
									prevSuffixIndex--;
									nextSuffixIndex--;
								}
								const before = nextValue.slice(0, prefixLen);
								const removed = prevValue.slice(prefixLen, prevSuffixIndex);
								const inserted = nextValue.slice(prefixLen, nextSuffixIndex);
								const after = nextValue.slice(nextSuffixIndex);
								const baseCount = saveGraphemes - props.countGraphemes(removed);
								const availableInserted = Math.max(0, limit - baseCount);
								let acceptedInserted = "";
								if (availableInserted > 0) {
									if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
										const segmenter = new Intl.Segmenter(void 0, { granularity: "grapheme" });
										for (const { segment } of segmenter.segment(inserted)) {
											const candidate = acceptedInserted + segment;
											if (props.countGraphemes(candidate) > availableInserted) break;
											acceptedInserted = candidate;
										}
									} else for (const char of Array.from(inserted)) {
										const candidate = acceptedInserted + char;
										if (props.countGraphemes(candidate) > availableInserted) break;
										acceptedInserted = candidate;
									}
								}
								value = before + acceptedInserted + after;
								shouldForceNativeUpdate = true;
							}
						}
					}
					if (String(value) === nativeInputValue.value) {
						if (props.formatter || shouldForceNativeUpdate) {
							const target = event.target;
							const blockedValue = target.value;
							const selectionStart = target.selectionStart;
							const selectionEnd = target.selectionEnd;
							setNativeInputValue();
							if (shouldForceNativeUpdate && _ref.value && selectionStart != null && selectionEnd != null) {
								const restoredValue = _ref.value.value;
								const afterTxt = blockedValue.slice(Math.max(0, selectionEnd));
								let caretPos = Math.min(selectionStart, restoredValue.length);
								if (afterTxt && restoredValue.endsWith(afterTxt)) caretPos = restoredValue.length - afterTxt.length;
								_ref.value.setSelectionRange(caretPos, caretPos);
							}
						}
						return;
					}
					saveValue.value = value;
					recordCursor();
					emit(UPDATE_MODEL_EVENT, value);
					emit(INPUT_EVENT, value);
					await (0, vue.nextTick)();
					if (props.formatter && props.parser || !hasModelModifiers.value) setNativeInputValue();
					setCursor();
				};
				const handleChange = async (event) => {
					let { value } = event.target;
					if (props.showPassword) passwordFocusValue = value;
					value = formatValue(value);
					if (props.modelModifiers.lazy) emit(UPDATE_MODEL_EVENT, value);
					emit(CHANGE_EVENT, value, event);
					await (0, vue.nextTick)();
					setNativeInputValue();
				};
				const { isComposing, handleCompositionStart, handleCompositionUpdate, handleCompositionEnd } = useComposition({
					emit,
					afterComposition: handleInput
				});
				const handlePasswordVisible = () => {
					passwordVisible.value = !passwordVisible.value;
				};
				const focus = () => _ref.value?.focus();
				const blur = () => _ref.value?.blur();
				const handleMouseLeave = (evt) => {
					hovering.value = false;
					emit("mouseleave", evt);
				};
				const handleMouseEnter = (evt) => {
					hovering.value = true;
					emit("mouseenter", evt);
				};
				const handleKeydown = (evt) => {
					emit("keydown", evt);
				};
				const select = () => {
					_ref.value?.select();
				};
				const clear = (evt) => {
					emit(UPDATE_MODEL_EVENT, "");
					passwordFocusValue = "";
					emit(CHANGE_EVENT, "");
					emit("clear", evt);
					emit(INPUT_EVENT, "");
				};
				(0, vue.watch)(() => props.modelValue, () => {
					(0, vue.nextTick)(() => {
						resizeTextarea();
						if (props.autosize) textareaHeight.value = void 0;
					});
					if (props.validateEvent) elFormItem?.validate?.("change").catch(NOOP);
				});
				(0, vue.watch)(() => nativeInputValue.value, (val) => {
					saveValue.value = val;
				}, { immediate: true });
				(0, vue.watch)(nativeInputValue, (newValue) => {
					if (!_ref.value) return;
					const { trim, number } = props.modelModifiers;
					const elValue = _ref.value.value;
					const displayValue = (number || props.type === "number") && !/^0\d/.test(elValue) ? `${looseToNumber(elValue)}` : elValue;
					if (displayValue === newValue) return;
					if (document.activeElement === _ref.value && _ref.value.type !== "range") {
						if (trim && displayValue.trim() === newValue) return;
					}
					setNativeInputValue();
				});
				(0, vue.watch)(() => props.type, async () => {
					await (0, vue.nextTick)();
					setNativeInputValue();
					resizeTextarea();
				});
				(0, vue.onMounted)(() => {
					if (!props.formatter && props.parser) debugWarn(COMPONENT_NAME$6, "If you set the parser, you also need to set the formatter.");
					setNativeInputValue();
					(0, vue.nextTick)(resizeTextarea);
				});
				(0, vue.onBeforeUnmount)(() => {
					rAFId && cAF(rAFId);
				});
				__expose({
					input,
					textarea,
					ref: _ref,
					textareaStyle,
					autosize: (0, vue.toRef)(props, "autosize"),
					isComposing,
					passwordVisible,
					focus,
					blur,
					select,
					clear,
					resizeTextarea
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						class: (0, vue.normalizeClass)([containerKls.value, {
							[(0, vue.unref)(nsInput).bm("group", "append")]: _ctx.$slots.append,
							[(0, vue.unref)(nsInput).bm("group", "prepend")]: _ctx.$slots.prepend
						}]),
						style: (0, vue.normalizeStyle)(containerStyle.value),
						onMouseenter: handleMouseEnter,
						onMouseleave: handleMouseLeave
					}, [(0, vue.createCommentVNode)(" input "), __props.type !== "textarea" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
						(0, vue.createCommentVNode)(" prepend slot "),
						_ctx.$slots.prepend ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 0,
							class: (0, vue.normalizeClass)((0, vue.unref)(nsInput).be("group", "prepend"))
						}, [(0, vue.renderSlot)(_ctx.$slots, "prepend")], 2)) : (0, vue.createCommentVNode)("v-if", true),
						(0, vue.createElementVNode)("div", {
							ref_key: "wrapperRef",
							ref: wrapperRef,
							class: (0, vue.normalizeClass)(wrapperKls.value)
						}, [
							(0, vue.createCommentVNode)(" prefix slot "),
							_ctx.$slots.prefix || __props.prefixIcon ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: 0,
								class: (0, vue.normalizeClass)((0, vue.unref)(nsInput).e("prefix"))
							}, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)((0, vue.unref)(nsInput).e("prefix-inner")) }, [(0, vue.renderSlot)(_ctx.$slots, "prefix"), __props.prefixIcon ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), {
								key: 0,
								class: (0, vue.normalizeClass)((0, vue.unref)(nsInput).e("icon"))
							}, {
								default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.prefixIcon)))]),
								_: 1
							}, 8, ["class"])) : (0, vue.createCommentVNode)("v-if", true)], 2)], 2)) : (0, vue.createCommentVNode)("v-if", true),
							(0, vue.createElementVNode)("input", (0, vue.mergeProps)({
								id: (0, vue.unref)(inputId),
								ref_key: "input",
								ref: input,
								class: (0, vue.unref)(nsInput).e("inner")
							}, (0, vue.unref)(attrs), {
								name: __props.name,
								minlength: __props.countGraphemes ? void 0 : __props.minlength,
								maxlength: __props.countGraphemes ? void 0 : maxlength.value,
								type: __props.showPassword ? passwordVisible.value ? "text" : "password" : __props.type,
								disabled: (0, vue.unref)(inputDisabled),
								readonly: __props.readonly,
								autocomplete: __props.autocomplete,
								tabindex: __props.tabindex,
								"aria-label": __props.ariaLabel,
								placeholder: __props.placeholder,
								style: __props.inputStyle,
								form: __props.form,
								autofocus: __props.autofocus,
								role: __props.containerRole,
								inputmode: __props.inputmode,
								onCompositionstart: _cache[0] || (_cache[0] = (...args) => (0, vue.unref)(handleCompositionStart) && (0, vue.unref)(handleCompositionStart)(...args)),
								onCompositionupdate: _cache[1] || (_cache[1] = (...args) => (0, vue.unref)(handleCompositionUpdate) && (0, vue.unref)(handleCompositionUpdate)(...args)),
								onCompositionend: _cache[2] || (_cache[2] = (...args) => (0, vue.unref)(handleCompositionEnd) && (0, vue.unref)(handleCompositionEnd)(...args)),
								onInput: handleInput,
								onChange: handleChange,
								onKeydown: handleKeydown
							}), null, 16, _hoisted_1$26),
							(0, vue.createCommentVNode)(" suffix slot "),
							suffixVisible.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: 1,
								class: (0, vue.normalizeClass)((0, vue.unref)(nsInput).e("suffix"))
							}, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)((0, vue.unref)(nsInput).e("suffix-inner")) }, [
								renderClear.value ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), {
									key: 0,
									class: (0, vue.normalizeClass)([(0, vue.unref)(nsInput).e("icon"), (0, vue.unref)(nsInput).e("clear")]),
									style: (0, vue.normalizeStyle)({ visibility: showClear.value ? "visible" : "hidden" }),
									onMousedown: (0, vue.withModifiers)((0, vue.unref)(NOOP), ["prevent"]),
									onClick: clear
								}, {
									default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.clearIcon)))]),
									_: 1
								}, 8, [
									"class",
									"style",
									"onMousedown"
								])) : (0, vue.createCommentVNode)("v-if", true),
								!showClear.value || !showPwdVisible.value || !isWordLimitVisible.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.renderSlot)(_ctx.$slots, "suffix"), __props.suffixIcon ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), {
									key: 0,
									class: (0, vue.normalizeClass)((0, vue.unref)(nsInput).e("icon"))
								}, {
									default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.suffixIcon)))]),
									_: 1
								}, 8, ["class"])) : (0, vue.createCommentVNode)("v-if", true)], 64)) : (0, vue.createCommentVNode)("v-if", true),
								renderPassword.value ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), {
									key: 2,
									class: (0, vue.normalizeClass)([(0, vue.unref)(nsInput).e("icon"), (0, vue.unref)(nsInput).e("password")]),
									style: (0, vue.normalizeStyle)({ visibility: showPwdVisible.value ? "visible" : "hidden" }),
									onClick: handlePasswordVisible,
									onMousedown: (0, vue.withModifiers)((0, vue.unref)(NOOP), ["prevent"]),
									onMouseup: (0, vue.withModifiers)((0, vue.unref)(NOOP), ["prevent"])
								}, {
									default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "password-icon", { visible: passwordVisible.value }, () => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(passwordIcon.value)))])]),
									_: 3
								}, 8, [
									"class",
									"style",
									"onMousedown",
									"onMouseup"
								])) : (0, vue.createCommentVNode)("v-if", true),
								isWordLimitVisible.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: 3,
									class: (0, vue.normalizeClass)([(0, vue.unref)(nsInput).e("count"), (0, vue.unref)(nsInput).is("outside", __props.wordLimitPosition === "outside")]),
									"aria-label": wordLimitLabel.value,
									role: "status"
								}, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)((0, vue.unref)(nsInput).e("count-inner")) }, (0, vue.toDisplayString)(textLength.value) + " / " + (0, vue.toDisplayString)(maxlength.value), 3)], 10, _hoisted_2$18)) : (0, vue.createCommentVNode)("v-if", true),
								validateState.value && validateIcon.value && needStatusIcon.value ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), {
									key: 4,
									class: (0, vue.normalizeClass)([
										(0, vue.unref)(nsInput).e("icon"),
										(0, vue.unref)(nsInput).e("validateIcon"),
										(0, vue.unref)(nsInput).is("loading", validateState.value === "validating")
									])
								}, {
									default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(validateIcon.value)))]),
									_: 1
								}, 8, ["class"])) : (0, vue.createCommentVNode)("v-if", true)
							], 2)], 2)) : (0, vue.createCommentVNode)("v-if", true)
						], 2),
						(0, vue.createCommentVNode)(" append slot "),
						_ctx.$slots.append ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 1,
							class: (0, vue.normalizeClass)((0, vue.unref)(nsInput).be("group", "append"))
						}, [(0, vue.renderSlot)(_ctx.$slots, "append")], 2)) : (0, vue.createCommentVNode)("v-if", true)
					], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [
						(0, vue.createCommentVNode)(" textarea "),
						(0, vue.createElementVNode)("textarea", (0, vue.mergeProps)({
							id: (0, vue.unref)(inputId),
							ref_key: "textarea",
							ref: textarea,
							class: [
								(0, vue.unref)(nsTextarea).e("inner"),
								(0, vue.unref)(nsInput).is("focus", (0, vue.unref)(isFocused)),
								(0, vue.unref)(nsTextarea).is("clearable", __props.clearable)
							]
						}, (0, vue.unref)(attrs), {
							name: __props.name,
							minlength: __props.countGraphemes ? void 0 : __props.minlength,
							maxlength: __props.countGraphemes ? void 0 : maxlength.value,
							tabindex: __props.tabindex,
							disabled: (0, vue.unref)(inputDisabled),
							readonly: __props.readonly,
							autocomplete: __props.autocomplete,
							style: textareaStyle.value,
							"aria-label": __props.ariaLabel,
							placeholder: __props.placeholder,
							form: __props.form,
							autofocus: __props.autofocus,
							rows: __props.rows,
							role: __props.containerRole,
							inputmode: __props.inputmode,
							onCompositionstart: _cache[3] || (_cache[3] = (...args) => (0, vue.unref)(handleCompositionStart) && (0, vue.unref)(handleCompositionStart)(...args)),
							onCompositionupdate: _cache[4] || (_cache[4] = (...args) => (0, vue.unref)(handleCompositionUpdate) && (0, vue.unref)(handleCompositionUpdate)(...args)),
							onCompositionend: _cache[5] || (_cache[5] = (...args) => (0, vue.unref)(handleCompositionEnd) && (0, vue.unref)(handleCompositionEnd)(...args)),
							onInput: handleInput,
							onFocus: _cache[6] || (_cache[6] = (...args) => (0, vue.unref)(handleFocus) && (0, vue.unref)(handleFocus)(...args)),
							onBlur: _cache[7] || (_cache[7] = (...args) => (0, vue.unref)(handleBlur) && (0, vue.unref)(handleBlur)(...args)),
							onChange: handleChange,
							onKeydown: handleKeydown
						}), null, 16, _hoisted_3$12),
						showClear.value ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), {
							key: 0,
							class: (0, vue.normalizeClass)([(0, vue.unref)(nsTextarea).e("icon"), (0, vue.unref)(nsTextarea).e("clear")]),
							style: (0, vue.normalizeStyle)(clearIconStyle.value),
							onMousedown: (0, vue.withModifiers)((0, vue.unref)(NOOP), ["prevent"]),
							onClick: clear
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.clearIcon)))]),
							_: 1
						}, 8, [
							"class",
							"style",
							"onMousedown"
						])) : (0, vue.createCommentVNode)("v-if", true),
						isWordLimitVisible.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 1,
							style: (0, vue.normalizeStyle)(countStyle.value),
							class: (0, vue.normalizeClass)([(0, vue.unref)(nsInput).e("count"), (0, vue.unref)(nsInput).is("outside", __props.wordLimitPosition === "outside")]),
							"aria-label": wordLimitLabel.value,
							role: "status"
						}, (0, vue.toDisplayString)(textLength.value) + " / " + (0, vue.toDisplayString)(maxlength.value), 15, _hoisted_4$9)) : (0, vue.createCommentVNode)("v-if", true)
					], 64))], 38);
				};
			}
		}));
		var scrollbarProps = buildProps({
			distance: {
				type: Number,
				default: 0
			},
			height: {
				type: [String, Number],
				default: ""
			},
			maxHeight: {
				type: [String, Number],
				default: ""
			},
			native: Boolean,
			wrapStyle: {
				type: definePropType([
					String,
					Object,
					Array,
					Boolean
				]),
				default: ""
			},
			wrapClass: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: ""
			},
			viewClass: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: ""
			},
			viewStyle: {
				type: definePropType([
					String,
					Object,
					Array,
					Boolean
				]),
				default: ""
			},
			noresize: Boolean,
			tag: {
				type: String,
				default: "div"
			},
			always: Boolean,
			mask: {
				type: [Boolean, String],
				values: [
					true,
					false,
					"top",
					"bottom",
					"left",
					"right"
				],
				default: false
			},
			minSize: {
				type: Number,
				default: 20
			},
			tabindex: {
				type: [String, Number],
				default: void 0
			},
			id: String,
			role: String,
			...useAriaProps(["ariaLabel", "ariaOrientation"])
		});
		var scrollbarEmits = {
			"end-reached": (direction) => [
				"left",
				"right",
				"top",
				"bottom"
			].includes(direction),
			scroll: ({ scrollTop, scrollLeft }) => [scrollTop, scrollLeft].every(isNumber)
		};
		var BAR_MAP = {
			vertical: {
				offset: "offsetHeight",
				scroll: "scrollTop",
				scrollSize: "scrollHeight",
				size: "height",
				key: "vertical",
				axis: "Y",
				client: "clientY",
				direction: "top"
			},
			horizontal: {
				offset: "offsetWidth",
				scroll: "scrollLeft",
				scrollSize: "scrollWidth",
				size: "width",
				key: "horizontal",
				axis: "X",
				client: "clientX",
				direction: "left"
			}
		};
		var renderThumbStyle = ({ move, size, bar }) => ({
			[bar.size]: size,
			transform: `translate${bar.axis}(${move}%)`
		});
		var thumbProps = buildProps({
			vertical: Boolean,
			size: String,
			move: Number,
			ratio: {
				type: Number,
				required: true
			},
			always: Boolean
		});
		var scrollbarContextKey = Symbol("scrollbarContextKey");
		function isGreaterThan(a, b, epsilon = .03) {
			return a - b > epsilon;
		}
		var barProps = buildProps({
			always: {
				type: Boolean,
				default: true
			},
			minSize: {
				type: Number,
				required: true
			}
		});
		var COMPONENT_NAME$5 = "Thumb";
		var thumb_default = (0, vue.defineComponent)({
			__name: "thumb",
			props: thumbProps,
			setup(__props) {
				const props = __props;
				const scrollbar = (0, vue.inject)(scrollbarContextKey);
				const ns = useNamespace("scrollbar");
				if (!scrollbar) throwError(COMPONENT_NAME$5, "can not inject scrollbar context");
				const instance = (0, vue.ref)();
				const thumb = (0, vue.ref)();
				const thumbState = (0, vue.ref)({});
				const visible = (0, vue.ref)(false);
				let cursorDown = false;
				let cursorLeave = false;
				let baseScrollHeight = 0;
				let baseScrollWidth = 0;
				let originalOnSelectStart = isClient ? document.onselectstart : null;
				const bar = (0, vue.computed)(() => BAR_MAP[props.vertical ? "vertical" : "horizontal"]);
				const thumbStyle = (0, vue.computed)(() => renderThumbStyle({
					size: props.size,
					move: props.move,
					bar: bar.value
				}));
				const offsetRatio = (0, vue.computed)(() => instance.value[bar.value.offset] ** 2 / scrollbar.wrapElement[bar.value.scrollSize] / props.ratio / thumb.value[bar.value.offset]);
				const getScale = () => {
					const { x, y } = platform.getScale(instance.value);
					return props.vertical ? y : x;
				};
				const clickThumbHandler = (e) => {
					e.stopPropagation();
					if (e.ctrlKey || [1, 2].includes(e.button)) return;
					window.getSelection()?.removeAllRanges();
					startDrag(e);
					const el = e.currentTarget;
					if (!el) return;
					thumbState.value[bar.value.axis] = el[bar.value.offset] - (e[bar.value.client] - el.getBoundingClientRect()[bar.value.direction]) / getScale();
				};
				const clickTrackHandler = (e) => {
					if (!thumb.value || !instance.value || !scrollbar.wrapElement) return;
					const thumbPositionPercentage = (Math.abs(e.target.getBoundingClientRect()[bar.value.direction] - e[bar.value.client]) / getScale() - thumb.value[bar.value.offset] / 2) * 100 * offsetRatio.value / instance.value[bar.value.offset];
					scrollbar.wrapElement[bar.value.scroll] = thumbPositionPercentage * scrollbar.wrapElement[bar.value.scrollSize] / 100;
				};
				const startDrag = (e) => {
					e.stopImmediatePropagation();
					cursorDown = true;
					baseScrollHeight = scrollbar.wrapElement.scrollHeight;
					baseScrollWidth = scrollbar.wrapElement.scrollWidth;
					document.addEventListener("mousemove", mouseMoveDocumentHandler);
					document.addEventListener("mouseup", mouseUpDocumentHandler);
					originalOnSelectStart = document.onselectstart;
					document.onselectstart = () => false;
				};
				const mouseMoveDocumentHandler = (e) => {
					if (!instance.value || !thumb.value) return;
					if (cursorDown === false) return;
					const prevPage = thumbState.value[bar.value.axis];
					if (!prevPage) return;
					const thumbPositionPercentage = ((e[bar.value.client] - instance.value.getBoundingClientRect()[bar.value.direction]) / getScale() - (thumb.value[bar.value.offset] - prevPage)) * 100 * offsetRatio.value / instance.value[bar.value.offset];
					if (bar.value.scroll === "scrollLeft") scrollbar.wrapElement[bar.value.scroll] = thumbPositionPercentage * baseScrollWidth / 100;
					else scrollbar.wrapElement[bar.value.scroll] = thumbPositionPercentage * baseScrollHeight / 100;
				};
				const mouseUpDocumentHandler = () => {
					cursorDown = false;
					thumbState.value[bar.value.axis] = 0;
					document.removeEventListener("mousemove", mouseMoveDocumentHandler);
					document.removeEventListener("mouseup", mouseUpDocumentHandler);
					restoreOnselectstart();
					if (cursorLeave) visible.value = false;
				};
				const mouseMoveScrollbarHandler = () => {
					cursorLeave = false;
					visible.value = !!props.size;
				};
				const mouseLeaveScrollbarHandler = () => {
					cursorLeave = true;
					visible.value = cursorDown;
				};
				(0, vue.onBeforeUnmount)(() => {
					restoreOnselectstart();
					document.removeEventListener("mouseup", mouseUpDocumentHandler);
				});
				const restoreOnselectstart = () => {
					if (document.onselectstart !== originalOnSelectStart) document.onselectstart = originalOnSelectStart;
				};
				useEventListener((0, vue.toRef)(scrollbar, "scrollbarElement"), "mousemove", mouseMoveScrollbarHandler);
				useEventListener((0, vue.toRef)(scrollbar, "scrollbarElement"), "mouseleave", mouseLeaveScrollbarHandler);
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createBlock)(vue.Transition, {
						name: (0, vue.unref)(ns).b("fade"),
						persisted: ""
					}, {
						default: (0, vue.withCtx)(() => [(0, vue.withDirectives)((0, vue.createElementVNode)("div", {
							ref_key: "instance",
							ref: instance,
							class: (0, vue.normalizeClass)([(0, vue.unref)(ns).e("bar"), (0, vue.unref)(ns).is(bar.value.key)]),
							onMousedown: clickTrackHandler,
							onClick: _cache[0] || (_cache[0] = (0, vue.withModifiers)(() => {}, ["stop"]))
						}, [(0, vue.createElementVNode)("div", {
							ref_key: "thumb",
							ref: thumb,
							class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("thumb")),
							style: (0, vue.normalizeStyle)(thumbStyle.value),
							onMousedown: clickThumbHandler
						}, null, 38)], 34), [[vue.vShow, __props.always || visible.value]])]),
						_: 1
					}, 8, ["name"]);
				};
			}
		});
		var bar_default = (0, vue.defineComponent)({
			__name: "bar",
			props: barProps,
			setup(__props, { expose: __expose }) {
				const props = __props;
				const scrollbar = (0, vue.inject)(scrollbarContextKey);
				const moveX = (0, vue.ref)(0);
				const moveY = (0, vue.ref)(0);
				const sizeWidth = (0, vue.ref)("");
				const sizeHeight = (0, vue.ref)("");
				const ratioY = (0, vue.ref)(1);
				const ratioX = (0, vue.ref)(1);
				const handleScroll = (wrap) => {
					if (wrap) {
						const offsetHeight = wrap.offsetHeight - 4;
						const offsetWidth = wrap.offsetWidth - 4;
						moveY.value = wrap.scrollTop * 100 / offsetHeight * ratioY.value;
						moveX.value = wrap.scrollLeft * 100 / offsetWidth * ratioX.value;
					}
				};
				const update = () => {
					const wrap = scrollbar?.wrapElement;
					if (!wrap) return;
					const offsetHeight = wrap.offsetHeight - 4;
					const offsetWidth = wrap.offsetWidth - 4;
					const originalHeight = offsetHeight ** 2 / wrap.scrollHeight;
					const originalWidth = offsetWidth ** 2 / wrap.scrollWidth;
					const height = Math.max(originalHeight, props.minSize);
					const width = Math.max(originalWidth, props.minSize);
					ratioY.value = originalHeight / (offsetHeight - originalHeight) / (height / (offsetHeight - height));
					ratioX.value = originalWidth / (offsetWidth - originalWidth) / (width / (offsetWidth - width));
					sizeHeight.value = height + 4 < offsetHeight ? `${height}px` : "";
					sizeWidth.value = width + 4 < offsetWidth ? `${width}px` : "";
				};
				__expose({
					handleScroll,
					update
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, [(0, vue.createVNode)(thumb_default, {
						move: moveX.value,
						ratio: ratioX.value,
						size: sizeWidth.value,
						always: __props.always
					}, null, 8, [
						"move",
						"ratio",
						"size",
						"always"
					]), (0, vue.createVNode)(thumb_default, {
						move: moveY.value,
						ratio: ratioY.value,
						size: sizeHeight.value,
						vertical: "",
						always: __props.always
					}, null, 8, [
						"move",
						"ratio",
						"size",
						"always"
					])], 64);
				};
			}
		});
		var cachedRTLResult = null;
		function getRTLOffsetType(recalculate = false) {
			if (!isClient) return "negative";
			if (cachedRTLResult === null || recalculate) {
				const outerDiv = document.createElement("div");
				const outerStyle = outerDiv.style;
				outerStyle.width = "50px";
				outerStyle.height = "50px";
				outerStyle.overflow = "scroll";
				outerStyle.direction = "rtl";
				outerStyle.position = "absolute";
				outerStyle.visibility = "hidden";
				outerStyle.top = "-9999px";
				const innerDiv = document.createElement("div");
				const innerStyle = innerDiv.style;
				innerStyle.width = "100px";
				innerStyle.height = "100px";
				outerDiv.appendChild(innerDiv);
				document.body.appendChild(outerDiv);
				if (outerDiv.scrollLeft > 0) cachedRTLResult = "positive-descending";
				else {
					outerDiv.scrollLeft = 1;
					cachedRTLResult = outerDiv.scrollLeft === 0 ? "negative" : "positive-ascending";
				}
				document.body.removeChild(outerDiv);
			}
			return cachedRTLResult;
		}
		var mask_default = (0, vue.defineComponent)({
			__name: "mask",
			props: { mask: {
				type: [Boolean, String],
				required: true
			} },
			setup(__props, { expose: __expose }) {
				const ns = useNamespace("scrollbar");
				const scrollbar = (0, vue.inject)(scrollbarContextKey);
				const edges = [
					"top",
					"bottom",
					"left",
					"right"
				];
				const visible = (0, vue.shallowReactive)({
					top: false,
					bottom: false,
					left: false,
					right: false
				});
				const styles = (0, vue.shallowRef)({});
				const handleScroll = () => {
					const wrap = scrollbar.wrapElement;
					if (!wrap) return;
					const { clientHeight, scrollHeight, scrollTop, clientWidth, scrollWidth, scrollLeft } = wrap;
					const maxTop = scrollHeight - clientHeight;
					const maxLeft = scrollWidth - clientWidth;
					const hasVerticalOverflow = clientHeight > 0 && maxTop > 1;
					const hasHorizontalOverflow = clientWidth > 0 && maxLeft > 1;
					let left = scrollLeft;
					if (hasHorizontalOverflow && getStyle(wrap, "direction") === "rtl") switch (getRTLOffsetType()) {
						case "negative":
							left = maxLeft + scrollLeft;
							break;
						case "positive-ascending": left = maxLeft - scrollLeft;
					}
					visible.top = hasVerticalOverflow && scrollTop > 1;
					visible.bottom = hasVerticalOverflow && maxTop - scrollTop > 1;
					visible.left = hasHorizontalOverflow && left > 1;
					visible.right = hasHorizontalOverflow && maxLeft - left > 1;
				};
				const update = () => {
					const { wrapElement: wrap, scrollbarElement } = scrollbar;
					if (!wrap || !scrollbarElement) return;
					const { offsetLeft, offsetTop, clientLeft, clientTop, clientWidth, clientHeight } = wrap;
					const left = offsetLeft + clientLeft;
					const top = offsetTop + clientTop;
					const verticalStyle = {
						left: `${left}px`,
						width: `${clientWidth}px`,
						maxHeight: `${clientHeight}px`
					};
					const horizontalStyle = {
						top: `${top}px`,
						height: `${clientHeight}px`,
						maxWidth: `${clientWidth}px`
					};
					styles.value = {
						top: {
							...verticalStyle,
							top: `${top}px`
						},
						bottom: {
							...verticalStyle,
							bottom: `${scrollbarElement.clientHeight - top - clientHeight}px`
						},
						left: {
							...horizontalStyle,
							left: `${left}px`
						},
						right: {
							...horizontalStyle,
							right: `${scrollbarElement.clientWidth - left - clientWidth}px`
						}
					};
					handleScroll();
				};
				__expose({
					update,
					handleScroll
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("mask")),
						"aria-hidden": "true"
					}, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(edges, (edge) => {
						return (0, vue.createVNode)(vue.Transition, {
							key: edge,
							name: (0, vue.unref)(ns).b("mask-fade")
						}, {
							default: (0, vue.withCtx)(() => [__props.mask === true || __props.mask === edge ? (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: 0,
								class: (0, vue.normalizeClass)((0, vue.unref)(ns).e(`${edge}-mask`)),
								style: (0, vue.normalizeStyle)(styles.value[edge]),
								"aria-hidden": "true"
							}, null, 6)), [[vue.vShow, (0, vue.unref)(visible)[edge]]]) : (0, vue.createCommentVNode)("v-if", true)]),
							_: 2
						}, 1032, ["name"]);
					}), 64))], 2);
				};
			}
		});
		var _hoisted_1$25 = ["tabindex"];
		var COMPONENT_NAME$4 = "ElScrollbar";
		var ElScrollbar = withInstall((0, vue.defineComponent)({
			name: COMPONENT_NAME$4,
			__name: "scrollbar",
			props: scrollbarProps,
			emits: scrollbarEmits,
			setup(__props, { expose: __expose, emit: __emit }) {
				const props = __props;
				const emit = __emit;
				const ns = useNamespace("scrollbar");
				let stopResizeObserver = void 0;
				let stopWrapResizeObserver = void 0;
				let stopResizeListener = void 0;
				let rafId = 0;
				let wrapScrollTop = 0;
				let wrapScrollLeft = 0;
				let direction = "";
				const distanceScrollState = {
					bottom: false,
					top: false,
					right: false,
					left: false
				};
				const scrollbarRef = (0, vue.ref)();
				const wrapRef = (0, vue.ref)();
				const resizeRef = (0, vue.ref)();
				const barRef = (0, vue.ref)();
				const maskRef = (0, vue.ref)();
				const wrapStyle = (0, vue.computed)(() => {
					const style = {};
					const height = addUnit(props.height);
					const maxHeight = addUnit(props.maxHeight);
					if (height) style.height = height;
					if (maxHeight) style.maxHeight = maxHeight;
					return [props.wrapStyle, style];
				});
				const wrapKls = (0, vue.computed)(() => {
					return [
						props.wrapClass,
						ns.e("wrap"),
						{ [ns.em("wrap", "hidden-default")]: !props.native }
					];
				});
				const resizeKls = (0, vue.computed)(() => {
					return [ns.e("view"), props.viewClass];
				});
				const shouldSkipDirection = (direction) => {
					return distanceScrollState[direction] ?? false;
				};
				const DIRECTION_PAIRS = {
					top: "bottom",
					bottom: "top",
					left: "right",
					right: "left"
				};
				const updateTriggerStatus = (arrivedStates) => {
					const oppositeDirection = DIRECTION_PAIRS[direction];
					if (!oppositeDirection) return;
					const arrived = arrivedStates[direction];
					const oppositeArrived = arrivedStates[oppositeDirection];
					if (arrived && !distanceScrollState[direction]) distanceScrollState[direction] = true;
					if (!oppositeArrived && distanceScrollState[oppositeDirection]) distanceScrollState[oppositeDirection] = false;
				};
				const handleScroll = () => {
					if (wrapRef.value) {
						barRef.value?.handleScroll(wrapRef.value);
						maskRef.value?.handleScroll();
						const prevTop = wrapScrollTop;
						const prevLeft = wrapScrollLeft;
						wrapScrollTop = wrapRef.value.scrollTop;
						wrapScrollLeft = wrapRef.value.scrollLeft;
						const arrivedStates = {
							bottom: !isGreaterThan(wrapRef.value.scrollHeight - props.distance, wrapRef.value.clientHeight + wrapScrollTop),
							top: wrapScrollTop <= props.distance && prevTop !== 0,
							right: !isGreaterThan(wrapRef.value.scrollWidth - props.distance, wrapRef.value.clientWidth + wrapScrollLeft) && prevLeft !== wrapScrollLeft,
							left: wrapScrollLeft <= props.distance && prevLeft !== 0
						};
						emit("scroll", {
							scrollTop: wrapScrollTop,
							scrollLeft: wrapScrollLeft
						});
						if (prevTop !== wrapScrollTop) direction = wrapScrollTop > prevTop ? "bottom" : "top";
						if (prevLeft !== wrapScrollLeft) direction = wrapScrollLeft > prevLeft ? "right" : "left";
						if (props.distance > 0) {
							if (shouldSkipDirection(direction)) return;
							updateTriggerStatus(arrivedStates);
						}
						if (arrivedStates[direction]) emit("end-reached", direction);
					}
				};
				function scrollTo(arg1, arg2) {
					if (isObject$2(arg1)) wrapRef.value.scrollTo(arg1);
					else if (isNumber(arg1) && isNumber(arg2)) wrapRef.value.scrollTo(arg1, arg2);
				}
				const setScrollTop = (value) => {
					if (!isNumber(value)) {
						debugWarn(COMPONENT_NAME$4, "value must be a number");
						return;
					}
					wrapRef.value.scrollTop = value;
				};
				const setScrollLeft = (value) => {
					if (!isNumber(value)) {
						debugWarn(COMPONENT_NAME$4, "value must be a number");
						return;
					}
					wrapRef.value.scrollLeft = value;
				};
				const update = () => {
					barRef.value?.update();
					maskRef.value?.update();
					distanceScrollState[direction] = false;
					if (wrapRef.value) barRef.value?.handleScroll(wrapRef.value);
				};
				const updateBar = () => {
					if (rafId) return;
					rafId = requestAnimationFrame(() => {
						rafId = 0;
						if (!wrapRef.value) return;
						barRef.value?.update();
						barRef.value?.handleScroll(wrapRef.value);
						maskRef.value?.update();
					});
				};
				(0, vue.watch)(() => props.noresize, (noresize) => {
					if (noresize) {
						stopResizeObserver?.();
						stopWrapResizeObserver?.();
						stopResizeListener?.();
					} else {
						({stop: stopResizeObserver} = useResizeObserver(resizeRef, update));
						({stop: stopWrapResizeObserver} = useResizeObserver(wrapRef, update));
						stopResizeListener = useEventListener("resize", update);
					}
				}, { immediate: true });
				(0, vue.watch)(() => [props.maxHeight, props.height], () => {
					if (!props.native || props.mask) (0, vue.nextTick)(() => {
						update();
					});
				});
				(0, vue.provide)(scrollbarContextKey, (0, vue.reactive)({
					scrollbarElement: scrollbarRef,
					wrapElement: wrapRef
				}));
				(0, vue.onActivated)(() => {
					if (wrapRef.value) {
						wrapRef.value.scrollTop = wrapScrollTop;
						wrapRef.value.scrollLeft = wrapScrollLeft;
						maskRef.value?.update();
					}
				});
				(0, vue.onMounted)(() => {
					if (!props.native || props.mask) (0, vue.nextTick)(() => {
						update();
					});
				});
				(0, vue.onUpdated)(() => update());
				__expose({
					wrapRef,
					update,
					scrollTo,
					setScrollTop,
					setScrollLeft,
					handleScroll
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						ref_key: "scrollbarRef",
						ref: scrollbarRef,
						class: (0, vue.normalizeClass)((0, vue.unref)(ns).b())
					}, [
						(0, vue.createElementVNode)("div", {
							ref_key: "wrapRef",
							ref: wrapRef,
							class: (0, vue.normalizeClass)(wrapKls.value),
							style: (0, vue.normalizeStyle)(wrapStyle.value),
							tabindex: __props.tabindex,
							onScroll: handleScroll,
							onTransitionend: updateBar,
							onAnimationend: updateBar
						}, [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.tag), {
							id: __props.id,
							ref_key: "resizeRef",
							ref: resizeRef,
							class: (0, vue.normalizeClass)(resizeKls.value),
							style: (0, vue.normalizeStyle)(__props.viewStyle),
							role: __props.role,
							"aria-label": __props.ariaLabel,
							"aria-orientation": __props.ariaOrientation
						}, {
							default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "default")]),
							_: 3
						}, 8, [
							"id",
							"class",
							"style",
							"role",
							"aria-label",
							"aria-orientation"
						]))], 46, _hoisted_1$25),
						(0, vue.createVNode)(vue.Transition, { name: (0, vue.unref)(ns).b("mask-fade") }, {
							default: (0, vue.withCtx)(() => [__props.mask ? ((0, vue.openBlock)(), (0, vue.createBlock)(mask_default, {
								key: 0,
								ref_key: "maskRef",
								ref: maskRef,
								mask: __props.mask
							}, null, 8, ["mask"])) : (0, vue.createCommentVNode)("v-if", true)]),
							_: 1
						}, 8, ["name"]),
						!__props.native ? ((0, vue.openBlock)(), (0, vue.createBlock)(bar_default, {
							key: 0,
							ref_key: "barRef",
							ref: barRef,
							always: __props.always,
							"min-size": __props.minSize
						}, null, 8, ["always", "min-size"])) : (0, vue.createCommentVNode)("v-if", true)
					], 2);
				};
			}
		}));
		var badgeProps = buildProps({
			value: {
				type: [String, Number],
				default: ""
			},
			max: {
				type: Number,
				default: 99
			},
			isDot: Boolean,
			hidden: Boolean,
			type: {
				type: String,
				values: [
					"primary",
					"success",
					"warning",
					"info",
					"danger"
				],
				default: "danger"
			},
			showZero: {
				type: Boolean,
				default: true
			},
			color: String,
			badgeStyle: {
				type: definePropType([
					String,
					Object,
					Array,
					Boolean
				]),
				default: void 0
			},
			offset: {
				type: definePropType(Array),
				default: () => [0, 0]
			},
			badgeClass: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: void 0
			}
		});
		var ElBadge = withInstall((0, vue.defineComponent)({
			name: "ElBadge",
			__name: "badge",
			props: badgeProps,
			setup(__props, { expose: __expose }) {
				const props = __props;
				const ns = useNamespace("badge");
				const content = (0, vue.computed)(() => {
					if (props.isDot) return "";
					if (isNumber(props.value) && isNumber(props.max)) return props.max < props.value ? `${props.max}+` : `${props.value}`;
					return `${props.value}`;
				});
				const style = (0, vue.computed)(() => {
					return [{
						backgroundColor: props.color,
						marginRight: addUnit(-props.offset[0]),
						marginTop: addUnit(props.offset[1])
					}, props.badgeStyle ?? {}];
				});
				__expose({ content });
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", { class: (0, vue.normalizeClass)((0, vue.unref)(ns).b()) }, [(0, vue.renderSlot)(_ctx.$slots, "default"), (0, vue.createVNode)(vue.Transition, { name: `${(0, vue.unref)(ns).namespace.value}-zoom-in-center` }, {
						default: (0, vue.withCtx)(() => [!__props.hidden && (content.value || __props.isDot || _ctx.$slots.content) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("sup", {
							key: 0,
							class: (0, vue.normalizeClass)([
								(0, vue.unref)(ns).e("content"),
								(0, vue.unref)(ns).em("content", __props.type),
								(0, vue.unref)(ns).is("fixed", !!_ctx.$slots.default),
								(0, vue.unref)(ns).is("dot", __props.isDot),
								(0, vue.unref)(ns).is("hide-zero", !__props.showZero && __props.value === 0),
								__props.badgeClass
							]),
							style: (0, vue.normalizeStyle)(style.value)
						}, [(0, vue.renderSlot)(_ctx.$slots, "content", { value: content.value }, () => [(0, vue.createTextVNode)((0, vue.toDisplayString)(content.value), 1)])], 6)) : (0, vue.createCommentVNode)("v-if", true)]),
						_: 3
					}, 8, ["name"])], 2);
				};
			}
		}));
		var buttonProps = buildProps({
			size: useSizeProp,
			disabled: {
				type: Boolean,
				default: void 0
			},
			type: {
				type: String,
				values: [
					"default",
					"primary",
					"success",
					"warning",
					"info",
					"danger",
					"text",
					""
				],
				default: ""
			},
			icon: { type: iconPropType },
			nativeType: {
				type: String,
				values: [
					"button",
					"submit",
					"reset"
				],
				default: "button"
			},
			loading: Boolean,
			loadingIcon: {
				type: iconPropType,
				default: () => loading_default
			},
			plain: {
				type: Boolean,
				default: void 0
			},
			text: {
				type: Boolean,
				default: void 0
			},
			link: Boolean,
			bg: Boolean,
			autofocus: Boolean,
			round: {
				type: Boolean,
				default: void 0
			},
			circle: Boolean,
			dashed: {
				type: Boolean,
				default: void 0
			},
			color: String,
			dark: Boolean,
			autoInsertSpace: {
				type: Boolean,
				default: void 0
			},
			tag: {
				type: definePropType([String, Object]),
				default: "button"
			}
		});
		var buttonEmits = { click: (evt) => evt instanceof MouseEvent };
		var configProviderContextKey = Symbol();
		var globalConfig = (0, vue.ref)();
		function useGlobalConfig(key, defaultValue = void 0) {
			const config = (0, vue.getCurrentInstance)() ? (0, vue.inject)(configProviderContextKey, globalConfig) : globalConfig;
			if (key) return (0, vue.computed)(() => config.value?.[key] ?? defaultValue);
			else return config;
		}
		function useGlobalComponentSettings(block, sizeFallback) {
			const config = useGlobalConfig();
			const ns = useNamespace(block, (0, vue.computed)(() => config.value?.namespace || "el"));
			const locale = useLocale((0, vue.computed)(() => config.value?.locale));
			const zIndex = useZIndex((0, vue.computed)(() => {
				const zIndex = config.value?.zIndex;
				return isNil(zIndex) || Number.isNaN(zIndex) ? defaultInitialZIndex : zIndex;
			}));
			const size = (0, vue.computed)(() => (0, vue.unref)(sizeFallback) || config.value?.size || "");
			provideGlobalConfig((0, vue.computed)(() => (0, vue.unref)(config) || {}));
			return {
				ns,
				locale,
				zIndex,
				size
			};
		}
		var provideGlobalConfig = (config, app, global = false) => {
			const inSetup = !!(0, vue.getCurrentInstance)();
			const oldConfig = inSetup ? useGlobalConfig() : void 0;
			const provideFn = app?.provide ?? (inSetup ? vue.provide : void 0);
			if (!provideFn) {
				debugWarn("provideGlobalConfig", "provideGlobalConfig() can only be used inside setup().");
				return;
			}
			const context = (0, vue.computed)(() => {
				const cfg = (0, vue.unref)(config);
				if (!oldConfig?.value) return cfg;
				return mergeConfig(oldConfig.value, cfg);
			});
			provideFn(configProviderContextKey, context);
			provideFn(localeContextKey, (0, vue.computed)(() => context.value.locale));
			provideFn(namespaceContextKey, (0, vue.computed)(() => context.value.namespace));
			provideFn(zIndexContextKey, (0, vue.computed)(() => context.value.zIndex));
			provideFn(SIZE_INJECTION_KEY, { size: (0, vue.computed)(() => context.value.size || "") });
			provideFn(emptyValuesContextKey, (0, vue.computed)(() => ({
				emptyValues: context.value.emptyValues,
				valueOnClear: context.value.valueOnClear
			})));
			if (global || !globalConfig.value) globalConfig.value = context.value;
			return context;
		};
		var mergeConfig = (a, b) => {
			const keys = [...new Set([...keysOf(a), ...keysOf(b)])];
			const obj = {};
			for (const key of keys) obj[key] = b[key] !== void 0 ? b[key] : a[key];
			return obj;
		};
		var configProviderProps = buildProps({
			a11y: {
				type: Boolean,
				default: true
			},
			locale: { type: definePropType(Object) },
			size: useSizeProp,
			button: { type: definePropType(Object) },
			card: { type: definePropType(Object) },
			dialog: { type: definePropType(Object) },
			link: { type: definePropType(Object) },
			experimentalFeatures: { type: definePropType(Object) },
			keyboardNavigation: {
				type: Boolean,
				default: true
			},
			message: { type: definePropType(Object) },
			zIndex: Number,
			namespace: {
				type: String,
				default: "el"
			},
			table: { type: definePropType(Object) },
			...useEmptyValuesProps
		});
		var messageConfig = { placement: "top" };
		(0, vue.defineComponent)({
			name: "ElConfigProvider",
			props: configProviderProps,
			setup(props, { slots }) {
				const config = provideGlobalConfig(props);
				(0, vue.watch)(() => props.message, (val) => {
					Object.assign(messageConfig, config?.value?.message ?? {}, val ?? {});
				}, {
					immediate: true,
					deep: true
				});
				return () => (0, vue.renderSlot)(slots, "default", { config: config?.value });
			}
		});
		var buttonGroupContextKey = Symbol("buttonGroupContextKey");
		var useButton = (props, emit) => {
			useDeprecated({
				from: "type.text",
				replacement: "link",
				version: "3.0.0",
				scope: "props",
				ref: "https://element-plus.org/en-US/component/button.html#button-attributes"
			}, (0, vue.computed)(() => props.type === "text"));
			const buttonGroupContext = (0, vue.inject)(buttonGroupContextKey, void 0);
			const globalConfig = useGlobalConfig("button");
			const { form } = useFormItem();
			const _size = useFormSize((0, vue.computed)(() => buttonGroupContext?.size));
			const _disabled = useFormDisabled();
			const _ref = (0, vue.ref)();
			const slots = (0, vue.useSlots)();
			const _type = (0, vue.computed)(() => props.type || buttonGroupContext?.type || globalConfig.value?.type || "");
			const autoInsertSpace = (0, vue.computed)(() => props.autoInsertSpace ?? globalConfig.value?.autoInsertSpace ?? false);
			const _plain = (0, vue.computed)(() => props.plain ?? globalConfig.value?.plain ?? false);
			const _round = (0, vue.computed)(() => props.round ?? globalConfig.value?.round ?? false);
			const _text = (0, vue.computed)(() => props.text ?? globalConfig.value?.text ?? false);
			const _dashed = (0, vue.computed)(() => props.dashed ?? globalConfig.value?.dashed ?? false);
			const _props = (0, vue.computed)(() => {
				if (props.tag === "button") return {
					ariaDisabled: _disabled.value || props.loading,
					disabled: _disabled.value || props.loading,
					autofocus: props.autofocus,
					type: props.nativeType
				};
				return {};
			});
			const shouldAddSpace = (0, vue.computed)(() => {
				const defaultSlot = slots.default?.();
				if (autoInsertSpace.value && defaultSlot?.length === 1) {
					const slot = defaultSlot[0];
					if (slot?.type === vue.Text) {
						const text = slot.children;
						return /^\p{Unified_Ideograph}{2}$/u.test(text.trim());
					}
				}
				return false;
			});
			const handleClick = (evt) => {
				if (_disabled.value || props.loading) {
					evt.stopPropagation();
					return;
				}
				if (props.nativeType === "reset") form?.resetFields();
				emit("click", evt);
			};
			return {
				_disabled,
				_size,
				_type,
				_ref,
				_props,
				_plain,
				_round,
				_text,
				_dashed,
				shouldAddSpace,
				handleClick
			};
		};
		function bound01(n, max) {
			if (isOnePointZero(n)) n = "100%";
			const isPercent = isPercentage(n);
			const value = typeof n === "number" ? n : parseFloat(n);
			n = max === 360 ? value : Math.min(max, Math.max(0, value));
			if (isPercent) n = Math.trunc(n * max) / 100;
			if (Math.abs(n - max) < 1e-6) return 1;
			if (max === 360) {
				if (!Number.isFinite(n)) return 0;
				n = (n < 0 ? n % max + max : n % max) / max;
			} else n = n % max / max;
			return n;
		}
		function clamp01(val) {
			return Math.min(1, Math.max(0, val));
		}
		function isOnePointZero(n) {
			return typeof n === "string" && n.includes(".") && !/[%e]/i.test(n) && parseFloat(n) === 1;
		}
		function isPercentage(n) {
			return typeof n === "string" && n.indexOf("%") !== -1;
		}
		function boundAlpha(a) {
			a = typeof a === "string" && a.trim().endsWith("%") ? parseFloat(a) / 100 : parseFloat(a);
			if (isNaN(a) || a < 0 || a > 1) a = 1;
			return a;
		}
		function convertToPercentageNumber(n) {
			const value = Number(n);
			return value <= 1 ? value * 100 : n;
		}
		function removeNoise(n) {
			return Math.round(n * 1e9) / 1e9;
		}
		function pad2(c) {
			return c.length === 1 ? "0" + c : String(c);
		}
		function rgbToRgb(r, g, b) {
			return {
				r: bound01(r, 255) * 255,
				g: bound01(g, 255) * 255,
				b: bound01(b, 255) * 255
			};
		}
		function rgbToHsl(r, g, b) {
			r = bound01(r, 255);
			g = bound01(g, 255);
			b = bound01(b, 255);
			const max = Math.max(r, g, b);
			const min = Math.min(r, g, b);
			let h = 0;
			let s;
			const l = (max + min) / 2;
			if (max === min) {
				s = 0;
				h = 0;
			} else {
				const d = max - min;
				s = l > .5 ? d / (2 - max - min) : d / (max + min);
				switch (max) {
					case r:
						h = (g - b) / d + (g < b ? 6 : 0);
						break;
					case g:
						h = (b - r) / d + 2;
						break;
					case b: h = (r - g) / d + 4;
				}
				h /= 6;
			}
			return {
				h,
				s,
				l
			};
		}
		function hue2rgb(p, q, t) {
			if (t < 0) t += 1;
			if (t > 1) t -= 1;
			if (t < 1 / 6) return p + (q - p) * (6 * t);
			if (t < 1 / 2) return q;
			if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
			return p;
		}
		function hslToRgb(h, s, l) {
			let r;
			let g;
			let b;
			h = bound01(h, 360);
			s = bound01(s, 100);
			l = bound01(l, 100);
			if (s === 0) {
				g = l;
				b = l;
				r = l;
			} else {
				const q = l < .5 ? l * (1 + s) : l + s - l * s;
				const p = 2 * l - q;
				r = hue2rgb(p, q, h + 1 / 3);
				g = hue2rgb(p, q, h);
				b = hue2rgb(p, q, h - 1 / 3);
			}
			return {
				r: removeNoise(r * 255),
				g: removeNoise(g * 255),
				b: removeNoise(b * 255)
			};
		}
		function rgbToHsv(r, g, b) {
			r = bound01(r, 255);
			g = bound01(g, 255);
			b = bound01(b, 255);
			const max = Math.max(r, g, b);
			const min = Math.min(r, g, b);
			let h = 0;
			const v = max;
			const d = max - min;
			const s = max === 0 ? 0 : d / max;
			if (max === min) h = 0;
			else {
				switch (max) {
					case r:
						h = (g - b) / d + (g < b ? 6 : 0);
						break;
					case g:
						h = (b - r) / d + 2;
						break;
					case b: h = (r - g) / d + 4;
				}
				h /= 6;
			}
			return {
				h,
				s,
				v
			};
		}
		function hsvToRgb(h, s, v) {
			h = bound01(h, 360) * 6;
			s = bound01(s, 100);
			v = bound01(v, 100);
			const i = Math.floor(h);
			const f = h - i;
			const p = v * (1 - s);
			const q = v * (1 - f * s);
			const t = v * (1 - (1 - f) * s);
			const mod = i % 6;
			const r = [
				v,
				q,
				p,
				p,
				t,
				v
			][mod];
			const g = [
				t,
				v,
				v,
				q,
				p,
				p
			][mod];
			const b = [
				p,
				p,
				t,
				v,
				v,
				q
			][mod];
			return {
				r: removeNoise(r * 255),
				g: removeNoise(g * 255),
				b: removeNoise(b * 255)
			};
		}
		function hexCharCode(digit) {
			return digit < 10 ? 48 + digit : 87 + digit;
		}
		function channelToHex(c) {
			const rounded = Math.round(c);
			if (rounded >= 0 && rounded <= 255) return String.fromCharCode(hexCharCode(rounded >> 4), hexCharCode(rounded & 15));
			return pad2(rounded.toString(16));
		}
		function decimalToHexPair(d) {
			return channelToHex(parseFloat(d) * 255);
		}
		function rgbToHex(r, g, b, allow3Char) {
			const rHex = channelToHex(r);
			const gHex = channelToHex(g);
			const bHex = channelToHex(b);
			if (allow3Char && rHex.startsWith(rHex.charAt(1)) && gHex.startsWith(gHex.charAt(1)) && bHex.startsWith(bHex.charAt(1))) return rHex.charAt(0) + gHex.charAt(0) + bHex.charAt(0);
			return rHex + gHex + bHex;
		}
		function rgbaToHex(r, g, b, a, allow4Char) {
			const rHex = channelToHex(r);
			const gHex = channelToHex(g);
			const bHex = channelToHex(b);
			const aHex = decimalToHexPair(a);
			if (allow4Char && rHex.startsWith(rHex.charAt(1)) && gHex.startsWith(gHex.charAt(1)) && bHex.startsWith(bHex.charAt(1)) && aHex.startsWith(aHex.charAt(1))) return rHex.charAt(0) + gHex.charAt(0) + bHex.charAt(0) + aHex.charAt(0);
			return rHex + gHex + bHex + aHex;
		}
		function cmykToRgb(c, m, y, k) {
			const cConv = c / 100;
			const mConv = m / 100;
			const yConv = y / 100;
			const kConv = k / 100;
			const r = 255 * (1 - cConv) * (1 - kConv);
			const g = 255 * (1 - mConv) * (1 - kConv);
			const b = 255 * (1 - yConv) * (1 - kConv);
			return {
				r: removeNoise(r),
				g: removeNoise(g),
				b: removeNoise(b)
			};
		}
		function rgbToCmyk(r, g, b) {
			let c = 1 - r / 255;
			let m = 1 - g / 255;
			let y = 1 - b / 255;
			let k = Math.min(c, m, y);
			if (k === 1) {
				c = 0;
				m = 0;
				y = 0;
			} else {
				c = (c - k) / (1 - k) * 100;
				m = (m - k) / (1 - k) * 100;
				y = (y - k) / (1 - k) * 100;
			}
			k *= 100;
			return {
				c: Math.round(c),
				m: Math.round(m),
				y: Math.round(y),
				k: Math.round(k)
			};
		}
		function rgbToOklch(r, g, b) {
			const [l, labA, labB] = linearSrgbToOklab(srgbToLinear(r / 255), srgbToLinear(g / 255), srgbToLinear(b / 255));
			const c = Math.sqrt(labA * labA + labB * labB);
			if (c <= 4e-6) return {
				l: Math.min(1, l),
				c: 0,
				h: 0
			};
			const h = Math.atan2(labB, labA) * 180 / Math.PI;
			return {
				l: Math.min(1, l),
				c,
				h: h < 0 ? h + 360 : h
			};
		}
		function oklchToRgb(l, c, h) {
			if (l >= 1) return {
				r: 255,
				g: 255,
				b: 255
			};
			if (l <= 0) return {
				r: 0,
				g: 0,
				b: 0
			};
			const hue = h * Math.PI / 180;
			const cos = Math.cos(hue);
			const sin = Math.sin(hue);
			const chroma = Math.max(0, c);
			let rgb = oklabToLinearSrgb(l, chroma * cos, chroma * sin);
			if (!isInSrgbGamut(rgb)) rgb = gamutMapToSrgb(l, chroma, cos, sin);
			return {
				r: linearToSrgb(rgb[0]) * 255,
				g: linearToSrgb(rgb[1]) * 255,
				b: linearToSrgb(rgb[2]) * 255
			};
		}
		function gamutMapToSrgb(l, c, cos, sin) {
			const jnd = .02;
			const epsilon = 1e-4;
			let clipped = clipToSrgb(oklabToLinearSrgb(l, c * cos, c * sin));
			if (deltaEOK(l, c * cos, c * sin, clipped) < jnd) return clipped;
			let min = 0;
			let max = c;
			let minInGamut = true;
			while (max - min > epsilon) {
				const chroma = (min + max) / 2;
				const current = oklabToLinearSrgb(l, chroma * cos, chroma * sin);
				if (minInGamut && isInSrgbGamut(current)) {
					min = chroma;
					continue;
				}
				clipped = clipToSrgb(current);
				const delta = deltaEOK(l, chroma * cos, chroma * sin, clipped);
				if (delta < jnd) {
					if (jnd - delta < epsilon) break;
					minInGamut = false;
					min = chroma;
				} else max = chroma;
			}
			return clipped;
		}
		function deltaEOK(l, a, b, rgb) {
			const [l2, a2, b2] = linearSrgbToOklab(rgb[0], rgb[1], rgb[2]);
			const dl = l - l2;
			const da = a - a2;
			const db = b - b2;
			return Math.sqrt(dl * dl + da * da + db * db);
		}
		function isInSrgbGamut(rgb) {
			return rgb[0] >= 0 && rgb[0] <= 1 && rgb[1] >= 0 && rgb[1] <= 1 && rgb[2] >= 0 && rgb[2] <= 1;
		}
		function clipToSrgb(rgb) {
			return [
				Math.min(1, Math.max(0, rgb[0])),
				Math.min(1, Math.max(0, rgb[1])),
				Math.min(1, Math.max(0, rgb[2]))
			];
		}
		function srgbToLinear(channel) {
			return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
		}
		function linearToSrgb(channel) {
			return channel <= .0031308 ? channel * 12.92 : 1.055 * channel ** (1 / 2.4) - .055;
		}
		function linearSrgbToOklab(r, g, b) {
			const long = Math.cbrt(.41222146947076305 * r + .5363325372617348 * g + .05144599326750221 * b);
			const medium = Math.cbrt(.21190349581782522 * r + .6806995506452344 * g + .10739695353694056 * b);
			const short = Math.cbrt(.08830245919005643 * r + .2817188391361215 * g + .6299787016738222 * b);
			return [
				.210454268309314 * long + .7936177747023054 * medium - .0040720430116193 * short,
				1.9779985324311684 * long - 2.42859224204858 * medium + .450593709617411 * short,
				.0259040424655478 * long + .7827717124575296 * medium - .8086757549230774 * short
			];
		}
		function oklabToLinearSrgb(l, a, b) {
			const cbrtLong = l + .3963377773761749 * a + .2158037573099136 * b;
			const cbrtMedium = l - .1055613458156586 * a - .0638541728258133 * b;
			const cbrtShort = l - .0894841775298119 * a - 1.2914855480194092 * b;
			const long = cbrtLong * cbrtLong * cbrtLong;
			const medium = cbrtMedium * cbrtMedium * cbrtMedium;
			const short = cbrtShort * cbrtShort * cbrtShort;
			return [
				4.076741636075958 * long - 3.3077115392580616 * medium + .2309699031821043 * short,
				-1.2684379732850317 * long + 2.6097573492876887 * medium - .34131937600265727 * short,
				-.004196076138675564 * long - .7034186179359363 * medium + 1.7076146940746117 * short
			];
		}
		function numberInputToObject(color) {
			return {
				r: color >> 16,
				g: (color & 65280) >> 8,
				b: color & 255
			};
		}
		var names = {
			aliceblue: "#f0f8ff",
			antiquewhite: "#faebd7",
			aqua: "#00ffff",
			aquamarine: "#7fffd4",
			azure: "#f0ffff",
			beige: "#f5f5dc",
			bisque: "#ffe4c4",
			black: "#000000",
			blanchedalmond: "#ffebcd",
			blue: "#0000ff",
			blueviolet: "#8a2be2",
			brown: "#a52a2a",
			burlywood: "#deb887",
			cadetblue: "#5f9ea0",
			chartreuse: "#7fff00",
			chocolate: "#d2691e",
			coral: "#ff7f50",
			cornflowerblue: "#6495ed",
			cornsilk: "#fff8dc",
			crimson: "#dc143c",
			cyan: "#00ffff",
			darkblue: "#00008b",
			darkcyan: "#008b8b",
			darkgoldenrod: "#b8860b",
			darkgray: "#a9a9a9",
			darkgreen: "#006400",
			darkgrey: "#a9a9a9",
			darkkhaki: "#bdb76b",
			darkmagenta: "#8b008b",
			darkolivegreen: "#556b2f",
			darkorange: "#ff8c00",
			darkorchid: "#9932cc",
			darkred: "#8b0000",
			darksalmon: "#e9967a",
			darkseagreen: "#8fbc8f",
			darkslateblue: "#483d8b",
			darkslategray: "#2f4f4f",
			darkslategrey: "#2f4f4f",
			darkturquoise: "#00ced1",
			darkviolet: "#9400d3",
			deeppink: "#ff1493",
			deepskyblue: "#00bfff",
			dimgray: "#696969",
			dimgrey: "#696969",
			dodgerblue: "#1e90ff",
			firebrick: "#b22222",
			floralwhite: "#fffaf0",
			forestgreen: "#228b22",
			fuchsia: "#ff00ff",
			gainsboro: "#dcdcdc",
			ghostwhite: "#f8f8ff",
			goldenrod: "#daa520",
			gold: "#ffd700",
			gray: "#808080",
			green: "#008000",
			greenyellow: "#adff2f",
			grey: "#808080",
			honeydew: "#f0fff0",
			hotpink: "#ff69b4",
			indianred: "#cd5c5c",
			indigo: "#4b0082",
			ivory: "#fffff0",
			khaki: "#f0e68c",
			lavenderblush: "#fff0f5",
			lavender: "#e6e6fa",
			lawngreen: "#7cfc00",
			lemonchiffon: "#fffacd",
			lightblue: "#add8e6",
			lightcoral: "#f08080",
			lightcyan: "#e0ffff",
			lightgoldenrodyellow: "#fafad2",
			lightgray: "#d3d3d3",
			lightgreen: "#90ee90",
			lightgrey: "#d3d3d3",
			lightpink: "#ffb6c1",
			lightsalmon: "#ffa07a",
			lightseagreen: "#20b2aa",
			lightskyblue: "#87cefa",
			lightslategray: "#778899",
			lightslategrey: "#778899",
			lightsteelblue: "#b0c4de",
			lightyellow: "#ffffe0",
			lime: "#00ff00",
			limegreen: "#32cd32",
			linen: "#faf0e6",
			magenta: "#ff00ff",
			maroon: "#800000",
			mediumaquamarine: "#66cdaa",
			mediumblue: "#0000cd",
			mediumorchid: "#ba55d3",
			mediumpurple: "#9370db",
			mediumseagreen: "#3cb371",
			mediumslateblue: "#7b68ee",
			mediumspringgreen: "#00fa9a",
			mediumturquoise: "#48d1cc",
			mediumvioletred: "#c71585",
			midnightblue: "#191970",
			mintcream: "#f5fffa",
			mistyrose: "#ffe4e1",
			moccasin: "#ffe4b5",
			navajowhite: "#ffdead",
			navy: "#000080",
			oldlace: "#fdf5e6",
			olive: "#808000",
			olivedrab: "#6b8e23",
			orange: "#ffa500",
			orangered: "#ff4500",
			orchid: "#da70d6",
			palegoldenrod: "#eee8aa",
			palegreen: "#98fb98",
			paleturquoise: "#afeeee",
			palevioletred: "#db7093",
			papayawhip: "#ffefd5",
			peachpuff: "#ffdab9",
			peru: "#cd853f",
			pink: "#ffc0cb",
			plum: "#dda0dd",
			powderblue: "#b0e0e6",
			purple: "#800080",
			rebeccapurple: "#663399",
			red: "#ff0000",
			rosybrown: "#bc8f8f",
			royalblue: "#4169e1",
			saddlebrown: "#8b4513",
			salmon: "#fa8072",
			sandybrown: "#f4a460",
			seagreen: "#2e8b57",
			seashell: "#fff5ee",
			sienna: "#a0522d",
			silver: "#c0c0c0",
			skyblue: "#87ceeb",
			slateblue: "#6a5acd",
			slategray: "#708090",
			slategrey: "#708090",
			snow: "#fffafa",
			springgreen: "#00ff7f",
			steelblue: "#4682b4",
			tan: "#d2b48c",
			teal: "#008080",
			thistle: "#d8bfd8",
			tomato: "#ff6347",
			turquoise: "#40e0d0",
			violet: "#ee82ee",
			wheat: "#f5deb3",
			white: "#ffffff",
			whitesmoke: "#f5f5f5",
			yellow: "#ffff00",
			yellowgreen: "#9acd32"
		};
		function inputToRGB(color) {
			let rgb = {
				r: 0,
				g: 0,
				b: 0
			};
			let a = 1;
			let ok = false;
			let format = false;
			let oklch;
			if (typeof color === "string") color = stringInputToObject(color);
			if (typeof color === "object") {
				if (isValidCSSUnit(color.r) && isValidCSSUnit(color.g) && isValidCSSUnit(color.b)) {
					rgb = rgbToRgb(color.r, color.g, color.b);
					ok = true;
					const { r } = color;
					format = typeof r !== "number" && String(r).endsWith("%") ? "prgb" : "rgb";
				} else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.v)) {
					const s = convertToPercentageNumber(color.s);
					const v = convertToPercentageNumber(color.v);
					rgb = hsvToRgb(hueInDegrees(color.h), s, v);
					ok = true;
					format = "hsv";
				} else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.l)) {
					const s = convertToPercentageNumber(color.s);
					const l = convertToPercentageNumber(color.l);
					rgb = hslToRgb(hueInDegrees(color.h), s, l);
					ok = true;
					format = "hsl";
				} else if (isValidCSSUnit(color.l) && isValidCSSUnit(color.c) && isValidCSSUnit(color.h)) {
					const l = oklchLightness(color.l);
					const c = oklchChroma(color.c);
					const h = oklchHue(color.h);
					if (Number.isFinite(l + c + h)) {
						oklch = {
							l,
							c,
							h
						};
						rgb = oklchToRgb(l, c, h);
						ok = true;
						format = "oklch";
					}
				} else if (isValidCSSUnit(color.c) && isValidCSSUnit(color.m) && isValidCSSUnit(color.y) && isValidCSSUnit(color.k)) {
					rgb = cmykToRgb(color.c, color.m, color.y, color.k);
					ok = true;
					format = "cmyk";
				}
				if (Object.prototype.hasOwnProperty.call(color, "a")) a = color.a;
			}
			a = boundAlpha(a);
			return {
				ok,
				format: color.format || format,
				r: Math.min(255, Math.max(rgb.r, 0)),
				g: Math.min(255, Math.max(rgb.g, 0)),
				b: Math.min(255, Math.max(rgb.b, 0)),
				a,
				oklch
			};
		}
		function oklchLightness(value) {
			return clamp01(typeof value === "number" ? value : cssNumber(value, 1, false));
		}
		function oklchChroma(value) {
			return Math.max(0, typeof value === "number" ? value : cssNumber(value, .4, false));
		}
		function oklchHue(value) {
			const wrapped = (typeof value === "number" ? value : cssNumber(value, NaN, true)) % 360;
			return wrapped < 0 ? wrapped + 360 : Math.abs(wrapped);
		}
		function cssNumber(value, percent, angle) {
			const match = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)([a-z%]*)$/.exec(value.trim().toLowerCase());
			return match ? withUnit(Number(match[1]), match[2], percent, angle) : NaN;
		}
		function withUnit(n, unit, percent, angle) {
			switch (unit) {
				case "": return n;
				case "%": return angle ? NaN : n / 100 * percent;
				case "deg": return angle ? n : NaN;
				case "grad": return angle ? n * .9 : NaN;
				case "rad": return angle ? n * 180 / Math.PI : NaN;
				case "turn": return angle ? n * 360 : NaN;
				default: return NaN;
			}
		}
		var CSS_NUMBER = "[+-]?(?:\\d*\\.\\d+|\\d+)(?:e[+-]?\\d+)?";
		var CSS_UNIT = `${CSS_NUMBER}%?`;
		var ANGLE_UNITS = "deg|grad|rad|turn";
		var CSS_HUE = `${CSS_NUMBER}(?:%|${ANGLE_UNITS})?`;
		var HUE_ANGLE = new RegExp(`^(${CSS_NUMBER})(${ANGLE_UNITS})$`);
		function hueInDegrees(hue) {
			const angle = typeof hue === "string" && HUE_ANGLE.exec(hue.trim().toLowerCase());
			return angle ? withUnit(Number(angle[1]), angle[2], NaN, true) : hue;
		}
		var FUNCTION_START = "[\\s|(]+";
		var SEPARATOR = "[,|\\s]+";
		var FUNCTION_END = "\\s*(?:\\)|$)";
		var COMPONENT = `(${CSS_UNIT})`;
		var ALPHA = `(${CSS_UNIT}|none)`;
		function matchColor(name, first = CSS_UNIT) {
			return new RegExp(`${name}${FUNCTION_START}(${first})${SEPARATOR}${COMPONENT}${SEPARATOR}${COMPONENT}(?:[,|\\s/]+${ALPHA})?${FUNCTION_END}`);
		}
		var matchers = {
			CSS_UNIT: new RegExp(CSS_UNIT),
			rgb: matchColor("rgba?"),
			hsl: matchColor("hsla?", CSS_HUE),
			hsv: matchColor("hsva?", CSS_HUE),
			cmyk: new RegExp(`cmyk${FUNCTION_START}${COMPONENT}${SEPARATOR}${COMPONENT}${SEPARATOR}${COMPONENT}${SEPARATOR}${COMPONENT}${FUNCTION_END}`)
		};
		function alphaFromToken(alpha) {
			return alpha === "none" ? 0 : alpha;
		}
		function stringInputToObject(color) {
			color = color.trim().toLowerCase();
			if (color.length === 0) return false;
			if (color.startsWith("oklch")) return oklchStringToObject(color);
			let named = false;
			if (names[color]) {
				color = names[color];
				named = true;
			} else if (color === "transparent") return {
				r: 0,
				g: 0,
				b: 0,
				a: 0,
				format: "name"
			};
			if (typeof color === "string" && color.length <= 9) {
				const hex = hexToObject(color, named);
				if (hex) return hex;
			}
			let match = matchers.rgb.exec(color);
			if (match) return match[4] === void 0 ? {
				r: match[1],
				g: match[2],
				b: match[3]
			} : {
				r: match[1],
				g: match[2],
				b: match[3],
				a: alphaFromToken(match[4])
			};
			match = matchers.hsl.exec(color);
			if (match) return match[4] === void 0 ? {
				h: match[1],
				s: match[2],
				l: match[3]
			} : {
				h: match[1],
				s: match[2],
				l: match[3],
				a: alphaFromToken(match[4])
			};
			match = matchers.hsv.exec(color);
			if (match) return match[4] === void 0 ? {
				h: match[1],
				s: match[2],
				v: match[3]
			} : {
				h: match[1],
				s: match[2],
				v: match[3],
				a: alphaFromToken(match[4])
			};
			match = matchers.cmyk.exec(color);
			if (match) return {
				c: match[1],
				m: match[2],
				y: match[3],
				k: match[4]
			};
			return false;
		}
		function oklchStringToObject(color) {
			const match = /^oklch(?:\s*\(\s*|\s+)(?:none|([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)(%?))[\s,]+(?:none|([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)(%?))[\s,]+(?:none|([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)(deg|grad|rad|turn)?)(?:(?:\s*[,/]\s*|\s+)(none|([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)(%?)))?\s*\)?$/.exec(color);
			if (!match) return false;
			const l = match[1] === void 0 ? 0 : withUnit(Number(match[1]), match[2], 1, false);
			const c = match[3] === void 0 ? 0 : withUnit(Number(match[3]), match[4], .4, false);
			const h = match[5] === void 0 ? 0 : withUnit(Number(match[5]), match[6] ?? "", NaN, true);
			if (match[7] === void 0) return {
				l,
				c,
				h
			};
			return {
				l,
				c,
				h,
				a: match[8] === void 0 ? 0 : withUnit(Number(match[8]), match[9], 1, false)
			};
		}
		function hexToObject(color, named) {
			const start = color.startsWith("#") ? 1 : 0;
			const length = color.length - start;
			if (length === 6 || length === 8) {
				const r = hexDigit(color, start) * 16 + hexDigit(color, start + 1);
				const g = hexDigit(color, start + 2) * 16 + hexDigit(color, start + 3);
				const b = hexDigit(color, start + 4) * 16 + hexDigit(color, start + 5);
				if (length === 6) return Number.isNaN(r + g + b) ? void 0 : {
					r,
					g,
					b,
					format: named ? "name" : "hex"
				};
				const a = hexDigit(color, start + 6) * 16 + hexDigit(color, start + 7);
				return Number.isNaN(r + g + b + a) ? void 0 : {
					r,
					g,
					b,
					a: a / 255,
					format: named ? "name" : "hex8"
				};
			}
			if (length === 3 || length === 4) {
				const r = hexDigit(color, start) * 17;
				const g = hexDigit(color, start + 1) * 17;
				const b = hexDigit(color, start + 2) * 17;
				if (length === 3) return Number.isNaN(r + g + b) ? void 0 : {
					r,
					g,
					b,
					format: named ? "name" : "hex"
				};
				const a = hexDigit(color, start + 3) * 17;
				return Number.isNaN(r + g + b + a) ? void 0 : {
					r,
					g,
					b,
					a: a / 255,
					format: named ? "name" : "hex8"
				};
			}
		}
		function hexDigit(color, index) {
			const code = color.charCodeAt(index);
			if (code >= 48 && code <= 57) return code - 48;
			if (code >= 97 && code <= 102) return code - 87;
			if (code >= 65 && code <= 70) return code - 55;
			return NaN;
		}
		function isValidCSSUnit(color) {
			if (typeof color === "number") return !Number.isNaN(color);
			if (color === void 0) return false;
			return matchers.CSS_UNIT.test(color);
		}
		var TinyColor = class TinyColor {
			constructor(color = "", opts = {}) {
				if (color instanceof TinyColor) return color;
				if (typeof color === "number") color = numberInputToObject(color);
				this.originalInput = color;
				const rgb = inputToRGB(color);
				this.originalInput = color;
				this.r = rgb.r;
				this.g = rgb.g;
				this.b = rgb.b;
				this.a = rgb.a;
				this.roundA = Math.round(100 * this.a) / 100;
				this.format = opts.format ?? rgb.format;
				this.gradientType = opts.gradientType;
				if (this.r < 1) this.r = Math.round(this.r);
				if (this.g < 1) this.g = Math.round(this.g);
				if (this.b < 1) this.b = Math.round(this.b);
				this.isValid = rgb.ok;
			}
			isDark(threshold = 128) {
				return this.getBrightness() < threshold;
			}
			isLight(threshold = 128) {
				return !this.isDark(threshold);
			}
			getBrightness() {
				const rgb = this.toRgb();
				return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1e3;
			}
			getLuminance() {
				const rgb = this.toRgb();
				let R;
				let G;
				let B;
				const RsRGB = rgb.r / 255;
				const GsRGB = rgb.g / 255;
				const BsRGB = rgb.b / 255;
				if (RsRGB <= .03928) R = RsRGB / 12.92;
				else R = Math.pow((RsRGB + .055) / 1.055, 2.4);
				if (GsRGB <= .03928) G = GsRGB / 12.92;
				else G = Math.pow((GsRGB + .055) / 1.055, 2.4);
				if (BsRGB <= .03928) B = BsRGB / 12.92;
				else B = Math.pow((BsRGB + .055) / 1.055, 2.4);
				return .2126 * R + .7152 * G + .0722 * B;
			}
			getAlpha() {
				return this.a;
			}
			setAlpha(alpha) {
				this.a = boundAlpha(alpha);
				this.roundA = Math.round(100 * this.a) / 100;
				return this;
			}
			isMonochrome() {
				const { s } = this.toHsl();
				return s === 0;
			}
			toHsv() {
				const hsv = rgbToHsv(this.r, this.g, this.b);
				return {
					h: hsv.h * 360,
					s: hsv.s,
					v: hsv.v,
					a: this.a
				};
			}
			toHsvString() {
				const hsv = rgbToHsv(this.r, this.g, this.b);
				const h = Math.round(hsv.h * 360);
				const s = Math.round(hsv.s * 100);
				const v = Math.round(hsv.v * 100);
				return this.a === 1 ? `hsv(${h}, ${s}%, ${v}%)` : `hsva(${h}, ${s}%, ${v}%, ${this.roundA})`;
			}
			toHsl() {
				const hsl = rgbToHsl(this.r, this.g, this.b);
				return {
					h: hsl.h * 360,
					s: hsl.s,
					l: hsl.l,
					a: this.a
				};
			}
			toHslString() {
				const hsl = rgbToHsl(this.r, this.g, this.b);
				const h = Math.round(hsl.h * 360);
				const s = Math.round(hsl.s * 100);
				const l = Math.round(hsl.l * 100);
				return this.a === 1 ? `hsl(${h}, ${s}%, ${l}%)` : `hsla(${h}, ${s}%, ${l}%, ${this.roundA})`;
			}
			toOklch() {
				if (mightBeOklch(this.originalInput)) {
					const input = inputToRGB(this.originalInput);
					if (input.oklch && constructorChannel(input.r) === this.r && constructorChannel(input.g) === this.g && constructorChannel(input.b) === this.b) {
						const { l, c, h } = input.oklch;
						return {
							l,
							c,
							h,
							a: this.a
						};
					}
				}
				const { l, c, h } = rgbToOklch(this.r, this.g, this.b);
				return {
					l,
					c,
					h,
					a: this.a
				};
			}
			toOklchString() {
				const { l, c, h } = this.toOklch();
				return `oklch(${Math.round(l * 1e5) / 1e3}% ${Math.round(c * 1e5) / 1e5} ${Math.round(h * 1e3) / 1e3 % 360}${this.a === 1 ? "" : ` / ${this.roundA}`})`;
			}
			toHex(allow3Char = false) {
				return rgbToHex(this.r, this.g, this.b, allow3Char);
			}
			toHexString(allow3Char = false) {
				return "#" + this.toHex(allow3Char);
			}
			toHex8(allow4Char = false) {
				return rgbaToHex(this.r, this.g, this.b, this.a, allow4Char);
			}
			toHex8String(allow4Char = false) {
				return "#" + this.toHex8(allow4Char);
			}
			toHexShortString(allowShortChar = false) {
				return this.a === 1 ? this.toHexString(allowShortChar) : this.toHex8String(allowShortChar);
			}
			toRgb() {
				return {
					r: Math.round(this.r),
					g: Math.round(this.g),
					b: Math.round(this.b),
					a: this.a
				};
			}
			toRgbString() {
				const r = Math.round(this.r);
				const g = Math.round(this.g);
				const b = Math.round(this.b);
				return this.a === 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${this.roundA})`;
			}
			toPercentageRgb() {
				const fmt = (x) => `${Math.round(bound01(x, 255) * 100)}%`;
				return {
					r: fmt(this.r),
					g: fmt(this.g),
					b: fmt(this.b),
					a: this.a
				};
			}
			toRgbRatio() {
				return {
					r: this.r / 255,
					g: this.g / 255,
					b: this.b / 255,
					a: this.a
				};
			}
			toPercentageRgbString() {
				const rnd = (x) => Math.round(bound01(x, 255) * 100);
				return this.a === 1 ? `rgb(${rnd(this.r)}%, ${rnd(this.g)}%, ${rnd(this.b)}%)` : `rgba(${rnd(this.r)}%, ${rnd(this.g)}%, ${rnd(this.b)}%, ${this.roundA})`;
			}
			toCmyk() {
				return { ...rgbToCmyk(this.r, this.g, this.b) };
			}
			toCmykString() {
				const { c, m, y, k } = rgbToCmyk(this.r, this.g, this.b);
				return `cmyk(${c}, ${m}, ${y}, ${k})`;
			}
			toName() {
				if (this.a === 0) return "transparent";
				if (this.a < 1) return false;
				const hex = "#" + rgbToHex(this.r, this.g, this.b, false);
				const colorNames = names;
				for (const key in colorNames) if (Object.prototype.hasOwnProperty.call(colorNames, key) && colorNames[key] === hex) return key;
				return false;
			}
			toString(format) {
				const formatSet = Boolean(format);
				format = format ?? this.format;
				let formattedString = false;
				const hasAlpha = this.a < 1 && this.a >= 0;
				if (!formatSet && hasAlpha && typeof format === "string" && (format.startsWith("hex") || format === "name")) {
					if (format === "name" && this.a === 0) return this.toName();
					return this.toRgbString();
				}
				if (format === "rgb") formattedString = this.toRgbString();
				if (format === "prgb") formattedString = this.toPercentageRgbString();
				if (format === "hex" || format === "hex6") formattedString = this.toHexString();
				if (format === "hex3") formattedString = this.toHexString(true);
				if (format === "hex4") formattedString = this.toHex8String(true);
				if (format === "hex8") formattedString = this.toHex8String();
				if (format === "name") formattedString = this.toName();
				if (format === "hsl") formattedString = this.toHslString();
				if (format === "hsv") formattedString = this.toHsvString();
				if (format === "oklch") formattedString = this.toOklchString();
				if (format === "cmyk") formattedString = this.toCmykString();
				return formattedString || this.toHexString();
			}
			toNumber() {
				return (Math.round(this.r) << 16) + (Math.round(this.g) << 8) + Math.round(this.b);
			}
			clone() {
				const clone = Object.assign(new TinyColor(), this);
				const { originalInput } = this;
				if (originalInput && typeof originalInput === "object") clone.originalInput = "l" in originalInput && "c" in originalInput && "h" in originalInput ? {
					...originalInput,
					l: originalInput.l,
					c: originalInput.c,
					h: originalInput.h
				} : { ...originalInput };
				return clone;
			}
			lighten(amount = 10) {
				const hsl = this.toHsl();
				hsl.l += amount / 100;
				hsl.l = clamp01(hsl.l);
				return new TinyColor(hsl);
			}
			brighten(amount = 10) {
				const rgb = this.toRgb();
				rgb.r = Math.max(0, Math.min(255, rgb.r - Math.round(255 * -(amount / 100))));
				rgb.g = Math.max(0, Math.min(255, rgb.g - Math.round(255 * -(amount / 100))));
				rgb.b = Math.max(0, Math.min(255, rgb.b - Math.round(255 * -(amount / 100))));
				return new TinyColor(rgb);
			}
			darken(amount = 10) {
				const hsl = this.toHsl();
				hsl.l -= amount / 100;
				hsl.l = clamp01(hsl.l);
				return new TinyColor(hsl);
			}
			tint(amount = 10) {
				return this.mix("white", amount);
			}
			shade(amount = 10) {
				return this.mix("black", amount);
			}
			desaturate(amount = 10) {
				const hsl = this.toHsl();
				hsl.s -= amount / 100;
				hsl.s = clamp01(hsl.s);
				return new TinyColor(hsl);
			}
			saturate(amount = 10) {
				const hsl = this.toHsl();
				hsl.s += amount / 100;
				hsl.s = clamp01(hsl.s);
				return new TinyColor(hsl);
			}
			greyscale() {
				return this.desaturate(100);
			}
			spin(amount) {
				const hsl = this.toHsl();
				const hue = (hsl.h + amount) % 360;
				hsl.h = hue < 0 ? 360 + hue : hue;
				return new TinyColor(hsl);
			}
			mix(color, amount = 50) {
				const rgb1 = this.toRgb();
				const rgb2 = new TinyColor(color).toRgb();
				const p = amount / 100;
				const rgba = {
					r: (rgb2.r - rgb1.r) * p + rgb1.r,
					g: (rgb2.g - rgb1.g) * p + rgb1.g,
					b: (rgb2.b - rgb1.b) * p + rgb1.b,
					a: (rgb2.a - rgb1.a) * p + rgb1.a
				};
				return new TinyColor(rgba);
			}
			analogous(results = 6, slices = 30) {
				results = Math.ceil(results);
				const ret = [this];
				if (!Number.isSafeInteger(results) || results <= 1) return ret;
				const hsl = this.toHsl();
				const part = 360 / slices;
				for (hsl.h = (hsl.h - (part * results >> 1) + 720) % 360; --results;) {
					hsl.h = (hsl.h + part) % 360;
					ret.push(new TinyColor(hsl));
				}
				return ret;
			}
			complement() {
				const hsl = this.toHsl();
				hsl.h = (hsl.h + 180) % 360;
				return new TinyColor(hsl);
			}
			monochromatic(results = 6) {
				results = Math.ceil(results);
				if (!Number.isSafeInteger(results) || results <= 0) return [];
				const hsv = this.toHsv();
				const { h } = hsv;
				const { s } = hsv;
				let { v } = hsv;
				const res = [];
				const modification = 1 / results;
				while (results--) {
					res.push(new TinyColor({
						h,
						s,
						v
					}));
					v = (v + modification) % 1;
				}
				return res;
			}
			splitcomplement() {
				const hsl = this.toHsl();
				const { h } = hsl;
				return [
					this,
					new TinyColor({
						h: (h + 72) % 360,
						s: hsl.s,
						l: hsl.l
					}),
					new TinyColor({
						h: (h + 216) % 360,
						s: hsl.s,
						l: hsl.l
					})
				];
			}
			onBackground(background) {
				const fg = this.toRgb();
				const bg = new TinyColor(background).toRgb();
				const alpha = fg.a + bg.a * (1 - fg.a);
				return new TinyColor({
					r: (fg.r * fg.a + bg.r * bg.a * (1 - fg.a)) / alpha,
					g: (fg.g * fg.a + bg.g * bg.a * (1 - fg.a)) / alpha,
					b: (fg.b * fg.a + bg.b * bg.a * (1 - fg.a)) / alpha,
					a: alpha
				});
			}
			triad() {
				return this.polyad(3);
			}
			tetrad() {
				return this.polyad(4);
			}
			polyad(n) {
				const hsl = this.toHsl();
				const { h } = hsl;
				const result = [this];
				const increment = 360 / n;
				for (let i = 1; i < n; i++) result.push(new TinyColor({
					h: (h + i * increment) % 360,
					s: hsl.s,
					l: hsl.l
				}));
				return result;
			}
			equals(color) {
				const comparedColor = new TinyColor(color);
				if (this.format === "cmyk" || comparedColor.format === "cmyk") return this.toCmykString() === comparedColor.toCmykString();
				return this.toRgbString() === comparedColor.toRgbString();
			}
		};
		function constructorChannel(channel) {
			return channel < 1 ? Math.round(channel) : channel;
		}
		function mightBeOklch(input) {
			if (typeof input === "string") return input.length >= 11 && /^\s*oklch/i.test(input);
			return typeof input === "object" && "l" in input && "c" in input && "h" in input;
		}
		function darken(color, amount = 20) {
			return color.mix("#141414", amount).toString();
		}
		function useButtonCustomStyle(props) {
			const _disabled = useFormDisabled();
			const ns = useNamespace("button");
			return (0, vue.computed)(() => {
				let styles = {};
				let buttonColor = props.color;
				if (buttonColor) {
					const match = buttonColor.match(/var\((.*?)\)/);
					if (match) buttonColor = window.getComputedStyle(window.document.documentElement).getPropertyValue(match[1]);
					const color = new TinyColor(buttonColor);
					const activeBgColor = props.dark ? color.tint(20).toString() : darken(color, 20);
					if (props.plain) {
						styles = ns.cssVarBlock({
							"bg-color": props.dark ? darken(color, 90) : color.tint(90).toString(),
							"text-color": buttonColor,
							"border-color": props.dark ? darken(color, 50) : color.tint(50).toString(),
							"hover-text-color": `var(${ns.cssVarName("color-white")})`,
							"hover-bg-color": buttonColor,
							"hover-border-color": buttonColor,
							"active-bg-color": activeBgColor,
							"active-text-color": `var(${ns.cssVarName("color-white")})`,
							"active-border-color": activeBgColor
						});
						if (_disabled.value) {
							styles[ns.cssVarBlockName("disabled-bg-color")] = props.dark ? darken(color, 90) : color.tint(90).toString();
							styles[ns.cssVarBlockName("disabled-text-color")] = props.dark ? darken(color, 50) : color.tint(50).toString();
							styles[ns.cssVarBlockName("disabled-border-color")] = props.dark ? darken(color, 80) : color.tint(80).toString();
						}
					} else if (props.link || props.text) {
						const hoverColor = props.dark ? darken(color, 30) : color.tint(30).toString();
						styles = ns.cssVarBlock({
							"text-color": buttonColor,
							"hover-text-color": hoverColor,
							"active-text-color": activeBgColor
						});
						if (props.link) {
							styles[ns.cssVarBlockName("hover-link-text-color")] = hoverColor;
							styles[ns.cssVarBlockName("active-color")] = activeBgColor;
						}
						if (_disabled.value) {
							const disabledColor = props.dark ? darken(color, 50) : color.tint(50).toString();
							styles[ns.cssVarBlockName("disabled-bg-color")] = "transparent";
							styles[ns.cssVarBlockName("disabled-text-color")] = disabledColor;
							styles[ns.cssVarBlockName("disabled-border-color")] = "transparent";
						}
					} else {
						const hoverBgColor = props.dark ? darken(color, 30) : color.tint(30).toString();
						const textColor = color.isDark() ? `var(${ns.cssVarName("color-white")})` : `var(${ns.cssVarName("color-black")})`;
						styles = ns.cssVarBlock({
							"bg-color": buttonColor,
							"text-color": textColor,
							"border-color": buttonColor,
							"hover-bg-color": hoverBgColor,
							"hover-text-color": textColor,
							"hover-border-color": hoverBgColor,
							"active-bg-color": activeBgColor,
							"active-border-color": activeBgColor
						});
						if (_disabled.value) {
							const disabledButtonColor = props.dark ? darken(color, 50) : color.tint(50).toString();
							styles[ns.cssVarBlockName("disabled-bg-color")] = disabledButtonColor;
							styles[ns.cssVarBlockName("disabled-text-color")] = props.dark ? "rgba(255, 255, 255, 0.5)" : `var(${ns.cssVarName("color-white")})`;
							styles[ns.cssVarBlockName("disabled-border-color")] = disabledButtonColor;
						}
					}
				}
				return styles;
			});
		}
		var button_default$1 = (0, vue.defineComponent)({
			name: "ElButton",
			__name: "button",
			props: buttonProps,
			emits: buttonEmits,
			setup(__props, { expose: __expose, emit: __emit }) {
				const props = __props;
				const emit = __emit;
				const buttonStyle = useButtonCustomStyle(props);
				const ns = useNamespace("button");
				const { _ref, _size, _type, _disabled, _props, _plain, _round, _text, _dashed, shouldAddSpace, handleClick } = useButton(props, emit);
				const buttonKls = (0, vue.computed)(() => [
					ns.b(),
					ns.m(_type.value),
					ns.m(_size.value),
					ns.is("disabled", _disabled.value),
					ns.is("loading", props.loading),
					ns.is("plain", _plain.value),
					ns.is("round", _round.value),
					ns.is("circle", props.circle),
					ns.is("text", _text.value),
					ns.is("dashed", _dashed.value),
					ns.is("link", props.link),
					ns.is("has-bg", props.bg)
				]);
				__expose({
					ref: _ref,
					size: _size,
					type: _type,
					disabled: _disabled,
					shouldAddSpace
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.tag), (0, vue.mergeProps)({
						ref_key: "_ref",
						ref: _ref
					}, (0, vue.unref)(_props), {
						class: buttonKls.value,
						style: (0, vue.unref)(buttonStyle),
						onClick: (0, vue.unref)(handleClick)
					}), {
						default: (0, vue.withCtx)(() => [__props.loading ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [_ctx.$slots.loading ? (0, vue.renderSlot)(_ctx.$slots, "loading", { key: 0 }) : ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), {
							key: 1,
							class: (0, vue.normalizeClass)((0, vue.unref)(ns).is("loading"))
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.loadingIcon)))]),
							_: 1
						}, 8, ["class"]))], 64)) : __props.icon || _ctx.$slots.icon ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), { key: 1 }, {
							default: (0, vue.withCtx)(() => [__props.icon ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.icon), { key: 0 })) : (0, vue.renderSlot)(_ctx.$slots, "icon", { key: 1 })]),
							_: 3
						})) : (0, vue.createCommentVNode)("v-if", true), _ctx.$slots.default ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 2,
							class: (0, vue.normalizeClass)({ [(0, vue.unref)(ns).em("text", "expand")]: (0, vue.unref)(shouldAddSpace) })
						}, [(0, vue.renderSlot)(_ctx.$slots, "default")], 2)) : (0, vue.createCommentVNode)("v-if", true)]),
						_: 3
					}, 16, [
						"class",
						"style",
						"onClick"
					]);
				};
			}
		});
		var buttonGroupProps = {
			size: buttonProps.size,
			type: buttonProps.type,
			direction: {
				type: definePropType(String),
				values: ["horizontal", "vertical"],
				default: "horizontal"
			}
		};
		var button_group_default = (0, vue.defineComponent)({
			name: "ElButtonGroup",
			__name: "button-group",
			props: buttonGroupProps,
			setup(__props) {
				const props = __props;
				(0, vue.provide)(buttonGroupContextKey, (0, vue.reactive)({
					size: (0, vue.toRef)(props, "size"),
					type: (0, vue.toRef)(props, "type")
				}));
				const ns = useNamespace("button");
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", { class: (0, vue.normalizeClass)([(0, vue.unref)(ns).b("group"), (0, vue.unref)(ns).bm("group", props.direction)]) }, [(0, vue.renderSlot)(_ctx.$slots, "default")], 2);
				};
			}
		});
		var ElButton = withInstall(button_default$1, { ButtonGroup: button_group_default });
		withNoopInstall(button_group_default);
		var nodeList = new Map();
		if (isClient) {
			let startClick;
			document.addEventListener("mousedown", (e) => startClick = e);
			document.addEventListener("mouseup", (e) => {
				if (startClick) {
					for (const handlers of nodeList.values()) for (const { documentHandler } of handlers) documentHandler(e, startClick);
					startClick = void 0;
				}
			});
		}
		function createDocumentHandler(el, binding) {
			let excludes = [];
			if (isArray$1(binding.arg)) excludes = binding.arg;
			else if (isElement$1(binding.arg)) excludes.push(binding.arg);
			return function(mouseup, mousedown) {
				const popperRef = binding.instance.popperRef;
				const mouseUpTarget = mouseup.target;
				const mouseDownTarget = mousedown?.target;
				const isBound = !binding || !binding.instance;
				const isTargetExists = !mouseUpTarget || !mouseDownTarget;
				const isContainedByEl = el.contains(mouseUpTarget) || el.contains(mouseDownTarget);
				const isSelf = el === mouseUpTarget;
				const isTargetExcluded = excludes.length && excludes.some((item) => item?.contains(mouseUpTarget)) || excludes.length && excludes.includes(mouseDownTarget);
				const isContainedByPopper = popperRef && (popperRef.contains(mouseUpTarget) || popperRef.contains(mouseDownTarget));
				if (isBound || isTargetExists || isContainedByEl || isSelf || isTargetExcluded || isContainedByPopper) return;
				binding.value(mouseup, mousedown);
			};
		}
		var ClickOutside = {
			beforeMount(el, binding) {
				if (!nodeList.has(el)) nodeList.set(el, []);
				nodeList.get(el).push({
					documentHandler: createDocumentHandler(el, binding),
					bindingFn: binding.value
				});
			},
			updated(el, binding) {
				if (!nodeList.has(el)) nodeList.set(el, []);
				const handlers = nodeList.get(el);
				const oldHandlerIndex = handlers.findIndex((item) => item.bindingFn === binding.oldValue);
				const newHandler = {
					documentHandler: createDocumentHandler(el, binding),
					bindingFn: binding.value
				};
				if (oldHandlerIndex >= 0) handlers.splice(oldHandlerIndex, 1, newHandler);
				else handlers.push(newHandler);
			},
			unmounted(el) {
				nodeList.delete(el);
			}
		};
		var SCOPE = "_RepeatClick";
		var vRepeatClick = {
			beforeMount(el, binding) {
				const value = binding.value;
				const { interval = 100, delay = 600 } = isFunction$1(value) ? {} : value;
				let intervalId;
				let delayId;
				const handler = () => isFunction$1(value) ? value() : value.handler();
				const clear = () => {
					if (delayId) {
						clearTimeout(delayId);
						delayId = void 0;
					}
					if (intervalId) {
						clearInterval(intervalId);
						intervalId = void 0;
					}
				};
				const start = (evt) => {
					if (evt.button !== 0) return;
					clear();
					handler();
					document.addEventListener("mouseup", clear, {
						once: true,
						capture: true
					});
					delayId = setTimeout(() => {
						intervalId = setInterval(() => {
							handler();
						}, interval);
					}, delay);
				};
				el[SCOPE] = {
					start,
					clear
				};
				el.addEventListener("mousedown", start);
			},
			unmounted(el) {
				if (!el[SCOPE]) return;
				const { start, clear } = el[SCOPE];
				if (start) el.removeEventListener("mousedown", start);
				if (clear) {
					clear();
					document.removeEventListener("mouseup", clear, true);
				}
				el[SCOPE] = null;
			}
		};
		var tagProps = buildProps({
			type: {
				type: String,
				values: [
					"primary",
					"success",
					"info",
					"warning",
					"danger"
				],
				default: "primary"
			},
			closable: Boolean,
			disableTransitions: Boolean,
			hit: Boolean,
			color: String,
			size: {
				type: String,
				values: componentSizes
			},
			effect: {
				type: String,
				values: [
					"dark",
					"light",
					"plain"
				],
				default: "light"
			},
			round: Boolean
		});
		var tagEmits = {
			close: (evt) => evt instanceof MouseEvent,
			click: (evt) => evt instanceof MouseEvent
		};
		var _hoisted_1$24 = ["aria-label"];
		var _hoisted_2$17 = ["aria-label"];
		var ElTag = withInstall((0, vue.defineComponent)({
			name: "ElTag",
			__name: "tag",
			props: tagProps,
			emits: tagEmits,
			setup(__props, { emit: __emit }) {
				const props = __props;
				const emit = __emit;
				const tagSize = useFormSize();
				const { t } = useLocale();
				const ns = useNamespace("tag");
				const containerKls = (0, vue.computed)(() => {
					const { type, hit, effect, closable, round } = props;
					return [
						ns.b(),
						ns.is("closable", closable),
						ns.m(type || "primary"),
						ns.m(tagSize.value),
						ns.m(effect),
						ns.is("hit", hit),
						ns.is("round", round)
					];
				});
				const handleClose = (event) => {
					emit("close", event);
				};
				const handleClick = (event) => {
					emit("click", event);
				};
				const handleVNodeMounted = (vnode) => {
					if (vnode?.component?.subTree?.component?.bum) vnode.component.subTree.component.bum = null;
				};
				return (_ctx, _cache) => {
					return __props.disableTransitions ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						key: 0,
						class: (0, vue.normalizeClass)(containerKls.value),
						style: (0, vue.normalizeStyle)({ backgroundColor: __props.color }),
						onClick: handleClick
					}, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("content")) }, [(0, vue.renderSlot)(_ctx.$slots, "default")], 2), __props.closable ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
						key: 0,
						"aria-label": (0, vue.unref)(t)("el.tag.close"),
						class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("close")),
						type: "button",
						onClick: (0, vue.withModifiers)(handleClose, ["stop"])
					}, [(0, vue.createVNode)((0, vue.unref)(ElIcon), null, {
						default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(close_default))]),
						_: 1
					})], 10, _hoisted_1$24)) : (0, vue.createCommentVNode)("v-if", true)], 6)) : ((0, vue.openBlock)(), (0, vue.createBlock)(vue.Transition, {
						key: 1,
						name: `${(0, vue.unref)(ns).namespace.value}-zoom-in-center`,
						appear: "",
						onVnodeMounted: handleVNodeMounted
					}, {
						default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("span", {
							class: (0, vue.normalizeClass)(containerKls.value),
							style: (0, vue.normalizeStyle)({ backgroundColor: __props.color }),
							onClick: handleClick
						}, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("content")) }, [(0, vue.renderSlot)(_ctx.$slots, "default")], 2), __props.closable ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 0,
							"aria-label": (0, vue.unref)(t)("el.tag.close"),
							class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("close")),
							type: "button",
							onClick: (0, vue.withModifiers)(handleClose, ["stop"])
						}, [(0, vue.createVNode)((0, vue.unref)(ElIcon), null, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(close_default))]),
							_: 1
						})], 10, _hoisted_2$17)) : (0, vue.createCommentVNode)("v-if", true)], 6)]),
						_: 3
					}, 8, ["name"]));
				};
			}
		}));
		var selectGroupKey = Symbol("ElSelectGroup");
		var selectKey = Symbol("ElSelect");
		var defaultProps$1 = {
			label: "label",
			value: "value",
			disabled: "disabled",
			options: "options"
		};
		function useProps(props) {
			const aliasProps = (0, vue.ref)({
				...defaultProps$1,
				...props.props
			});
			let cache = { ...props.props };
			(0, vue.watch)(() => props.props, (val) => {
				if (!isEqual(val, cache)) {
					aliasProps.value = {
						...defaultProps$1,
						...val
					};
					cache = { ...val };
				}
			}, { deep: true });
			const getLabel = (option) => get(option, aliasProps.value.label);
			const getValue = (option) => get(option, aliasProps.value.value);
			const getDisabled = (option) => get(option, aliasProps.value.disabled);
			const getOptions = (option) => get(option, aliasProps.value.options);
			return {
				aliasProps,
				getLabel,
				getValue,
				getDisabled,
				getOptions
			};
		}
		var selectProps = buildProps({
			name: String,
			id: String,
			modelValue: {
				type: definePropType([
					Array,
					String,
					Number,
					Boolean,
					Object
				]),
				default: void 0
			},
			autocomplete: {
				type: String,
				default: "off"
			},
			automaticDropdown: Boolean,
			size: useSizeProp,
			effect: {
				type: definePropType(String),
				default: "light"
			},
			disabled: {
				type: Boolean,
				default: void 0
			},
			clearable: Boolean,
			filterable: Boolean,
			allowCreate: Boolean,
			loading: Boolean,
			popperClass: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: ""
			},
			popperStyle: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: void 0
			},
			popperOptions: {
				type: definePropType(Object),
				default: () => ({})
			},
			remote: Boolean,
			debounce: {
				type: Number,
				default: 300
			},
			loadingText: String,
			noMatchText: String,
			noDataText: String,
			remoteMethod: { type: definePropType(Function) },
			filterMethod: { type: definePropType(Function) },
			multiple: Boolean,
			multipleLimit: {
				type: Number,
				default: 0
			},
			placeholder: { type: String },
			defaultFirstOption: Boolean,
			reserveKeyword: {
				type: Boolean,
				default: true
			},
			valueKey: {
				type: String,
				default: "value"
			},
			collapseTags: Boolean,
			collapseTagsTooltip: Boolean,
			tagTooltip: {
				type: definePropType(Object),
				default: () => ({})
			},
			maxCollapseTags: {
				type: Number,
				default: 1
			},
			teleported: useTooltipContentProps.teleported,
			persistent: {
				type: Boolean,
				default: true
			},
			clearIcon: {
				type: iconPropType,
				default: circle_close_default
			},
			fitInputWidth: Boolean,
			suffixIcon: {
				type: iconPropType,
				default: arrow_down_default
			},
			tagType: {
				...tagProps.type,
				default: "info"
			},
			tagEffect: {
				...tagProps.effect,
				default: "light"
			},
			validateEvent: {
				type: Boolean,
				default: true
			},
			remoteShowSuffix: Boolean,
			showArrow: {
				type: Boolean,
				default: true
			},
			offset: {
				type: Number,
				default: 12
			},
			placement: {
				type: definePropType(String),
				values: Ee,
				default: "bottom-start"
			},
			fallbackPlacements: {
				type: definePropType(Array),
				default: [
					"bottom-start",
					"top-start",
					"right",
					"left"
				]
			},
			tabindex: {
				type: [String, Number],
				default: 0
			},
			appendTo: useTooltipContentProps.appendTo,
			options: { type: definePropType(Array) },
			props: {
				type: definePropType(Object),
				default: () => defaultProps$1
			},
			...useEmptyValuesProps,
			...useAriaProps(["ariaLabel"])
		});
		var selectEmits = {
			[UPDATE_MODEL_EVENT]: (val) => true,
			[CHANGE_EVENT]: (val) => true,
			"popup-scroll": scrollbarEmits.scroll,
			"end-reached": scrollbarEmits["end-reached"],
			"remove-tag": (val) => true,
			"visible-change": (visible) => true,
			focus: (evt) => evt instanceof FocusEvent,
			blur: (evt) => evt instanceof FocusEvent,
			clear: () => true
		};
		var COMPONENT_NAME$3 = "ElOption";
		var optionProps = buildProps({
			value: {
				type: [
					String,
					Number,
					Boolean,
					Object
				],
				required: true
			},
			label: { type: [String, Number] },
			created: Boolean,
			disabled: Boolean
		});
		function useOption(props, states) {
			const select = (0, vue.inject)(selectKey);
			if (!select) throwError(COMPONENT_NAME$3, "usage: <el-select><el-option /></el-select/>");
			const selectGroup = (0, vue.inject)(selectGroupKey, { disabled: false });
			const itemSelected = (0, vue.computed)(() => {
				return contains(castArray$1(select.props.modelValue), props.value);
			});
			const limitReached = (0, vue.computed)(() => {
				if (select.props.multiple) {
					const modelValue = castArray$1(select.props.modelValue ?? []);
					return !itemSelected.value && modelValue.length >= select.props.multipleLimit && select.props.multipleLimit > 0;
				} else return false;
			});
			const currentLabel = (0, vue.computed)(() => {
				return props.label ?? (isObject$2(props.value) ? "" : props.value);
			});
			const currentValue = (0, vue.computed)(() => {
				return props.value || props.label || "";
			});
			const isDisabled = (0, vue.computed)(() => {
				return select.selectDisabled || props.disabled || states.groupDisabled || limitReached.value;
			});
			const instance = (0, vue.getCurrentInstance)();
			const contains = (arr = [], target) => {
				if (!isObject$2(props.value)) return arr && arr.includes(target);
				else {
					const valueKey = select.props.valueKey;
					return arr && arr.some((item) => {
						return (0, vue.toRaw)(get(item, valueKey)) === get(target, valueKey);
					});
				}
			};
			const hoverItem = () => {
				if (!isDisabled.value) select.states.hoveringIndex = select.optionsArray.indexOf(instance.proxy);
			};
			const updateOption = (query) => {
				states.visible = new RegExp(escapeStringRegexp(query), "i").test(String(currentLabel.value)) || props.created;
			};
			(0, vue.watch)(() => currentLabel.value, () => {
				if (!props.created && !select.props.remote) select.setSelected();
			});
			(0, vue.watch)(() => props.value, (val, oldVal) => {
				const { remote, valueKey } = select.props;
				if (remote ? val !== oldVal : !isEqual(val, oldVal)) {
					select.onOptionDestroy(oldVal, instance.proxy);
					select.onOptionCreate(instance.proxy);
				}
				if (!props.created && !remote) {
					if (valueKey && isObject$2(val) && isObject$2(oldVal) && val[valueKey] === oldVal[valueKey]) return;
					select.setSelected();
				}
			});
			(0, vue.watch)(() => selectGroup.disabled, () => {
				states.groupDisabled = selectGroup.disabled;
			}, { immediate: true });
			return {
				select,
				currentLabel,
				currentValue,
				itemSelected,
				isDisabled,
				hoverItem,
				updateOption
			};
		}
		var option_vue_vue_type_script_lang_default = (0, vue.defineComponent)({
			name: COMPONENT_NAME$3,
			componentName: COMPONENT_NAME$3,
			props: optionProps,
			setup(props) {
				const ns = useNamespace("select");
				const id = useId();
				const containerKls = (0, vue.computed)(() => [
					ns.be("dropdown", "item"),
					ns.is("disabled", (0, vue.unref)(isDisabled)),
					ns.is("selected", (0, vue.unref)(itemSelected)),
					ns.is("hovering", (0, vue.unref)(hover))
				]);
				const states = (0, vue.reactive)({
					index: -1,
					groupDisabled: false,
					visible: true,
					hover: false
				});
				const mouseMoveEventName = isIOS ? null : "mousemove";
				const { currentLabel, itemSelected, isDisabled, select, hoverItem, updateOption } = useOption(props, states);
				const { visible, hover } = (0, vue.toRefs)(states);
				const vm = (0, vue.getCurrentInstance)().proxy;
				select.onOptionCreate(vm);
				(0, vue.onBeforeUnmount)(() => {
					const key = vm.value;
					(0, vue.nextTick)(() => {
						const { selected: selectedOptions } = select.states;
						const doesSelected = selectedOptions.some((item) => {
							return item.value === vm.value;
						});
						if (select.states.cachedOptions.get(key) === vm && !doesSelected) select.states.cachedOptions.delete(key);
					});
					select.onOptionDestroy(key, vm);
				});
				function selectOptionClick() {
					if (!isDisabled.value) select.handleOptionSelect(vm);
				}
				const handleMousedown = (event) => {
					let target = event.target;
					const currentTarget = event.currentTarget;
					while (target && target !== currentTarget) {
						if (isFocusable(target)) return;
						target = target.parentElement;
					}
					event.preventDefault();
				};
				return {
					ns,
					id,
					containerKls,
					currentLabel,
					itemSelected,
					isDisabled,
					select,
					visible,
					hover,
					states,
					mouseMoveEventName,
					hoverItem,
					handleMousedown,
					updateOption,
					selectOptionClick
				};
			}
		});
		var _hoisted_1$23 = [
			"id",
			"aria-disabled",
			"aria-selected"
		];
		function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
			return (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createElementBlock)("li", (0, vue.mergeProps)({
				id: _ctx.id,
				class: _ctx.containerKls,
				role: "option",
				"aria-disabled": _ctx.isDisabled || void 0,
				"aria-selected": _ctx.itemSelected
			}, { [(0, vue.toHandlerKey)(_ctx.mouseMoveEventName)]: _cache[0] || (_cache[0] = (...args) => _ctx.hoverItem && _ctx.hoverItem(...args)) }, {
				onMousedown: _cache[1] || (_cache[1] = (...args) => _ctx.handleMousedown && _ctx.handleMousedown(...args)),
				onClick: _cache[2] || (_cache[2] = (0, vue.withModifiers)((...args) => _ctx.selectOptionClick && _ctx.selectOptionClick(...args), ["stop"]))
			}), [(0, vue.renderSlot)(_ctx.$slots, "default", {}, () => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(_ctx.currentLabel), 1)])], 16, _hoisted_1$23)), [[vue.vShow, _ctx.visible]]);
		}
		var option_default = _plugin_vue_export_helper_default(option_vue_vue_type_script_lang_default, [["render", _sfc_render$3]]);
		var option_group_vue_vue_type_script_lang_default = (0, vue.defineComponent)({
			name: "ElOptionGroup",
			componentName: "ElOptionGroup",
			props: {
				label: String,
				disabled: Boolean
			},
			setup(props) {
				const ns = useNamespace("select");
				const groupRef = (0, vue.ref)();
				const instance = (0, vue.getCurrentInstance)();
				const children = (0, vue.ref)([]);
				(0, vue.provide)(selectGroupKey, (0, vue.reactive)({ ...(0, vue.toRefs)(props) }));
				const visible = (0, vue.computed)(() => children.value.some((option) => option.visible === true));
				const isOption = (node) => node.type.name === "ElOption" && !!node.component?.proxy;
				const flattedChildren = (node) => {
					const nodes = castArray$1(node);
					const children = [];
					nodes.forEach((child) => {
						if (!(0, vue.isVNode)(child)) return;
						if (isOption(child)) children.push(child.component.proxy);
						else if (isArray$1(child.children) && child.children.length) children.push(...flattedChildren(child.children));
						else if (child.component?.subTree) children.push(...flattedChildren(child.component.subTree));
					});
					return children;
				};
				const updateChildren = () => {
					children.value = flattedChildren(instance.subTree);
				};
				(0, vue.onMounted)(() => {
					updateChildren();
				});
				useMutationObserver(groupRef, updateChildren, {
					attributes: true,
					subtree: true,
					childList: true
				});
				return {
					groupRef,
					visible,
					ns
				};
			}
		});
		function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
			return (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createElementBlock)("ul", {
				ref: "groupRef",
				class: (0, vue.normalizeClass)(_ctx.ns.be("group", "wrap"))
			}, [(0, vue.createElementVNode)("li", { class: (0, vue.normalizeClass)(_ctx.ns.be("group", "title")) }, (0, vue.toDisplayString)(_ctx.label), 3), (0, vue.createElementVNode)("li", null, [(0, vue.createElementVNode)("ul", { class: (0, vue.normalizeClass)(_ctx.ns.b("group")) }, [(0, vue.renderSlot)(_ctx.$slots, "default")], 2)])], 2)), [[vue.vShow, _ctx.visible]]);
		}
		var option_group_default = _plugin_vue_export_helper_default(option_group_vue_vue_type_script_lang_default, [["render", _sfc_render$2]]);
		var select_dropdown_vue_vue_type_script_lang_default = (0, vue.defineComponent)({
			name: "ElSelectDropdown",
			componentName: "ElSelectDropdown",
			setup() {
				const select = (0, vue.inject)(selectKey);
				const ns = useNamespace("select");
				const popperClass = (0, vue.computed)(() => select.props.popperClass);
				const isMultiple = (0, vue.computed)(() => select.props.multiple);
				const isFitInputWidth = (0, vue.computed)(() => select.props.fitInputWidth);
				const minWidth = (0, vue.ref)("");
				function updateMinWidth() {
					const offsetWidth = select.selectRef?.offsetWidth;
					if (offsetWidth) minWidth.value = `${offsetWidth - 2}px`;
					else minWidth.value = "";
				}
				(0, vue.onMounted)(() => {
					updateMinWidth();
					useResizeObserver(select.selectRef, () => {
						rAF(updateMinWidth);
					});
				});
				return {
					ns,
					minWidth,
					popperClass,
					isMultiple,
					isFitInputWidth
				};
			}
		});
		function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
			return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
				class: (0, vue.normalizeClass)([
					_ctx.ns.b("dropdown"),
					_ctx.ns.is("multiple", _ctx.isMultiple),
					_ctx.popperClass
				]),
				style: (0, vue.normalizeStyle)({ [_ctx.isFitInputWidth ? "width" : "minWidth"]: _ctx.minWidth })
			}, [
				_ctx.$slots.header ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					key: 0,
					class: (0, vue.normalizeClass)(_ctx.ns.be("dropdown", "header"))
				}, [(0, vue.renderSlot)(_ctx.$slots, "header")], 2)) : (0, vue.createCommentVNode)("v-if", true),
				(0, vue.renderSlot)(_ctx.$slots, "default"),
				_ctx.$slots.footer ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					key: 1,
					class: (0, vue.normalizeClass)(_ctx.ns.be("dropdown", "footer"))
				}, [(0, vue.renderSlot)(_ctx.$slots, "footer")], 2)) : (0, vue.createCommentVNode)("v-if", true)
			], 6);
		}
		var select_dropdown_default = _plugin_vue_export_helper_default(select_dropdown_vue_vue_type_script_lang_default, [["render", _sfc_render$1]]);
		var useSelect = (props, emit) => {
			const { t } = useLocale();
			const slots = (0, vue.useSlots)();
			const contentId = useId();
			const nsSelect = useNamespace("select");
			const nsInput = useNamespace("input");
			const states = (0, vue.reactive)({
				inputValue: "",
				options: new Map(),
				cachedOptions: new Map(),
				optionValues: [],
				selected: [],
				collapseItemWidth: 0,
				selectedLabel: "",
				hoveringIndex: -1,
				previousQuery: null,
				inputHovering: false,
				menuVisibleOnFocus: false,
				isBeforeHide: false
			});
			const selectRef = (0, vue.ref)();
			const selectionRef = (0, vue.ref)();
			const tooltipRef = (0, vue.ref)();
			const tagTooltipRef = (0, vue.ref)();
			const inputRef = (0, vue.ref)();
			const prefixRef = (0, vue.ref)();
			const suffixRef = (0, vue.ref)();
			const menuRef = (0, vue.ref)();
			const tagMenuRef = (0, vue.ref)();
			const collapseItemRef = (0, vue.ref)();
			const scrollbarRef = (0, vue.ref)();
			const expanded = (0, vue.ref)(false);
			const hoverOption = (0, vue.ref)();
			const debouncing = (0, vue.ref)(false);
			const { form, formItem } = useFormItem();
			const { inputId } = useFormItemInputId(props, { formItemContext: formItem });
			const { valueOnClear, isEmptyValue } = useEmptyValues(props);
			const { isComposing, handleCompositionStart, handleCompositionUpdate, handleCompositionEnd } = useComposition({ afterComposition: (e) => onInput(e) });
			const selectDisabled = useFormDisabled();
			const { wrapperRef, isFocused, handleBlur } = useFocusController(inputRef, {
				disabled: selectDisabled,
				afterFocus() {
					if (props.automaticDropdown && !expanded.value) {
						expanded.value = true;
						states.menuVisibleOnFocus = true;
					}
				},
				beforeBlur(event) {
					return tooltipRef.value?.isFocusInsideContent(event) || tagTooltipRef.value?.isFocusInsideContent(event);
				},
				afterBlur() {
					expanded.value = false;
					states.menuVisibleOnFocus = false;
					if (props.validateEvent) formItem?.validate?.("blur").catch(NOOP);
				}
			});
			const hasModelValue = (0, vue.computed)(() => {
				return isArray$1(props.modelValue) ? props.modelValue.length > 0 : !isEmptyValue(props.modelValue);
			});
			const needStatusIcon = (0, vue.computed)(() => form?.statusIcon ?? false);
			const showClearBtn = (0, vue.computed)(() => {
				return props.clearable && !selectDisabled.value && hasModelValue.value && (isFocused.value || states.inputHovering);
			});
			const iconComponent = (0, vue.computed)(() => props.remote && props.filterable && !props.remoteShowSuffix ? "" : props.suffixIcon);
			const iconReverse = (0, vue.computed)(() => nsSelect.is("reverse", !!(iconComponent.value && expanded.value)));
			const validateState = (0, vue.computed)(() => formItem?.validateState || "");
			const validateIcon = (0, vue.computed)(() => validateState.value && ValidateComponentsMap[validateState.value]);
			const debounce = (0, vue.computed)(() => props.remote ? props.debounce : 0);
			const isRemoteSearchEmpty = (0, vue.computed)(() => props.remote && !states.inputValue && states.options.size === 0);
			const emptyText = (0, vue.computed)(() => {
				if (props.loading) return props.loadingText || t("el.select.loading");
				else {
					if (props.filterable && states.inputValue && states.options.size > 0 && filteredOptionsCount.value === 0) return props.noMatchText || t("el.select.noMatch");
					if (states.options.size === 0) return props.noDataText || t("el.select.noData");
				}
				return null;
			});
			const filteredOptionsCount = (0, vue.computed)(() => optionsArray.value.filter((option) => option.visible).length);
			const optionsArray = (0, vue.computed)(() => {
				const list = Array.from(states.options.values());
				const newList = [];
				states.optionValues.forEach((item) => {
					const index = list.findIndex((i) => i.value === item);
					if (index > -1) newList.push(list[index]);
				});
				return newList.length >= list.length ? newList : list;
			});
			const cachedOptionsArray = (0, vue.computed)(() => Array.from(states.cachedOptions.values()));
			const showNewOption = (0, vue.computed)(() => {
				const hasExistingOption = optionsArray.value.filter((option) => {
					return !option.created;
				}).some((option) => {
					return option.currentLabel === states.inputValue;
				});
				return props.filterable && props.allowCreate && states.inputValue !== "" && !hasExistingOption;
			});
			const updateOptions = () => {
				if (props.filterable && isFunction$1(props.filterMethod)) return;
				if (props.filterable && props.remote && isFunction$1(props.remoteMethod)) return;
				optionsArray.value.forEach((option) => {
					option.updateOption?.(states.inputValue);
				});
			};
			const selectSize = useFormSize();
			const collapseTagSize = (0, vue.computed)(() => ["small"].includes(selectSize.value) ? "small" : "default");
			const dropdownMenuVisible = (0, vue.computed)({
				get() {
					return expanded.value && (props.loading || !isRemoteSearchEmpty.value || props.remote && !!slots.empty) && (!debouncing.value || !isEmpty(states.previousQuery) || states.options.size > 0);
				},
				set(val) {
					expanded.value = val;
				}
			});
			const shouldShowPlaceholder = (0, vue.computed)(() => {
				if (props.multiple && !isUndefined(props.modelValue)) return castArray$1(props.modelValue).length === 0 && !states.inputValue;
				const value = isArray$1(props.modelValue) ? props.modelValue[0] : props.modelValue;
				return props.filterable || isUndefined(value) ? !states.inputValue : true;
			});
			const currentPlaceholder = (0, vue.computed)(() => {
				const _placeholder = props.placeholder ?? t("el.select.placeholder");
				return props.multiple || !hasModelValue.value ? _placeholder : states.selectedLabel;
			});
			const mouseEnterEventName = isIOS ? null : "mouseenter";
			(0, vue.watch)(() => props.modelValue, (val, oldVal) => {
				if (props.multiple) {
					if (props.filterable && !props.reserveKeyword) {
						states.inputValue = "";
						handleQueryChange("");
					}
				}
				setSelected();
				if (!isEqual(val, oldVal) && props.validateEvent) formItem?.validate("change").catch(NOOP);
			}, {
				flush: "post",
				deep: true
			});
			(0, vue.watch)(() => expanded.value, (val) => {
				if (val) handleQueryChange(states.inputValue);
				else {
					states.inputValue = "";
					states.previousQuery = null;
					states.isBeforeHide = true;
					states.menuVisibleOnFocus = false;
				}
			});
			(0, vue.watch)(() => states.options.entries(), () => {
				if (!isClient) return;
				setSelected();
				if (props.defaultFirstOption && (props.filterable || props.remote) && filteredOptionsCount.value) checkDefaultFirstOption();
			}, { flush: "post" });
			(0, vue.watch)([() => states.hoveringIndex, optionsArray], ([val]) => {
				if (isNumber(val) && val > -1) hoverOption.value = optionsArray.value[val] || {};
				else hoverOption.value = {};
				optionsArray.value.forEach((option) => {
					option.hover = hoverOption.value === option;
				});
			});
			(0, vue.watchEffect)(() => {
				if (states.isBeforeHide) return;
				updateOptions();
			});
			const handleQueryChange = (val) => {
				if (states.previousQuery === val || isComposing.value) return;
				states.previousQuery = val;
				if (props.filterable && isFunction$1(props.filterMethod)) props.filterMethod(val);
				else if (props.filterable && props.remote && isFunction$1(props.remoteMethod)) props.remoteMethod(val);
				if (props.defaultFirstOption && (props.filterable || props.remote) && filteredOptionsCount.value) (0, vue.nextTick)(checkDefaultFirstOption);
				else (0, vue.nextTick)(updateHoveringIndex);
			};
			const checkDefaultFirstOption = () => {
				const optionsInDropdown = optionsArray.value.filter((n) => n.visible && !n.disabled && !n.states.groupDisabled);
				const userCreatedOption = optionsInDropdown.find((n) => n.created);
				const firstOriginOption = optionsInDropdown[0];
				const valueList = optionsArray.value.map((item) => item.value);
				states.hoveringIndex = getValueIndex(valueList, userCreatedOption || firstOriginOption);
			};
			const setSelected = () => {
				if (!props.multiple) {
					const value = isArray$1(props.modelValue) ? props.modelValue[0] : props.modelValue;
					const option = getOption(value);
					states.selectedLabel = option.currentLabel;
					states.selected = [option];
					return;
				} else states.selectedLabel = "";
				const result = [];
				if (!isUndefined(props.modelValue)) castArray$1(props.modelValue).forEach((value) => {
					result.push(getOption(value));
				});
				states.selected = result;
			};
			const getOption = (value) => {
				let option;
				const isObjectValue = isPlainObject$1(value);
				const cachedOptions = cachedOptionsArray.value;
				for (let i = cachedOptions.length - 1; i >= 0; i--) {
					const cachedOption = cachedOptions[i];
					if (isObjectValue ? get(cachedOption.value, props.valueKey) === get(value, props.valueKey) : cachedOption.value === value) {
						option = {
							index: optionsArray.value.filter((opt) => !opt.created).indexOf(cachedOption),
							value,
							currentLabel: cachedOption.currentLabel,
							get isDisabled() {
								return cachedOption.isDisabled;
							}
						};
						break;
					}
				}
				if (option) return option;
				const existingSelected = states.selected.find((item) => isObjectValue ? get(item.value, props.valueKey) === get(value, props.valueKey) : item.value === value);
				return {
					index: -1,
					value,
					currentLabel: isObjectValue ? value.label : existingSelected ? existingSelected.currentLabel : value ?? ""
				};
			};
			const updateHoveringIndex = () => {
				const length = states.selected.length;
				if (length > 0) {
					const lastOption = states.selected[length - 1];
					states.hoveringIndex = optionsArray.value.findIndex((item) => getValueKey(lastOption) === getValueKey(item));
				} else states.hoveringIndex = -1;
			};
			const resetCollapseItemWidth = () => {
				states.collapseItemWidth = collapseItemRef.value.getBoundingClientRect().width;
			};
			const updateTooltip = () => {
				tooltipRef.value?.updatePopper?.();
			};
			const updateTagTooltip = () => {
				tagTooltipRef.value?.updatePopper?.();
			};
			const onInputChange = () => {
				if (states.inputValue.length > 0 && !expanded.value) expanded.value = true;
				handleQueryChange(states.inputValue);
			};
			const onInput = (event) => {
				states.inputValue = event.target.value;
				if (props.remote) {
					debouncing.value = true;
					debouncedOnInputChange();
				} else return onInputChange();
			};
			const debouncedOnInputChange = useDebounceFn(() => {
				onInputChange();
				debouncing.value = false;
			}, debounce);
			const emitChange = (val) => {
				if (!isEqual(props.modelValue, val)) emit(CHANGE_EVENT, val);
			};
			const getLastNotDisabledIndex = (value) => findLastIndex(value, (it) => {
				const option = states.cachedOptions.get(it);
				return !option?.disabled && !option?.states.groupDisabled;
			});
			const deletePrevTag = (e) => {
				const code = getEventCode(e);
				if (!props.multiple) return;
				if (code === EVENT_CODE.delete) return;
				if (e.target.value.length <= 0) {
					const value = castArray$1(props.modelValue).slice();
					const lastNotDisabledIndex = getLastNotDisabledIndex(value);
					if (lastNotDisabledIndex < 0) return;
					const removeTagValue = value[lastNotDisabledIndex];
					value.splice(lastNotDisabledIndex, 1);
					emit(UPDATE_MODEL_EVENT, value);
					emitChange(value);
					emit("remove-tag", removeTagValue);
				}
			};
			const deleteTag = (event, tag) => {
				const index = states.selected.indexOf(tag);
				if (index > -1 && !selectDisabled.value) {
					const value = castArray$1(props.modelValue).slice();
					value.splice(index, 1);
					emit(UPDATE_MODEL_EVENT, value);
					emitChange(value);
					emit("remove-tag", tag.value);
				}
				event.stopPropagation();
				focus();
			};
			const deleteSelected = (event) => {
				event.stopPropagation();
				const value = props.multiple ? [] : valueOnClear.value;
				if (props.multiple) {
					for (const item of states.selected) if (item.isDisabled) value.push(item.value);
				}
				emit(UPDATE_MODEL_EVENT, value);
				emitChange(value);
				states.hoveringIndex = -1;
				expanded.value = false;
				emit("clear");
				focus();
			};
			const handleOptionSelect = (option) => {
				if (selectDisabled.value) return;
				if (props.multiple) {
					const value = castArray$1(props.modelValue ?? []).slice();
					const optionIndex = getValueIndex(value, option);
					if (optionIndex > -1) value.splice(optionIndex, 1);
					else if (props.multipleLimit <= 0 || value.length < props.multipleLimit) value.push(option.value);
					emit(UPDATE_MODEL_EVENT, value);
					emitChange(value);
					if (option.created) handleQueryChange("");
					if (props.filterable && (option.created || !props.reserveKeyword)) states.inputValue = "";
				} else {
					!isEqual(props.modelValue, option.value) && emit("update:modelValue", option.value);
					emitChange(option.value);
					expanded.value = false;
				}
				focus();
				if (expanded.value) return;
				(0, vue.nextTick)(() => {
					scrollToOption(option);
				});
			};
			const getValueIndex = (arr, option) => {
				if (isUndefined(option)) return -1;
				if (!isObject$2(option.value)) return arr.indexOf(option.value);
				return arr.findIndex((item) => {
					return isEqual(get(item, props.valueKey), getValueKey(option));
				});
			};
			const scrollToOption = (option) => {
				const targetOption = isArray$1(option) ? option[option.length - 1] : option;
				let target = null;
				if (!isNil(targetOption?.value)) {
					const options = optionsArray.value.filter((item) => item.value === targetOption.value);
					if (options.length > 0) target = options[0].$el;
				}
				if (tooltipRef.value && target) {
					const menu = tooltipRef.value?.popperRef?.contentRef?.querySelector?.(`.${nsSelect.be("dropdown", "wrap")}`);
					if (menu) scrollIntoView(menu, target);
				}
				scrollbarRef.value?.handleScroll();
			};
			const onOptionCreate = (vm) => {
				states.options.set(vm.value, vm);
				states.cachedOptions.set(vm.value, vm);
			};
			const onOptionDestroy = (key, vm) => {
				if (states.options.get(key) === vm) states.options.delete(key);
			};
			const popperRef = (0, vue.computed)(() => {
				return tooltipRef.value?.popperRef?.contentRef;
			});
			const handleMenuEnter = () => {
				states.isBeforeHide = false;
				(0, vue.nextTick)(() => {
					scrollbarRef.value?.update();
					scrollToOption(states.selected);
				});
			};
			const focus = () => {
				inputRef.value?.focus();
			};
			const blur = () => {
				if (expanded.value) {
					expanded.value = false;
					(0, vue.nextTick)(() => inputRef.value?.blur());
					return;
				}
				inputRef.value?.blur();
			};
			const handleClearClick = (event) => {
				deleteSelected(event);
			};
			const handleClickOutside = (event) => {
				expanded.value = false;
				if (isFocused.value) {
					const _event = new FocusEvent("blur", event);
					(0, vue.nextTick)(() => handleBlur(_event));
				}
			};
			const handleEsc = () => {
				if (states.inputValue.length > 0) states.inputValue = "";
				else expanded.value = false;
			};
			const toggleMenu = (event) => {
				if (selectDisabled.value || props.filterable && expanded.value && event && !suffixRef.value?.contains(event.target)) return;
				if (isIOS) states.inputHovering = true;
				if (states.menuVisibleOnFocus) states.menuVisibleOnFocus = false;
				else expanded.value = !expanded.value;
			};
			const selectOption = () => {
				if (!expanded.value) toggleMenu();
				else {
					const option = optionsArray.value[states.hoveringIndex];
					if (option && !option.isDisabled) handleOptionSelect(option);
				}
			};
			const getValueKey = (item) => {
				return isObject$2(item.value) ? get(item.value, props.valueKey) : item.value;
			};
			const optionsAllDisabled = (0, vue.computed)(() => optionsArray.value.filter((option) => option.visible).every((option) => option.isDisabled));
			const showTagList = (0, vue.computed)(() => {
				if (!props.multiple) return [];
				return props.collapseTags ? states.selected.slice(0, props.maxCollapseTags) : states.selected;
			});
			const collapseTagList = (0, vue.computed)(() => {
				if (!props.multiple) return [];
				return props.collapseTags ? states.selected.slice(props.maxCollapseTags) : [];
			});
			const navigateOptions = (direction) => {
				if (!expanded.value) {
					expanded.value = true;
					return;
				}
				if (states.options.size === 0 || filteredOptionsCount.value === 0 || isComposing.value) return;
				if (!optionsAllDisabled.value) {
					if (direction === "next") {
						states.hoveringIndex++;
						if (states.hoveringIndex === states.options.size) states.hoveringIndex = 0;
					} else if (direction === "prev") {
						states.hoveringIndex--;
						if (states.hoveringIndex < 0) states.hoveringIndex = states.options.size - 1;
					}
					const option = optionsArray.value[states.hoveringIndex];
					if (option.isDisabled || !option.visible) navigateOptions(direction);
					(0, vue.nextTick)(() => scrollToOption(hoverOption.value));
				}
			};
			const findFocusableIndex = (arr, start, step, len) => {
				for (let i = start; i >= 0 && i < len; i += step) {
					const obj = arr[i];
					if (!obj?.isDisabled && obj?.visible) return i;
				}
				return null;
			};
			const focusOption = (targetIndex, mode) => {
				const len = states.options.size;
				if (len === 0) return;
				const start = clamp(targetIndex, 0, len - 1);
				const options = optionsArray.value;
				const direction = mode === "up" ? -1 : 1;
				const newIndex = findFocusableIndex(options, start, direction, len) ?? findFocusableIndex(options, start - direction, -direction, len);
				if (newIndex != null) {
					states.hoveringIndex = newIndex;
					(0, vue.nextTick)(() => scrollToOption(hoverOption.value));
				}
			};
			const handleKeydown = (e) => {
				const code = getEventCode(e);
				let isPreventDefault = true;
				switch (code) {
					case EVENT_CODE.up:
						navigateOptions("prev");
						break;
					case EVENT_CODE.down:
						navigateOptions("next");
						break;
					case EVENT_CODE.enter:
					case EVENT_CODE.numpadEnter:
						if (!isComposing.value) selectOption();
						break;
					case EVENT_CODE.esc:
						handleEsc();
						break;
					case EVENT_CODE.backspace:
						isPreventDefault = false;
						deletePrevTag(e);
						return;
					case EVENT_CODE.home:
						if (!expanded.value) return;
						focusOption(0, "down");
						break;
					case EVENT_CODE.end:
						if (!expanded.value) return;
						focusOption(states.options.size - 1, "up");
						break;
					case EVENT_CODE.pageUp:
						if (!expanded.value) return;
						focusOption(states.hoveringIndex - 10, "up");
						break;
					case EVENT_CODE.pageDown:
						if (!expanded.value) return;
						focusOption(states.hoveringIndex + 10, "down");
						break;
					default: isPreventDefault = false;
				}
				if (isPreventDefault) {
					e.preventDefault();
					e.stopPropagation();
				}
			};
			const getGapWidth = () => {
				if (!selectionRef.value) return 0;
				const style = window.getComputedStyle(selectionRef.value);
				return Number.parseFloat(style.gap || "6px");
			};
			const tagStyle = (0, vue.computed)(() => {
				const gapWidth = getGapWidth();
				return { maxWidth: `calc(100% - ${(props.filterable && !selectDisabled.value ? gapWidth + 11 : 0) + (collapseItemRef.value && props.maxCollapseTags === 1 ? states.collapseItemWidth + gapWidth : 0)}px)` };
			});
			const popupScroll = (data) => {
				emit("popup-scroll", data);
			};
			const endReached = (direction) => {
				emit("end-reached", direction);
			};
			useResizeObserver(wrapperRef, updateTooltip);
			useResizeObserver(tagMenuRef, updateTagTooltip);
			useResizeObserver(collapseItemRef, resetCollapseItemWidth);
			let stop;
			(0, vue.watch)(() => dropdownMenuVisible.value, (newVal) => {
				if (newVal) stop = useResizeObserver(menuRef, updateTooltip).stop;
				else {
					stop?.();
					stop = void 0;
				}
				emit("visible-change", newVal);
			});
			(0, vue.onMounted)(() => {
				setSelected();
			});
			return {
				inputId,
				contentId,
				nsSelect,
				nsInput,
				states,
				isFocused,
				expanded,
				optionsArray,
				hoverOption,
				selectSize,
				filteredOptionsCount,
				updateTooltip,
				updateTagTooltip,
				debouncedOnInputChange,
				onInput,
				deletePrevTag,
				deleteTag,
				deleteSelected,
				handleOptionSelect,
				scrollToOption,
				hasModelValue,
				shouldShowPlaceholder,
				currentPlaceholder,
				mouseEnterEventName,
				needStatusIcon,
				showClearBtn,
				iconComponent,
				iconReverse,
				validateState,
				validateIcon,
				showNewOption,
				updateOptions,
				collapseTagSize,
				setSelected,
				selectDisabled,
				emptyText,
				handleCompositionStart,
				handleCompositionUpdate,
				handleCompositionEnd,
				handleKeydown,
				onOptionCreate,
				onOptionDestroy,
				handleMenuEnter,
				focus,
				blur,
				handleClearClick,
				handleClickOutside,
				handleEsc,
				toggleMenu,
				selectOption,
				getValueKey,
				navigateOptions,
				dropdownMenuVisible,
				showTagList,
				collapseTagList,
				popupScroll,
				getOption,
				endReached,
				tagStyle,
				popperRef,
				inputRef,
				tooltipRef,
				tagTooltipRef,
				prefixRef,
				suffixRef,
				selectRef,
				wrapperRef,
				selectionRef,
				scrollbarRef,
				menuRef,
				tagMenuRef,
				collapseItemRef
			};
		};
		var options_default = (0, vue.defineComponent)({
			name: "ElOptions",
			setup(_, { slots }) {
				const select = (0, vue.inject)(selectKey);
				let cachedValueList = [];
				return () => {
					const children = slots.default?.();
					const valueList = [];
					function filterOptions(children) {
						if (!isArray$1(children)) return;
						children.forEach((item) => {
							const name = (item?.type || {})?.name;
							if (name === "ElOptionGroup") filterOptions(!isString(item.children) && !isArray$1(item.children) && isFunction$1(item.children?.default) ? item.children?.default() : item.children);
							else if (name === "ElOption") valueList.push(item.props?.value);
							else if (isArray$1(item.children)) filterOptions(item.children);
						});
					}
					if (children.length) filterOptions(children[0]?.children);
					if (!isEqual(valueList, cachedValueList)) {
						cachedValueList = valueList;
						if (select) select.states.optionValues = valueList;
					}
					return children;
				};
			}
		});
		var COMPONENT_NAME$2 = "ElSelect";
		var warnHandlerMap = new WeakMap();
		var createSelectWarnHandler = (appContext) => {
			return (...args) => {
				const message = args[0];
				if (!message || message.includes("Slot \"default\" invoked outside of the render function") && args[2]?.includes("ElTreeSelect")) return;
				const original = warnHandlerMap.get(appContext)?.originalWarnHandler;
				if (original) {
					original(...args);
					return;
				}
				console.warn(...args);
			};
		};
		var getWarnHandlerRecord = (appContext) => {
			let record = warnHandlerMap.get(appContext);
			if (!record) {
				record = {
					originalWarnHandler: appContext.config.warnHandler,
					handler: createSelectWarnHandler(appContext),
					count: 0
				};
				warnHandlerMap.set(appContext, record);
			}
			return record;
		};
		var select_vue_vue_type_script_lang_default = (0, vue.defineComponent)({
			name: COMPONENT_NAME$2,
			componentName: COMPONENT_NAME$2,
			components: {
				ElSelectMenu: select_dropdown_default,
				ElOption: option_default,
				ElOptions: options_default,
				ElOptionGroup: option_group_default,
				ElTag,
				ElScrollbar,
				ElTooltip,
				ElIcon
			},
			directives: { ClickOutside },
			props: selectProps,
			emits: selectEmits,
			setup(props, { emit, slots }) {
				const instance = (0, vue.getCurrentInstance)();
				const warnRecord = getWarnHandlerRecord(instance.appContext);
				warnRecord.count += 1;
				instance.appContext.config.warnHandler = warnRecord.handler;
				const modelValue = (0, vue.computed)(() => {
					const { modelValue: rawModelValue, multiple } = props;
					const fallback = multiple ? [] : void 0;
					if (isArray$1(rawModelValue)) return multiple ? rawModelValue : fallback;
					return multiple ? fallback : rawModelValue;
				});
				const _props = (0, vue.reactive)({
					...(0, vue.toRefs)(props),
					modelValue
				});
				const API = useSelect(_props, emit);
				const { calculatorRef, inputStyle } = useCalcInputWidth();
				const { getLabel, getValue, getOptions, getDisabled } = useProps(props);
				const getOptionProps = (option) => ({
					label: getLabel(option),
					value: getValue(option),
					disabled: getDisabled(option)
				});
				const flatTreeSelectData = (data) => {
					return data.reduce((acc, item) => {
						acc.push(item);
						if (item.children && item.children.length > 0) acc.push(...flatTreeSelectData(item.children));
						return acc;
					}, []);
				};
				const manuallyRenderSlots = (vnodes) => {
					flattedChildren(vnodes || []).forEach((item) => {
						if (isObject$2(item) && (item.type.name === "ElOption" || item.type.name === "ElTree")) {
							const _name = item.type.name;
							if (_name === "ElTree") {
								const treeData = item.props?.data || [];
								flatTreeSelectData(treeData).forEach((treeItem) => {
									treeItem.currentLabel = treeItem.label ?? (isObject$2(treeItem.value) ? "" : treeItem.value);
									API.onOptionCreate(treeItem);
								});
							} else if (_name === "ElOption") {
								const obj = { ...item.props };
								obj.currentLabel = obj.label ?? (isObject$2(obj.value) ? "" : obj.value);
								API.onOptionCreate(obj);
							}
						}
					});
				};
				(0, vue.watch)(() => [props.persistent || API.expanded.value || !slots.default ? void 0 : slots.default?.(), modelValue.value], () => {
					if (props.persistent || API.expanded.value) return;
					if (!slots.default) return;
					API.states.options.clear();
					manuallyRenderSlots(slots.default?.());
				}, { immediate: true });
				(0, vue.provide)(selectKey, (0, vue.reactive)({
					selectDisabled: API.selectDisabled,
					props: _props,
					states: API.states,
					selectRef: API.selectRef,
					optionsArray: API.optionsArray,
					setSelected: API.setSelected,
					handleOptionSelect: API.handleOptionSelect,
					onOptionCreate: API.onOptionCreate,
					onOptionDestroy: API.onOptionDestroy
				}));
				const selectedLabel = (0, vue.computed)(() => {
					if (!props.multiple) return API.states.selectedLabel;
					return API.states.selected.map((i) => i.currentLabel);
				});
				(0, vue.onBeforeUnmount)(() => {
					const record = warnHandlerMap.get(instance.appContext);
					if (!record) return;
					record.count -= 1;
					if (record.count <= 0) {
						instance.appContext.config.warnHandler = record.originalWarnHandler;
						warnHandlerMap.delete(instance.appContext);
					}
				});
				return {
					...API,
					modelValue,
					selectedLabel,
					calculatorRef,
					inputStyle,
					getLabel,
					getValue,
					getOptions,
					getDisabled,
					getOptionProps
				};
			}
		});
		var _hoisted_1$22 = [
			"id",
			"value",
			"name",
			"disabled",
			"autocomplete",
			"tabindex",
			"readonly",
			"aria-activedescendant",
			"aria-controls",
			"aria-expanded",
			"aria-label"
		];
		var _hoisted_2$16 = ["textContent"];
		var _hoisted_3$11 = { key: 1 };
		function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
			const _component_el_tag = (0, vue.resolveComponent)("el-tag");
			const _component_el_tooltip = (0, vue.resolveComponent)("el-tooltip");
			const _component_el_icon = (0, vue.resolveComponent)("el-icon");
			const _component_el_option = (0, vue.resolveComponent)("el-option");
			const _component_el_option_group = (0, vue.resolveComponent)("el-option-group");
			const _component_el_options = (0, vue.resolveComponent)("el-options");
			const _component_el_scrollbar = (0, vue.resolveComponent)("el-scrollbar");
			const _component_el_select_menu = (0, vue.resolveComponent)("el-select-menu");
			const _directive_click_outside = (0, vue.resolveDirective)("click-outside");
			return (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createElementBlock)("div", (0, vue.mergeProps)({
				ref: "selectRef",
				class: [_ctx.nsSelect.b(), _ctx.nsSelect.m(_ctx.selectSize)]
			}, { [(0, vue.toHandlerKey)(_ctx.mouseEnterEventName)]: _cache[11] || (_cache[11] = ($event) => _ctx.states.inputHovering = true) }, { onMouseleave: _cache[12] || (_cache[12] = ($event) => _ctx.states.inputHovering = false) }), [(0, vue.createVNode)(_component_el_tooltip, {
				ref: "tooltipRef",
				visible: _ctx.dropdownMenuVisible,
				placement: _ctx.placement,
				teleported: _ctx.teleported,
				"popper-class": [_ctx.nsSelect.e("popper"), _ctx.popperClass],
				"popper-style": _ctx.popperStyle,
				"popper-options": _ctx.popperOptions,
				"fallback-placements": _ctx.fallbackPlacements,
				effect: _ctx.effect,
				pure: "",
				trigger: "click",
				transition: `${_ctx.nsSelect.namespace.value}-zoom-in-top`,
				"stop-popper-mouse-event": false,
				"gpu-acceleration": false,
				persistent: _ctx.persistent,
				"append-to": _ctx.appendTo,
				"show-arrow": _ctx.showArrow,
				offset: _ctx.offset,
				onBeforeShow: _ctx.handleMenuEnter,
				onHide: _cache[10] || (_cache[10] = ($event) => _ctx.states.isBeforeHide = false)
			}, {
				default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", {
					ref: "wrapperRef",
					class: (0, vue.normalizeClass)([
						_ctx.nsSelect.e("wrapper"),
						_ctx.nsSelect.is("focused", _ctx.isFocused),
						_ctx.nsSelect.is("hovering", _ctx.states.inputHovering),
						_ctx.nsSelect.is("filterable", _ctx.filterable),
						_ctx.nsSelect.is("disabled", _ctx.selectDisabled)
					]),
					onClick: _cache[7] || (_cache[7] = (0, vue.withModifiers)((...args) => _ctx.toggleMenu && _ctx.toggleMenu(...args), ["prevent"]))
				}, [
					_ctx.$slots.prefix ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 0,
						ref: "prefixRef",
						class: (0, vue.normalizeClass)(_ctx.nsSelect.e("prefix"))
					}, [(0, vue.renderSlot)(_ctx.$slots, "prefix")], 2)) : (0, vue.createCommentVNode)("v-if", true),
					(0, vue.createElementVNode)("div", {
						ref: "selectionRef",
						class: (0, vue.normalizeClass)([_ctx.nsSelect.e("selection"), _ctx.nsSelect.is("near", _ctx.multiple && !_ctx.$slots.prefix && !!_ctx.states.selected.length)])
					}, [
						_ctx.multiple ? (0, vue.renderSlot)(_ctx.$slots, "tag", {
							key: 0,
							data: _ctx.states.selected,
							deleteTag: _ctx.deleteTag,
							selectDisabled: _ctx.selectDisabled
						}, () => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(_ctx.showTagList, (item) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: _ctx.getValueKey(item),
								class: (0, vue.normalizeClass)(_ctx.nsSelect.e("selected-item")),
								style: (0, vue.normalizeStyle)(_ctx.tagStyle)
							}, [(0, vue.createVNode)(_component_el_tag, {
								closable: !_ctx.selectDisabled && !item.isDisabled,
								size: _ctx.collapseTagSize,
								type: _ctx.tagType,
								effect: _ctx.tagEffect,
								"disable-transitions": "",
								onClose: ($event) => _ctx.deleteTag($event, item)
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(_ctx.nsSelect.e("tags-text")) }, [(0, vue.renderSlot)(_ctx.$slots, "label", {
									index: item.index,
									label: item.currentLabel,
									value: item.value
								}, () => [(0, vue.createTextVNode)((0, vue.toDisplayString)(item.currentLabel), 1)])], 2)]),
								_: 2
							}, 1032, [
								"closable",
								"size",
								"type",
								"effect",
								"onClose"
							])], 6);
						}), 128)), _ctx.collapseTags && _ctx.states.selected.length > _ctx.maxCollapseTags ? ((0, vue.openBlock)(), (0, vue.createBlock)(_component_el_tooltip, {
							key: 0,
							ref: "tagTooltipRef",
							disabled: _ctx.dropdownMenuVisible || !_ctx.collapseTagsTooltip,
							"fallback-placements": _ctx.tagTooltip?.fallbackPlacements ?? [
								"bottom",
								"top",
								"right",
								"left"
							],
							effect: _ctx.tagTooltip?.effect ?? _ctx.effect,
							placement: _ctx.tagTooltip?.placement ?? "bottom",
							"popper-class": _ctx.tagTooltip?.popperClass ?? _ctx.popperClass,
							"popper-style": _ctx.tagTooltip?.popperStyle ?? _ctx.popperStyle,
							teleported: _ctx.tagTooltip?.teleported ?? _ctx.teleported,
							"append-to": _ctx.tagTooltip?.appendTo ?? _ctx.appendTo,
							"popper-options": _ctx.tagTooltip?.popperOptions ?? _ctx.popperOptions,
							transition: _ctx.tagTooltip?.transition,
							"show-after": _ctx.tagTooltip?.showAfter,
							"hide-after": _ctx.tagTooltip?.hideAfter,
							"auto-close": _ctx.tagTooltip?.autoClose,
							offset: _ctx.tagTooltip?.offset
						}, {
							default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", {
								ref: "collapseItemRef",
								class: (0, vue.normalizeClass)([_ctx.nsSelect.e("selected-item"), _ctx.nsSelect.e("collapse-item")])
							}, [(0, vue.createVNode)(_component_el_tag, {
								closable: false,
								size: _ctx.collapseTagSize,
								type: _ctx.tagType,
								effect: _ctx.tagEffect,
								"disable-transitions": ""
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(_ctx.nsSelect.e("tags-text")) }, " + " + (0, vue.toDisplayString)(_ctx.states.selected.length - _ctx.maxCollapseTags), 3)]),
								_: 1
							}, 8, [
								"size",
								"type",
								"effect"
							])], 2)]),
							content: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", {
								ref: "tagMenuRef",
								class: (0, vue.normalizeClass)(_ctx.nsSelect.e("selection"))
							}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(_ctx.collapseTagList, (item) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: _ctx.getValueKey(item),
									class: (0, vue.normalizeClass)(_ctx.nsSelect.e("selected-item"))
								}, [(0, vue.createVNode)(_component_el_tag, {
									class: "in-tooltip",
									closable: !_ctx.selectDisabled && !item.isDisabled,
									size: _ctx.collapseTagSize,
									type: _ctx.tagType,
									effect: _ctx.tagEffect,
									"disable-transitions": "",
									onClose: ($event) => _ctx.deleteTag($event, item)
								}, {
									default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(_ctx.nsSelect.e("tags-text")) }, [(0, vue.renderSlot)(_ctx.$slots, "label", {
										index: item.index,
										label: item.currentLabel,
										value: item.value
									}, () => [(0, vue.createTextVNode)((0, vue.toDisplayString)(item.currentLabel), 1)])], 2)]),
									_: 2
								}, 1032, [
									"closable",
									"size",
									"type",
									"effect",
									"onClose"
								])], 2);
							}), 128))], 2)]),
							_: 3
						}, 8, [
							"disabled",
							"fallback-placements",
							"effect",
							"placement",
							"popper-class",
							"popper-style",
							"teleported",
							"append-to",
							"popper-options",
							"transition",
							"show-after",
							"hide-after",
							"auto-close",
							"offset"
						])) : (0, vue.createCommentVNode)("v-if", true)]) : (0, vue.createCommentVNode)("v-if", true),
						(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)([
							_ctx.nsSelect.e("selected-item"),
							_ctx.nsSelect.e("input-wrapper"),
							_ctx.nsSelect.is("hidden", !_ctx.filterable || _ctx.selectDisabled || _ctx.multiple && !_ctx.states.inputValue && !_ctx.isFocused)
						]) }, [(0, vue.createElementVNode)("input", {
							id: _ctx.inputId,
							ref: "inputRef",
							value: _ctx.states.inputValue,
							type: "text",
							name: _ctx.name,
							class: (0, vue.normalizeClass)([_ctx.nsSelect.e("input"), _ctx.nsSelect.is(_ctx.selectSize)]),
							disabled: _ctx.selectDisabled,
							autocomplete: _ctx.autocomplete,
							style: (0, vue.normalizeStyle)(_ctx.inputStyle),
							tabindex: _ctx.tabindex,
							role: "combobox",
							readonly: !_ctx.filterable,
							spellcheck: "false",
							"aria-activedescendant": _ctx.hoverOption?.id || void 0,
							"aria-controls": _ctx.contentId,
							"aria-expanded": _ctx.dropdownMenuVisible,
							"aria-label": _ctx.ariaLabel,
							"aria-autocomplete": "none",
							"aria-haspopup": "listbox",
							onKeydown: _cache[0] || (_cache[0] = (...args) => _ctx.handleKeydown && _ctx.handleKeydown(...args)),
							onCompositionstart: _cache[1] || (_cache[1] = (...args) => _ctx.handleCompositionStart && _ctx.handleCompositionStart(...args)),
							onCompositionupdate: _cache[2] || (_cache[2] = (...args) => _ctx.handleCompositionUpdate && _ctx.handleCompositionUpdate(...args)),
							onCompositionend: _cache[3] || (_cache[3] = (...args) => _ctx.handleCompositionEnd && _ctx.handleCompositionEnd(...args)),
							onInput: _cache[4] || (_cache[4] = (...args) => _ctx.onInput && _ctx.onInput(...args)),
							onChange: _cache[5] || (_cache[5] = (0, vue.withModifiers)(() => {}, ["stop"])),
							onClick: _cache[6] || (_cache[6] = (0, vue.withModifiers)((...args) => _ctx.toggleMenu && _ctx.toggleMenu(...args), ["stop"]))
						}, null, 46, _hoisted_1$22), _ctx.filterable ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 0,
							ref: "calculatorRef",
							"aria-hidden": "true",
							class: (0, vue.normalizeClass)(_ctx.nsSelect.e("input-calculator")),
							textContent: (0, vue.toDisplayString)(_ctx.states.inputValue)
						}, null, 10, _hoisted_2$16)) : (0, vue.createCommentVNode)("v-if", true)], 2),
						_ctx.shouldShowPlaceholder ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 1,
							class: (0, vue.normalizeClass)([
								_ctx.nsSelect.e("selected-item"),
								_ctx.nsSelect.e("placeholder"),
								_ctx.nsSelect.is("transparent", !_ctx.hasModelValue || _ctx.expanded && !_ctx.states.inputValue)
							])
						}, [_ctx.hasModelValue ? (0, vue.renderSlot)(_ctx.$slots, "label", {
							key: 0,
							index: _ctx.getOption(_ctx.modelValue).index,
							label: _ctx.currentPlaceholder,
							value: _ctx.modelValue
						}, () => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(_ctx.currentPlaceholder), 1)]) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_3$11, (0, vue.toDisplayString)(_ctx.currentPlaceholder), 1))], 2)) : (0, vue.createCommentVNode)("v-if", true)
					], 2),
					(0, vue.createElementVNode)("div", {
						ref: "suffixRef",
						class: (0, vue.normalizeClass)(_ctx.nsSelect.e("suffix"))
					}, [
						_ctx.iconComponent && !_ctx.showClearBtn ? ((0, vue.openBlock)(), (0, vue.createBlock)(_component_el_icon, {
							key: 0,
							class: (0, vue.normalizeClass)([
								_ctx.nsSelect.e("caret"),
								_ctx.nsSelect.e("icon"),
								_ctx.iconReverse
							])
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(_ctx.iconComponent)))]),
							_: 1
						}, 8, ["class"])) : (0, vue.createCommentVNode)("v-if", true),
						_ctx.showClearBtn && _ctx.clearIcon ? ((0, vue.openBlock)(), (0, vue.createBlock)(_component_el_icon, {
							key: 1,
							class: (0, vue.normalizeClass)([
								_ctx.nsSelect.e("caret"),
								_ctx.nsSelect.e("icon"),
								_ctx.nsSelect.e("clear")
							]),
							onClick: _ctx.handleClearClick
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(_ctx.clearIcon)))]),
							_: 1
						}, 8, ["class", "onClick"])) : (0, vue.createCommentVNode)("v-if", true),
						_ctx.validateState && _ctx.validateIcon && _ctx.needStatusIcon ? ((0, vue.openBlock)(), (0, vue.createBlock)(_component_el_icon, {
							key: 2,
							class: (0, vue.normalizeClass)([
								_ctx.nsInput.e("icon"),
								_ctx.nsInput.e("validateIcon"),
								_ctx.nsInput.is("loading", _ctx.validateState === "validating")
							])
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(_ctx.validateIcon)))]),
							_: 1
						}, 8, ["class"])) : (0, vue.createCommentVNode)("v-if", true)
					], 2)
				], 2)]),
				content: (0, vue.withCtx)(() => [(0, vue.createVNode)(_component_el_select_menu, { ref: "menuRef" }, {
					default: (0, vue.withCtx)(() => [
						_ctx.$slots.header ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 0,
							class: (0, vue.normalizeClass)(_ctx.nsSelect.be("dropdown", "header")),
							onClick: _cache[8] || (_cache[8] = (0, vue.withModifiers)(() => {}, ["stop"]))
						}, [(0, vue.renderSlot)(_ctx.$slots, "header")], 2)) : (0, vue.createCommentVNode)("v-if", true),
						(0, vue.withDirectives)((0, vue.createVNode)(_component_el_scrollbar, {
							id: _ctx.contentId,
							ref: "scrollbarRef",
							tag: "ul",
							"wrap-class": _ctx.nsSelect.be("dropdown", "wrap"),
							"view-class": _ctx.nsSelect.be("dropdown", "list"),
							class: (0, vue.normalizeClass)([_ctx.nsSelect.is("empty", _ctx.filteredOptionsCount === 0)]),
							role: "listbox",
							"aria-label": _ctx.ariaLabel,
							"aria-orientation": "vertical",
							onScroll: _ctx.popupScroll,
							onEndReached: _ctx.endReached
						}, {
							default: (0, vue.withCtx)(() => [_ctx.showNewOption ? ((0, vue.openBlock)(), (0, vue.createBlock)(_component_el_option, {
								key: 0,
								value: _ctx.states.inputValue,
								created: true
							}, null, 8, ["value"])) : (0, vue.createCommentVNode)("v-if", true), (0, vue.createVNode)(_component_el_options, null, {
								default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "default", {}, () => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(_ctx.options, (option, index) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: index }, [_ctx.getOptions(option)?.length ? ((0, vue.openBlock)(), (0, vue.createBlock)(_component_el_option_group, {
										key: 0,
										label: _ctx.getLabel(option),
										disabled: _ctx.getDisabled(option)
									}, {
										default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(_ctx.getOptions(option), (item) => {
											return (0, vue.openBlock)(), (0, vue.createBlock)(_component_el_option, (0, vue.mergeProps)({ key: _ctx.getValue(item) }, { ref_for: true }, _ctx.getOptionProps(item)), null, 16);
										}), 128))]),
										_: 2
									}, 1032, ["label", "disabled"])) : ((0, vue.openBlock)(), (0, vue.createBlock)(_component_el_option, (0, vue.mergeProps)({
										key: 1,
										ref_for: true
									}, _ctx.getOptionProps(option)), null, 16))], 64);
								}), 128))])]),
								_: 3
							})]),
							_: 3
						}, 8, [
							"id",
							"wrap-class",
							"view-class",
							"class",
							"aria-label",
							"onScroll",
							"onEndReached"
						]), [[vue.vShow, _ctx.states.options.size > 0 && !_ctx.loading]]),
						_ctx.$slots.loading && _ctx.loading ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 1,
							class: (0, vue.normalizeClass)(_ctx.nsSelect.be("dropdown", "loading"))
						}, [(0, vue.renderSlot)(_ctx.$slots, "loading")], 2)) : _ctx.loading || _ctx.filteredOptionsCount === 0 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 2,
							class: (0, vue.normalizeClass)(_ctx.nsSelect.be("dropdown", "empty"))
						}, [(0, vue.renderSlot)(_ctx.$slots, "empty", {}, () => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(_ctx.emptyText), 1)])], 2)) : (0, vue.createCommentVNode)("v-if", true),
						_ctx.$slots.footer ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 3,
							class: (0, vue.normalizeClass)(_ctx.nsSelect.be("dropdown", "footer")),
							onClick: _cache[9] || (_cache[9] = (0, vue.withModifiers)(() => {}, ["stop"]))
						}, [(0, vue.renderSlot)(_ctx.$slots, "footer")], 2)) : (0, vue.createCommentVNode)("v-if", true)
					]),
					_: 3
				}, 512)]),
				_: 3
			}, 8, [
				"visible",
				"placement",
				"teleported",
				"popper-class",
				"popper-style",
				"popper-options",
				"fallback-placements",
				"effect",
				"transition",
				"persistent",
				"append-to",
				"show-arrow",
				"offset",
				"onBeforeShow"
			])], 16)), [[
				_directive_click_outside,
				_ctx.handleClickOutside,
				_ctx.popperRef
			]]);
		}
		var ElSelect = withInstall(_plugin_vue_export_helper_default(select_vue_vue_type_script_lang_default, [["render", _sfc_render]]), {
			Option: option_default,
			OptionGroup: option_group_default
		});
		var ElOption = withNoopInstall(option_default);
		withNoopInstall(option_group_default);
		var checkboxProps = {
			modelValue: {
				type: [
					Number,
					String,
					Boolean
				],
				default: void 0
			},
			label: {
				type: [
					String,
					Boolean,
					Number,
					Object
				],
				default: void 0
			},
			value: {
				type: [
					String,
					Boolean,
					Number,
					Object
				],
				default: void 0
			},
			indeterminate: Boolean,
			disabled: {
				type: Boolean,
				default: void 0
			},
			checked: Boolean,
			name: {
				type: String,
				default: void 0
			},
			trueValue: {
				type: [String, Number],
				default: void 0
			},
			falseValue: {
				type: [String, Number],
				default: void 0
			},
			trueLabel: {
				type: [String, Number],
				default: void 0
			},
			falseLabel: {
				type: [String, Number],
				default: void 0
			},
			id: {
				type: String,
				default: void 0
			},
			border: Boolean,
			size: useSizeProp,
			tabindex: [String, Number],
			validateEvent: {
				type: Boolean,
				default: true
			},
			ariaLabel: String,
			...useAriaProps(["ariaControls"])
		};
		var checkboxEmits = {
			[UPDATE_MODEL_EVENT]: (val) => isString(val) || isNumber(val) || isBoolean(val),
			change: (val) => isString(val) || isNumber(val) || isBoolean(val)
		};
		var checkboxGroupContextKey = Symbol("checkboxGroupContextKey");
		var checkboxGroupProps = buildProps({
			modelValue: {
				type: definePropType(Array),
				default: () => []
			},
			disabled: {
				type: Boolean,
				default: void 0
			},
			min: Number,
			max: Number,
			size: useSizeProp,
			fill: String,
			textColor: String,
			tag: {
				type: String,
				default: "div"
			},
			validateEvent: {
				type: Boolean,
				default: true
			},
			options: { type: definePropType(Array) },
			props: {
				type: definePropType(Object),
				default: () => checkboxDefaultProps
			},
			type: {
				type: String,
				values: ["checkbox", "button"],
				default: "checkbox"
			},
			...useAriaProps(["ariaLabel"])
		});
		var checkboxGroupEmits = {
			[UPDATE_MODEL_EVENT]: (val) => isArray$1(val),
			change: (val) => isArray$1(val)
		};
		var checkboxDefaultProps = {
			label: "label",
			value: "value",
			disabled: "disabled"
		};
		var useCheckboxDisabled = ({ model, isChecked }) => {
			const checkboxGroup = (0, vue.inject)(checkboxGroupContextKey, void 0);
			const formContext = (0, vue.inject)(formContextKey, void 0);
			const isLimitDisabled = (0, vue.computed)(() => {
				const max = checkboxGroup?.max?.value;
				const min = checkboxGroup?.min?.value;
				return !isUndefined(max) && model.value.length >= max && !isChecked.value || !isUndefined(min) && model.value.length <= min && isChecked.value;
			});
			return {
				isDisabled: useFormDisabled((0, vue.computed)(() => {
					if (checkboxGroup === void 0) return formContext?.disabled ?? isLimitDisabled.value;
					else return checkboxGroup.disabled?.value || isLimitDisabled.value;
				})),
				isLimitDisabled
			};
		};
		var useCheckboxEvent = (props, { model, isLimitExceeded, hasOwnLabel, isDisabled, isLabeledByFormItem }) => {
			const checkboxGroup = (0, vue.inject)(checkboxGroupContextKey, void 0);
			const { formItem } = useFormItem();
			const { emit } = (0, vue.getCurrentInstance)();
			function getLabeledValue(value) {
				return [
					true,
					props.trueValue,
					props.trueLabel
				].includes(value) ? props.trueValue ?? props.trueLabel ?? true : props.falseValue ?? props.falseLabel ?? false;
			}
			function emitChangeEvent(checked, e) {
				emit(CHANGE_EVENT, getLabeledValue(checked), e);
			}
			function handleChange(e) {
				if (isLimitExceeded.value) return;
				const target = e.target;
				emit(CHANGE_EVENT, getLabeledValue(target.checked), e);
			}
			async function onClickRoot(e) {
				if (isLimitExceeded.value) return;
				if (!hasOwnLabel.value && !isDisabled.value && isLabeledByFormItem.value) {
					if (!e.composedPath().some((item) => item.tagName === "LABEL")) {
						model.value = getLabeledValue([
							false,
							props.falseValue,
							props.falseLabel
						].includes(model.value));
						await (0, vue.nextTick)();
						emitChangeEvent(model.value, e);
					}
				}
			}
			const validateEvent = (0, vue.computed)(() => checkboxGroup?.validateEvent || props.validateEvent);
			(0, vue.watch)(() => props.modelValue, () => {
				if (validateEvent.value) formItem?.validate("change").catch(NOOP);
			});
			return {
				handleChange,
				onClickRoot
			};
		};
		var useCheckboxModel = (props) => {
			const selfModel = (0, vue.ref)(false);
			const { emit, vnode } = (0, vue.getCurrentInstance)();
			const checkboxGroup = (0, vue.inject)(checkboxGroupContextKey, void 0);
			const isGroup = (0, vue.computed)(() => isUndefined(checkboxGroup) === false);
			const isLimitExceeded = (0, vue.ref)(false);
			const isControlled = (0, vue.computed)(() => {
				const rawProps = vnode.props ?? {};
				return "modelValue" in rawProps || "model-value" in rawProps;
			});
			const model = (0, vue.computed)({
				get() {
					return isGroup.value ? checkboxGroup?.modelValue?.value : !isControlled.value ? selfModel.value : props.modelValue;
				},
				set(val) {
					if (isGroup.value && isArray$1(val)) {
						isLimitExceeded.value = checkboxGroup?.max?.value !== void 0 && val.length > checkboxGroup?.max.value && val.length > model.value.length;
						isLimitExceeded.value === false && checkboxGroup?.changeEvent?.(val);
					} else {
						emit(UPDATE_MODEL_EVENT, val);
						selfModel.value = val;
					}
				}
			});
			return {
				model,
				isGroup,
				isLimitExceeded
			};
		};
		var useCheckboxStatus = (props, slots, { model }) => {
			const checkboxGroup = (0, vue.inject)(checkboxGroupContextKey, void 0);
			const isFocused = (0, vue.ref)(false);
			const actualValue = (0, vue.computed)(() => {
				if (!isPropAbsent(props.value)) return props.value;
				return props.label;
			});
			const isChecked = (0, vue.computed)(() => {
				const value = model.value;
				if (isBoolean(value)) return value;
				else if (isArray$1(value)) {
					if (isObject$2(actualValue.value)) return value.map(vue.toRaw).some((o) => isEqual(o, actualValue.value));
					else return value.map(vue.toRaw).includes(actualValue.value);
				} else if (value !== null && value !== void 0) return value === props.trueValue || value === props.trueLabel;
				else return !!value;
			});
			return {
				checkboxButtonSize: useFormSize((0, vue.computed)(() => checkboxGroup?.size?.value), { prop: true }),
				isChecked,
				isFocused,
				checkboxSize: useFormSize((0, vue.computed)(() => checkboxGroup?.size?.value)),
				hasOwnLabel: (0, vue.computed)(() => {
					return !!slots.default || !isPropAbsent(actualValue.value);
				}),
				actualValue
			};
		};
		var useCheckbox = (props, slots) => {
			const { formItem: elFormItem } = useFormItem();
			const { model, isGroup, isLimitExceeded } = useCheckboxModel(props);
			const { isFocused, isChecked, checkboxButtonSize, checkboxSize, hasOwnLabel, actualValue } = useCheckboxStatus(props, slots, { model });
			const { isDisabled } = useCheckboxDisabled({
				model,
				isChecked
			});
			const { inputId, isLabeledByFormItem } = useFormItemInputId(props, {
				formItemContext: elFormItem,
				disableIdGeneration: hasOwnLabel,
				disableIdManagement: isGroup
			});
			const { handleChange, onClickRoot } = useCheckboxEvent(props, {
				model,
				isLimitExceeded,
				hasOwnLabel,
				isDisabled,
				isLabeledByFormItem
			});
			const setStoreValue = () => {
				function addToStore() {
					if (isArray$1(model.value) && !model.value.includes(actualValue.value)) model.value.push(actualValue.value);
					else model.value = props.trueValue ?? props.trueLabel ?? true;
				}
				props.checked && addToStore();
			};
			setStoreValue();
			useDeprecated({
				from: "label act as value",
				replacement: "value",
				version: "3.0.0",
				scope: "el-checkbox",
				ref: "https://element-plus.org/en-US/component/checkbox.html"
			}, (0, vue.computed)(() => isGroup.value && isPropAbsent(props.value)));
			useDeprecated({
				from: "true-label",
				replacement: "true-value",
				version: "3.0.0",
				scope: "el-checkbox",
				ref: "https://element-plus.org/en-US/component/checkbox.html"
			}, (0, vue.computed)(() => !!props.trueLabel));
			useDeprecated({
				from: "false-label",
				replacement: "false-value",
				version: "3.0.0",
				scope: "el-checkbox",
				ref: "https://element-plus.org/en-US/component/checkbox.html"
			}, (0, vue.computed)(() => !!props.falseLabel));
			return {
				inputId,
				isLabeledByFormItem,
				isChecked,
				isDisabled,
				isFocused,
				checkboxButtonSize,
				checkboxSize,
				hasOwnLabel,
				model,
				actualValue,
				handleChange,
				onClickRoot
			};
		};
		var _hoisted_1$21 = [
			"id",
			"indeterminate",
			"name",
			"tabindex",
			"disabled"
		];
		var checkbox_default = (0, vue.defineComponent)({
			name: "ElCheckbox",
			__name: "checkbox",
			props: checkboxProps,
			emits: checkboxEmits,
			setup(__props) {
				const props = __props;
				const { inputId, isLabeledByFormItem, isChecked, isDisabled, isFocused, checkboxSize, hasOwnLabel, model, actualValue, handleChange, onClickRoot } = useCheckbox(props, (0, vue.useSlots)());
				const inputBindings = (0, vue.computed)(() => {
					if (props.trueValue || props.falseValue || props.trueLabel || props.falseLabel) return {
						"true-value": props.trueValue ?? props.trueLabel ?? true,
						"false-value": props.falseValue ?? props.falseLabel ?? false
					};
					return { value: actualValue.value };
				});
				const ns = useNamespace("checkbox");
				const compKls = (0, vue.computed)(() => {
					return [
						ns.b(),
						ns.m(checkboxSize.value),
						ns.is("disabled", isDisabled.value),
						ns.is("bordered", props.border),
						ns.is("checked", isChecked.value)
					];
				});
				const spanKls = (0, vue.computed)(() => {
					return [
						ns.e("input"),
						ns.is("disabled", isDisabled.value),
						ns.is("checked", isChecked.value),
						ns.is("indeterminate", props.indeterminate),
						ns.is("focus", isFocused.value)
					];
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(!(0, vue.unref)(hasOwnLabel) && (0, vue.unref)(isLabeledByFormItem) ? "span" : "label"), {
						for: !(0, vue.unref)(hasOwnLabel) && (0, vue.unref)(isLabeledByFormItem) ? null : (0, vue.unref)(inputId),
						class: (0, vue.normalizeClass)(compKls.value),
						"aria-controls": __props.indeterminate ? __props.ariaControls : null,
						"aria-checked": __props.indeterminate ? "mixed" : void 0,
						"aria-label": __props.ariaLabel,
						onClick: (0, vue.unref)(onClickRoot)
					}, {
						default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(spanKls.value) }, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", (0, vue.mergeProps)({
							id: (0, vue.unref)(inputId),
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.isRef)(model) ? model.value = $event : null),
							class: (0, vue.unref)(ns).e("original"),
							type: "checkbox",
							indeterminate: __props.indeterminate,
							name: __props.name,
							tabindex: __props.tabindex,
							disabled: (0, vue.unref)(isDisabled)
						}, inputBindings.value, {
							onChange: _cache[1] || (_cache[1] = (...args) => (0, vue.unref)(handleChange) && (0, vue.unref)(handleChange)(...args)),
							onFocus: _cache[2] || (_cache[2] = ($event) => isFocused.value = true),
							onBlur: _cache[3] || (_cache[3] = ($event) => isFocused.value = false),
							onClick: _cache[4] || (_cache[4] = (0, vue.withModifiers)(() => {}, ["stop"]))
						}), null, 16, _hoisted_1$21), [[vue.vModelCheckbox, (0, vue.unref)(model)]]), (0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("inner")) }, null, 2)], 2), (0, vue.unref)(hasOwnLabel) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 0,
							class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("label"))
						}, [(0, vue.renderSlot)(_ctx.$slots, "default"), !_ctx.$slots.default ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.label), 1)], 64)) : (0, vue.createCommentVNode)("v-if", true)], 2)) : (0, vue.createCommentVNode)("v-if", true)]),
						_: 3
					}, 8, [
						"for",
						"class",
						"aria-controls",
						"aria-checked",
						"aria-label",
						"onClick"
					]);
				};
			}
		});
		var _hoisted_1$20 = [
			"name",
			"tabindex",
			"disabled"
		];
		var checkbox_button_default = (0, vue.defineComponent)({
			name: "ElCheckboxButton",
			__name: "checkbox-button",
			props: checkboxProps,
			emits: checkboxEmits,
			setup(__props) {
				const props = __props;
				const { isFocused, isChecked, isDisabled, checkboxButtonSize, model, actualValue, handleChange } = useCheckbox(props, (0, vue.useSlots)());
				const inputBindings = (0, vue.computed)(() => {
					if (props.trueValue || props.falseValue || props.trueLabel || props.falseLabel) return {
						"true-value": props.trueValue ?? props.trueLabel ?? true,
						"false-value": props.falseValue ?? props.falseLabel ?? false
					};
					return { value: actualValue.value };
				});
				const checkboxGroup = (0, vue.inject)(checkboxGroupContextKey, void 0);
				const ns = useNamespace("checkbox");
				const activeStyle = (0, vue.computed)(() => {
					const fillValue = checkboxGroup?.fill?.value ?? "";
					return {
						backgroundColor: fillValue,
						borderColor: fillValue,
						color: checkboxGroup?.textColor?.value ?? "",
						boxShadow: fillValue ? `-1px 0 0 0 ${fillValue}` : void 0
					};
				});
				const labelKls = (0, vue.computed)(() => {
					return [
						ns.b("button"),
						ns.bm("button", checkboxButtonSize.value),
						ns.is("disabled", isDisabled.value),
						ns.is("checked", isChecked.value),
						ns.is("focus", isFocused.value)
					];
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", { class: (0, vue.normalizeClass)(labelKls.value) }, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", (0, vue.mergeProps)({
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.isRef)(model) ? model.value = $event : null),
						class: (0, vue.unref)(ns).be("button", "original"),
						type: "checkbox",
						name: __props.name,
						tabindex: __props.tabindex,
						disabled: (0, vue.unref)(isDisabled)
					}, inputBindings.value, {
						onChange: _cache[1] || (_cache[1] = (...args) => (0, vue.unref)(handleChange) && (0, vue.unref)(handleChange)(...args)),
						onFocus: _cache[2] || (_cache[2] = ($event) => isFocused.value = true),
						onBlur: _cache[3] || (_cache[3] = ($event) => isFocused.value = false),
						onClick: _cache[4] || (_cache[4] = (0, vue.withModifiers)(() => {}, ["stop"]))
					}), null, 16, _hoisted_1$20), [[vue.vModelCheckbox, (0, vue.unref)(model)]]), _ctx.$slots.default || __props.label ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						key: 0,
						class: (0, vue.normalizeClass)((0, vue.unref)(ns).be("button", "inner")),
						style: (0, vue.normalizeStyle)((0, vue.unref)(isChecked) ? activeStyle.value : void 0)
					}, [(0, vue.renderSlot)(_ctx.$slots, "default", {}, () => [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.label), 1)])], 6)) : (0, vue.createCommentVNode)("v-if", true)], 2);
				};
			}
		});
		var checkbox_group_default = (0, vue.defineComponent)({
			name: "ElCheckboxGroup",
			__name: "checkbox-group",
			props: checkboxGroupProps,
			emits: checkboxGroupEmits,
			setup(__props, { emit: __emit }) {
				const props = __props;
				const emit = __emit;
				const ns = useNamespace("checkbox");
				const checkboxDisabled = useFormDisabled();
				const { formItem } = useFormItem();
				const { inputId: groupId, isLabeledByFormItem } = useFormItemInputId(props, { formItemContext: formItem });
				const changeEvent = async (value) => {
					emit(UPDATE_MODEL_EVENT, value);
					await (0, vue.nextTick)();
					emit(CHANGE_EVENT, value);
				};
				const modelValue = (0, vue.computed)({
					get() {
						return props.modelValue;
					},
					set(val) {
						changeEvent(val);
					}
				});
				const aliasProps = (0, vue.computed)(() => ({
					...checkboxDefaultProps,
					...props.props
				}));
				const getOptionProps = (option) => {
					const { label, value, disabled } = aliasProps.value;
					const base = {
						label: option[label],
						value: option[value],
						disabled: option[disabled]
					};
					return {
						...omit(option, [
							label,
							value,
							disabled
						]),
						...base
					};
				};
				const optionComponent = (0, vue.computed)(() => props.type === "button" ? checkbox_button_default : checkbox_default);
				(0, vue.provide)(checkboxGroupContextKey, {
					...pick((0, vue.toRefs)(props), [
						"size",
						"min",
						"max",
						"validateEvent",
						"fill",
						"textColor"
					]),
					disabled: checkboxDisabled,
					modelValue,
					changeEvent
				});
				(0, vue.watch)(() => props.modelValue, (newVal, oldValue) => {
					if (props.validateEvent && !isEqual(newVal, oldValue)) formItem?.validate("change").catch(NOOP);
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.tag), {
						id: (0, vue.unref)(groupId),
						class: (0, vue.normalizeClass)((0, vue.unref)(ns).b("group")),
						role: "group",
						"aria-label": !(0, vue.unref)(isLabeledByFormItem) ? __props.ariaLabel || "checkbox-group" : void 0,
						"aria-labelledby": (0, vue.unref)(isLabeledByFormItem) ? (0, vue.unref)(formItem)?.labelId : void 0
					}, {
						default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "default", {}, () => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.options, (item, index) => {
							return (0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(optionComponent.value), (0, vue.mergeProps)({ key: index }, { ref_for: true }, getOptionProps(item)), null, 16);
						}), 128))])]),
						_: 3
					}, 8, [
						"id",
						"class",
						"aria-label",
						"aria-labelledby"
					]);
				};
			}
		});
		var ElCheckbox = withInstall(checkbox_default, {
			CheckboxButton: checkbox_button_default,
			CheckboxGroup: checkbox_group_default
		});
		withNoopInstall(checkbox_button_default);
		withNoopInstall(checkbox_group_default);
		var dialogContentProps = buildProps({
			center: Boolean,
			alignCenter: {
				type: Boolean,
				default: void 0
			},
			closeIcon: { type: iconPropType },
			draggable: {
				type: Boolean,
				default: void 0
			},
			overflow: {
				type: Boolean,
				default: void 0
			},
			fullscreen: Boolean,
			headerClass: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: void 0
			},
			bodyClass: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: void 0
			},
			footerClass: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: void 0
			},
			showClose: {
				type: Boolean,
				default: true
			},
			title: {
				type: String,
				default: ""
			},
			ariaLevel: {
				type: String,
				default: "2"
			}
		});
		var dialogContentEmits = { close: () => true };
		var dialogContentPropsDefaults = {
			alignCenter: void 0,
			draggable: void 0,
			overflow: void 0,
			showClose: true,
			title: "",
			ariaLevel: "2",
			headerClass: void 0,
			bodyClass: void 0,
			footerClass: void 0
		};
		var dialogProps = buildProps({
			...dialogContentProps,
			appendToBody: Boolean,
			appendTo: {
				type: definePropType([String, Object]),
				default: "body"
			},
			beforeClose: { type: definePropType(Function) },
			destroyOnClose: Boolean,
			closeOnClickModal: {
				type: Boolean,
				default: true
			},
			closeOnPressEscape: {
				type: Boolean,
				default: true
			},
			lockScroll: {
				type: Boolean,
				default: true
			},
			modal: {
				type: Boolean,
				default: true
			},
			modalPenetrable: Boolean,
			openDelay: {
				type: Number,
				default: 0
			},
			closeDelay: {
				type: Number,
				default: 0
			},
			top: { type: String },
			modelValue: Boolean,
			modalClass: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: void 0
			},
			width: { type: [String, Number] },
			zIndex: { type: Number },
			trapFocus: Boolean,
			headerAriaLevel: {
				type: String,
				default: "2"
			},
			transition: {
				type: definePropType([String, Object]),
				default: void 0
			}
		});
		var dialogEmits = {
			open: () => true,
			opened: () => true,
			close: () => true,
			closed: () => true,
			[UPDATE_MODEL_EVENT]: (value) => isBoolean(value),
			openAutoFocus: () => true,
			closeAutoFocus: () => true
		};
		({ ...dialogContentPropsDefaults });
		var overlayProps = buildProps({
			mask: {
				type: Boolean,
				default: true
			},
			customMaskEvent: Boolean,
			overlayClass: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: void 0
			},
			zIndex: { type: definePropType([String, Number]) }
		});
		var overlayEmits = { click: (evt) => evt instanceof MouseEvent };
		var BLOCK = "overlay";
		var ElOverlay = (0, vue.defineComponent)({
			name: "ElOverlay",
			props: overlayProps,
			emits: overlayEmits,
			setup(props, { slots, emit }) {
				const ns = useNamespace(BLOCK);
				const onMaskClick = (e) => {
					emit("click", e);
				};
				const { onClick, onMousedown, onMouseup } = useSameTarget(props.customMaskEvent ? void 0 : onMaskClick);
				return () => {
					return props.mask ? (0, vue.createVNode)("div", {
						class: [ns.b(), props.overlayClass],
						style: { zIndex: props.zIndex },
						onClick,
						onMousedown,
						onMouseup
					}, [(0, vue.renderSlot)(slots, "default")], 14, [
						"onClick",
						"onMouseup",
						"onMousedown"
					]) : (0, vue.h)("div", {
						class: props.overlayClass,
						style: {
							zIndex: props.zIndex,
							position: "fixed",
							top: "0px",
							right: "0px",
							bottom: "0px",
							left: "0px"
						}
					}, [(0, vue.renderSlot)(slots, "default")]);
				};
			}
		});
		var dialogInjectionKey = Symbol("dialogInjectionKey");
		var DEFAULT_DIALOG_TRANSITION = "dialog-fade";
		var COMPONENT_NAME$1 = "ElDialog";
		var useDialog = (props, targetRef) => {
			const emit = (0, vue.getCurrentInstance)().emit;
			const { nextZIndex } = useZIndex();
			let lastPosition = "";
			const titleId = useId();
			const bodyId = useId();
			const visible = (0, vue.ref)(false);
			const closed = (0, vue.ref)(false);
			const rendered = (0, vue.ref)(false);
			const zIndex = (0, vue.ref)(props.zIndex ?? nextZIndex());
			const closing = (0, vue.ref)(false);
			let openTimer = void 0;
			let closeTimer = void 0;
			const config = useGlobalConfig();
			const namespace = (0, vue.computed)(() => config.value?.namespace ?? "el");
			const globalConfig = (0, vue.computed)(() => config.value?.dialog);
			const style = (0, vue.computed)(() => {
				const style = {};
				const varPrefix = `--${namespace.value}-dialog`;
				if (!props.fullscreen) {
					if (props.top) style[`${varPrefix}-margin-top`] = props.top;
					const width = addUnit(props.width);
					if (width) style[`${varPrefix}-width`] = width;
				}
				return style;
			});
			const _draggable = (0, vue.computed)(() => (props.draggable ?? globalConfig.value?.draggable ?? false) && !props.fullscreen);
			const _alignCenter = (0, vue.computed)(() => props.alignCenter ?? globalConfig.value?.alignCenter ?? false);
			const _overflow = (0, vue.computed)(() => props.overflow ?? globalConfig.value?.overflow ?? false);
			const penetrable = (0, vue.computed)(() => props.modalPenetrable && !props.modal && !props.fullscreen);
			const overlayDialogStyle = (0, vue.computed)(() => {
				if (_alignCenter.value) return { display: "flex" };
				return {};
			});
			const transitionConfig = (0, vue.computed)(() => {
				const transition = props.transition ?? globalConfig.value?.transition ?? "dialog-fade";
				const baseConfig = {
					name: transition,
					onAfterEnter: afterEnter,
					onBeforeLeave: beforeLeave,
					onAfterLeave: afterLeave
				};
				if (isObject$2(transition)) {
					const config = { ...transition };
					const _mergeHook = (userHook, defaultHook) => {
						return (el) => {
							if (isArray$1(userHook)) userHook.forEach((fn) => {
								if (isFunction$1(fn)) fn(el);
							});
							else if (isFunction$1(userHook)) userHook(el);
							defaultHook();
						};
					};
					config.onAfterEnter = _mergeHook(config.onAfterEnter, afterEnter);
					config.onBeforeLeave = _mergeHook(config.onBeforeLeave, beforeLeave);
					config.onAfterLeave = _mergeHook(config.onAfterLeave, afterLeave);
					if (!config.name) {
						config.name = DEFAULT_DIALOG_TRANSITION;
						debugWarn(COMPONENT_NAME$1, `transition.name is missing when using object syntax, fallback to '${DEFAULT_DIALOG_TRANSITION}'`);
					}
					return config;
				}
				return baseConfig;
			});
			function afterEnter() {
				emit("opened");
			}
			function afterLeave() {
				emit("closed");
				emit(UPDATE_MODEL_EVENT, false);
				if (props.destroyOnClose) rendered.value = false;
				closing.value = false;
			}
			function beforeLeave() {
				closing.value = true;
				emit("close");
			}
			function open() {
				closeTimer?.();
				openTimer?.();
				if (props.openDelay && props.openDelay > 0) ({stop: openTimer} = useTimeoutFn(() => doOpen(), props.openDelay));
				else doOpen();
			}
			function close() {
				openTimer?.();
				closeTimer?.();
				if (props.closeDelay && props.closeDelay > 0) ({stop: closeTimer} = useTimeoutFn(() => doClose(), props.closeDelay));
				else doClose();
			}
			function handleClose() {
				function hide(shouldCancel) {
					if (shouldCancel) return;
					closed.value = true;
					visible.value = false;
				}
				if (props.beforeClose) props.beforeClose(hide);
				else close();
			}
			function onModalClick() {
				if (props.closeOnClickModal) handleClose();
			}
			function doOpen() {
				if (!isClient) return;
				visible.value = true;
			}
			function doClose() {
				visible.value = false;
			}
			function onOpenAutoFocus() {
				emit("openAutoFocus");
			}
			function onCloseAutoFocus() {
				emit("closeAutoFocus");
			}
			function onFocusoutPrevented(event) {
				if (event.detail?.focusReason === "pointer") event.preventDefault();
			}
			if (props.lockScroll) useLockscreen(visible);
			function onCloseRequested() {
				if (props.closeOnPressEscape) handleClose();
			}
			function bringToFront() {
				if (!visible.value || !penetrable.value || props.zIndex !== void 0) return;
				zIndex.value = nextZIndex();
			}
			(0, vue.watch)(() => props.zIndex, () => {
				zIndex.value = props.zIndex ?? nextZIndex();
			});
			(0, vue.watch)(() => props.modelValue, (val) => {
				if (val) {
					closed.value = false;
					closing.value = false;
					open();
					rendered.value = true;
					zIndex.value = props.zIndex ?? nextZIndex();
					(0, vue.nextTick)(() => {
						emit("open");
						if (targetRef.value) {
							targetRef.value.parentElement.scrollTop = 0;
							targetRef.value.parentElement.scrollLeft = 0;
							targetRef.value.scrollTop = 0;
						}
					});
				} else if (visible.value) close();
			});
			(0, vue.watch)(() => props.fullscreen, (val) => {
				if (!targetRef.value) return;
				if (val) {
					lastPosition = targetRef.value.style.transform;
					targetRef.value.style.transform = "";
				} else targetRef.value.style.transform = lastPosition;
			});
			(0, vue.onMounted)(() => {
				if (props.modelValue) {
					visible.value = true;
					rendered.value = true;
					open();
				}
			});
			return {
				afterEnter,
				afterLeave,
				beforeLeave,
				handleClose,
				onModalClick,
				close,
				doClose,
				onOpenAutoFocus,
				onCloseAutoFocus,
				onCloseRequested,
				onFocusoutPrevented,
				bringToFront,
				titleId,
				bodyId,
				closed,
				style,
				overlayDialogStyle,
				rendered,
				visible,
				zIndex,
				transitionConfig,
				_draggable,
				_alignCenter,
				_overflow,
				closing,
				penetrable
			};
		};
		var composeRefs = (...refs) => {
			return (el) => {
				refs.forEach((ref) => {
					ref.value = el;
				});
			};
		};
		var _hoisted_1$19 = ["aria-level"];
		var _hoisted_2$15 = ["aria-label"];
		var _hoisted_3$10 = ["id"];
		var dialog_content_default = (0, vue.defineComponent)({
			name: "ElDialogContent",
			__name: "dialog-content",
			props: dialogContentProps,
			emits: dialogContentEmits,
			setup(__props, { expose: __expose }) {
				const { t } = useLocale();
				const { Close } = CloseComponents;
				const props = __props;
				const { dialogRef, headerRef, bodyId, ns, style } = (0, vue.inject)(dialogInjectionKey);
				const { focusTrapRef } = (0, vue.inject)(FOCUS_TRAP_INJECTION_KEY);
				const composedDialogRef = composeRefs(focusTrapRef, dialogRef);
				const draggable = (0, vue.computed)(() => !!props.draggable);
				const { resetPosition, updatePosition, isDragging } = useDraggable(dialogRef, headerRef, draggable, (0, vue.computed)(() => !!props.overflow));
				const dialogKls = (0, vue.computed)(() => [
					ns.b(),
					ns.is("fullscreen", props.fullscreen),
					ns.is("draggable", draggable.value),
					ns.is("dragging", isDragging.value),
					ns.is("align-center", !!props.alignCenter),
					{ [ns.m("center")]: props.center }
				]);
				__expose({
					resetPosition,
					updatePosition
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						ref: (0, vue.unref)(composedDialogRef),
						class: (0, vue.normalizeClass)(dialogKls.value),
						style: (0, vue.normalizeStyle)((0, vue.unref)(style)),
						tabindex: "-1"
					}, [
						(0, vue.createElementVNode)("header", {
							ref_key: "headerRef",
							ref: headerRef,
							class: (0, vue.normalizeClass)([
								(0, vue.unref)(ns).e("header"),
								__props.headerClass,
								{ "show-close": __props.showClose }
							])
						}, [(0, vue.renderSlot)(_ctx.$slots, "header", {}, () => [(0, vue.createElementVNode)("span", {
							role: "heading",
							"aria-level": __props.ariaLevel,
							class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("title"))
						}, (0, vue.toDisplayString)(__props.title), 11, _hoisted_1$19)]), __props.showClose ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 0,
							"aria-label": (0, vue.unref)(t)("el.dialog.close"),
							class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("headerbtn")),
							type: "button",
							onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("close"))
						}, [(0, vue.createVNode)((0, vue.unref)(ElIcon), { class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("close")) }, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.closeIcon || (0, vue.unref)(Close))))]),
							_: 1
						}, 8, ["class"])], 10, _hoisted_2$15)) : (0, vue.createCommentVNode)("v-if", true)], 2),
						(0, vue.createElementVNode)("div", {
							id: (0, vue.unref)(bodyId),
							class: (0, vue.normalizeClass)([(0, vue.unref)(ns).e("body"), __props.bodyClass])
						}, [(0, vue.renderSlot)(_ctx.$slots, "default")], 10, _hoisted_3$10),
						_ctx.$slots.footer ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("footer", {
							key: 0,
							class: (0, vue.normalizeClass)([(0, vue.unref)(ns).e("footer"), __props.footerClass])
						}, [(0, vue.renderSlot)(_ctx.$slots, "footer")], 2)) : (0, vue.createCommentVNode)("v-if", true)
					], 6);
				};
			}
		});
		var _hoisted_1$18 = [
			"aria-label",
			"aria-labelledby",
			"aria-describedby"
		];
		var ElDialog = withInstall((0, vue.defineComponent)({
			name: "ElDialog",
			inheritAttrs: false,
			__name: "dialog",
			props: dialogProps,
			emits: dialogEmits,
			setup(__props, { expose: __expose }) {
				const props = __props;
				const slots = (0, vue.useSlots)();
				useDeprecated({
					scope: "el-dialog",
					from: "the title slot",
					replacement: "the header slot",
					version: "3.0.0",
					ref: "https://element-plus.org/en-US/component/dialog.html#slots"
				}, (0, vue.computed)(() => !!slots.title));
				const ns = useNamespace("dialog");
				const dialogRef = (0, vue.ref)();
				const headerRef = (0, vue.ref)();
				const dialogContentRef = (0, vue.ref)();
				const { visible, titleId, bodyId, style, overlayDialogStyle, rendered, transitionConfig, zIndex, _draggable, _alignCenter, _overflow, penetrable, handleClose, onModalClick, onOpenAutoFocus, onCloseAutoFocus, onCloseRequested, onFocusoutPrevented, bringToFront, closing } = useDialog(props, dialogRef);
				(0, vue.provide)(dialogInjectionKey, {
					dialogRef,
					headerRef,
					bodyId,
					ns,
					rendered,
					style
				});
				const overlayEvent = useSameTarget(onModalClick);
				const resetPosition = () => {
					dialogContentRef.value?.resetPosition();
				};
				__expose({
					visible,
					dialogContentRef,
					resetPosition,
					handleClose
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createBlock)(vue.Teleport, {
						to: __props.appendTo,
						disabled: __props.appendTo !== "body" ? false : !__props.appendToBody
					}, [(0, vue.createVNode)(vue.Transition, (0, vue.mergeProps)((0, vue.unref)(transitionConfig), { persisted: "" }), {
						default: (0, vue.withCtx)(() => [(0, vue.withDirectives)((0, vue.createVNode)((0, vue.unref)(ElOverlay), {
							"custom-mask-event": "",
							mask: __props.modal,
							"overlay-class": [
								__props.modalClass ?? "",
								`${(0, vue.unref)(ns).namespace.value}-modal-dialog`,
								(0, vue.unref)(ns).is("penetrable", (0, vue.unref)(penetrable))
							],
							"z-index": (0, vue.unref)(zIndex)
						}, {
							default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", {
								role: "dialog",
								"aria-modal": "true",
								"aria-label": __props.title || void 0,
								"aria-labelledby": !__props.title && _ctx.$slots.header && !_ctx.$slots.title ? (0, vue.unref)(titleId) : void 0,
								"aria-describedby": (0, vue.unref)(bodyId),
								class: (0, vue.normalizeClass)([`${(0, vue.unref)(ns).namespace.value}-overlay-dialog`, (0, vue.unref)(ns).is("closing", (0, vue.unref)(closing))]),
								style: (0, vue.normalizeStyle)((0, vue.unref)(overlayDialogStyle)),
								onClick: _cache[0] || (_cache[0] = (...args) => (0, vue.unref)(overlayEvent).onClick && (0, vue.unref)(overlayEvent).onClick(...args)),
								onMousedown: _cache[1] || (_cache[1] = (...args) => (0, vue.unref)(overlayEvent).onMousedown && (0, vue.unref)(overlayEvent).onMousedown(...args)),
								onMouseup: _cache[2] || (_cache[2] = (...args) => (0, vue.unref)(overlayEvent).onMouseup && (0, vue.unref)(overlayEvent).onMouseup(...args))
							}, [(0, vue.createVNode)((0, vue.unref)(focus_trap_default$1), {
								loop: "",
								trapped: (0, vue.unref)(visible),
								"focus-start-el": "container",
								onFocusAfterTrapped: (0, vue.unref)(onOpenAutoFocus),
								onFocusAfterReleased: (0, vue.unref)(onCloseAutoFocus),
								onFocusoutPrevented: (0, vue.unref)(onFocusoutPrevented),
								onReleaseRequested: (0, vue.unref)(onCloseRequested)
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.unref)(rendered) ? ((0, vue.openBlock)(), (0, vue.createBlock)(dialog_content_default, (0, vue.mergeProps)({
									key: 0,
									ref_key: "dialogContentRef",
									ref: dialogContentRef
								}, _ctx.$attrs, {
									center: __props.center,
									"align-center": (0, vue.unref)(_alignCenter),
									"close-icon": __props.closeIcon,
									draggable: (0, vue.unref)(_draggable),
									overflow: (0, vue.unref)(_overflow),
									fullscreen: __props.fullscreen,
									"header-class": __props.headerClass,
									"body-class": __props.bodyClass,
									"footer-class": __props.footerClass,
									"show-close": __props.showClose,
									title: __props.title,
									"aria-level": __props.headerAriaLevel,
									onClose: (0, vue.unref)(handleClose),
									onMousedown: (0, vue.unref)(bringToFront)
								}), (0, vue.createSlots)({
									header: (0, vue.withCtx)(() => [!_ctx.$slots.title ? (0, vue.renderSlot)(_ctx.$slots, "header", {
										key: 0,
										close: (0, vue.unref)(handleClose),
										titleId: (0, vue.unref)(titleId),
										titleClass: (0, vue.unref)(ns).e("title")
									}) : (0, vue.renderSlot)(_ctx.$slots, "title", { key: 1 })]),
									default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "default")]),
									_: 2
								}, [_ctx.$slots.footer ? {
									name: "footer",
									fn: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "footer")]),
									key: "0"
								} : void 0]), 1040, [
									"center",
									"align-center",
									"close-icon",
									"draggable",
									"overflow",
									"fullscreen",
									"header-class",
									"body-class",
									"footer-class",
									"show-close",
									"title",
									"aria-level",
									"onClose",
									"onMousedown"
								])) : (0, vue.createCommentVNode)("v-if", true)]),
								_: 3
							}, 8, [
								"trapped",
								"onFocusAfterTrapped",
								"onFocusAfterReleased",
								"onFocusoutPrevented",
								"onReleaseRequested"
							])], 46, _hoisted_1$18)]),
							_: 3
						}, 8, [
							"mask",
							"overlay-class",
							"z-index"
						]), [[vue.vShow, (0, vue.unref)(visible)]])]),
						_: 3
					}, 16)], 8, ["to", "disabled"]);
				};
			}
		}));
		var dividerProps = buildProps({
			direction: {
				type: String,
				values: ["horizontal", "vertical"],
				default: "horizontal"
			},
			contentPosition: {
				type: String,
				values: [
					"left",
					"center",
					"right"
				],
				default: "center"
			},
			borderStyle: {
				type: definePropType(String),
				default: "solid"
			}
		});
		var ElDivider = withInstall((0, vue.defineComponent)({
			name: "ElDivider",
			__name: "divider",
			props: dividerProps,
			setup(__props) {
				const props = __props;
				const ns = useNamespace("divider");
				const dividerStyle = (0, vue.computed)(() => {
					return ns.cssVar({ "border-style": props.borderStyle });
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						class: (0, vue.normalizeClass)([(0, vue.unref)(ns).b(), (0, vue.unref)(ns).m(__props.direction)]),
						style: (0, vue.normalizeStyle)(dividerStyle.value),
						role: "separator"
					}, [_ctx.$slots.default && __props.direction !== "vertical" ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 0,
						class: (0, vue.normalizeClass)([(0, vue.unref)(ns).e("text"), (0, vue.unref)(ns).is(__props.contentPosition)])
					}, [(0, vue.renderSlot)(_ctx.$slots, "default")], 2)) : (0, vue.createCommentVNode)("v-if", true)], 6);
				};
			}
		}));
		var inputNumberProps = buildProps({
			id: {
				type: String,
				default: void 0
			},
			step: {
				type: Number,
				default: 1
			},
			stepStrictly: Boolean,
			max: {
				type: Number,
				default: Number.MAX_SAFE_INTEGER
			},
			min: {
				type: Number,
				default: Number.MIN_SAFE_INTEGER
			},
			modelValue: { type: [Number, null] },
			readonly: Boolean,
			disabled: {
				type: Boolean,
				default: void 0
			},
			size: useSizeProp,
			controls: {
				type: Boolean,
				default: true
			},
			controlsPosition: {
				type: String,
				default: "",
				values: ["", "right"]
			},
			valueOnClear: {
				type: definePropType([
					String,
					Number,
					null
				]),
				validator: (val) => val === null || isNumber(val) || ["min", "max"].includes(val),
				default: null
			},
			name: String,
			placeholder: String,
			precision: {
				type: Number,
				validator: (val) => val >= 0 && val === Number.parseInt(`${val}`, 10)
			},
			validateEvent: {
				type: Boolean,
				default: true
			},
			...useAriaProps(["ariaLabel"]),
			inputmode: {
				type: definePropType(String),
				default: void 0
			},
			align: {
				type: definePropType(String),
				default: "center"
			},
			disabledScientific: Boolean,
			formatter: { type: Function },
			parser: { type: Function },
			tabindex: {
				type: [String, Number],
				default: 0
			}
		});
		var inputNumberEmits = {
			[CHANGE_EVENT]: (cur, prev) => prev !== cur,
			blur: (e) => e instanceof FocusEvent,
			focus: (e) => e instanceof FocusEvent,
			[INPUT_EVENT]: (val) => isNumber(val) || isNil(val),
			[UPDATE_MODEL_EVENT]: (val) => isNumber(val) || isNil(val)
		};
		var _hoisted_1$17 = ["aria-label"];
		var _hoisted_2$14 = ["aria-label"];
		var ElInputNumber = withInstall((0, vue.defineComponent)({
			name: "ElInputNumber",
			__name: "input-number",
			props: inputNumberProps,
			emits: inputNumberEmits,
			setup(__props, { expose: __expose, emit: __emit }) {
				const props = __props;
				const emit = __emit;
				const { t } = useLocale();
				const ns = useNamespace("input-number");
				const input = (0, vue.ref)();
				const data = (0, vue.reactive)({
					currentValue: props.modelValue,
					userInput: null
				});
				const { formItem } = useFormItem();
				const minDisabled = (0, vue.computed)(() => isNumber(props.modelValue) && props.modelValue <= props.min);
				const maxDisabled = (0, vue.computed)(() => isNumber(props.modelValue) && props.modelValue >= props.max);
				const numPrecision = (0, vue.computed)(() => {
					const stepPrecision = getPrecision(props.step);
					if (!isUndefined(props.precision)) {
						if (stepPrecision > props.precision) debugWarn("InputNumber", "precision should not be less than the decimal places of step");
						return props.precision;
					} else return Math.max(getPrecision(props.modelValue), stepPrecision);
				});
				const controlsAtRight = (0, vue.computed)(() => {
					return props.controls && props.controlsPosition === "right";
				});
				const inputNumberSize = useFormSize();
				const inputNumberDisabled = useFormDisabled();
				const displayValue = (0, vue.computed)(() => {
					if (data.userInput !== null) return data.userInput;
					let currentValue = data.currentValue;
					if (isNil(currentValue)) return "";
					if (isNumber(currentValue)) {
						if (Number.isNaN(currentValue)) return "";
						if (!isUndefined(props.precision)) currentValue = currentValue.toFixed(props.precision);
					}
					return currentValue;
				});
				const toPrecision = (num, pre) => {
					if (isUndefined(pre)) pre = numPrecision.value;
					if (pre === 0) return Math.round(num);
					let snum = String(num);
					const pointPos = snum.indexOf(".");
					if (pointPos === -1) return num;
					if (!snum.replace(".", "").split("")[pointPos + pre]) return num;
					const length = snum.length;
					if (snum.charAt(length - 1) === "5") snum = `${snum.slice(0, Math.max(0, length - 1))}6`;
					return Number.parseFloat(Number(snum).toFixed(pre));
				};
				const getPrecision = (value) => {
					if (isNil(value)) return 0;
					const valueString = value.toString();
					const dotPosition = valueString.indexOf(".");
					let precision = 0;
					if (dotPosition !== -1) precision = valueString.length - dotPosition - 1;
					return precision;
				};
				const ensurePrecision = (val, coefficient = 1) => {
					if (!isNumber(val)) return data.currentValue;
					if (val >= Number.MAX_SAFE_INTEGER && coefficient === 1) {
						debugWarn("InputNumber", "The value has reached the maximum safe integer limit.");
						return val;
					} else if (val <= Number.MIN_SAFE_INTEGER && coefficient === -1) {
						debugWarn("InputNumber", "The value has reached the minimum safe integer limit.");
						return val;
					}
					return toPrecision(val + props.step * coefficient);
				};
				const handleKeydown = (event) => {
					const code = getEventCode(event);
					const key = getEventKey(event);
					if (props.disabledScientific && ["e", "E"].includes(key)) {
						event.preventDefault();
						return;
					}
					switch (code) {
						case EVENT_CODE.up:
							event.preventDefault();
							increase();
							break;
						case EVENT_CODE.down:
							event.preventDefault();
							decrease();
					}
				};
				const increase = () => {
					if (props.readonly || inputNumberDisabled.value || maxDisabled.value) return;
					const value = Number(displayValue.value) || 0;
					const newVal = ensurePrecision(value);
					setCurrentValue(newVal);
					emit(INPUT_EVENT, data.currentValue);
					setCurrentValueToModelValue();
				};
				const decrease = () => {
					if (props.readonly || inputNumberDisabled.value || minDisabled.value) return;
					const value = Number(displayValue.value) || 0;
					const newVal = ensurePrecision(value, -1);
					setCurrentValue(newVal);
					emit(INPUT_EVENT, data.currentValue);
					setCurrentValueToModelValue();
				};
				const verifyValue = (value, update) => {
					const { max, min, step, precision, stepStrictly, valueOnClear } = props;
					if (max < min) throwError("InputNumber", "min should not be greater than max.");
					let newVal = !value ? Number(value) : Number.parseFloat(String(value));
					if (isNil(value) || Number.isNaN(newVal)) return null;
					if (value === "") {
						if (valueOnClear === null) return null;
						newVal = isString(valueOnClear) ? {
							min,
							max
						}[valueOnClear] : valueOnClear;
					}
					if (stepStrictly) {
						newVal = toPrecision(Math.round(toPrecision(newVal / step)) * step, precision);
						if (newVal !== value) update && emit("update:modelValue", newVal);
					}
					if (!isUndefined(precision)) newVal = toPrecision(newVal, precision);
					if (newVal > max || newVal < min) {
						newVal = newVal > max ? max : min;
						update && emit("update:modelValue", newVal);
					}
					return newVal;
				};
				const setCurrentValue = (value, emitChange = true) => {
					const oldVal = data.currentValue;
					const newVal = verifyValue(value);
					if (!emitChange) {
						emit(UPDATE_MODEL_EVENT, newVal);
						return;
					}
					data.userInput = null;
					if (oldVal === newVal && value) return;
					emit(UPDATE_MODEL_EVENT, newVal);
					if (oldVal !== newVal) emit(CHANGE_EVENT, newVal, oldVal);
					if (props.validateEvent) formItem?.validate?.("change").catch(NOOP);
					data.currentValue = newVal;
				};
				const handleInput = (value) => {
					data.userInput = value;
					let newVal = value === "" ? null : Number.parseFloat(value);
					if (Number.isNaN(newVal)) newVal = null;
					emit(INPUT_EVENT, newVal);
					setCurrentValue(newVal, false);
				};
				const handleInputChange = (value) => {
					const newVal = value !== "" ? Number.parseFloat(value) : "";
					if (isNumber(newVal) && !Number.isNaN(newVal) || props.formatter && Number.isNaN(newVal) || newVal === "") setCurrentValue(newVal);
					setCurrentValueToModelValue();
					data.userInput = null;
				};
				const focus = () => {
					input.value?.focus?.();
				};
				const blur = () => {
					input.value?.blur?.();
				};
				const handleFocus = (event) => {
					emit("focus", event);
				};
				const handleBlur = (event) => {
					data.userInput = null;
					if (data.currentValue === null && input.value?.input) input.value.input.value = props.formatter?.("") ?? "";
					emit("blur", event);
					if (props.validateEvent) formItem?.validate?.("blur").catch(NOOP);
				};
				const setCurrentValueToModelValue = () => {
					if (data.currentValue !== props.modelValue) data.currentValue = props.modelValue;
				};
				const handleWheel = (e) => {
					if (document.activeElement === e.target) e.preventDefault();
				};
				const updateAriaAttributes = () => {
					const innerInput = input.value?.input;
					if (!innerInput) return;
					const { min, max } = props;
					if (Number.isFinite(max)) innerInput.setAttribute("aria-valuemax", String(max));
					else innerInput.removeAttribute("aria-valuemax");
					if (Number.isFinite(min)) innerInput.setAttribute("aria-valuemin", String(min));
					else innerInput.removeAttribute("aria-valuemin");
					innerInput.setAttribute("aria-valuenow", data.currentValue || data.currentValue === 0 ? String(data.currentValue) : "");
					innerInput.setAttribute("aria-disabled", String(inputNumberDisabled.value));
				};
				(0, vue.watch)(() => props.modelValue, (value, oldValue) => {
					const newValue = verifyValue(value, true);
					if (data.userInput === null && newValue !== oldValue) data.currentValue = newValue;
				}, { immediate: true });
				(0, vue.watch)(() => props.precision, () => {
					data.currentValue = verifyValue(props.modelValue);
				});
				(0, vue.onMounted)(() => {
					const { modelValue } = props;
					const innerInput = input.value?.input;
					innerInput.setAttribute("role", "spinbutton");
					updateAriaAttributes();
					if (!isNumber(modelValue) && modelValue != null) {
						let val = Number(modelValue);
						if (Number.isNaN(val)) val = null;
						emit(UPDATE_MODEL_EVENT, val);
					}
					innerInput.addEventListener("wheel", handleWheel, { passive: false });
				});
				(0, vue.onUpdated)(() => {
					updateAriaAttributes();
				});
				__expose({
					focus,
					blur
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						class: (0, vue.normalizeClass)([
							(0, vue.unref)(ns).b(),
							(0, vue.unref)(ns).m((0, vue.unref)(inputNumberSize)),
							(0, vue.unref)(ns).is("disabled", (0, vue.unref)(inputNumberDisabled)),
							(0, vue.unref)(ns).is("without-controls", !__props.controls),
							(0, vue.unref)(ns).is("controls-right", controlsAtRight.value),
							(0, vue.unref)(ns).is(__props.align, !!__props.align)
						]),
						onDragstart: _cache[0] || (_cache[0] = (0, vue.withModifiers)(() => {}, ["prevent"]))
					}, [
						__props.controls ? (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 0,
							role: "button",
							"aria-label": (0, vue.unref)(t)("el.inputNumber.decrease"),
							class: (0, vue.normalizeClass)([(0, vue.unref)(ns).e("decrease"), (0, vue.unref)(ns).is("disabled", minDisabled.value)]),
							onKeydown: (0, vue.withKeys)(decrease, ["enter"])
						}, [(0, vue.renderSlot)(_ctx.$slots, "decrease-icon", {}, () => [(0, vue.createVNode)((0, vue.unref)(ElIcon), null, {
							default: (0, vue.withCtx)(() => [controlsAtRight.value ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(arrow_down_default), { key: 0 })) : ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(minus_default), { key: 1 }))]),
							_: 1
						})])], 42, _hoisted_1$17)), [[(0, vue.unref)(vRepeatClick), decrease]]) : (0, vue.createCommentVNode)("v-if", true),
						__props.controls ? (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 1,
							role: "button",
							"aria-label": (0, vue.unref)(t)("el.inputNumber.increase"),
							class: (0, vue.normalizeClass)([(0, vue.unref)(ns).e("increase"), (0, vue.unref)(ns).is("disabled", maxDisabled.value)]),
							onKeydown: (0, vue.withKeys)(increase, ["enter"])
						}, [(0, vue.renderSlot)(_ctx.$slots, "increase-icon", {}, () => [(0, vue.createVNode)((0, vue.unref)(ElIcon), null, {
							default: (0, vue.withCtx)(() => [controlsAtRight.value ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(arrow_up_default), { key: 0 })) : ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(plus_default), { key: 1 }))]),
							_: 1
						})])], 42, _hoisted_2$14)), [[(0, vue.unref)(vRepeatClick), increase]]) : (0, vue.createCommentVNode)("v-if", true),
						(0, vue.createVNode)((0, vue.unref)(ElInput), {
							id: __props.id,
							ref_key: "input",
							ref: input,
							type: __props.formatter ? "text" : "number",
							step: __props.step,
							"model-value": displayValue.value,
							placeholder: __props.placeholder,
							readonly: __props.readonly,
							disabled: (0, vue.unref)(inputNumberDisabled),
							size: (0, vue.unref)(inputNumberSize),
							max: __props.max,
							min: __props.min,
							name: __props.name,
							"aria-label": __props.ariaLabel,
							"validate-event": false,
							inputmode: __props.inputmode,
							formatter: __props.formatter,
							parser: __props.parser,
							tabindex: __props.tabindex,
							onKeydown: handleKeydown,
							onBlur: handleBlur,
							onFocus: handleFocus,
							onInput: handleInput,
							onChange: handleInputChange
						}, (0, vue.createSlots)({ _: 2 }, [_ctx.$slots.prefix ? {
							name: "prefix",
							fn: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "prefix")]),
							key: "0"
						} : void 0, _ctx.$slots.suffix ? {
							name: "suffix",
							fn: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "suffix")]),
							key: "1"
						} : void 0]), 1032, [
							"id",
							"type",
							"step",
							"model-value",
							"placeholder",
							"readonly",
							"disabled",
							"size",
							"max",
							"min",
							"name",
							"aria-label",
							"inputmode",
							"formatter",
							"parser",
							"tabindex"
						])
					], 34);
				};
			}
		}));
		var sliderContextKey = Symbol("sliderContextKey");
		var sliderProps = buildProps({
			modelValue: {
				type: definePropType([Number, Array]),
				default: 0
			},
			id: {
				type: String,
				default: void 0
			},
			min: {
				type: Number,
				default: 0
			},
			max: {
				type: Number,
				default: 100
			},
			step: {
				type: definePropType([Number, String]),
				default: 1
			},
			showInput: Boolean,
			showInputControls: {
				type: Boolean,
				default: true
			},
			size: useSizeProp,
			inputSize: useSizeProp,
			showStops: Boolean,
			showTooltip: {
				type: Boolean,
				default: true
			},
			formatTooltip: {
				type: definePropType(Function),
				default: void 0
			},
			disabled: {
				type: Boolean,
				default: void 0
			},
			range: Boolean,
			vertical: Boolean,
			height: String,
			rangeStartLabel: {
				type: String,
				default: void 0
			},
			rangeEndLabel: {
				type: String,
				default: void 0
			},
			formatValueText: {
				type: definePropType(Function),
				default: void 0
			},
			tooltipClass: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: void 0
			},
			placement: {
				type: String,
				values: Ee,
				default: "top"
			},
			marks: { type: definePropType(Object) },
			validateEvent: {
				type: Boolean,
				default: true
			},
			persistent: {
				type: Boolean,
				default: true
			},
			...useAriaProps(["ariaLabel"])
		});
		var isValidValue = (value) => isNumber(value) || isArray$1(value) && value.every(isNumber);
		var sliderEmits = {
			[UPDATE_MODEL_EVENT]: isValidValue,
			[INPUT_EVENT]: isValidValue,
			[CHANGE_EVENT]: isValidValue
		};
		var useLifecycle = (props, initData, resetSize) => {
			const sliderWrapper = (0, vue.ref)();
			(0, vue.onMounted)(async () => {
				if (props.range) {
					if (isArray$1(props.modelValue)) {
						initData.firstValue = Math.max(props.min, props.modelValue[0]);
						initData.secondValue = Math.min(props.max, props.modelValue[1]);
					} else {
						initData.firstValue = props.min;
						initData.secondValue = props.max;
					}
					initData.oldValue = [initData.firstValue, initData.secondValue];
				} else {
					if (!isNumber(props.modelValue) || Number.isNaN(props.modelValue)) initData.firstValue = props.min;
					else initData.firstValue = Math.min(props.max, Math.max(props.min, props.modelValue));
					initData.oldValue = initData.firstValue;
				}
				useEventListener(window, "resize", resetSize);
				await (0, vue.nextTick)();
				resetSize();
			});
			return { sliderWrapper };
		};
		var useMarks = (props) => {
			const markList = (0, vue.computed)(() => {
				if (!props.marks) return [];
				return Object.keys(props.marks).map(Number.parseFloat).sort((a, b) => a - b).filter((point) => point <= props.max && point >= props.min).map((point) => ({
					point,
					position: (point - props.min) * 100 / (props.max - props.min),
					mark: props.marks[point]
				}));
			});
			(0, vue.watchEffect)(() => {
				if (props.step === "mark" && !props.marks) debugWarn("ElSlider", "marks prop must be provided when step is mark");
				if (props.marks) {
					const keys = Object.keys(props.marks);
					const validPoints = markList.value.map((m) => m.point);
					const invalidKeys = keys.filter((key) => {
						const parsed = Number.parseFloat(key);
						return Number.isNaN(parsed) || !validPoints.includes(parsed);
					});
					if (invalidKeys.length > 0) debugWarn("ElSlider", `Some marks keys are invalid (not a number or out of [min, max]): [${invalidKeys.map((k) => `'${k}'`).join(", ")}] and will be ignored.`);
				}
			});
			return markList;
		};
		var useSlide = (props, initData, emit) => {
			const { formItem: elFormItem } = useFormItem();
			const slider = (0, vue.shallowRef)();
			const firstButton = (0, vue.ref)();
			const secondButton = (0, vue.ref)();
			const buttonRefs = {
				firstButton,
				secondButton
			};
			const sliderDisabled = useFormDisabled();
			const minValue = (0, vue.computed)(() => {
				return Math.min(initData.firstValue, initData.secondValue);
			});
			const maxValue = (0, vue.computed)(() => {
				return Math.max(initData.firstValue, initData.secondValue);
			});
			const barSize = (0, vue.computed)(() => {
				return props.range ? `${100 * (maxValue.value - minValue.value) / (props.max - props.min)}%` : `${100 * (initData.firstValue - props.min) / (props.max - props.min)}%`;
			});
			const barStart = (0, vue.computed)(() => {
				return props.range ? `${100 * (minValue.value - props.min) / (props.max - props.min)}%` : "0%";
			});
			const runwayStyle = (0, vue.computed)(() => {
				return props.vertical ? { height: props.height } : {};
			});
			const barStyle = (0, vue.computed)(() => {
				return props.vertical ? {
					height: barSize.value,
					bottom: barStart.value
				} : {
					width: barSize.value,
					left: barStart.value
				};
			});
			const resetSize = () => {
				if (slider.value) initData.sliderSize = slider.value.getBoundingClientRect()[props.vertical ? "height" : "width"];
			};
			const getButtonRefByPercent = (percent) => {
				const targetValue = props.min + percent * (props.max - props.min) / 100;
				if (!props.range) return firstButton;
				let buttonRefName;
				if (Math.abs(minValue.value - targetValue) < Math.abs(maxValue.value - targetValue)) buttonRefName = initData.firstValue < initData.secondValue ? "firstButton" : "secondButton";
				else buttonRefName = initData.firstValue > initData.secondValue ? "firstButton" : "secondButton";
				return buttonRefs[buttonRefName];
			};
			const setPosition = (percent) => {
				const buttonRef = getButtonRefByPercent(percent);
				buttonRef.value.setPosition(percent);
				return buttonRef;
			};
			const setFirstValue = (firstValue) => {
				initData.firstValue = firstValue ?? props.min;
				_emit(props.range ? [minValue.value, maxValue.value] : firstValue ?? props.min);
			};
			const setSecondValue = (secondValue) => {
				initData.secondValue = secondValue;
				if (props.range) _emit([minValue.value, maxValue.value]);
			};
			const _emit = (val) => {
				emit(UPDATE_MODEL_EVENT, val);
				emit(INPUT_EVENT, val);
			};
			const emitChange = async () => {
				await (0, vue.nextTick)();
				emit(CHANGE_EVENT, props.range ? [minValue.value, maxValue.value] : props.modelValue);
			};
			const handleSliderPointerEvent = (event) => {
				if (sliderDisabled.value || initData.dragging) return;
				resetSize();
				let newPercent = 0;
				if (props.vertical) {
					const clientY = event.touches?.item(0)?.clientY ?? event.clientY;
					newPercent = (slider.value.getBoundingClientRect().bottom - clientY) / initData.sliderSize * 100;
				} else newPercent = ((event.touches?.item(0)?.clientX ?? event.clientX) - slider.value.getBoundingClientRect().left) / initData.sliderSize * 100;
				if (newPercent < 0 || newPercent > 100) return;
				return setPosition(newPercent);
			};
			const onSliderWrapperPrevent = (event) => {
				if (buttonRefs["firstButton"].value?.dragging || buttonRefs["secondButton"].value?.dragging) event.preventDefault();
			};
			const onSliderDown = async (event) => {
				const buttonRef = handleSliderPointerEvent(event);
				if (buttonRef) {
					await (0, vue.nextTick)();
					buttonRef.value.onButtonDown(event);
				}
			};
			const onSliderClick = (event) => {
				if (handleSliderPointerEvent(event)) emitChange();
			};
			const onSliderMarkerDown = (position) => {
				if (sliderDisabled.value || initData.dragging) return;
				if (setPosition(position)) emitChange();
			};
			return {
				elFormItem,
				slider,
				firstButton,
				secondButton,
				sliderDisabled,
				minValue,
				maxValue,
				runwayStyle,
				barStyle,
				resetSize,
				setPosition,
				emitChange,
				onSliderWrapperPrevent,
				onSliderClick,
				onSliderDown,
				onSliderMarkerDown,
				setFirstValue,
				setSecondValue
			};
		};
		var useStops = (props, initData, minValue, maxValue) => {
			const stops = (0, vue.computed)(() => {
				if (!props.showStops || props.min > props.max) return [];
				if (props.step === "mark" || props.step === 0) {
					if (props.step === 0) debugWarn("ElSlider", "step should not be 0.");
					return [];
				}
				const stopCount = Math.ceil((props.max - props.min) / props.step);
				const stepWidth = 100 * props.step / (props.max - props.min);
				const result = Array.from({ length: stopCount - 1 }).map((_, index) => (index + 1) * stepWidth);
				if (props.range) return result.filter((step) => {
					return step < 100 * (minValue.value - props.min) / (props.max - props.min) || step > 100 * (maxValue.value - props.min) / (props.max - props.min);
				});
				else return result.filter((step) => step > 100 * (initData.firstValue - props.min) / (props.max - props.min));
			});
			const getStopStyle = (position) => {
				return props.vertical ? { bottom: `${position}%` } : { left: `${position}%` };
			};
			return {
				stops,
				getStopStyle
			};
		};
		var useWatch = (props, initData, minValue, maxValue, emit, elFormItem) => {
			const _emit = (val) => {
				emit(UPDATE_MODEL_EVENT, val);
				emit(INPUT_EVENT, val);
			};
			const valueChanged = () => {
				if (props.range) return ![minValue.value, maxValue.value].every((item, index) => item === initData.oldValue[index]);
				else return props.modelValue !== initData.oldValue;
			};
			const setValues = () => {
				if (props.min > props.max) throwError("Slider", "min should not be greater than max.");
				const val = props.modelValue;
				if (props.range && isArray$1(val)) {
					if (val[1] < props.min) _emit([props.min, props.min]);
					else if (val[0] > props.max) _emit([props.max, props.max]);
					else if (val[0] < props.min) _emit([props.min, val[1]]);
					else if (val[1] > props.max) _emit([val[0], props.max]);
					else {
						initData.firstValue = val[0];
						initData.secondValue = val[1];
						if (valueChanged()) {
							if (props.validateEvent) elFormItem?.validate?.("change").catch(NOOP);
							initData.oldValue = val.slice();
						}
					}
				} else if (!props.range && isNumber(val) && !Number.isNaN(val)) {
					if (val < props.min) _emit(props.min);
					else if (val > props.max) _emit(props.max);
					else {
						initData.firstValue = val;
						if (valueChanged()) {
							if (props.validateEvent) elFormItem?.validate?.("change").catch(NOOP);
							initData.oldValue = val;
						}
					}
				}
			};
			setValues();
			(0, vue.watch)(() => initData.dragging, (val) => {
				if (!val) setValues();
			});
			(0, vue.watch)(() => props.modelValue, (val, oldVal) => {
				if (initData.dragging || isArray$1(val) && isArray$1(oldVal) && val.every((item, index) => item === oldVal[index]) && initData.firstValue === val[0] && initData.secondValue === val[1]) return;
				setValues();
			}, { deep: true });
			(0, vue.watch)(() => [props.min, props.max], () => {
				setValues();
			});
		};
		var useTooltip = (props, formatTooltip, showTooltip) => {
			const tooltip = (0, vue.ref)();
			const tooltipVisible = (0, vue.ref)(false);
			const enableFormat = (0, vue.computed)(() => {
				return formatTooltip.value instanceof Function;
			});
			return {
				tooltip,
				tooltipVisible,
				formatValue: (0, vue.computed)(() => {
					return enableFormat.value && formatTooltip.value(props.modelValue) || props.modelValue;
				}),
				displayTooltip: debounce(() => {
					showTooltip.value && (tooltipVisible.value = true);
				}, 50),
				hideTooltip: debounce(() => {
					showTooltip.value && (tooltipVisible.value = false);
				}, 50)
			};
		};
		var useSliderButton = (props, initData, emit) => {
			const { disabled, min, max, step, showTooltip, persistent, precision, sliderSize, formatTooltip, emitChange, resetSize, updateDragging, markList } = (0, vue.inject)(sliderContextKey);
			const { tooltip, tooltipVisible, formatValue, displayTooltip, hideTooltip } = useTooltip(props, formatTooltip, showTooltip);
			const button = (0, vue.ref)();
			let isUnmounted = false;
			let dragEndTimer;
			const currentPosition = (0, vue.computed)(() => {
				return `${(props.modelValue - min.value) / (max.value - min.value) * 100}%`;
			});
			const wrapperStyle = (0, vue.computed)(() => {
				return props.vertical ? { bottom: currentPosition.value } : { left: currentPosition.value };
			});
			const shouldMoveToMark = (0, vue.computed)(() => {
				return step.value === "mark" && markList.value.length > 0;
			});
			const handleMouseEnter = () => {
				initData.hovering = true;
				displayTooltip();
			};
			const handleMouseLeave = () => {
				initData.hovering = false;
				if (!initData.dragging) hideTooltip();
			};
			const onButtonDown = (event) => {
				if (disabled.value) return;
				event.preventDefault();
				onDragStart(event);
				window.addEventListener("mousemove", onDragging);
				window.addEventListener("touchmove", onDragging);
				window.addEventListener("mouseup", onDragEnd);
				window.addEventListener("touchend", onDragEnd);
				window.addEventListener("contextmenu", onDragEnd);
				button.value.focus();
			};
			const incrementPosition = (amount) => {
				if (disabled.value) return;
				initData.newPosition = Number.parseFloat(currentPosition.value) + amount / (max.value - min.value) * 100;
				setPosition(initData.newPosition);
				emitChange();
			};
			const moveToMark = (amount) => {
				if (disabled.value || !markList.value.length) return;
				const current = props.modelValue;
				const epsilon = Number.EPSILON;
				const stride = Math.abs(amount);
				let target;
				if (amount > 0) {
					const startIndex = markList.value.findIndex((m) => m.point > current + epsilon);
					if (startIndex !== -1) {
						const targetIndex = Math.min(startIndex + stride - 1, markList.value.length - 1);
						target = markList.value[targetIndex].point;
					}
				} else {
					let startIndex = -1;
					for (let i = markList.value.length - 1; i >= 0; i--) if (markList.value[i].point < current - epsilon) {
						startIndex = i;
						break;
					}
					if (startIndex !== -1) {
						const targetIndex = Math.max(startIndex - (stride - 1), 0);
						target = markList.value[targetIndex].point;
					}
				}
				if (target !== void 0 && target !== current) {
					const newPos = (target - min.value) / (max.value - min.value) * 100;
					setPosition(newPos);
					emitChange();
				}
			};
			const onLeftKeyDown = () => {
				if (shouldMoveToMark.value) moveToMark(-1);
				else if (isNumber(step.value)) incrementPosition(-step.value);
			};
			const onRightKeyDown = () => {
				if (shouldMoveToMark.value) moveToMark(1);
				else if (isNumber(step.value)) incrementPosition(step.value);
			};
			const onPageDownKeyDown = () => {
				if (shouldMoveToMark.value) moveToMark(-4);
				else if (isNumber(step.value)) incrementPosition(-step.value * 4);
			};
			const onPageUpKeyDown = () => {
				if (shouldMoveToMark.value) moveToMark(4);
				else if (isNumber(step.value)) incrementPosition(step.value * 4);
			};
			const onHomeKeyDown = () => {
				if (disabled.value) return;
				setPosition(0);
				emitChange();
			};
			const onEndKeyDown = () => {
				if (disabled.value) return;
				setPosition(100);
				emitChange();
			};
			const onKeyDown = (event) => {
				const code = getEventCode(event);
				let isPreventDefault = true;
				switch (code) {
					case EVENT_CODE.left:
					case EVENT_CODE.down:
						onLeftKeyDown();
						break;
					case EVENT_CODE.right:
					case EVENT_CODE.up:
						onRightKeyDown();
						break;
					case EVENT_CODE.home:
						onHomeKeyDown();
						break;
					case EVENT_CODE.end:
						onEndKeyDown();
						break;
					case EVENT_CODE.pageDown:
						onPageDownKeyDown();
						break;
					case EVENT_CODE.pageUp:
						onPageUpKeyDown();
						break;
					default: isPreventDefault = false;
				}
				isPreventDefault && event.preventDefault();
			};
			const getClientXY = (event) => {
				let clientX;
				let clientY;
				if (event.type.startsWith("touch")) {
					clientY = event.touches[0].clientY;
					clientX = event.touches[0].clientX;
				} else {
					clientY = event.clientY;
					clientX = event.clientX;
				}
				return {
					clientX,
					clientY
				};
			};
			const onDragStart = (event) => {
				initData.dragging = true;
				initData.isClick = true;
				const { clientX, clientY } = getClientXY(event);
				if (props.vertical) initData.startY = clientY;
				else initData.startX = clientX;
				initData.startPosition = Number.parseFloat(currentPosition.value);
				initData.newPosition = initData.startPosition;
			};
			const onDragging = (event) => {
				if (initData.dragging) {
					initData.isClick = false;
					displayTooltip();
					resetSize();
					let diff;
					const { clientX, clientY } = getClientXY(event);
					if (props.vertical) {
						initData.currentY = clientY;
						diff = (initData.startY - initData.currentY) / sliderSize.value * 100;
					} else {
						initData.currentX = clientX;
						diff = (initData.currentX - initData.startX) / sliderSize.value * 100;
					}
					initData.newPosition = initData.startPosition + diff;
					setPosition(initData.newPosition);
				}
			};
			const onDragEnd = () => {
				if (initData.dragging) {
					dragEndTimer = setTimeout(() => {
						initData.dragging = false;
						if (!initData.hovering) hideTooltip();
						if (!initData.isClick) setPosition(initData.newPosition);
						emitChange();
					}, 0);
					stopDragging();
				}
			};
			const stopDragging = () => {
				window.removeEventListener("mousemove", onDragging);
				window.removeEventListener("touchmove", onDragging);
				window.removeEventListener("mouseup", onDragEnd);
				window.removeEventListener("touchend", onDragEnd);
				window.removeEventListener("contextmenu", onDragEnd);
			};
			(0, vue.onBeforeUnmount)(() => {
				isUnmounted = true;
				clearTimeout(dragEndTimer);
				stopDragging();
				if (initData.dragging) {
					initData.dragging = false;
					updateDragging(false);
				}
			});
			const setPosition = async (newPosition) => {
				if (newPosition === null || Number.isNaN(+newPosition)) return;
				newPosition = clamp(newPosition, 0, 100);
				let value;
				if (step.value === "mark") {
					if (markList.value.length === 0) value = newPosition <= 50 ? min.value : max.value;
					else value = markList.value.reduce((prev, curr) => {
						return Math.abs(curr.position - newPosition) < Math.abs(prev.position - newPosition) ? curr : prev;
					}).point;
				} else {
					const fullSteps = Math.floor((max.value - min.value) / step.value);
					const fullRangePercentage = fullSteps * step.value / (max.value - min.value) * 100;
					const threshold = fullRangePercentage + (100 - fullRangePercentage) / 2;
					if (newPosition < fullRangePercentage) {
						const valueBetween = fullRangePercentage / fullSteps;
						const steps = Math.round(newPosition / valueBetween);
						value = min.value + steps * step.value;
					} else if (newPosition < threshold) value = min.value + fullSteps * step.value;
					else value = max.value;
					value = Number.parseFloat(value.toFixed(precision.value));
				}
				if (value !== props.modelValue) emit(UPDATE_MODEL_EVENT, value);
				if (!initData.dragging && props.modelValue !== initData.oldValue) initData.oldValue = props.modelValue;
				await (0, vue.nextTick)();
				if (isUnmounted) return;
				initData.dragging && displayTooltip();
				tooltip.value.updatePopper();
			};
			(0, vue.watch)(() => initData.dragging, (val) => {
				updateDragging(val);
			});
			useEventListener(button, "touchstart", onButtonDown, { passive: false });
			return {
				disabled,
				button,
				tooltip,
				tooltipVisible,
				showTooltip,
				persistent,
				wrapperStyle,
				formatValue,
				handleMouseEnter,
				handleMouseLeave,
				onButtonDown,
				onKeyDown,
				setPosition
			};
		};
		var sliderButtonProps = buildProps({
			modelValue: {
				type: Number,
				default: 0
			},
			vertical: Boolean,
			tooltipClass: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: void 0
			},
			placement: {
				type: String,
				values: Ee,
				default: "top"
			}
		});
		var sliderButtonEmits = { [UPDATE_MODEL_EVENT]: (value) => isNumber(value) };
		var _hoisted_1$16 = ["tabindex"];
		var button_default = (0, vue.defineComponent)({
			name: "ElSliderButton",
			__name: "button",
			props: sliderButtonProps,
			emits: sliderButtonEmits,
			setup(__props, { expose: __expose, emit: __emit }) {
				const props = __props;
				const emit = __emit;
				const ns = useNamespace("slider");
				const initData = (0, vue.reactive)({
					hovering: false,
					dragging: false,
					isClick: false,
					startX: 0,
					currentX: 0,
					startY: 0,
					currentY: 0,
					startPosition: 0,
					newPosition: 0,
					oldValue: props.modelValue
				});
				const tooltipPersistent = (0, vue.computed)(() => !showTooltip.value ? false : persistent.value);
				const { disabled, button, tooltip, showTooltip, persistent, tooltipVisible, wrapperStyle, formatValue, handleMouseEnter, handleMouseLeave, onButtonDown, onKeyDown, setPosition } = useSliderButton(props, initData, emit);
				const { hovering, dragging } = (0, vue.toRefs)(initData);
				__expose({
					onButtonDown,
					onKeyDown,
					setPosition,
					hovering,
					dragging
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						ref_key: "button",
						ref: button,
						class: (0, vue.normalizeClass)([(0, vue.unref)(ns).e("button-wrapper"), {
							hover: (0, vue.unref)(hovering),
							dragging: (0, vue.unref)(dragging)
						}]),
						style: (0, vue.normalizeStyle)((0, vue.unref)(wrapperStyle)),
						tabindex: (0, vue.unref)(disabled) ? void 0 : 0,
						onMouseenter: _cache[0] || (_cache[0] = (...args) => (0, vue.unref)(handleMouseEnter) && (0, vue.unref)(handleMouseEnter)(...args)),
						onMouseleave: _cache[1] || (_cache[1] = (...args) => (0, vue.unref)(handleMouseLeave) && (0, vue.unref)(handleMouseLeave)(...args)),
						onMousedown: _cache[2] || (_cache[2] = (...args) => (0, vue.unref)(onButtonDown) && (0, vue.unref)(onButtonDown)(...args)),
						onFocus: _cache[3] || (_cache[3] = (...args) => (0, vue.unref)(handleMouseEnter) && (0, vue.unref)(handleMouseEnter)(...args)),
						onBlur: _cache[4] || (_cache[4] = (...args) => (0, vue.unref)(handleMouseLeave) && (0, vue.unref)(handleMouseLeave)(...args)),
						onKeydown: _cache[5] || (_cache[5] = (...args) => (0, vue.unref)(onKeyDown) && (0, vue.unref)(onKeyDown)(...args))
					}, [(0, vue.createVNode)((0, vue.unref)(ElTooltip), {
						ref_key: "tooltip",
						ref: tooltip,
						visible: (0, vue.unref)(tooltipVisible),
						placement: _ctx.placement,
						"fallback-placements": [
							"top",
							"bottom",
							"right",
							"left"
						],
						"stop-popper-mouse-event": false,
						"popper-class": _ctx.tooltipClass,
						disabled: !(0, vue.unref)(showTooltip),
						persistent: tooltipPersistent.value
					}, {
						content: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(formatValue)), 1)]),
						default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)([(0, vue.unref)(ns).e("button"), {
							hover: (0, vue.unref)(hovering),
							dragging: (0, vue.unref)(dragging)
						}]) }, null, 2)]),
						_: 1
					}, 8, [
						"visible",
						"placement",
						"popper-class",
						"disabled",
						"persistent"
					])], 46, _hoisted_1$16);
				};
			}
		});
		var sliderMarkerProps = buildProps({ mark: {
			type: definePropType([String, Object]),
			default: void 0
		} });
		var marker_default = (0, vue.defineComponent)({
			name: "ElSliderMarker",
			props: sliderMarkerProps,
			setup(props) {
				const ns = useNamespace("slider");
				const label = (0, vue.computed)(() => {
					return isString(props.mark) ? props.mark : props.mark.label;
				});
				const style = (0, vue.computed)(() => isString(props.mark) ? void 0 : props.mark.style);
				return () => (0, vue.h)("div", {
					class: ns.e("marks-text"),
					style: style.value
				}, label.value);
			}
		});
		var _hoisted_1$15 = [
			"id",
			"role",
			"aria-label",
			"aria-labelledby"
		];
		var _hoisted_2$13 = { key: 1 };
		var ElSlider = withInstall((0, vue.defineComponent)({
			name: "ElSlider",
			__name: "slider",
			props: sliderProps,
			emits: sliderEmits,
			setup(__props, { expose: __expose, emit: __emit }) {
				const props = __props;
				const emit = __emit;
				const ns = useNamespace("slider");
				const { t } = useLocale();
				const initData = (0, vue.reactive)({
					firstValue: 0,
					secondValue: 0,
					oldValue: 0,
					dragging: false,
					sliderSize: 1
				});
				const { elFormItem, slider, firstButton, secondButton, sliderDisabled, minValue, maxValue, runwayStyle, barStyle, resetSize, emitChange, onSliderWrapperPrevent, onSliderClick, onSliderDown, onSliderMarkerDown, setFirstValue, setSecondValue } = useSlide(props, initData, emit);
				const { stops, getStopStyle } = useStops(props, initData, minValue, maxValue);
				const { inputId, isLabeledByFormItem } = useFormItemInputId(props, { formItemContext: elFormItem });
				const sliderWrapperSize = useFormSize();
				const sliderInputSize = (0, vue.computed)(() => props.inputSize || sliderWrapperSize.value);
				const renderInput = (0, vue.computed)(() => {
					return props.showInput && !props.range && props.step !== "mark";
				});
				const groupLabel = (0, vue.computed)(() => {
					return props.ariaLabel || t("el.slider.defaultLabel", {
						min: props.min,
						max: props.max
					});
				});
				const firstButtonLabel = (0, vue.computed)(() => {
					if (props.range) return props.rangeStartLabel || t("el.slider.defaultRangeStartLabel");
					else return groupLabel.value;
				});
				const firstValueText = (0, vue.computed)(() => {
					return props.formatValueText ? props.formatValueText(firstValue.value) : `${firstValue.value}`;
				});
				const secondButtonLabel = (0, vue.computed)(() => {
					return props.rangeEndLabel || t("el.slider.defaultRangeEndLabel");
				});
				const secondValueText = (0, vue.computed)(() => {
					return props.formatValueText ? props.formatValueText(secondValue.value) : `${secondValue.value}`;
				});
				const sliderKls = (0, vue.computed)(() => [
					ns.b(),
					ns.m(sliderWrapperSize.value),
					ns.is("vertical", props.vertical),
					{ [ns.m("with-input")]: renderInput.value }
				]);
				const markList = useMarks(props);
				useWatch(props, initData, minValue, maxValue, emit, elFormItem);
				const sliderInputStep = (0, vue.computed)(() => {
					return isNumber(props.step) ? props.step : 1;
				});
				const precision = (0, vue.computed)(() => {
					const stepValue = isNumber(props.step) ? props.step : 1;
					const precisions = [
						props.min,
						props.max,
						stepValue
					].map((item) => {
						const decimal = `${item}`.split(".")[1];
						return decimal ? decimal.length : 0;
					});
					return Math.max.apply(null, precisions);
				});
				const { sliderWrapper } = useLifecycle(props, initData, resetSize);
				const { firstValue, secondValue, sliderSize } = (0, vue.toRefs)(initData);
				const updateDragging = (val) => {
					initData.dragging = val;
				};
				useEventListener(sliderWrapper, "touchstart", onSliderWrapperPrevent, { passive: false });
				useEventListener(sliderWrapper, "touchmove", onSliderWrapperPrevent, { passive: false });
				(0, vue.provide)(sliderContextKey, {
					...(0, vue.toRefs)(props),
					sliderSize,
					disabled: sliderDisabled,
					precision,
					markList,
					emitChange,
					resetSize,
					updateDragging
				});
				__expose({ onSliderClick });
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						id: _ctx.range ? (0, vue.unref)(inputId) : void 0,
						ref_key: "sliderWrapper",
						ref: sliderWrapper,
						class: (0, vue.normalizeClass)(sliderKls.value),
						role: _ctx.range ? "group" : void 0,
						"aria-label": _ctx.range && !(0, vue.unref)(isLabeledByFormItem) ? groupLabel.value : void 0,
						"aria-labelledby": _ctx.range && (0, vue.unref)(isLabeledByFormItem) ? (0, vue.unref)(elFormItem)?.labelId : void 0
					}, [(0, vue.createElementVNode)("div", {
						ref_key: "slider",
						ref: slider,
						class: (0, vue.normalizeClass)([
							(0, vue.unref)(ns).e("runway"),
							{ "show-input": renderInput.value },
							(0, vue.unref)(ns).is("disabled", (0, vue.unref)(sliderDisabled))
						]),
						style: (0, vue.normalizeStyle)((0, vue.unref)(runwayStyle)),
						onMousedown: _cache[0] || (_cache[0] = (...args) => (0, vue.unref)(onSliderDown) && (0, vue.unref)(onSliderDown)(...args)),
						onTouchstartPassive: _cache[1] || (_cache[1] = (...args) => (0, vue.unref)(onSliderDown) && (0, vue.unref)(onSliderDown)(...args))
					}, [
						(0, vue.createElementVNode)("div", {
							class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("bar")),
							style: (0, vue.normalizeStyle)((0, vue.unref)(barStyle))
						}, null, 6),
						(0, vue.createVNode)(button_default, {
							id: !_ctx.range ? (0, vue.unref)(inputId) : void 0,
							ref_key: "firstButton",
							ref: firstButton,
							"model-value": (0, vue.unref)(firstValue),
							vertical: _ctx.vertical,
							"tooltip-class": _ctx.tooltipClass,
							placement: _ctx.placement,
							role: "slider",
							"aria-label": _ctx.range || !(0, vue.unref)(isLabeledByFormItem) ? firstButtonLabel.value : void 0,
							"aria-labelledby": !_ctx.range && (0, vue.unref)(isLabeledByFormItem) ? (0, vue.unref)(elFormItem)?.labelId : void 0,
							"aria-valuemin": _ctx.min,
							"aria-valuemax": _ctx.range ? (0, vue.unref)(secondValue) : _ctx.max,
							"aria-valuenow": (0, vue.unref)(firstValue),
							"aria-valuetext": firstValueText.value,
							"aria-orientation": _ctx.vertical ? "vertical" : "horizontal",
							"aria-disabled": (0, vue.unref)(sliderDisabled),
							"onUpdate:modelValue": (0, vue.unref)(setFirstValue)
						}, null, 8, [
							"id",
							"model-value",
							"vertical",
							"tooltip-class",
							"placement",
							"aria-label",
							"aria-labelledby",
							"aria-valuemin",
							"aria-valuemax",
							"aria-valuenow",
							"aria-valuetext",
							"aria-orientation",
							"aria-disabled",
							"onUpdate:modelValue"
						]),
						_ctx.range ? ((0, vue.openBlock)(), (0, vue.createBlock)(button_default, {
							key: 0,
							ref_key: "secondButton",
							ref: secondButton,
							"model-value": (0, vue.unref)(secondValue),
							vertical: _ctx.vertical,
							"tooltip-class": _ctx.tooltipClass,
							placement: _ctx.placement,
							role: "slider",
							"aria-label": secondButtonLabel.value,
							"aria-valuemin": (0, vue.unref)(firstValue),
							"aria-valuemax": _ctx.max,
							"aria-valuenow": (0, vue.unref)(secondValue),
							"aria-valuetext": secondValueText.value,
							"aria-orientation": _ctx.vertical ? "vertical" : "horizontal",
							"aria-disabled": (0, vue.unref)(sliderDisabled),
							"onUpdate:modelValue": (0, vue.unref)(setSecondValue)
						}, null, 8, [
							"model-value",
							"vertical",
							"tooltip-class",
							"placement",
							"aria-label",
							"aria-valuemin",
							"aria-valuemax",
							"aria-valuenow",
							"aria-valuetext",
							"aria-orientation",
							"aria-disabled",
							"onUpdate:modelValue"
						])) : (0, vue.createCommentVNode)("v-if", true),
						_ctx.showStops ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_2$13, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(stops), (item, key) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key,
								class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("stop")),
								style: (0, vue.normalizeStyle)((0, vue.unref)(getStopStyle)(item))
							}, null, 6);
						}), 128))])) : (0, vue.createCommentVNode)("v-if", true),
						(0, vue.unref)(markList).length > 0 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 2 }, [(0, vue.createElementVNode)("div", null, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(markList), (item, key) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key,
								style: (0, vue.normalizeStyle)((0, vue.unref)(getStopStyle)(item.position)),
								class: (0, vue.normalizeClass)([(0, vue.unref)(ns).e("stop"), (0, vue.unref)(ns).e("marks-stop")])
							}, null, 6);
						}), 128))]), (0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("marks")) }, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(markList), (item, key) => {
							return (0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(marker_default), {
								key,
								mark: item.mark,
								style: (0, vue.normalizeStyle)((0, vue.unref)(getStopStyle)(item.position)),
								onMousedown: (0, vue.withModifiers)(($event) => (0, vue.unref)(onSliderMarkerDown)(item.position), ["stop"])
							}, null, 8, [
								"mark",
								"style",
								"onMousedown"
							]);
						}), 128))], 2)], 64)) : (0, vue.createCommentVNode)("v-if", true)
					], 38), renderInput.value ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElInputNumber), {
						key: 0,
						ref: "input",
						"model-value": (0, vue.unref)(firstValue),
						class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("input")),
						step: sliderInputStep.value,
						disabled: (0, vue.unref)(sliderDisabled),
						controls: _ctx.showInputControls,
						min: _ctx.min,
						max: _ctx.max,
						precision: precision.value,
						size: sliderInputSize.value,
						"onUpdate:modelValue": (0, vue.unref)(setFirstValue),
						onChange: (0, vue.unref)(emitChange)
					}, null, 8, [
						"model-value",
						"class",
						"step",
						"disabled",
						"controls",
						"min",
						"max",
						"precision",
						"size",
						"onUpdate:modelValue",
						"onChange"
					])) : (0, vue.createCommentVNode)("v-if", true)], 10, _hoisted_1$15);
				};
			}
		}));
		var isValidComponentSize = (val) => ["", ...componentSizes].includes(val);
		var switchProps = buildProps({
			modelValue: {
				type: [
					Boolean,
					String,
					Number
				],
				default: false
			},
			disabled: {
				type: Boolean,
				default: void 0
			},
			loading: Boolean,
			size: {
				type: String,
				validator: isValidComponentSize
			},
			width: {
				type: [String, Number],
				default: ""
			},
			inlinePrompt: Boolean,
			inactiveActionIcon: { type: iconPropType },
			activeActionIcon: { type: iconPropType },
			activeIcon: { type: iconPropType },
			inactiveIcon: { type: iconPropType },
			activeText: {
				type: String,
				default: ""
			},
			inactiveText: {
				type: String,
				default: ""
			},
			activeValue: {
				type: [
					Boolean,
					String,
					Number
				],
				default: true
			},
			inactiveValue: {
				type: [
					Boolean,
					String,
					Number
				],
				default: false
			},
			name: {
				type: String,
				default: ""
			},
			validateEvent: {
				type: Boolean,
				default: true
			},
			beforeChange: { type: definePropType(Function) },
			id: String,
			tabindex: { type: [String, Number] },
			...useAriaProps(["ariaLabel"])
		});
		var switchEmits = {
			[UPDATE_MODEL_EVENT]: (val) => isBoolean(val) || isString(val) || isNumber(val),
			[CHANGE_EVENT]: (val) => isBoolean(val) || isString(val) || isNumber(val),
			[INPUT_EVENT]: (val) => isBoolean(val) || isString(val) || isNumber(val)
		};
		var _hoisted_1$14 = [
			"id",
			"aria-checked",
			"aria-disabled",
			"aria-label",
			"name",
			"true-value",
			"false-value",
			"disabled",
			"tabindex"
		];
		var _hoisted_2$12 = ["aria-hidden"];
		var _hoisted_3$9 = { key: 1 };
		var _hoisted_4$8 = { key: 1 };
		var _hoisted_5$7 = ["aria-hidden"];
		var COMPONENT_NAME = "ElSwitch";
		var ElSwitch = withInstall((0, vue.defineComponent)({
			name: COMPONENT_NAME,
			__name: "switch",
			props: switchProps,
			emits: switchEmits,
			setup(__props, { expose: __expose, emit: __emit }) {
				const props = __props;
				const emit = __emit;
				const { formItem } = useFormItem();
				const switchSize = useFormSize();
				const ns = useNamespace("switch");
				const { inputId } = useFormItemInputId(props, { formItemContext: formItem });
				const switchDisabled = useFormDisabled((0, vue.computed)(() => {
					if (props.loading) return true;
				}));
				const isControlled = (0, vue.ref)(props.modelValue !== false);
				const input = (0, vue.shallowRef)();
				const switchKls = (0, vue.computed)(() => [
					ns.b(),
					ns.m(switchSize.value),
					ns.is("disabled", switchDisabled.value),
					ns.is("checked", checked.value)
				]);
				const labelLeftKls = (0, vue.computed)(() => [
					ns.e("label"),
					ns.em("label", "left"),
					ns.is("active", !checked.value)
				]);
				const labelRightKls = (0, vue.computed)(() => [
					ns.e("label"),
					ns.em("label", "right"),
					ns.is("active", checked.value)
				]);
				const coreStyle = (0, vue.computed)(() => ({ width: addUnit(props.width) }));
				(0, vue.watch)(() => props.modelValue, () => {
					isControlled.value = true;
				});
				const actualValue = (0, vue.computed)(() => {
					return isControlled.value ? props.modelValue : false;
				});
				const checked = (0, vue.computed)(() => actualValue.value === props.activeValue);
				if (![props.activeValue, props.inactiveValue].includes(actualValue.value)) {
					debugWarn(COMPONENT_NAME, "model-value must be active-value or inactive-value");
					emit(UPDATE_MODEL_EVENT, props.inactiveValue);
					emit(CHANGE_EVENT, props.inactiveValue);
					emit(INPUT_EVENT, props.inactiveValue);
				}
				(0, vue.watch)(checked, (val) => {
					input.value.checked = val;
					if (props.validateEvent) formItem?.validate?.("change").catch(NOOP);
				});
				const handleChange = () => {
					const val = checked.value ? props.inactiveValue : props.activeValue;
					emit(UPDATE_MODEL_EVENT, val);
					emit(CHANGE_EVENT, val);
					emit(INPUT_EVENT, val);
					(0, vue.nextTick)(() => {
						input.value.checked = checked.value;
					});
				};
				const switchValue = () => {
					if (switchDisabled.value) return;
					const { beforeChange } = props;
					if (!beforeChange) {
						handleChange();
						return;
					}
					const shouldChange = beforeChange();
					if (![isPromise(shouldChange), isBoolean(shouldChange)].includes(true)) throwError(COMPONENT_NAME, "beforeChange must return type `Promise<boolean>` or `boolean`");
					if (isPromise(shouldChange)) shouldChange.then((result) => {
						if (result) handleChange();
					}).catch((e) => {
						debugWarn(COMPONENT_NAME, `some error occurred: ${e}`);
					});
					else if (shouldChange) handleChange();
				};
				const focus = () => {
					input.value?.focus?.();
				};
				(0, vue.onMounted)(() => {
					input.value.checked = checked.value;
				});
				__expose({
					focus,
					checked
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						class: (0, vue.normalizeClass)(switchKls.value),
						onClick: (0, vue.withModifiers)(switchValue, ["prevent"])
					}, [
						(0, vue.createElementVNode)("input", {
							id: (0, vue.unref)(inputId),
							ref_key: "input",
							ref: input,
							class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("input")),
							type: "checkbox",
							role: "switch",
							"aria-checked": checked.value,
							"aria-disabled": (0, vue.unref)(switchDisabled),
							"aria-label": __props.ariaLabel,
							name: __props.name,
							"true-value": __props.activeValue,
							"false-value": __props.inactiveValue,
							disabled: (0, vue.unref)(switchDisabled),
							tabindex: __props.tabindex,
							onChange: handleChange,
							onKeydown: (0, vue.withKeys)(switchValue, ["enter"])
						}, null, 42, _hoisted_1$14),
						!__props.inlinePrompt && (__props.inactiveIcon || __props.inactiveText || _ctx.$slots.inactive) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 0,
							class: (0, vue.normalizeClass)(labelLeftKls.value)
						}, [(0, vue.renderSlot)(_ctx.$slots, "inactive", {}, () => [__props.inactiveIcon ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), { key: 0 }, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.inactiveIcon)))]),
							_: 1
						})) : (0, vue.createCommentVNode)("v-if", true), !__props.inactiveIcon && __props.inactiveText ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 1,
							"aria-hidden": checked.value
						}, (0, vue.toDisplayString)(__props.inactiveText), 9, _hoisted_2$12)) : (0, vue.createCommentVNode)("v-if", true)])], 2)) : (0, vue.createCommentVNode)("v-if", true),
						(0, vue.createElementVNode)("span", {
							class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("core")),
							style: (0, vue.normalizeStyle)(coreStyle.value)
						}, [__props.inlinePrompt ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 0,
							class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("inner"))
						}, [!checked.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 0,
							class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("inner-wrapper"))
						}, [(0, vue.renderSlot)(_ctx.$slots, "inactive", {}, () => [__props.inactiveIcon ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), { key: 0 }, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.inactiveIcon)))]),
							_: 1
						})) : (0, vue.createCommentVNode)("v-if", true), !__props.inactiveIcon && __props.inactiveText ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_3$9, (0, vue.toDisplayString)(__props.inactiveText), 1)) : (0, vue.createCommentVNode)("v-if", true)])], 2)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 1,
							class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("inner-wrapper"))
						}, [(0, vue.renderSlot)(_ctx.$slots, "active", {}, () => [__props.activeIcon ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), { key: 0 }, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.activeIcon)))]),
							_: 1
						})) : (0, vue.createCommentVNode)("v-if", true), !__props.activeIcon && __props.activeText ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_4$8, (0, vue.toDisplayString)(__props.activeText), 1)) : (0, vue.createCommentVNode)("v-if", true)])], 2))], 2)) : (0, vue.createCommentVNode)("v-if", true), (0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("action")) }, [__props.loading ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), {
							key: 0,
							class: (0, vue.normalizeClass)((0, vue.unref)(ns).is("loading"))
						}, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(loading_default))]),
							_: 1
						}, 8, ["class"])) : checked.value ? (0, vue.renderSlot)(_ctx.$slots, "active-action", { key: 1 }, () => [__props.activeActionIcon ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), { key: 0 }, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.activeActionIcon)))]),
							_: 1
						})) : (0, vue.createCommentVNode)("v-if", true)]) : !checked.value ? (0, vue.renderSlot)(_ctx.$slots, "inactive-action", { key: 2 }, () => [__props.inactiveActionIcon ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), { key: 0 }, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.inactiveActionIcon)))]),
							_: 1
						})) : (0, vue.createCommentVNode)("v-if", true)]) : (0, vue.createCommentVNode)("v-if", true)], 2)], 6),
						!__props.inlinePrompt && (__props.activeIcon || __props.activeText || _ctx.$slots.active) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 1,
							class: (0, vue.normalizeClass)(labelRightKls.value)
						}, [(0, vue.renderSlot)(_ctx.$slots, "active", {}, () => [__props.activeIcon ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), { key: 0 }, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(__props.activeIcon)))]),
							_: 1
						})) : (0, vue.createCommentVNode)("v-if", true), !__props.activeIcon && __props.activeText ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 1,
							"aria-hidden": !checked.value
						}, (0, vue.toDisplayString)(__props.activeText), 9, _hoisted_5$7)) : (0, vue.createCommentVNode)("v-if", true)])], 2)) : (0, vue.createCommentVNode)("v-if", true)
					], 2);
				};
			}
		}));
		var defaultProps = {
			label: "label",
			value: "value",
			disabled: "disabled"
		};
		var segmentedProps = buildProps({
			direction: {
				type: definePropType(String),
				default: "horizontal"
			},
			options: {
				type: definePropType(Array),
				default: () => []
			},
			modelValue: {
				type: [
					String,
					Number,
					Boolean
				],
				default: void 0
			},
			props: {
				type: definePropType(Object),
				default: () => defaultProps
			},
			block: Boolean,
			size: useSizeProp,
			disabled: {
				type: Boolean,
				default: void 0
			},
			validateEvent: {
				type: Boolean,
				default: true
			},
			id: String,
			name: String,
			...useAriaProps(["ariaLabel"])
		});
		var segmentedEmits = {
			[UPDATE_MODEL_EVENT]: (val) => isString(val) || isNumber(val) || isBoolean(val),
			[CHANGE_EVENT]: (val) => isString(val) || isNumber(val) || isBoolean(val)
		};
		var _hoisted_1$13 = [
			"id",
			"aria-label",
			"aria-labelledby"
		];
		var _hoisted_2$11 = [
			"name",
			"disabled",
			"checked",
			"onChange"
		];
		var ElSegmented = withInstall((0, vue.defineComponent)({
			name: "ElSegmented",
			__name: "segmented",
			props: segmentedProps,
			emits: segmentedEmits,
			setup(__props, { emit: __emit }) {
				const props = __props;
				const emit = __emit;
				const ns = useNamespace("segmented");
				const segmentedId = useId();
				const segmentedSize = useFormSize();
				const _disabled = useFormDisabled();
				const { formItem } = useFormItem();
				const { inputId, isLabeledByFormItem } = useFormItemInputId(props, { formItemContext: formItem });
				const segmentedRef = (0, vue.ref)(null);
				const activeElement = useActiveElement();
				const state = (0, vue.reactive)({
					isInit: false,
					width: 0,
					height: 0,
					translateX: 0,
					translateY: 0,
					focusVisible: false
				});
				const handleChange = (evt, item) => {
					const value = getValue(item);
					emit(UPDATE_MODEL_EVENT, value);
					emit(CHANGE_EVENT, value);
					evt.target.checked = value === props.modelValue;
				};
				const aliasProps = (0, vue.computed)(() => ({
					...defaultProps,
					...props.props
				}));
				const getValue = (item) => {
					return isObject$2(item) ? item[aliasProps.value.value] : item;
				};
				const getLabel = (item) => {
					return isObject$2(item) ? item[aliasProps.value.label] : item;
				};
				const getDisabled = (item) => {
					return !!(_disabled.value || (isObject$2(item) ? item[aliasProps.value.disabled] : false));
				};
				const getSelected = (item) => {
					return props.modelValue === getValue(item);
				};
				const getOption = (value) => {
					return props.options.find((item) => getValue(item) === value);
				};
				const getItemCls = (item) => {
					return [
						ns.e("item"),
						ns.is("selected", getSelected(item)),
						ns.is("disabled", getDisabled(item))
					];
				};
				const updateSelect = () => {
					if (!segmentedRef.value) return;
					const selectedItem = segmentedRef.value.querySelector(".is-selected");
					const selectedItemInput = segmentedRef.value.querySelector(".is-selected input");
					if (!selectedItem || !selectedItemInput) {
						state.width = 0;
						state.height = 0;
						state.translateX = 0;
						state.translateY = 0;
						state.focusVisible = false;
						return;
					}
					state.isInit = true;
					if (props.direction === "vertical") {
						state.height = selectedItem.offsetHeight;
						state.translateY = selectedItem.offsetTop;
					} else {
						state.width = selectedItem.offsetWidth;
						state.translateX = selectedItem.offsetLeft;
					}
					try {
						state.focusVisible = selectedItemInput.matches(":focus-visible");
					} catch {}
				};
				const segmentedCls = (0, vue.computed)(() => [
					ns.b(),
					ns.m(segmentedSize.value),
					ns.is("block", props.block)
				]);
				const selectedStyle = (0, vue.computed)(() => ({
					width: props.direction === "vertical" ? "100%" : `${state.width}px`,
					height: props.direction === "vertical" ? `${state.height}px` : "100%",
					transform: props.direction === "vertical" ? `translateY(${state.translateY}px)` : `translateX(${state.translateX}px)`,
					display: state.isInit ? "block" : "none"
				}));
				const selectedCls = (0, vue.computed)(() => [
					ns.e("item-selected"),
					ns.is("disabled", getDisabled(getOption(props.modelValue))),
					ns.is("focus-visible", state.focusVisible)
				]);
				const name = (0, vue.computed)(() => {
					return props.name || segmentedId.value;
				});
				useResizeObserver(segmentedRef, updateSelect);
				(0, vue.watch)(activeElement, updateSelect);
				(0, vue.watch)(() => props.options, updateSelect, {
					deep: true,
					flush: "post"
				});
				(0, vue.watch)(() => props.modelValue, () => {
					updateSelect();
					if (props.validateEvent) formItem?.validate?.("change").catch(NOOP);
				}, { flush: "post" });
				return (_ctx, _cache) => {
					return __props.options.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 0,
						id: (0, vue.unref)(inputId),
						ref_key: "segmentedRef",
						ref: segmentedRef,
						class: (0, vue.normalizeClass)(segmentedCls.value),
						role: "radiogroup",
						"aria-label": !(0, vue.unref)(isLabeledByFormItem) ? __props.ariaLabel || "segmented" : void 0,
						"aria-labelledby": (0, vue.unref)(isLabeledByFormItem) ? (0, vue.unref)(formItem).labelId : void 0
					}, [(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)([(0, vue.unref)(ns).e("group"), (0, vue.unref)(ns).m(__props.direction)]) }, [(0, vue.createElementVNode)("div", {
						style: (0, vue.normalizeStyle)(selectedStyle.value),
						class: (0, vue.normalizeClass)(selectedCls.value)
					}, null, 6), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.options, (item, index) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
							key: index,
							class: (0, vue.normalizeClass)(getItemCls(item))
						}, [(0, vue.createElementVNode)("input", {
							class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("item-input")),
							type: "radio",
							name: name.value,
							disabled: getDisabled(item),
							checked: getSelected(item),
							onChange: ($event) => handleChange($event, item)
						}, null, 42, _hoisted_2$11), (0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("item-label")) }, [(0, vue.renderSlot)(_ctx.$slots, "default", { item }, () => [(0, vue.createTextVNode)((0, vue.toDisplayString)(getLabel(item)), 1)])], 2)], 2);
					}), 128))], 2)], 10, _hoisted_1$13)) : (0, vue.createCommentVNode)("v-if", true);
				};
			}
		}));
		var messageTypes = [
			"primary",
			"success",
			"info",
			"warning",
			"error"
		];
		var messagePlacement = [
			"top",
			"top-left",
			"top-right",
			"bottom",
			"bottom-left",
			"bottom-right"
		];
		var messageDefaults = mutable({
			customClass: "",
			dangerouslyUseHTMLString: false,
			duration: 3e3,
			icon: void 0,
			id: "",
			message: "",
			onClose: void 0,
			showClose: false,
			type: "info",
			plain: false,
			offset: 16,
			placement: void 0,
			zIndex: 0,
			grouping: false,
			repeatNum: 1,
			appendTo: isClient ? document.body : void 0
		});
		var messageProps = buildProps({
			customClass: {
				type: definePropType([
					String,
					Array,
					Object,
					Boolean
				]),
				default: messageDefaults.customClass
			},
			dangerouslyUseHTMLString: {
				type: Boolean,
				default: messageDefaults.dangerouslyUseHTMLString
			},
			duration: {
				type: Number,
				default: messageDefaults.duration
			},
			icon: {
				type: iconPropType,
				default: messageDefaults.icon
			},
			id: {
				type: String,
				default: messageDefaults.id
			},
			message: {
				type: definePropType([
					String,
					Object,
					Function
				]),
				default: messageDefaults.message
			},
			onClose: {
				type: definePropType(Function),
				default: messageDefaults.onClose
			},
			showClose: {
				type: Boolean,
				default: messageDefaults.showClose
			},
			type: {
				type: String,
				values: messageTypes,
				default: messageDefaults.type
			},
			plain: {
				type: Boolean,
				default: messageDefaults.plain
			},
			offset: {
				type: Number,
				default: messageDefaults.offset
			},
			placement: {
				type: String,
				values: messagePlacement,
				default: messageDefaults.placement
			},
			zIndex: {
				type: Number,
				default: messageDefaults.zIndex
			},
			grouping: {
				type: Boolean,
				default: messageDefaults.grouping
			},
			repeatNum: {
				type: Number,
				default: messageDefaults.repeatNum
			}
		});
		var messageEmits = { destroy: () => true };
		var placementInstances = (0, vue.shallowReactive)({});
		var getOrCreatePlacementInstances = (placement) => {
			if (!placementInstances[placement]) placementInstances[placement] = (0, vue.shallowReactive)([]);
			return placementInstances[placement];
		};
		var getInstance = (id, placement) => {
			const instances = placementInstances[placement] || [];
			const idx = instances.findIndex((instance) => instance.id === id);
			const current = instances[idx];
			let prev;
			if (idx > 0) prev = instances[idx - 1];
			return {
				current,
				prev
			};
		};
		var getLastOffset = (id, placement) => {
			const { prev } = getInstance(id, placement);
			if (!prev) return 0;
			return prev.vm.exposed.bottom.value;
		};
		var getOffsetOrSpace = (id, offset, placement) => {
			return (placementInstances[placement] || []).findIndex((instance) => instance.id === id) > 0 ? 16 : offset;
		};
		var _hoisted_1$12 = ["id"];
		var _hoisted_2$10 = ["innerHTML"];
		var message_default = (0, vue.defineComponent)({
			name: "ElMessage",
			__name: "message",
			props: messageProps,
			emits: messageEmits,
			setup(__props, { expose: __expose, emit: __emit }) {
				const { Close } = TypeComponents;
				const props = __props;
				const emit = __emit;
				const isStartTransition = (0, vue.ref)(false);
				const { ns, zIndex } = useGlobalComponentSettings("message");
				const { currentZIndex, nextZIndex } = zIndex;
				const messageRef = (0, vue.ref)();
				const visible = (0, vue.ref)(false);
				const height = (0, vue.ref)(0);
				let stopTimer = void 0;
				const badgeType = (0, vue.computed)(() => props.type ? props.type === "error" ? "danger" : props.type : "info");
				const typeClass = (0, vue.computed)(() => {
					const type = props.type;
					return { [ns.bm("icon", type)]: type && TypeComponentsMap[type] };
				});
				const iconComponent = (0, vue.computed)(() => props.icon || TypeComponentsMap[props.type] || "");
				const placement = (0, vue.computed)(() => props.placement || "top");
				const lastOffset = (0, vue.computed)(() => getLastOffset(props.id, placement.value));
				const offset = (0, vue.computed)(() => {
					return Math.max(getOffsetOrSpace(props.id, props.offset, placement.value) + lastOffset.value, props.offset);
				});
				const bottom = (0, vue.computed)(() => height.value + offset.value);
				const horizontalClass = (0, vue.computed)(() => {
					if (placement.value.includes("left")) return ns.is("left");
					if (placement.value.includes("right")) return ns.is("right");
					return ns.is("center");
				});
				const verticalProperty = (0, vue.computed)(() => placement.value.startsWith("top") ? "top" : "bottom");
				const customStyle = (0, vue.computed)(() => ({
					[verticalProperty.value]: `${offset.value}px`,
					zIndex: currentZIndex.value
				}));
				function startTimer() {
					if (props.duration === 0) return;
					({stop: stopTimer} = useTimeoutFn(() => {
						close();
					}, props.duration));
				}
				function clearTimer() {
					stopTimer?.();
				}
				function close() {
					visible.value = false;
					(0, vue.nextTick)(() => {
						if (!isStartTransition.value) {
							props.onClose?.();
							emit("destroy");
						}
					});
				}
				function keydown(event) {
					if (getEventCode(event) === EVENT_CODE.esc) close();
				}
				(0, vue.onMounted)(() => {
					startTimer();
					nextZIndex();
					visible.value = true;
				});
				(0, vue.watch)(() => props.repeatNum, () => {
					clearTimer();
					startTimer();
				});
				useEventListener(document, "keydown", keydown);
				useResizeObserver(messageRef, () => {
					height.value = messageRef.value.getBoundingClientRect().height;
				});
				__expose({
					visible,
					bottom,
					close
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createBlock)(vue.Transition, {
						name: (0, vue.unref)(ns).b("fade"),
						onBeforeEnter: _cache[0] || (_cache[0] = ($event) => isStartTransition.value = true),
						onBeforeLeave: __props.onClose,
						onAfterLeave: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("destroy")),
						persisted: ""
					}, {
						default: (0, vue.withCtx)(() => [(0, vue.withDirectives)((0, vue.createElementVNode)("div", {
							id: __props.id,
							ref_key: "messageRef",
							ref: messageRef,
							class: (0, vue.normalizeClass)([
								(0, vue.unref)(ns).b(),
								{ [(0, vue.unref)(ns).m(__props.type)]: __props.type },
								(0, vue.unref)(ns).is("closable", __props.showClose),
								(0, vue.unref)(ns).is("plain", __props.plain),
								(0, vue.unref)(ns).is("bottom", verticalProperty.value === "bottom"),
								horizontalClass.value,
								__props.customClass
							]),
							style: (0, vue.normalizeStyle)(customStyle.value),
							role: "alert",
							onMouseenter: clearTimer,
							onMouseleave: startTimer
						}, [
							__props.repeatNum > 1 ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElBadge), {
								key: 0,
								value: __props.repeatNum,
								type: badgeType.value,
								class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("badge"))
							}, null, 8, [
								"value",
								"type",
								"class"
							])) : (0, vue.createCommentVNode)("v-if", true),
							iconComponent.value ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), {
								key: 1,
								class: (0, vue.normalizeClass)([(0, vue.unref)(ns).e("icon"), typeClass.value])
							}, {
								default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(iconComponent.value)))]),
								_: 1
							}, 8, ["class"])) : (0, vue.createCommentVNode)("v-if", true),
							!__props.dangerouslyUseHTMLString || _ctx.$slots.default ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", {
								key: 2,
								class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("content"))
							}, [(0, vue.renderSlot)(_ctx.$slots, "default", {}, () => [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.message), 1)])], 2)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 3 }, [(0, vue.createCommentVNode)(" Caution here, message could've been compromised, never use user's input as message "), (0, vue.createElementVNode)("p", {
								class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("content")),
								innerHTML: __props.message
							}, null, 10, _hoisted_2$10)], 2112)),
							__props.showClose ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElIcon), {
								key: 4,
								class: (0, vue.normalizeClass)((0, vue.unref)(ns).e("closeBtn")),
								onClick: (0, vue.withModifiers)(close, ["stop"])
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(Close))]),
								_: 1
							}, 8, ["class"])) : (0, vue.createCommentVNode)("v-if", true)
						], 46, _hoisted_1$12), [[vue.vShow, visible.value]])]),
						_: 3
					}, 8, ["name", "onBeforeLeave"]);
				};
			}
		});
		var seed = 1;
		var normalizeAppendTo = (normalized) => {
			if (!normalized.appendTo) normalized.appendTo = document.body;
			else if (isString(normalized.appendTo)) {
				let appendTo = document.querySelector(normalized.appendTo);
				if (!isElement$1(appendTo)) {
					debugWarn("ElMessage", "the appendTo option is not an HTMLElement. Falling back to document.body.");
					appendTo = document.body;
				}
				normalized.appendTo = appendTo;
			}
		};
		var normalizePlacement = (normalized) => {
			if (!normalized.placement && isString(messageConfig.placement) && messageConfig.placement) normalized.placement = messageConfig.placement;
			if (!normalized.placement) normalized.placement = "top";
			if (!messagePlacement.includes(normalized.placement)) {
				debugWarn("ElMessage", `Invalid placement: ${normalized.placement}. Falling back to 'top'.`);
				normalized.placement = "top";
			}
		};
		var normalizeOptions = (params) => {
			const options = !params || isString(params) || (0, vue.isVNode)(params) || isFunction$1(params) ? { message: params } : params;
			const normalized = {
				...messageDefaults,
				...options
			};
			normalizeAppendTo(normalized);
			normalizePlacement(normalized);
			if (isBoolean(messageConfig.grouping) && !normalized.grouping) normalized.grouping = messageConfig.grouping;
			if (isNumber(messageConfig.duration) && normalized.duration === 3e3) normalized.duration = messageConfig.duration;
			if (isNumber(messageConfig.offset) && normalized.offset === 16) normalized.offset = messageConfig.offset;
			if (isBoolean(messageConfig.showClose) && !normalized.showClose) normalized.showClose = messageConfig.showClose;
			if (isBoolean(messageConfig.plain) && !normalized.plain) normalized.plain = messageConfig.plain;
			return normalized;
		};
		var closeMessage = (instance) => {
			const instances = placementInstances[instance.props.placement || "top"];
			const idx = instances.indexOf(instance);
			if (idx === -1) return;
			instances.splice(idx, 1);
			const { handler } = instance;
			handler.close();
		};
		var createMessage = ({ appendTo, ...options }, context) => {
			const id = `message_${seed++}`;
			const userOnClose = options.onClose;
			const container = document.createElement("div");
			const props = {
				...options,
				id,
				onClose: () => {
					userOnClose?.();
					closeMessage(instance);
				},
				onDestroy: () => {
					(0, vue.render)(null, container);
				}
			};
			const vnode = (0, vue.createVNode)(message_default, props, isFunction$1(props.message) || (0, vue.isVNode)(props.message) ? { default: isFunction$1(props.message) ? props.message : () => props.message } : null);
			vnode.appContext = context || message._context;
			(0, vue.render)(vnode, container);
			appendTo.appendChild(container.firstElementChild);
			const vm = vnode.component;
			const instance = {
				id,
				vnode,
				vm,
				handler: { close: () => {
					vm.exposed.close();
				} },
				props: vnode.component.props
			};
			return instance;
		};
		var message = (options = {}, context) => {
			if (!isClient) return { close: () => void 0 };
			const normalized = normalizeOptions(options);
			const instances = getOrCreatePlacementInstances(normalized.placement || "top");
			if (normalized.grouping && instances.length) {
				const instance = instances.find(({ vnode: vm }) => vm.props?.message === normalized.message);
				if (instance) {
					instance.props.repeatNum += 1;
					instance.props.type = normalized.type;
					return instance.handler;
				}
			}
			if (isNumber(messageConfig.max) && instances.length >= messageConfig.max) return { close: () => void 0 };
			const instance = createMessage(normalized, context);
			instances.push(instance);
			return instance.handler;
		};
		messageTypes.forEach((type) => {
			message[type] = (options = {}, appContext) => {
				return message({
					...normalizeOptions(options),
					type
				}, appContext);
			};
		});
		function closeAll(type) {
			for (const placement in placementInstances) if (hasOwn(placementInstances, placement)) {
				const instances = [...placementInstances[placement]];
				for (const instance of instances) if (!type || type === instance.props.type) instance.handler.close();
			}
		}
		function closeAllByPlacement(placement) {
			if (!placementInstances[placement]) return;
			[...placementInstances[placement]].forEach((instance) => instance.handler.close());
		}
		message.closeAll = closeAll;
		message.closeAllByPlacement = closeAllByPlacement;
		message._context = null;
		var ElMessage = withInstallFunction(message, "$message");
		var _hoisted_1$11 = { class: "blth-header__title-group" };
		var PanelHeader_default = _plugin_vue_export_helper_default$1((0, vue.defineComponent)({
			__name: "PanelHeader",
			setup(__props) {
				const uiStore = useUIStore();
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, [(0, vue.createVNode)((0, vue.unref)(ElButton), {
						text: "",
						circle: "",
						size: "small",
						class: "blth-header__toggle",
						title: (0, vue.unref)(uiStore).uiConfig.isCollapse ? "展开菜单" : "折叠菜单",
						onClick: (0, vue.unref)(uiStore).changeCollapse
					}, {
						default: (0, vue.withCtx)(() => [(0, vue.createVNode)(UiIcon_default, {
							name: (0, vue.unref)(uiStore).uiConfig.isCollapse ? "expand" : "fold",
							size: 17
						}, null, 8, ["name"])]),
						_: 1
					}, 8, ["title", "onClick"]), (0, vue.createElementVNode)("div", _hoisted_1$11, [_cache[0] || (_cache[0] = (0, vue.createElementVNode)("strong", { class: "blth-header__title" }, "控制面板", -1)), (0, vue.createVNode)((0, vue.unref)(ElTag), {
						size: "small",
						effect: "plain"
					}, {
						default: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(uiStore).activeMenuName), 1)]),
						_: 1
					})])], 64);
				};
			}
		}), [["__scopeId", "data-v-734b40c2"]]);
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
		var _hoisted_1$10 = ["title"];
		var _hoisted_2$9 = { class: "blth-help-body" };
		var UiInfoButton_default = _plugin_vue_export_helper_default$1((0, vue.defineComponent)({
			__name: "UiInfoButton",
			props: { item: {} },
			setup(__props) {
				const visible = (0, vue.ref)(false);
				const RenderMessage = (0, vue.defineComponent)({
					props: { message: {
						type: [
							String,
							Object,
							Function
						],
						required: true
					} },
					setup(props) {
						return () => typeof props.message === "function" ? props.message() : props.message;
					}
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "blth-info-btn",
						title: __props.item.title,
						"aria-label": "查看说明",
						onClick: _cache[0] || (_cache[0] = ($event) => visible.value = true)
					}, [(0, vue.createVNode)(UiIcon_default, {
						name: "info",
						size: 15
					})], 8, _hoisted_1$10), (0, vue.createVNode)((0, vue.unref)(ElDialog), {
						modelValue: visible.value,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => visible.value = $event),
						title: __props.item.title,
						width: "460px",
						"lock-scroll": false,
						"append-to-body": "",
						class: "blth-dialog"
					}, {
						footer: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(ElButton), {
							type: "primary",
							size: "small",
							onClick: _cache[1] || (_cache[1] = ($event) => visible.value = false)
						}, {
							default: (0, vue.withCtx)(() => [..._cache[3] || (_cache[3] = [(0, vue.createTextVNode)("知道了", -1)])]),
							_: 1
						})]),
						default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", _hoisted_2$9, [(0, vue.createVNode)((0, vue.unref)(RenderMessage), { message: __props.item.message }, null, 8, ["message"])])]),
						_: 1
					}, 8, ["modelValue", "title"])], 64);
				};
			}
		}), [["__scopeId", "data-v-98e6fb89"]]);
		var _hoisted_1$9 = ["title"];
		var UiTaskStatus_default = _plugin_vue_export_helper_default$1((0, vue.defineComponent)({
			__name: "UiTaskStatus",
			props: { status: {} },
			emits: ["click"],
			setup(__props, { emit: __emit }) {
				const props = __props;
				const emit = __emit;
				const throttleClick = lodashShim.throttle(() => emit("click"), 1e3);
				const isHovered = (0, vue.ref)(false);
				const isRunning = (0, vue.computed)(() => props.status === "running");
				const isDone = (0, vue.computed)(() => props.status === "done");
				const isError = (0, vue.computed)(() => props.status === "error");
				(0, vue.watch)(() => props.status, () => {
					isHovered.value = false;
				});
				return (_ctx, _cache) => {
					return (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						class: (0, vue.normalizeClass)(["blth-status", {
							"blth-status--running": isRunning.value,
							"blth-status--done": isDone.value,
							"blth-status--error": isError.value,
							"blth-status--hover": isDone.value && isHovered.value
						}]),
						title: isDone.value ? "已完成（点击重新执行）" : isRunning.value ? "运行中" : isError.value ? "执行出错" : "",
						onMouseenter: _cache[0] || (_cache[0] = ($event) => isDone.value && (isHovered.value = true)),
						onMouseleave: _cache[1] || (_cache[1] = ($event) => isDone.value && (isHovered.value = false)),
						onClick: _cache[2] || (_cache[2] = ($event) => isDone.value && (0, vue.unref)(throttleClick)())
					}, [isRunning.value ? ((0, vue.openBlock)(), (0, vue.createBlock)(UiIcon_default, {
						key: 0,
						name: "loading",
						size: 15,
						spin: ""
					})) : isDone.value ? ((0, vue.openBlock)(), (0, vue.createBlock)(UiIcon_default, {
						key: 1,
						name: isHovered.value ? "refresh" : "check",
						size: 15
					}, null, 8, ["name"])) : isError.value ? ((0, vue.openBlock)(), (0, vue.createBlock)(UiIcon_default, {
						key: 2,
						name: "close",
						size: 15
					})) : (0, vue.createCommentVNode)("", true)], 42, _hoisted_1$9)), [[vue.vShow, __props.status]]);
				};
			}
		}), [["__scopeId", "data-v-78ce2658"]]);
		var _hoisted_1$8 = { class: "blth-section" };
		var _hoisted_2$8 = { class: "blth-card" };
		var _hoisted_3$8 = { class: "blth-row" };
		var _hoisted_4$7 = { class: "blth-row" };
		var _hoisted_5$6 = { class: "blth-row" };
		var _hoisted_6$5 = { class: "blth-row" };
		var MainSiteTasksView_default = (0, vue.defineComponent)({
			__name: "MainSiteTasksView",
			setup(__props) {
				const moduleStore = useModuleStore();
				const config = moduleStore.moduleConfig.DailyTasks.MainSiteTasks;
				const status = moduleStore.moduleStatus.DailyTasks.MainSiteTasks;
				const reset = moduleStore.moduleReset.DailyTasks.MainSiteTasks;
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$8, [
						(0, vue.createElementVNode)("div", _hoisted_2$8, [
							(0, vue.createElementVNode)("div", _hoisted_3$8, [
								(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
									modelValue: (0, vue.unref)(config).login.enabled,
									"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(config).login.enabled = $event),
									"active-text": "每日登录"
								}, null, 8, ["modelValue"]),
								(0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.MainSiteTasks.login }, null, 8, ["item"]),
								(0, vue.createVNode)(UiTaskStatus_default, {
									status: (0, vue.unref)(status).login,
									onClick: (0, vue.unref)(reset).login
								}, null, 8, ["status", "onClick"])
							]),
							(0, vue.createElementVNode)("div", _hoisted_4$7, [
								(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
									modelValue: (0, vue.unref)(config).watch.enabled,
									"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(config).watch.enabled = $event),
									"active-text": "每日观看视频"
								}, null, 8, ["modelValue"]),
								(0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.MainSiteTasks.watch }, null, 8, ["item"]),
								(0, vue.createVNode)(UiTaskStatus_default, {
									status: (0, vue.unref)(status).watch,
									onClick: (0, vue.unref)(reset).watch
								}, null, 8, ["status", "onClick"])
							]),
							(0, vue.createElementVNode)("div", _hoisted_5$6, [
								(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
									modelValue: (0, vue.unref)(config).coin.enabled,
									"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(config).coin.enabled = $event),
									"active-text": "每日投币"
								}, null, 8, ["modelValue"]),
								(0, vue.createVNode)((0, vue.unref)(ElSelect), {
									modelValue: (0, vue.unref)(config).coin.num,
									"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => (0, vue.unref)(config).coin.num = $event),
									size: "small",
									style: { "width": "68px" }
								}, {
									default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(5, (i) => {
										return (0, vue.createVNode)((0, vue.unref)(ElOption), {
											key: i,
											label: i,
											value: i
										}, null, 8, ["label", "value"]);
									}), 64))]),
									_: 1
								}, 8, ["modelValue"]),
								_cache[5] || (_cache[5] = (0, vue.createElementVNode)("span", null, "个", -1)),
								(0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.MainSiteTasks.coin }, null, 8, ["item"]),
								(0, vue.createVNode)(UiTaskStatus_default, {
									status: (0, vue.unref)(status).coin,
									onClick: (0, vue.unref)(reset).coin
								}, null, 8, ["status", "onClick"])
							]),
							(0, vue.createElementVNode)("div", _hoisted_6$5, [
								(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
									modelValue: (0, vue.unref)(config).share.enabled,
									"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => (0, vue.unref)(config).share.enabled = $event),
									"active-text": "每日分享视频"
								}, null, 8, ["modelValue"]),
								(0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.MainSiteTasks.share }, null, 8, ["item"]),
								(0, vue.createVNode)(UiTaskStatus_default, {
									status: (0, vue.unref)(status).share,
									onClick: (0, vue.unref)(reset).share
								}, null, 8, ["status", "onClick"])
							])
						]),
						(0, vue.createVNode)((0, vue.unref)(ElDivider)),
						_cache[6] || (_cache[6] = (0, vue.createElementVNode)("div", { class: "blth-note" }, [
							(0, vue.createTextVNode)(" 主站每日任务的完成情况可在 "),
							(0, vue.createElementVNode)("a", {
								class: "blth-link",
								rel: "noreferrer",
								href: "https://account.bilibili.com/account/home",
								target: "_blank"
							}, "个人中心"),
							(0, vue.createTextVNode)(" 查看。数据更新可能有一定的延时。 ")
						], -1))
					]);
				};
			}
		});
		var MEDAL_TASK_KEYS = [
			"light",
			"like",
			"danmu",
			"watch"
		];
		var MEDAL_TASK_LABELS = {
			light: "点亮",
			like: "点赞",
			danmu: "弹幕",
			watch: "观看"
		};
		function useMedalManager() {
			const biliStore = useBiliStore();
			const moduleStore = useModuleStore();
			const extStore = useExtStore();
			const medalTasks = moduleStore.moduleConfig.DailyTasks.LiveTasks.medalTasks;
			const managerConfig = extStore.extConfig.medalManager;
			const orderedMedals = (0, vue.computed)(() => {
				const rawMedals = biliStore.filteredFansMedals;
				const orderIndexMap = new Map();
				managerConfig.customOrder.forEach((id, idx) => orderIndexMap.set(id, idx));
				const taskSetMap = {
					light: new Set(medalTasks.light.roomidList),
					like: new Set(medalTasks.like.roomidList),
					danmu: new Set(medalTasks.danmu.roomidList),
					watch: new Set(medalTasks.watch.roomidList)
				};
				const items = rawMedals.map((medal, origIndex) => {
					const roomid = medal.room_info.room_id;
					const orderIdx = orderIndexMap.get(roomid);
					return {
						row: {
							roomid,
							targetId: medal.medal.target_id,
							avatar: medal.anchor_info.avatar,
							nickName: medal.anchor_info.nick_name,
							medalName: medal.medal.medal_name,
							medalLevel: medal.medal.level,
							isLighted: medal.medal.is_lighted === 1,
							isLiving: medal.room_info.living_status === 1,
							rank: origIndex + 1,
							tasks: {
								light: medalTasks.light.isWhiteList ? taskSetMap.light.has(roomid) : !taskSetMap.light.has(roomid),
								like: medalTasks.like.isWhiteList ? taskSetMap.like.has(roomid) : !taskSetMap.like.has(roomid),
								danmu: medalTasks.danmu.isWhiteList ? taskSetMap.danmu.has(roomid) : !taskSetMap.danmu.has(roomid),
								watch: medalTasks.watch.isWhiteList ? taskSetMap.watch.has(roomid) : !taskSetMap.watch.has(roomid)
							}
						},
						orderIdx,
						origIndex
					};
				});
				if (orderIndexMap.size > 0) items.sort((a, b) => {
					const hasA = a.orderIdx !== void 0;
					const hasB = b.orderIdx !== void 0;
					if (hasA && hasB) return a.orderIdx - b.orderIdx;
					if (hasA) return -1;
					if (hasB) return 1;
					return a.origIndex - b.origIndex;
				});
				return items.map((item, idx) => {
					item.row.rank = idx + 1;
					return item.row;
				});
			});
			const taskEnabledCounts = (0, vue.computed)(() => {
				const counts = {
					light: 0,
					like: 0,
					danmu: 0,
					watch: 0
				};
				for (const row of orderedMedals.value) for (const key of MEDAL_TASK_KEYS) if (row.tasks[key]) counts[key]++;
				return counts;
			});
			const whiteListTaskCount = (0, vue.computed)(() => MEDAL_TASK_KEYS.filter((key) => medalTasks[key].isWhiteList).length);
			function syncWhiteListOrders(explicitOrder) {
				const fullOrder = explicitOrder ?? orderedMedals.value.map((row) => row.roomid);
				const knownSet = new Set(fullOrder);
				for (const key of MEDAL_TASK_KEYS) {
					const conf = medalTasks[key];
					if (!conf.isWhiteList) continue;
					const currentSet = new Set(conf.roomidList);
					const reorderedKnown = fullOrder.filter((id) => currentSet.has(id));
					const preservedUnknown = conf.roomidList.filter((id) => !knownSet.has(id));
					conf.roomidList = [...reorderedKnown, ...preservedUnknown];
				}
			}
			function setTaskEnabled(roomid, key, enabled) {
				const conf = medalTasks[key];
				const shouldBeInList = conf.isWhiteList ? enabled : !enabled;
				const idx = conf.roomidList.indexOf(roomid);
				if (shouldBeInList && idx === -1) {
					conf.roomidList.push(roomid);
					if (conf.isWhiteList) syncWhiteListOrders();
				} else if (!shouldBeInList && idx !== -1) conf.roomidList.splice(idx, 1);
			}
			function setTaskEnabledBatch(roomids, key, enabled) {
				const conf = medalTasks[key];
				const shouldBeInList = conf.isWhiteList ? enabled : !enabled;
				const listSet = new Set(conf.roomidList);
				for (const id of roomids) if (shouldBeInList) listSet.add(id);
				else listSet.delete(id);
				if (conf.isWhiteList) {
					const fullOrder = orderedMedals.value.map((row) => row.roomid);
					const knownSet = new Set(fullOrder);
					const ordered = fullOrder.filter((id) => listSet.has(id));
					const unknown = conf.roomidList.filter((id) => !knownSet.has(id) && listSet.has(id));
					conf.roomidList = [...ordered, ...unknown];
				} else conf.roomidList = Array.from(listSet);
			}
			function toggleTaskListMode(key) {
				const conf = medalTasks[key];
				const nextIsWhiteList = !conf.isWhiteList;
				const rows = orderedMedals.value;
				if (nextIsWhiteList) conf.roomidList = rows.filter((row) => row.tasks[key]).map((row) => row.roomid);
				else conf.roomidList = rows.filter((row) => !row.tasks[key]).map((row) => row.roomid);
				conf.isWhiteList = nextIsWhiteList;
			}
			function convertAllToWhiteList() {
				let converted = 0;
				for (const key of MEDAL_TASK_KEYS) if (!medalTasks[key].isWhiteList) {
					toggleTaskListMode(key);
					converted++;
				}
				return converted;
			}
			function moveToRank(roomid, targetRank) {
				const fullIds = orderedMedals.value.map((row) => row.roomid);
				const currentIdx = fullIds.indexOf(roomid);
				if (currentIdx === -1) return;
				const clampedIdx = Math.max(0, Math.min(fullIds.length - 1, Math.trunc(targetRank) - 1));
				if (clampedIdx === currentIdx) return;
				fullIds.splice(currentIdx, 1);
				fullIds.splice(clampedIdx, 0, roomid);
				managerConfig.customOrder = fullIds;
				syncWhiteListOrders(fullIds);
			}
			function shiftRow(roomid, delta) {
				const currentIdx = orderedMedals.value.findIndex((row) => row.roomid === roomid);
				if (currentIdx === -1) return;
				moveToRank(roomid, currentIdx + 1 + delta);
			}
			function moveToTop(roomid) {
				moveToRank(roomid, 1);
			}
			function applySortPreset(preset) {
				const rawMedals = biliStore.filteredFansMedals;
				if (preset === "default") {
					managerConfig.customOrder = [];
					syncWhiteListOrders(rawMedals.map((m) => m.room_info.room_id));
					return;
				}
				const sorted = rawMedals.map((medal, origIndex) => ({
					medal,
					origIndex
				}));
				sorted.sort((a, b) => {
					if (preset === "level_desc") return b.medal.medal.level - a.medal.medal.level || a.origIndex - b.origIndex;
					if (preset === "level_asc") return a.medal.medal.level - b.medal.medal.level || a.origIndex - b.origIndex;
					const liveDiff = Number(b.medal.room_info.living_status === 1) - Number(a.medal.room_info.living_status === 1);
					return liveDiff !== 0 ? liveDiff : b.medal.medal.level - a.medal.medal.level;
				});
				const nextIds = sorted.map((item) => item.medal.room_info.room_id);
				managerConfig.customOrder = nextIds;
				syncWhiteListOrders(nextIds);
			}
			function getTaskListSummary(key) {
				const conf = medalTasks[key];
				if (conf.isWhiteList) return `白名单 · ${conf.roomidList.length} 个`;
				return conf.roomidList.length === 0 ? "黑名单 · 全部参与" : `黑名单 · 排除 ${conf.roomidList.length} 个`;
			}
			return {
				medalTasks,
				managerConfig,
				orderedMedals,
				taskEnabledCounts,
				whiteListTaskCount,
				setTaskEnabled,
				setTaskEnabledBatch,
				toggleTaskListMode,
				convertAllToWhiteList,
				moveToRank,
				shiftRow,
				moveToTop,
				applySortPreset,
				syncWhiteListOrders,
				getTaskListSummary
			};
		}
		var _hoisted_1$7 = { class: "blth-mm" };
		var _hoisted_2$7 = { class: "blth-mm__banner" };
		var _hoisted_3$7 = { class: "blth-mm__stats" };
		var _hoisted_4$6 = { class: "blth-mm__toolbar" };
		var _hoisted_5$5 = { class: "blth-mm__sortbar" };
		var _hoisted_6$4 = { class: "blth-mm__sortbar-left" };
		var _hoisted_7$4 = {
			key: 0,
			class: "blth-mm__sortbar-right"
		};
		var _hoisted_8$2 = { class: "blth-mm__grid blth-mm__head" };
		var _hoisted_9$2 = ["title", "onClick"];
		var _hoisted_10$2 = { class: "blth-mm__head-meta" };
		var _hoisted_11$2 = { class: "blth-mm__head-count" };
		var _hoisted_12$2 = {
			key: 0,
			class: "blth-mm__empty"
		};
		var _hoisted_13$1 = {
			key: 1,
			class: "blth-mm__empty"
		};
		var _hoisted_14$1 = { class: "blth-mm__col-rank" };
		var _hoisted_15$1 = { class: "blth-mm__rank-actions" };
		var _hoisted_16$1 = ["disabled", "onClick"];
		var _hoisted_17$1 = ["disabled", "onClick"];
		var _hoisted_18$1 = ["disabled", "onClick"];
		var _hoisted_19$1 = { class: "blth-mm__col-anchor" };
		var _hoisted_20$1 = ["src"];
		var _hoisted_21$1 = { class: "blth-mm__anchor-meta" };
		var _hoisted_22$1 = { class: "blth-mm__anchor-line" };
		var _hoisted_23$1 = ["title"];
		var _hoisted_24$1 = { class: "blth-mm__room-line" };
		var _hoisted_25$1 = ["href"];
		var _hoisted_26$1 = ["href"];
		var _hoisted_27 = {
			key: 0,
			class: "blth-mm__dim-text"
		};
		var _hoisted_28 = { class: "blth-mm__footer" };
		var ROW_HEIGHT = 56;
		var OVERSCAN = 8;
		var FALLBACK_AVATAR = "//i0.hdslb.com/bfs/face/member/noface.jpg";
		var MedalManagerModal_default = _plugin_vue_export_helper_default$1((0, vue.defineComponent)({
			__name: "MedalManagerModal",
			props: { modelValue: { type: Boolean } },
			emits: ["update:modelValue"],
			setup(__props, { emit: __emit }) {
				const props = __props;
				const emit = __emit;
				const biliStore = useBiliStore();
				const moduleStore = useModuleStore();
				const { medalTasks, orderedMedals, taskEnabledCounts, setTaskEnabled, setTaskEnabledBatch, toggleTaskListMode, convertAllToWhiteList, moveToRank, shiftRow, moveToTop, applySortPreset } = useMedalManager();
				const visible = (0, vue.computed)({
					get: () => props.modelValue,
					set: (val) => emit("update:modelValue", val)
				});
				const searchQuery = (0, vue.ref)("");
				const activeFilter = (0, vue.ref)("all");
				const selectedPreset = (0, vue.ref)("");
				const loading = (0, vue.ref)(false);
				const scrollContainerRef = (0, vue.ref)(null);
				const scrollTop = (0, vue.ref)(0);
				const viewportHeight = (0, vue.ref)(560);
				const editingRankRoomId = (0, vue.ref)(null);
				const editingRankValue = (0, vue.ref)("");
				const vFocus = { mounted(el) {
					const input = el.tagName === "INPUT" ? el : el.querySelector("input");
					if (input) {
						input.focus();
						input.select();
					}
				} };
				const filterTabs = [
					{
						value: "all",
						label: "全部"
					},
					{
						value: "lighted",
						label: "已点亮"
					},
					{
						value: "unlighted",
						label: "未点亮"
					},
					{
						value: "living",
						label: "直播中"
					},
					{
						value: "enabled",
						label: "已启用"
					}
				];
				const sortOptions = [
					{
						label: "B站默认顺序",
						value: "default"
					},
					{
						label: "勋章等级：高 → 低",
						value: "level_desc"
					},
					{
						label: "勋章等级：低 → 高",
						value: "level_asc"
					},
					{
						label: "直播中优先",
						value: "living_first"
					}
				];
				const filteredRows = (0, vue.computed)(() => {
					const query = searchQuery.value.trim().toLowerCase();
					const filter = activeFilter.value;
					return orderedMedals.value.filter((row) => {
						if (filter === "lighted" && !row.isLighted) return false;
						if (filter === "unlighted" && row.isLighted) return false;
						if (filter === "living" && !row.isLiving) return false;
						if (filter === "enabled" && !MEDAL_TASK_KEYS.some((k) => row.tasks[k])) return false;
						if (query) return row.nickName.toLowerCase().includes(query) || row.medalName.toLowerCase().includes(query) || String(row.roomid).includes(query) || String(row.targetId).includes(query);
						return true;
					});
				});
				const hasAnyBlackListTask = (0, vue.computed)(() => MEDAL_TASK_KEYS.some((key) => !medalTasks[key].isWhiteList));
				const totalHeight = (0, vue.computed)(() => filteredRows.value.length * ROW_HEIGHT);
				const startIndex = (0, vue.computed)(() => Math.max(0, Math.floor(scrollTop.value / ROW_HEIGHT) - OVERSCAN));
				const endIndex = (0, vue.computed)(() => Math.min(filteredRows.value.length, Math.ceil((scrollTop.value + viewportHeight.value) / ROW_HEIGHT) + OVERSCAN));
				const visibleRows = (0, vue.computed)(() => filteredRows.value.slice(startIndex.value, endIndex.value));
				const offsetY = (0, vue.computed)(() => startIndex.value * ROW_HEIGHT);
				function syncViewportHeight() {
					if (scrollContainerRef.value && scrollContainerRef.value.clientHeight > 0) viewportHeight.value = scrollContainerRef.value.clientHeight;
				}
				function onScroll(event) {
					const el = event.target;
					scrollTop.value = el.scrollTop;
					if (el.clientHeight > 0 && el.clientHeight !== viewportHeight.value) viewportHeight.value = el.clientHeight;
				}
				(0, vue.watch)([searchQuery, activeFilter], () => {
					scrollTop.value = 0;
					if (scrollContainerRef.value) scrollContainerRef.value.scrollTop = 0;
				});
				let unwatchFansMedals = () => {};
				function ensureFansMedalsLoaded(forceRefresh = false) {
					if (!forceRefresh && biliStore.fansMedals) {
						loading.value = false;
						return;
					}
					loading.value = true;
					unwatchFansMedals();
					unwatchFansMedals = (0, vue.watch)(() => biliStore.fansMedalsMeta.status, (status) => {
						if (status === "loaded" || status === "error") {
							loading.value = false;
							unwatchFansMedals();
						}
					});
					if (forceRefresh || !biliStore.fansMedalsMeta.status) moduleStore.rerunModule("Default_FansMedals", true);
				}
				(0, vue.watch)(visible, async (isOpen) => {
					if (isOpen) {
						ensureFansMedalsLoaded(false);
						await (0, vue.nextTick)();
						syncViewportHeight();
					} else {
						unwatchFansMedals();
						editingRankRoomId.value = null;
					}
				});
				function getColumnCheckState(key) {
					const rows = filteredRows.value;
					if (rows.length === 0) return "none";
					let count = 0;
					for (const row of rows) if (row.tasks[key]) count++;
					if (count === 0) return "none";
					if (count === rows.length) return "all";
					return "some";
				}
				function handleToggleColumnAll(key) {
					const rows = filteredRows.value;
					if (rows.length === 0) return;
					const nextEnabled = getColumnCheckState(key) !== "all";
					setTaskEnabledBatch(rows.map((row) => row.roomid), key, nextEnabled);
					ElMessage.success({
						message: `已将当前筛选的 ${rows.length} 个粉丝牌的【${MEDAL_TASK_LABELS[key]}】设为${nextEnabled ? "执行" : "跳过"}`,
						duration: 2e3
					});
				}
				function handleToggleListMode(key) {
					toggleTaskListMode(key);
					const isWhite = medalTasks[key].isWhiteList;
					ElMessage.info({
						message: `【${MEDAL_TASK_LABELS[key]}】已无损切换为${isWhite ? "白名单（按自定义顺序执行，新牌子默认跳过）" : "黑名单（新牌子默认执行）"}`,
						duration: 2800
					});
				}
				function handleConvertAllToWhiteList() {
					const count = convertAllToWhiteList();
					if (count > 0) ElMessage.success({
						message: `已将 ${count} 个黑名单任务无损转为白名单（保留原勾选状态），自定义执行顺序已生效`,
						duration: 2800
					});
				}
				function handleApplyPreset(preset) {
					applySortPreset(preset);
					const label = sortOptions.find((o) => o.value === preset)?.label ?? preset;
					ElMessage.success({
						message: `已按「${label}」重排全部粉丝牌`,
						duration: 1800
					});
					selectedPreset.value = "";
				}
				function startEditRank(row) {
					editingRankRoomId.value = row.roomid;
					editingRankValue.value = String(row.rank);
				}
				function commitEditRank(roomid) {
					if (editingRankRoomId.value !== roomid) return;
					const parsed = Number(editingRankValue.value);
					if (Number.isFinite(parsed) && parsed >= 1) moveToRank(roomid, parsed);
					editingRankRoomId.value = null;
				}
				function cancelEditRank() {
					editingRankRoomId.value = null;
				}
				function onAvatarError(event) {
					const img = event.target;
					if (!img.src.includes("noface.jpg")) img.src = FALLBACK_AVATAR;
				}
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElDialog), {
						modelValue: visible.value,
						"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => visible.value = $event),
						title: "粉丝牌统一管理与执行顺序",
						width: "min(980px, 95vw)",
						top: "3vh",
						"lock-scroll": false,
						"append-to-body": "",
						class: "blth-dialog"
					}, {
						footer: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", _hoisted_28, [_cache[22] || (_cache[22] = (0, vue.createElementVNode)("span", { class: "blth-mm__footer-tip" }, " 提示：点击任意行的 #序号 可直接输入目标排名跳转；点击列头「白名单/黑名单」标签可单独无损切换。 ", -1)), (0, vue.createVNode)((0, vue.unref)(ElButton), {
							type: "primary",
							size: "small",
							onClick: _cache[7] || (_cache[7] = ($event) => visible.value = false)
						}, {
							default: (0, vue.withCtx)(() => [..._cache[21] || (_cache[21] = [(0, vue.createTextVNode)("完成", -1)])]),
							_: 1
						})])]),
						default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", _hoisted_1$7, [
							(0, vue.createElementVNode)("div", _hoisted_2$7, [_cache[9] || (_cache[9] = (0, vue.createElementVNode)("span", null, [(0, vue.createElementVNode)("strong", null, "勾选 = 执行任务"), (0, vue.createTextVNode)("，未勾选 = 跳过该主播（原版黑名单中拉黑的主播已自动显示为未勾选）。 ")], -1)), (0, vue.createElementVNode)("span", _hoisted_3$7, " 共 " + (0, vue.toDisplayString)((0, vue.unref)(orderedMedals).length) + " 个 · 当前显示 " + (0, vue.toDisplayString)(filteredRows.value.length) + " 个 ", 1)]),
							(0, vue.createElementVNode)("div", _hoisted_4$6, [
								(0, vue.createVNode)((0, vue.unref)(ElInput), {
									modelValue: searchQuery.value,
									"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => searchQuery.value = $event),
									size: "small",
									clearable: "",
									placeholder: "搜索昵称 / 勋章名 / 房间号 / UID...",
									class: "blth-mm__search"
								}, {
									prefix: (0, vue.withCtx)(() => [(0, vue.createVNode)(UiIcon_default, {
										name: "search",
										size: 14
									})]),
									_: 1
								}, 8, ["modelValue"]),
								(0, vue.createVNode)((0, vue.unref)(ElSegmented), {
									modelValue: activeFilter.value,
									"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => activeFilter.value = $event),
									options: filterTabs,
									size: "small"
								}, null, 8, ["modelValue"]),
								(0, vue.createVNode)((0, vue.unref)(ElButton), {
									size: "small",
									disabled: loading.value,
									title: "重新获取最新粉丝勋章列表",
									onClick: _cache[2] || (_cache[2] = ($event) => ensureFansMedalsLoaded(true))
								}, {
									default: (0, vue.withCtx)(() => [(0, vue.createVNode)(UiIcon_default, {
										name: "refresh",
										size: 13,
										spin: loading.value,
										class: "blth-mm__btn-icon"
									}, null, 8, ["spin"]), _cache[10] || (_cache[10] = (0, vue.createElementVNode)("span", null, "刷新", -1))]),
									_: 1
								}, 8, ["disabled"])
							]),
							(0, vue.createElementVNode)("div", _hoisted_5$5, [(0, vue.createElementVNode)("div", _hoisted_6$4, [
								_cache[11] || (_cache[11] = (0, vue.createElementVNode)("span", { class: "blth-mm__sortbar-label" }, "一键重排：", -1)),
								(0, vue.createVNode)((0, vue.unref)(ElSelect), {
									modelValue: selectedPreset.value,
									"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => selectedPreset.value = $event),
									size: "small",
									placeholder: "选择规则快速重排...",
									teleported: false,
									style: { "width": "170px" },
									onChange: _cache[4] || (_cache[4] = (val) => val && handleApplyPreset(val))
								}, {
									default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(sortOptions, (opt) => {
										return (0, vue.createVNode)((0, vue.unref)(ElOption), {
											key: opt.value,
											label: opt.label,
											value: opt.value
										}, null, 8, ["label", "value"]);
									}), 64))]),
									_: 1
								}, 8, ["modelValue"]),
								_cache[12] || (_cache[12] = (0, vue.createElementVNode)("span", { class: "blth-mm__sortbar-tip" }, " 所有行均可直接点击 #序号 输入目标排名，或使用 ↑ / ↓ / 顶 调整顺序 ", -1))
							]), hasAnyBlackListTask.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_7$4, [_cache[14] || (_cache[14] = (0, vue.createElementVNode)("span", { class: "blth-mm__warn-text" }, "自定义顺序仅对白名单生效", -1)), (0, vue.createVNode)((0, vue.unref)(ElButton), {
								size: "small",
								type: "primary",
								plain: "",
								title: "将所有黑名单任务无损转为白名单，保留每个主播当前的勾选状态",
								onClick: handleConvertAllToWhiteList
							}, {
								default: (0, vue.withCtx)(() => [..._cache[13] || (_cache[13] = [(0, vue.createTextVNode)(" 全部转为白名单（保留勾选） ", -1)])]),
								_: 1
							})])) : (0, vue.createCommentVNode)("", true)]),
							(0, vue.createElementVNode)("div", _hoisted_8$2, [
								_cache[15] || (_cache[15] = (0, vue.createElementVNode)("div", { class: "blth-mm__col-rank" }, "执行顺序", -1)),
								_cache[16] || (_cache[16] = (0, vue.createElementVNode)("div", { class: "blth-mm__col-anchor" }, "主播与粉丝勋章", -1)),
								((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(MEDAL_TASK_KEYS), (key) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
										key,
										class: "blth-mm__col-task"
									}, [(0, vue.createElementVNode)("div", {
										class: "blth-mm__head-check",
										title: `批量全选/取消当前筛选的【${(0, vue.unref)(MEDAL_TASK_LABELS)[key]}】`,
										onClick: ($event) => handleToggleColumnAll(key)
									}, [(0, vue.createVNode)((0, vue.unref)(ElCheckbox), {
										"model-value": getColumnCheckState(key) === "all",
										indeterminate: getColumnCheckState(key) === "some",
										size: "small",
										onClick: _cache[5] || (_cache[5] = (0, vue.withModifiers)(() => {}, ["stop"])),
										onChange: ($event) => handleToggleColumnAll(key)
									}, null, 8, [
										"model-value",
										"indeterminate",
										"onChange"
									]), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(MEDAL_TASK_LABELS)[key]), 1)], 8, _hoisted_9$2), (0, vue.createElementVNode)("div", _hoisted_10$2, [(0, vue.createElementVNode)("span", _hoisted_11$2, (0, vue.toDisplayString)((0, vue.unref)(taskEnabledCounts)[key]) + "/" + (0, vue.toDisplayString)((0, vue.unref)(orderedMedals).length), 1), (0, vue.createVNode)((0, vue.unref)(ElTag), {
										size: "small",
										class: "blth-mm__mode-tag",
										type: (0, vue.unref)(medalTasks)[key].isWhiteList ? "primary" : "info",
										effect: "plain",
										title: (0, vue.unref)(medalTasks)[key].isWhiteList ? "白名单：按自定义顺序执行，新牌子默认跳过（点击无损切换为黑名单）" : "黑名单：新牌子默认执行（点击无损切换为白名单以启用自定义顺序）",
										onClick: ($event) => handleToggleListMode(key)
									}, {
										default: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(medalTasks)[key].isWhiteList ? "白名单" : "黑名单"), 1)]),
										_: 2
									}, 1032, [
										"type",
										"title",
										"onClick"
									])])]);
								}), 128))
							]),
							(0, vue.createElementVNode)("div", {
								ref_key: "scrollContainerRef",
								ref: scrollContainerRef,
								class: "blth-mm__viewport",
								onScroll
							}, [loading.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_12$2, [(0, vue.createVNode)(UiIcon_default, {
								name: "loading",
								size: 18,
								spin: ""
							}), _cache[17] || (_cache[17] = (0, vue.createElementVNode)("span", null, "正在加载粉丝勋章列表...", -1))])) : filteredRows.value.length === 0 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_13$1, [..._cache[18] || (_cache[18] = [(0, vue.createElementVNode)("span", null, "没有符合条件的粉丝勋章", -1)])])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: 2,
								class: "blth-mm__spacer",
								style: (0, vue.normalizeStyle)({ height: `${totalHeight.value}px` })
							}, [(0, vue.createElementVNode)("div", {
								class: "blth-mm__list",
								style: (0, vue.normalizeStyle)({ transform: `translateY(${offsetY.value}px)` })
							}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(visibleRows.value, (row) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: row.roomid,
									class: "blth-mm__grid blth-mm__row",
									style: (0, vue.normalizeStyle)({ height: `${ROW_HEIGHT}px` })
								}, [
									(0, vue.createElementVNode)("div", _hoisted_14$1, [editingRankRoomId.value === row.roomid ? (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElInput), {
										key: 0,
										modelValue: editingRankValue.value,
										"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => editingRankValue.value = $event),
										type: "number",
										size: "small",
										class: "blth-mm__rank-input",
										onKeydown: [(0, vue.withKeys)(($event) => commitEditRank(row.roomid), ["enter"]), (0, vue.withKeys)(cancelEditRank, ["esc"])],
										onBlur: ($event) => commitEditRank(row.roomid)
									}, null, 8, [
										"modelValue",
										"onKeydown",
										"onBlur"
									])), [[vFocus]]) : ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElTag), {
										key: 1,
										size: "small",
										type: row.rank <= 3 ? "primary" : "info",
										effect: "plain",
										class: "blth-mm__rank-tag",
										title: "点击直接输入目标排名，回车跳转",
										onClick: ($event) => startEditRank(row)
									}, {
										default: (0, vue.withCtx)(() => [(0, vue.createTextVNode)(" #" + (0, vue.toDisplayString)(row.rank), 1)]),
										_: 2
									}, 1032, ["type", "onClick"])), (0, vue.createElementVNode)("div", _hoisted_15$1, [
										(0, vue.createElementVNode)("button", {
											type: "button",
											class: "blth-mm__mini-btn",
											disabled: row.rank <= 1,
											title: "上移一位",
											onClick: ($event) => (0, vue.unref)(shiftRow)(row.roomid, -1)
										}, [(0, vue.createVNode)(UiIcon_default, {
											name: "arrow-up",
											size: 12
										})], 8, _hoisted_16$1),
										(0, vue.createElementVNode)("button", {
											type: "button",
											class: "blth-mm__mini-btn",
											disabled: row.rank >= (0, vue.unref)(orderedMedals).length,
											title: "下移一位",
											onClick: ($event) => (0, vue.unref)(shiftRow)(row.roomid, 1)
										}, [(0, vue.createVNode)(UiIcon_default, {
											name: "arrow-down",
											size: 12
										})], 8, _hoisted_17$1),
										(0, vue.createElementVNode)("button", {
											type: "button",
											class: "blth-mm__mini-btn blth-mm__mini-btn--top",
											disabled: row.rank <= 1,
											title: "一键移到第 1 位",
											onClick: ($event) => (0, vue.unref)(moveToTop)(row.roomid)
										}, " 顶 ", 8, _hoisted_18$1)
									])]),
									(0, vue.createElementVNode)("div", _hoisted_19$1, [(0, vue.createElementVNode)("img", {
										src: row.avatar || FALLBACK_AVATAR,
										loading: "lazy",
										referrerpolicy: "origin",
										alt: "",
										class: "blth-mm__avatar",
										onError: onAvatarError
									}, null, 40, _hoisted_20$1), (0, vue.createElementVNode)("div", _hoisted_21$1, [(0, vue.createElementVNode)("div", _hoisted_22$1, [
										(0, vue.createElementVNode)("span", {
											class: "blth-mm__nick",
											title: row.nickName
										}, (0, vue.toDisplayString)(row.nickName), 9, _hoisted_23$1),
										(0, vue.createVNode)((0, vue.unref)(ElTag), {
											size: "small",
											type: row.isLighted ? "primary" : "info",
											effect: "plain"
										}, {
											default: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)(row.medalName) + " Lv." + (0, vue.toDisplayString)(row.medalLevel), 1)]),
											_: 2
										}, 1032, ["type"]),
										row.isLiving ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElTag), {
											key: 0,
											size: "small",
											type: "success",
											effect: "plain"
										}, {
											default: (0, vue.withCtx)(() => [..._cache[19] || (_cache[19] = [(0, vue.createTextVNode)(" 直播中 ", -1)])]),
											_: 1
										})) : (0, vue.createCommentVNode)("", true)
									]), (0, vue.createElementVNode)("div", _hoisted_24$1, [
										(0, vue.createElementVNode)("a", {
											class: "blth-mm__ext-btn",
											href: `https://live.bilibili.com/${row.roomid}?visit_id=`,
											target: "_blank",
											rel: "noreferrer",
											title: "打开主播直播间"
										}, [(0, vue.createVNode)(UiIcon_default, {
											name: "external-link",
											size: 11
										}), (0, vue.createElementVNode)("span", null, "直播间 " + (0, vue.toDisplayString)(row.roomid), 1)], 8, _hoisted_25$1),
										(0, vue.createElementVNode)("a", {
											class: "blth-mm__ext-btn",
											href: `https://space.bilibili.com/${row.targetId}`,
											target: "_blank",
											rel: "noreferrer",
											title: "打开主播 B 站个人空间"
										}, [(0, vue.createVNode)(UiIcon_default, {
											name: "user",
											size: 11
										}), _cache[20] || (_cache[20] = (0, vue.createElementVNode)("span", null, "B站主页", -1))], 8, _hoisted_26$1),
										!row.isLighted ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_27, "已熄灭")) : (0, vue.createCommentVNode)("", true)
									])])]),
									((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(MEDAL_TASK_KEYS), (key) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
											key,
											class: "blth-mm__col-task"
										}, [(0, vue.createVNode)((0, vue.unref)(ElCheckbox), {
											"model-value": row.tasks[key],
											onChange: ($event) => (0, vue.unref)(setTaskEnabled)(row.roomid, key, Boolean($event))
										}, null, 8, ["model-value", "onChange"])]);
									}), 128))
								], 4);
							}), 128))], 4)], 4))], 544)
						])]),
						_: 1
					}, 8, ["modelValue"]);
				};
			}
		}), [["__scopeId", "data-v-347fbb1c"]]);
		var _hoisted_1$6 = { class: "blth-dp" };
		var _hoisted_2$6 = { class: "blth-dp__add-bar" };
		var _hoisted_3$6 = { class: "blth-dp__list" };
		var _hoisted_4$5 = { class: "blth-dp__index" };
		var _hoisted_5$4 = { class: "blth-dp__actions" };
		var _hoisted_6$3 = { class: "blth-dp__content" };
		var _hoisted_7$3 = { class: "blth-dp__actions" };
		var DanmuPoolModal_default = _plugin_vue_export_helper_default$1((0, vue.defineComponent)({
			__name: "DanmuPoolModal",
			props: {
				modelValue: { type: Boolean },
				initialTask: {}
			},
			emits: ["update:modelValue"],
			setup(__props, { emit: __emit }) {
				const props = __props;
				const emit = __emit;
				const medalTasks = useModuleStore().moduleConfig.DailyTasks.LiveTasks.medalTasks;
				const visible = (0, vue.computed)({
					get: () => props.modelValue,
					set: (val) => emit("update:modelValue", val)
				});
				const activeTask = (0, vue.ref)(props.initialTask);
				const newDanmuText = (0, vue.ref)("");
				const editingIndex = (0, vue.ref)(null);
				const editingText = (0, vue.ref)("");
				const vFocus = { mounted(el) {
					const input = el.tagName === "INPUT" ? el : el.querySelector("input");
					if (input) {
						input.focus();
						input.select();
					}
				} };
				const taskTabOptions = (0, vue.computed)(() => [{
					label: `点亮熄灭勋章（${medalTasks.light.danmuList.length}）`,
					value: "light"
				}, {
					label: `发弹幕任务（${medalTasks.danmu.danmuList.length}）`,
					value: "danmu"
				}]);
				(0, vue.watch)(() => props.initialTask, (task) => {
					activeTask.value = task;
				});
				(0, vue.watch)(visible, (open) => {
					if (open) {
						activeTask.value = props.initialTask;
						editingIndex.value = null;
						newDanmuText.value = "";
					}
				});
				(0, vue.watch)(activeTask, () => {
					editingIndex.value = null;
				});
				const danmuList = (0, vue.computed)(() => medalTasks[activeTask.value].danmuList);
				function validateDanmu(text) {
					const trimmed = text.trim();
					if (trimmed.length === 0 || trimmed.length > 30) {
						ElMessage.warning("弹幕内容不得为空且长度不能超过 30 个字符");
						return null;
					}
					return trimmed;
				}
				function handleAdd() {
					const valid = validateDanmu(newDanmuText.value);
					if (!valid) return;
					danmuList.value.push(valid);
					newDanmuText.value = "";
					ElMessage.success("已添加弹幕");
				}
				function startEdit(index, current) {
					editingIndex.value = index;
					editingText.value = current;
				}
				function commitEdit(index) {
					const valid = validateDanmu(editingText.value);
					if (!valid) return;
					danmuList.value[index] = valid;
					editingIndex.value = null;
				}
				function cancelEdit() {
					editingIndex.value = null;
				}
				function handleDelete(index) {
					if (danmuList.value.length <= 1) {
						ElMessage.warning("至少要保留一条弹幕");
						return;
					}
					danmuList.value.splice(index, 1);
					if (editingIndex.value === index) editingIndex.value = null;
				}
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElDialog), {
						modelValue: visible.value,
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => visible.value = $event),
						title: "管理文字弹幕池",
						width: "540px",
						"lock-scroll": false,
						"append-to-body": "",
						class: "blth-dialog"
					}, {
						footer: (0, vue.withCtx)(() => [(0, vue.createVNode)((0, vue.unref)(ElButton), {
							type: "primary",
							size: "small",
							onClick: _cache[3] || (_cache[3] = ($event) => visible.value = false)
						}, {
							default: (0, vue.withCtx)(() => [..._cache[11] || (_cache[11] = [(0, vue.createTextVNode)("完成", -1)])]),
							_: 1
						})]),
						default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", _hoisted_1$6, [
							(0, vue.createVNode)((0, vue.unref)(ElSegmented), {
								modelValue: activeTask.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => activeTask.value = $event),
								options: taskTabOptions.value,
								size: "small",
								block: ""
							}, null, 8, ["modelValue", "options"]),
							(0, vue.createElementVNode)("div", _hoisted_2$6, [(0, vue.createVNode)((0, vue.unref)(ElInput), {
								modelValue: newDanmuText.value,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => newDanmuText.value = $event),
								maxlength: "30",
								size: "small",
								placeholder: "输入新弹幕（1~30 字），回车添加...",
								class: "blth-dp__input",
								onKeydown: (0, vue.withKeys)(handleAdd, ["enter"])
							}, null, 8, ["modelValue"]), (0, vue.createVNode)((0, vue.unref)(ElButton), {
								type: "primary",
								size: "small",
								onClick: handleAdd
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(UiIcon_default, {
									name: "plus",
									size: 13,
									class: "blth-dp__btn-icon"
								}), _cache[5] || (_cache[5] = (0, vue.createElementVNode)("span", null, "新增", -1))]),
								_: 1
							})]),
							(0, vue.createElementVNode)("div", _hoisted_3$6, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(danmuList.value, (content, idx) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: idx,
									class: "blth-dp__item"
								}, [(0, vue.createElementVNode)("span", _hoisted_4$5, (0, vue.toDisplayString)(idx + 1), 1), editingIndex.value === idx ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.withDirectives)((0, vue.createVNode)((0, vue.unref)(ElInput), {
									modelValue: editingText.value,
									"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => editingText.value = $event),
									maxlength: "30",
									size: "small",
									class: "blth-dp__input",
									onKeydown: [(0, vue.withKeys)(($event) => commitEdit(idx), ["enter"]), (0, vue.withKeys)(cancelEdit, ["esc"])]
								}, null, 8, ["modelValue", "onKeydown"]), [[vFocus]]), (0, vue.createElementVNode)("div", _hoisted_5$4, [(0, vue.createVNode)((0, vue.unref)(ElButton), {
									type: "primary",
									size: "small",
									onClick: ($event) => commitEdit(idx)
								}, {
									default: (0, vue.withCtx)(() => [..._cache[6] || (_cache[6] = [(0, vue.createTextVNode)("保存", -1)])]),
									_: 1
								}, 8, ["onClick"]), (0, vue.createVNode)((0, vue.unref)(ElButton), {
									text: "",
									size: "small",
									onClick: cancelEdit
								}, {
									default: (0, vue.withCtx)(() => [..._cache[7] || (_cache[7] = [(0, vue.createTextVNode)("取消", -1)])]),
									_: 1
								})])], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("span", _hoisted_6$3, (0, vue.toDisplayString)(content), 1), (0, vue.createElementVNode)("div", _hoisted_7$3, [(0, vue.createVNode)((0, vue.unref)(ElButton), {
									text: "",
									size: "small",
									onClick: ($event) => startEdit(idx, content)
								}, {
									default: (0, vue.withCtx)(() => [(0, vue.createVNode)(UiIcon_default, {
										name: "edit",
										size: 13,
										class: "blth-dp__btn-icon"
									}), _cache[8] || (_cache[8] = (0, vue.createElementVNode)("span", null, "修改", -1))]),
									_: 1
								}, 8, ["onClick"]), (0, vue.createVNode)((0, vue.unref)(ElButton), {
									text: "",
									type: "danger",
									size: "small",
									onClick: ($event) => handleDelete(idx)
								}, {
									default: (0, vue.withCtx)(() => [(0, vue.createVNode)(UiIcon_default, {
										name: "delete",
										size: 13,
										class: "blth-dp__btn-icon"
									}), _cache[9] || (_cache[9] = (0, vue.createElementVNode)("span", null, "删除", -1))]),
									_: 1
								}, 8, ["onClick"])])], 64))]);
							}), 128))]),
							_cache[10] || (_cache[10] = (0, vue.createElementVNode)("div", { class: "blth-note" }, " 当发送模式为「仅文字弹幕」，或「优先表情包」模式下直播间无可用表情包 / 发送失败时，将自动从此弹幕池轮询发送。 ", -1))
						])]),
						_: 1
					}, 8, ["modelValue"]);
				};
			}
		}), [["__scopeId", "data-v-e5b4a77a"]]);
		var _hoisted_1$5 = { class: "blth-live" };
		var _hoisted_2$5 = { class: "blth-live__hero" };
		var _hoisted_3$5 = { class: "blth-live__hero-actions" };
		var _hoisted_4$4 = {
			key: 0,
			class: "blth-live__count-badge"
		};
		var _hoisted_5$3 = { class: "blth-live__hero-meta" };
		var _hoisted_6$2 = {
			key: 1,
			class: "blth-live__muted"
		};
		var _hoisted_7$2 = { class: "blth-card" };
		var _hoisted_8$1 = { class: "blth-row" };
		var _hoisted_9$1 = { class: "blth-sub-group" };
		var _hoisted_10$1 = { class: "blth-row" };
		var _hoisted_11$1 = { class: "blth-card" };
		var _hoisted_12$1 = { class: "blth-row" };
		var _hoisted_13 = { class: "blth-sub-group" };
		var _hoisted_14 = { class: "blth-row" };
		var _hoisted_15 = { class: "blth-row" };
		var _hoisted_16 = { class: "blth-card" };
		var _hoisted_17 = { class: "blth-row" };
		var _hoisted_18 = { class: "blth-sub-group" };
		var _hoisted_19 = { class: "blth-row" };
		var _hoisted_20 = { class: "blth-row" };
		var _hoisted_21 = { class: "blth-row" };
		var _hoisted_22 = { class: "blth-row" };
		var _hoisted_23 = { class: "blth-card" };
		var _hoisted_24 = { class: "blth-row" };
		var _hoisted_25 = { class: "blth-sub-group" };
		var _hoisted_26 = { class: "blth-row" };
		var LiveTasksView_default = _plugin_vue_export_helper_default$1((0, vue.defineComponent)({
			__name: "LiveTasksView",
			setup(__props) {
				const moduleStore = useModuleStore();
				const biliStore = useBiliStore();
				const extStore = useExtStore();
				const { getTaskListSummary, whiteListTaskCount } = useMedalManager();
				const config = moduleStore.moduleConfig.DailyTasks.LiveTasks.medalTasks;
				const status = moduleStore.moduleStatus.DailyTasks.LiveTasks.medalTasks;
				const reset = moduleStore.moduleReset.DailyTasks.LiveTasks.medalTasks;
				const emoticonMode = extStore.extConfig.emoticonMode;
				const medalManagerVisible = (0, vue.ref)(false);
				const danmuPoolVisible = (0, vue.ref)(false);
				const danmuPoolInitialTask = (0, vue.ref)("light");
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
				function openDanmuPool(task) {
					danmuPoolInitialTask.value = task;
					danmuPoolVisible.value = true;
				}
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$5, [
						(0, vue.createElementVNode)("div", _hoisted_2$5, [(0, vue.createElementVNode)("div", _hoisted_3$5, [(0, vue.createVNode)((0, vue.unref)(ElButton), {
							type: "primary",
							size: "small",
							onClick: _cache[0] || (_cache[0] = ($event) => medalManagerVisible.value = true)
						}, {
							default: (0, vue.withCtx)(() => [
								(0, vue.createVNode)(UiIcon_default, {
									name: "medal",
									size: 14,
									class: "blth-live__btn-icon"
								}),
								_cache[25] || (_cache[25] = (0, vue.createElementVNode)("span", null, "管理粉丝牌与执行顺序", -1)),
								(0, vue.unref)(biliStore).filteredFansMedals.length > 0 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_4$4, (0, vue.toDisplayString)((0, vue.unref)(biliStore).filteredFansMedals.length), 1)) : (0, vue.createCommentVNode)("", true)
							]),
							_: 1
						}), (0, vue.createVNode)((0, vue.unref)(ElButton), {
							size: "small",
							onClick: _cache[1] || (_cache[1] = ($event) => openDanmuPool("danmu"))
						}, {
							default: (0, vue.withCtx)(() => [(0, vue.createVNode)(UiIcon_default, {
								name: "edit",
								size: 13,
								class: "blth-live__btn-icon"
							}), _cache[26] || (_cache[26] = (0, vue.createElementVNode)("span", null, "管理文字弹幕池", -1))]),
							_: 1
						})]), (0, vue.createElementVNode)("div", _hoisted_5$3, [(0, vue.unref)(whiteListTaskCount) > 0 ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(ElTag), {
							key: 0,
							size: "small",
							effect: "plain"
						}, {
							default: (0, vue.withCtx)(() => [(0, vue.createTextVNode)(" 白名单排序：" + (0, vue.toDisplayString)((0, vue.unref)(whiteListTaskCount)) + "/4 项生效 ", 1)]),
							_: 1
						})) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_6$2, "全部为黑名单模式")), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.list }, null, 8, ["item"])])]),
						(0, vue.createElementVNode)("div", _hoisted_7$2, [(0, vue.createElementVNode)("div", _hoisted_8$1, [
							(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
								modelValue: (0, vue.unref)(config).light.enabled,
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(config).light.enabled = $event),
								"active-text": "点亮熄灭勋章"
							}, null, 8, ["modelValue"]),
							(0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.light }, null, 8, ["item"]),
							(0, vue.createVNode)(UiTaskStatus_default, {
								status: (0, vue.unref)(status).light,
								onClick: (0, vue.unref)(reset).light
							}, null, 8, ["status", "onClick"]),
							(0, vue.createVNode)((0, vue.unref)(ElTag), {
								size: "small",
								class: "blth-live__summary-tag",
								type: (0, vue.unref)(config).light.isWhiteList ? "primary" : "info",
								effect: "plain",
								title: "点击在粉丝牌管理中编辑",
								onClick: _cache[3] || (_cache[3] = ($event) => medalManagerVisible.value = true)
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(getTaskListSummary)("light")), 1)]),
								_: 1
							}, 8, ["type"])
						]), (0, vue.createElementVNode)("div", _hoisted_9$1, [(0, vue.createElementVNode)("div", _hoisted_10$1, [
							_cache[28] || (_cache[28] = (0, vue.createElementVNode)("span", { class: "blth-live__field-label" }, "弹幕模式", -1)),
							(0, vue.createVNode)((0, vue.unref)(ElSelect), {
								modelValue: (0, vue.unref)(emoticonMode).light,
								"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => (0, vue.unref)(emoticonMode).light = $event),
								size: "small",
								style: { "width": "205px" }
							}, {
								default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(emoticonModeOptions, (opt) => {
									return (0, vue.createVNode)((0, vue.unref)(ElOption), {
										key: opt.value,
										label: opt.label,
										value: opt.value
									}, null, 8, ["label", "value"]);
								}), 64))]),
								_: 1
							}, 8, ["modelValue"]),
							(0, vue.createVNode)((0, vue.unref)(ElButton), {
								text: "",
								size: "small",
								onClick: _cache[5] || (_cache[5] = ($event) => openDanmuPool("light"))
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createVNode)(UiIcon_default, {
									name: "edit",
									size: 13,
									class: "blth-live__btn-icon"
								}), _cache[27] || (_cache[27] = (0, vue.createElementVNode)("span", null, "弹幕池", -1))]),
								_: 1
							})
						])])]),
						(0, vue.createElementVNode)("div", _hoisted_11$1, [(0, vue.createElementVNode)("div", _hoisted_12$1, [
							(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
								modelValue: (0, vue.unref)(config).like.enabled,
								"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => (0, vue.unref)(config).like.enabled = $event),
								"active-text": "点赞"
							}, null, 8, ["modelValue"]),
							(0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.like }, null, 8, ["item"]),
							(0, vue.createVNode)(UiTaskStatus_default, {
								status: (0, vue.unref)(status).like,
								onClick: (0, vue.unref)(reset).like
							}, null, 8, ["status", "onClick"]),
							(0, vue.createVNode)((0, vue.unref)(ElTag), {
								size: "small",
								class: "blth-live__summary-tag",
								type: (0, vue.unref)(config).like.isWhiteList ? "primary" : "info",
								effect: "plain",
								title: "点击在粉丝牌管理中编辑",
								onClick: _cache[7] || (_cache[7] = ($event) => medalManagerVisible.value = true)
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(getTaskListSummary)("like")), 1)]),
								_: 1
							}, 8, ["type"])
						]), (0, vue.createElementVNode)("div", _hoisted_13, [(0, vue.createElementVNode)("div", _hoisted_14, [
							(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
								modelValue: (0, vue.unref)(config).like.useTargetRounds,
								"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => (0, vue.unref)(config).like.useTargetRounds = $event),
								size: "small",
								"inactive-text": "跟随每日上限",
								"active-text": "完成目标轮次"
							}, null, 8, ["modelValue"]),
							(0, vue.createVNode)((0, vue.unref)(ElInputNumber), {
								modelValue: (0, vue.unref)(config).like.targetRounds,
								"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => (0, vue.unref)(config).like.targetRounds = $event),
								class: "blth-live__round-input",
								size: "small",
								min: 1,
								step: 1,
								"step-strictly": "",
								controls: false,
								disabled: !(0, vue.unref)(config).like.useTargetRounds
							}, null, 8, ["modelValue", "disabled"]),
							_cache[29] || (_cache[29] = (0, vue.createElementVNode)("span", null, "轮", -1)),
							(0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.rounds }, null, 8, ["item"])
						]), (0, vue.createElementVNode)("div", _hoisted_15, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
							modelValue: (0, vue.unref)(config).like.waitUntilLiving,
							"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => (0, vue.unref)(config).like.waitUntilLiving = $event),
							size: "small",
							"active-text": "等待开播后再点赞"
						}, null, 8, ["modelValue"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.likeWaitUntilLiving }, null, 8, ["item"])])])]),
						(0, vue.createElementVNode)("div", _hoisted_16, [(0, vue.createElementVNode)("div", _hoisted_17, [
							(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
								modelValue: (0, vue.unref)(config).danmu.enabled,
								"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => (0, vue.unref)(config).danmu.enabled = $event),
								"active-text": "发弹幕"
							}, null, 8, ["modelValue"]),
							(0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.danmu }, null, 8, ["item"]),
							(0, vue.createVNode)(UiTaskStatus_default, {
								status: (0, vue.unref)(status).danmu,
								onClick: (0, vue.unref)(reset).danmu
							}, null, 8, ["status", "onClick"]),
							(0, vue.createVNode)((0, vue.unref)(ElTag), {
								size: "small",
								class: "blth-live__summary-tag",
								type: (0, vue.unref)(config).danmu.isWhiteList ? "primary" : "info",
								effect: "plain",
								title: "点击在粉丝牌管理中编辑",
								onClick: _cache[12] || (_cache[12] = ($event) => medalManagerVisible.value = true)
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(getTaskListSummary)("danmu")), 1)]),
								_: 1
							}, 8, ["type"])
						]), (0, vue.createElementVNode)("div", _hoisted_18, [
							(0, vue.createElementVNode)("div", _hoisted_19, [
								_cache[31] || (_cache[31] = (0, vue.createElementVNode)("span", { class: "blth-live__field-label" }, "弹幕模式", -1)),
								(0, vue.createVNode)((0, vue.unref)(ElSelect), {
									modelValue: (0, vue.unref)(emoticonMode).danmu,
									"onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => (0, vue.unref)(emoticonMode).danmu = $event),
									size: "small",
									style: { "width": "205px" }
								}, {
									default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(emoticonModeOptions, (opt) => {
										return (0, vue.createVNode)((0, vue.unref)(ElOption), {
											key: opt.value,
											label: opt.label,
											value: opt.value
										}, null, 8, ["label", "value"]);
									}), 64))]),
									_: 1
								}, 8, ["modelValue"]),
								(0, vue.createVNode)((0, vue.unref)(ElButton), {
									text: "",
									size: "small",
									onClick: _cache[14] || (_cache[14] = ($event) => openDanmuPool("danmu"))
								}, {
									default: (0, vue.withCtx)(() => [(0, vue.createVNode)(UiIcon_default, {
										name: "edit",
										size: 13,
										class: "blth-live__btn-icon"
									}), _cache[30] || (_cache[30] = (0, vue.createElementVNode)("span", null, "弹幕池", -1))]),
									_: 1
								})
							]),
							(0, vue.createElementVNode)("div", _hoisted_20, [
								(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
									modelValue: (0, vue.unref)(config).danmu.useTargetRounds,
									"onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => (0, vue.unref)(config).danmu.useTargetRounds = $event),
									size: "small",
									"inactive-text": "跟随每日上限",
									"active-text": "完成目标轮次"
								}, null, 8, ["modelValue"]),
								(0, vue.createVNode)((0, vue.unref)(ElInputNumber), {
									modelValue: (0, vue.unref)(config).danmu.targetRounds,
									"onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => (0, vue.unref)(config).danmu.targetRounds = $event),
									class: "blth-live__round-input",
									size: "small",
									min: 1,
									step: 1,
									"step-strictly": "",
									controls: false,
									disabled: !(0, vue.unref)(config).danmu.useTargetRounds
								}, null, 8, ["modelValue", "disabled"]),
								_cache[32] || (_cache[32] = (0, vue.createElementVNode)("span", null, "轮", -1)),
								(0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.rounds }, null, 8, ["item"])
							]),
							(0, vue.createElementVNode)("div", _hoisted_21, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
								modelValue: (0, vue.unref)(config).danmu.onlyWhenNotLiving,
								"onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => (0, vue.unref)(config).danmu.onlyWhenNotLiving = $event),
								size: "small",
								"active-text": "仅在未开播的直播间发弹幕"
							}, null, 8, ["modelValue"])]),
							(0, vue.createElementVNode)("div", _hoisted_22, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
								modelValue: (0, vue.unref)(config).danmu.waitUntilNotLiving,
								"onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => (0, vue.unref)(config).danmu.waitUntilNotLiving = $event),
								size: "small",
								"active-text": "等待下播后再发弹幕",
								disabled: !(0, vue.unref)(config).danmu.onlyWhenNotLiving
							}, null, 8, ["modelValue", "disabled"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.danmuWaitUntilNotLiving }, null, 8, ["item"])])
						])]),
						(0, vue.createElementVNode)("div", _hoisted_23, [(0, vue.createElementVNode)("div", _hoisted_24, [
							(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
								modelValue: (0, vue.unref)(config).watch.enabled,
								"onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => (0, vue.unref)(config).watch.enabled = $event),
								"active-text": "观看直播"
							}, null, 8, ["modelValue"]),
							(0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.watch }, null, 8, ["item"]),
							(0, vue.createVNode)(UiTaskStatus_default, {
								status: (0, vue.unref)(status).watch,
								onClick: (0, vue.unref)(reset).watch
							}, null, 8, ["status", "onClick"]),
							(0, vue.createVNode)((0, vue.unref)(ElTag), {
								size: "small",
								class: "blth-live__summary-tag",
								type: (0, vue.unref)(config).watch.isWhiteList ? "primary" : "info",
								effect: "plain",
								title: "点击在粉丝牌管理中编辑",
								onClick: _cache[20] || (_cache[20] = ($event) => medalManagerVisible.value = true)
							}, {
								default: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(getTaskListSummary)("watch")), 1)]),
								_: 1
							}, 8, ["type"])
						]), (0, vue.createElementVNode)("div", _hoisted_25, [(0, vue.createElementVNode)("div", _hoisted_26, [
							(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
								modelValue: (0, vue.unref)(config).watch.useTargetRounds,
								"onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => (0, vue.unref)(config).watch.useTargetRounds = $event),
								size: "small",
								"inactive-text": "跟随每日上限",
								"active-text": "完成目标轮次"
							}, null, 8, ["modelValue"]),
							(0, vue.createVNode)((0, vue.unref)(ElInputNumber), {
								modelValue: (0, vue.unref)(config).watch.targetRounds,
								"onUpdate:modelValue": _cache[22] || (_cache[22] = ($event) => (0, vue.unref)(config).watch.targetRounds = $event),
								class: "blth-live__round-input",
								size: "small",
								min: 1,
								step: 1,
								"step-strictly": "",
								controls: false,
								disabled: !(0, vue.unref)(config).watch.useTargetRounds
							}, null, 8, ["modelValue", "disabled"]),
							_cache[33] || (_cache[33] = (0, vue.createElementVNode)("span", null, "轮", -1)),
							(0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.LiveTasks.medalTasks.rounds }, null, 8, ["item"])
						])])]),
						_cache[34] || (_cache[34] = (0, vue.createElementVNode)("div", { class: "blth-note" }, [
							(0, vue.createTextVNode)(" 粉丝团任务相关信息可在 "),
							(0, vue.createElementVNode)("a", {
								class: "blth-link",
								rel: "noreferrer",
								href: "https://link.bilibili.com/p/help/index#/audience-fans-medal",
								target: "_blank"
							}, "帮助中心"),
							(0, vue.createTextVNode)(" 查看。 ")
						], -1)),
						(0, vue.createVNode)(MedalManagerModal_default, {
							modelValue: medalManagerVisible.value,
							"onUpdate:modelValue": _cache[23] || (_cache[23] = ($event) => medalManagerVisible.value = $event)
						}, null, 8, ["modelValue"]),
						(0, vue.createVNode)(DanmuPoolModal_default, {
							modelValue: danmuPoolVisible.value,
							"onUpdate:modelValue": _cache[24] || (_cache[24] = ($event) => danmuPoolVisible.value = $event),
							"initial-task": danmuPoolInitialTask.value
						}, null, 8, ["modelValue", "initial-task"])
					]);
				};
			}
		}), [["__scopeId", "data-v-9eb4ed5d"]]);
		var _hoisted_1$4 = { class: "blth-section" };
		var _hoisted_2$4 = { class: "blth-card" };
		var _hoisted_3$4 = { class: "blth-row" };
		var _hoisted_4$3 = { class: "blth-row" };
		var _hoisted_5$2 = { class: "blth-row" };
		var OtherTasksView_default = (0, vue.defineComponent)({
			__name: "OtherTasksView",
			setup(__props) {
				const moduleStore = useModuleStore();
				const config = moduleStore.moduleConfig.DailyTasks.OtherTasks;
				const status = moduleStore.moduleStatus.DailyTasks.OtherTasks;
				const reset = moduleStore.moduleReset.DailyTasks.OtherTasks;
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$4, [(0, vue.createElementVNode)("div", _hoisted_2$4, [
						(0, vue.createElementVNode)("div", _hoisted_3$4, [
							(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
								modelValue: (0, vue.unref)(config).silverToCoin.enabled,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(config).silverToCoin.enabled = $event),
								"active-text": "银瓜子换硬币"
							}, null, 8, ["modelValue"]),
							(0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.OtherTasks.silverToCoin }, null, 8, ["item"]),
							(0, vue.createVNode)(UiTaskStatus_default, {
								status: (0, vue.unref)(status).silverToCoin,
								onClick: (0, vue.unref)(reset).silverToCoin
							}, null, 8, ["status", "onClick"])
						]),
						(0, vue.createElementVNode)("div", _hoisted_4$3, [
							(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
								modelValue: (0, vue.unref)(config).coinToSilver.enabled,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(config).coinToSilver.enabled = $event),
								"active-text": "硬币换银瓜子"
							}, null, 8, ["modelValue"]),
							_cache[4] || (_cache[4] = (0, vue.createElementVNode)("span", null, "花费硬币", -1)),
							(0, vue.createVNode)((0, vue.unref)(ElSelect), {
								modelValue: (0, vue.unref)(config).coinToSilver.num,
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(config).coinToSilver.num = $event),
								size: "small",
								style: { "width": "72px" }
							}, {
								default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(50, (i) => {
									return (0, vue.createVNode)((0, vue.unref)(ElOption), {
										key: i,
										label: i,
										value: i
									}, null, 8, ["label", "value"]);
								}), 64))]),
								_: 1
							}, 8, ["modelValue"]),
							_cache[5] || (_cache[5] = (0, vue.createElementVNode)("span", null, "个", -1)),
							(0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.OtherTasks.coinToSilver }, null, 8, ["item"]),
							(0, vue.createVNode)(UiTaskStatus_default, {
								status: (0, vue.unref)(status).coinToSilver,
								onClick: (0, vue.unref)(reset).coinToSilver
							}, null, 8, ["status", "onClick"])
						]),
						(0, vue.createElementVNode)("div", _hoisted_5$2, [
							(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
								modelValue: (0, vue.unref)(config).getYearVipPrivilege.enabled,
								"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => (0, vue.unref)(config).getYearVipPrivilege.enabled = $event),
								"active-text": "领取年度大会员权益"
							}, null, 8, ["modelValue"]),
							(0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).DailyTasks.OtherTasks.getYearVipPrivilege }, null, 8, ["item"]),
							(0, vue.createVNode)(UiTaskStatus_default, {
								status: (0, vue.unref)(status).getYearVipPrivilege,
								onClick: (0, vue.unref)(reset).getYearVipPrivilege
							}, null, 8, ["status", "onClick"])
						])
					])]);
				};
			}
		});
		var _hoisted_1$3 = { class: "blth-section" };
		var _hoisted_2$3 = { class: "blth-card" };
		var _hoisted_3$3 = { class: "blth-row" };
		var _hoisted_4$2 = { class: "blth-row" };
		var _hoisted_5$1 = { class: "blth-row" };
		var _hoisted_6$1 = { class: "blth-row" };
		var _hoisted_7$1 = { class: "blth-row" };
		var EnhanceExperienceView_default = (0, vue.defineComponent)({
			__name: "EnhanceExperienceView",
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
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$3, [(0, vue.createElementVNode)("div", _hoisted_2$3, [
						(0, vue.createElementVNode)("div", _hoisted_3$3, [
							(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
								modelValue: (0, vue.unref)(config).switchLiveStreamQuality.enabled,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(config).switchLiveStreamQuality.enabled = $event),
								"active-text": "自动切换画质"
							}, null, 8, ["modelValue"]),
							(0, vue.createVNode)((0, vue.unref)(ElSelect), {
								modelValue: (0, vue.unref)(config).switchLiveStreamQuality.qualityDesc,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(config).switchLiveStreamQuality.qualityDesc = $event),
								size: "small",
								style: { "width": "136px" }
							}, {
								default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(qualityDescList, (desc) => {
									return (0, vue.createVNode)((0, vue.unref)(ElOption), {
										key: desc,
										label: desc,
										value: desc
									}, null, 8, ["label", "value"]);
								}), 64))]),
								_: 1
							}, 8, ["modelValue"]),
							(0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).EnhanceExperience.switchLiveStreamQuality }, null, 8, ["item"])
						]),
						(0, vue.createElementVNode)("div", _hoisted_4$2, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
							modelValue: (0, vue.unref)(config).banp2p.enabled,
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(config).banp2p.enabled = $event),
							"active-text": "禁用P2P"
						}, null, 8, ["modelValue"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).EnhanceExperience.banp2p }, null, 8, ["item"])]),
						(0, vue.createElementVNode)("div", _hoisted_5$1, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
							modelValue: (0, vue.unref)(config).noReport.enabled,
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => (0, vue.unref)(config).noReport.enabled = $event),
							"active-text": "拦截日志数据上报"
						}, null, 8, ["modelValue"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).EnhanceExperience.noReport }, null, 8, ["item"])]),
						(0, vue.createElementVNode)("div", _hoisted_6$1, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
							modelValue: (0, vue.unref)(config).noSleep.enabled,
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => (0, vue.unref)(config).noSleep.enabled = $event),
							"active-text": "屏蔽挂机检测"
						}, null, 8, ["modelValue"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).EnhanceExperience.noSleep }, null, 8, ["item"])]),
						(0, vue.createElementVNode)("div", _hoisted_7$1, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
							modelValue: (0, vue.unref)(config).invisibility.enabled,
							"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => (0, vue.unref)(config).invisibility.enabled = $event),
							"active-text": "隐身入场"
						}, null, 8, ["modelValue"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).EnhanceExperience.invisibility }, null, 8, ["item"])])
					])]);
				};
			}
		});
		var _hoisted_1$2 = { class: "blth-section" };
		var _hoisted_2$2 = { class: "blth-card" };
		var _hoisted_3$2 = { class: "blth-row" };
		var _hoisted_4$1 = { class: "blth-row" };
		var _hoisted_5 = { class: "blth-row" };
		var _hoisted_6 = { class: "blth-row" };
		var _hoisted_7 = { class: "blth-row" };
		var _hoisted_8 = { class: "blth-row" };
		var _hoisted_9 = { class: "blth-row" };
		var _hoisted_10 = { class: "blth-row" };
		var _hoisted_11 = { class: "blth-row" };
		var _hoisted_12 = { class: "blth-row" };
		var RemoveElementView_default = (0, vue.defineComponent)({
			__name: "RemoveElementView",
			setup(__props) {
				const config = useModuleStore().moduleConfig.RemoveElement;
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$2, [(0, vue.createElementVNode)("div", _hoisted_2$2, [
						(0, vue.createElementVNode)("div", _hoisted_3$2, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
							modelValue: (0, vue.unref)(config).removePKBox.enabled,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(config).removePKBox.enabled = $event),
							"active-text": "移除大乱斗元素"
						}, null, 8, ["modelValue"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).RemoveElement.removePKBox }, null, 8, ["item"])]),
						(0, vue.createElementVNode)("div", _hoisted_4$1, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
							modelValue: (0, vue.unref)(config).removeLiveWaterMark.enabled,
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(config).removeLiveWaterMark.enabled = $event),
							"active-text": "移除直播间水印"
						}, null, 8, ["modelValue"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).RemoveElement.removeLiveWaterMark }, null, 8, ["item"])]),
						(0, vue.createElementVNode)("div", _hoisted_5, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
							modelValue: (0, vue.unref)(config).removeShopPopover.enabled,
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(config).removeShopPopover.enabled = $event),
							"active-text": "移除直播间小橙车弹窗"
						}, null, 8, ["modelValue"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).RemoveElement.removeShopPopover }, null, 8, ["item"])]),
						(0, vue.createElementVNode)("div", _hoisted_6, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
							modelValue: (0, vue.unref)(config).removeGameParty.enabled,
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => (0, vue.unref)(config).removeGameParty.enabled = $event),
							"active-text": "移除直播间幻星派对标志"
						}, null, 8, ["modelValue"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).RemoveElement.removeGameParty }, null, 8, ["item"])]),
						(0, vue.createElementVNode)("div", _hoisted_7, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
							modelValue: (0, vue.unref)(config).removeGiftPopover.enabled,
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => (0, vue.unref)(config).removeGiftPopover.enabled = $event),
							"active-text": "移除礼物赠送提示弹窗"
						}, null, 8, ["modelValue"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).RemoveElement.removeGiftPopover }, null, 8, ["item"])]),
						(0, vue.createElementVNode)("div", _hoisted_8, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
							modelValue: (0, vue.unref)(config).removeMicPopover.enabled,
							"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => (0, vue.unref)(config).removeMicPopover.enabled = $event),
							"active-text": "移除连麦状态提示"
						}, null, 8, ["modelValue"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).RemoveElement.removeMicPopover }, null, 8, ["item"])]),
						(0, vue.createElementVNode)("div", _hoisted_9, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
							modelValue: (0, vue.unref)(config).removeComboCard.enabled,
							"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => (0, vue.unref)(config).removeComboCard.enabled = $event),
							"active-text": "移除直播间相同弹幕连续提示"
						}, null, 8, ["modelValue"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).RemoveElement.removeComboCard }, null, 8, ["item"])]),
						(0, vue.createElementVNode)("div", _hoisted_10, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
							modelValue: (0, vue.unref)(config).removeHeaderStuff.enabled,
							"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => (0, vue.unref)(config).removeHeaderStuff.enabled = $event),
							"active-text": "移除直播画面上方杂项"
						}, null, 8, ["modelValue"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).RemoveElement.removeHeaderStuff }, null, 8, ["item"])]),
						(0, vue.createElementVNode)("div", _hoisted_11, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
							modelValue: (0, vue.unref)(config).removeFlipView.enabled,
							"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => (0, vue.unref)(config).removeFlipView.enabled = $event),
							"active-text": "移除礼物栏下方广告"
						}, null, 8, ["modelValue"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).RemoveElement.removeFlipView }, null, 8, ["item"])]),
						(0, vue.createElementVNode)("div", _hoisted_12, [(0, vue.createVNode)((0, vue.unref)(ElSwitch), {
							modelValue: (0, vue.unref)(config).removeLiveMosaic.enabled,
							"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => (0, vue.unref)(config).removeLiveMosaic.enabled = $event),
							"active-text": "移除直播间马赛克"
						}, null, 8, ["modelValue"]), (0, vue.createVNode)(UiInfoButton_default, { item: (0, vue.unref)(helpInfo).RemoveElement.removeLiveMosaic }, null, 8, ["item"])])
					])]);
				};
			}
		});
		var _hoisted_1$1 = { class: "blth-section" };
		var _hoisted_2$1 = { class: "blth-card" };
		var _hoisted_3$1 = { class: "blth-row" };
		var ScriptSettingsView_default = _plugin_vue_export_helper_default$1((0, vue.defineComponent)({
			__name: "ScriptSettingsView",
			setup(__props) {
				const uiConfig = useUIStore().uiConfig;
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$1, [(0, vue.createElementVNode)("div", _hoisted_2$1, [(0, vue.createElementVNode)("div", _hoisted_3$1, [
						_cache[1] || (_cache[1] = (0, vue.createElementVNode)("span", { class: "blth-settings__label" }, "控制面板宽度", -1)),
						(0, vue.createVNode)((0, vue.unref)(ElSlider), {
							modelValue: (0, vue.unref)(uiConfig).panelWidthPercent,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(uiConfig).panelWidthPercent = $event),
							min: 30,
							max: 60,
							step: 1,
							class: "blth-settings__slider"
						}, null, 8, ["modelValue"]),
						(0, vue.createVNode)((0, vue.unref)(ElTag), {
							size: "small",
							type: "info"
						}, {
							default: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(uiConfig).panelWidthPercent) + "%", 1)]),
							_: 1
						})
					])])]);
				};
			}
		}), [["__scopeId", "data-v-2d5b4fc3"]]);
		var PanelMain_default = _plugin_vue_export_helper_default$1((0, vue.defineComponent)({
			__name: "PanelMain",
			setup(__props) {
				const uiStore = useUIStore();
				const viewMap = {
					MainSiteTasks: MainSiteTasksView_default,
					LiveTasks: LiveTasksView_default,
					OtherTasks: OtherTasksView_default,
					EnhanceExperience: EnhanceExperienceView_default,
					RemoveElement: RemoveElementView_default,
					ScriptSettings: ScriptSettingsView_default
				};
				const currentView = (0, vue.computed)(() => viewMap[uiStore.uiConfig.activeMenuIndex] ?? MainSiteTasksView_default);
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createBlock)(vue.Transition, {
						name: "blth-view-fade",
						mode: "out-in"
					}, {
						default: (0, vue.withCtx)(() => [((0, vue.openBlock)(), (0, vue.createBlock)(vue.KeepAlive, null, [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(currentView.value), { key: (0, vue.unref)(uiStore).uiConfig.activeMenuIndex }))], 1024))]),
						_: 1
					});
				};
			}
		}), [["__scopeId", "data-v-37851a33"]]);
		var _hoisted_1 = { class: "blth-panel__header" };
		var _hoisted_2 = { class: "blth-panel__body" };
		var _hoisted_3 = { class: "blth-panel__aside" };
		var _hoisted_4 = { class: "blth-panel__main" };
		var App_default = _plugin_vue_export_helper_default$1((0, vue.defineComponent)({
			__name: "App",
			setup(__props) {
				const uiStore = useUIStore();
				const logger = new Logger("UI_App");
				const isShowPanel = uiStore.uiConfig.isShowPanel;
				uiStore.uiConfig.isShowPanel = false;
				let button = null;
				let buttonAnchor = null;
				let buttonAnchorObserver = null;
				let domObserver = null;
				const keydownCleanups = [];
				function updateButtonPosition() {
					if (!button || !buttonAnchor) return;
					button.style.left = `${buttonAnchor.offsetLeft + buttonAnchor.offsetWidth + 15}px`;
				}
				function syncLivePlayerRect() {
					if (!livePlayer) return;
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
				const throttleButtonOnClick = lodashShim.throttle(buttonOnClick, 300);
				function bindAltBHotkey(target) {
					const handler = (event) => {
						const keyEvent = event;
						if (!keyEvent.altKey || keyEvent.ctrlKey || keyEvent.metaKey || keyEvent.shiftKey || keyEvent.key.toLowerCase() !== "b") return;
						const el = keyEvent.target;
						if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable)) return;
						keyEvent.preventDefault();
						throttleButtonOnClick();
					};
					target.addEventListener("keydown", handler);
					keydownCleanups.push(() => target.removeEventListener("keydown", handler));
				}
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
						buttonAnchorObserver = new ResizeObserver(() => updateButtonPosition());
						buttonAnchorObserver.observe(buttonAnchor);
					}).catch((e) => logger.error(e));
					if (!isSelfTopFrame()) {
						const topEl = topFrameDocumentElement();
						if (topEl) bindAltBHotkey(topEl);
					}
					bindAltBHotkey(document);
					window.addEventListener("resize", syncLivePlayerRect);
					domObserver = new MutationObserver(() => syncLivePlayerRect());
					domObserver.observe(document.body, { attributes: true });
					domObserver.observe(document.documentElement, { attributes: true });
					if (isShowPanel) uiStore.uiConfig.isShowPanel = true;
				} else logger.error("livePlayer not found");
				(0, vue.onBeforeUnmount)(() => {
					window.removeEventListener("resize", syncLivePlayerRect);
					buttonAnchorObserver?.disconnect();
					domObserver?.disconnect();
					keydownCleanups.forEach((cleanup) => cleanup());
				});
				return (_ctx, _cache) => {
					return (0, vue.openBlock)(), (0, vue.createBlock)(vue.Transition, {
						name: "blth-panel-collapse",
						persisted: ""
					}, {
						default: (0, vue.withCtx)(() => [(0, vue.withDirectives)((0, vue.createElementVNode)("section", {
							style: (0, vue.normalizeStyle)((0, vue.unref)(uiStore).panelStyle),
							class: "blth-panel"
						}, [(0, vue.createElementVNode)("header", _hoisted_1, [(0, vue.createVNode)(PanelHeader_default)]), (0, vue.createElementVNode)("div", _hoisted_2, [(0, vue.createElementVNode)("aside", _hoisted_3, [(0, vue.createVNode)(PanelAside_default)]), (0, vue.createElementVNode)("main", _hoisted_4, [(0, vue.createVNode)(PanelMain_default)])])], 4), [[vue.vShow, (0, vue.unref)(uiStore).uiConfig.isShowPanel]])]),
						_: 1
					});
				};
			}
		}), [["__scopeId", "data-v-027f1b31"]]);
		_css(":root{--el-color-white:#fff;--el-color-black:#000;--el-color-primary-rgb:64, 158, 255;--el-color-success-rgb:103, 194, 58;--el-color-warning-rgb:230, 162, 60;--el-color-danger-rgb:245, 108, 108;--el-color-error-rgb:245, 108, 108;--el-color-info-rgb:144, 147, 153;--el-font-size-extra-large:20px;--el-font-size-large:18px;--el-font-size-medium:16px;--el-font-size-base:14px;--el-font-size-small:13px;--el-font-size-extra-small:12px;--el-font-family:\"Helvetica Neue\", Helvetica, \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", \"微软雅黑\", Arial, sans-serif;--el-font-weight-primary:500;--el-font-line-height-primary:24px;--el-index-normal:1;--el-index-top:1000;--el-index-popper:2000;--el-border-radius-base:4px;--el-border-radius-small:2px;--el-border-radius-round:20px;--el-border-radius-circle:100%;--el-transition-duration:.3s;--el-transition-duration-fast:.2s;--el-transition-function-ease-in-out-bezier:cubic-bezier(.645, .045, .355, 1);--el-transition-function-fast-bezier:cubic-bezier(.23, 1, .32, 1);--el-transition-all:all var(--el-transition-duration) var(--el-transition-function-ease-in-out-bezier);--el-transition-fade:opacity var(--el-transition-duration) var(--el-transition-function-fast-bezier);--el-transition-md-fade:transform var(--el-transition-duration) var(--el-transition-function-fast-bezier), opacity var(--el-transition-duration) var(--el-transition-function-fast-bezier);--el-transition-fade-linear:opacity var(--el-transition-duration-fast) linear;--el-transition-border:border-color var(--el-transition-duration-fast) var(--el-transition-function-ease-in-out-bezier);--el-transition-box-shadow:box-shadow var(--el-transition-duration-fast) var(--el-transition-function-ease-in-out-bezier);--el-transition-color:color var(--el-transition-duration-fast) var(--el-transition-function-ease-in-out-bezier);--el-component-size-large:40px;--el-component-size:32px;--el-component-size-small:24px;--lightningcss-light:initial;--lightningcss-dark: ;--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light;--el-color-primary:#409eff;--el-color-primary-light-3:#79bbff;--el-color-primary-light-5:#a0cfff;--el-color-primary-light-7:#c6e2ff;--el-color-primary-light-8:#d9ecff;--el-color-primary-light-9:#ecf5ff;--el-color-primary-dark-2:#337ecc;--el-color-success:#67c23a;--el-color-success-light-3:#95d475;--el-color-success-light-5:#b3e19d;--el-color-success-light-7:#d1edc4;--el-color-success-light-8:#e1f3d8;--el-color-success-light-9:#f0f9eb;--el-color-success-dark-2:#529b2e;--el-color-warning:#e6a23c;--el-color-warning-light-3:#eebe77;--el-color-warning-light-5:#f3d19e;--el-color-warning-light-7:#f8e3c5;--el-color-warning-light-8:#faecd8;--el-color-warning-light-9:#fdf6ec;--el-color-warning-dark-2:#b88230;--el-color-danger:#f56c6c;--el-color-danger-light-3:#f89898;--el-color-danger-light-5:#fab6b6;--el-color-danger-light-7:#fcd3d3;--el-color-danger-light-8:#fde2e2;--el-color-danger-light-9:#fef0f0;--el-color-danger-dark-2:#c45656;--el-color-error:#f56c6c;--el-color-error-light-3:#f89898;--el-color-error-light-5:#fab6b6;--el-color-error-light-7:#fcd3d3;--el-color-error-light-8:#fde2e2;--el-color-error-light-9:#fef0f0;--el-color-error-dark-2:#c45656;--el-color-info:#909399;--el-color-info-light-3:#b1b3b8;--el-color-info-light-5:#c8c9cc;--el-color-info-light-7:#dedfe0;--el-color-info-light-8:#e9e9eb;--el-color-info-light-9:#f4f4f5;--el-color-info-dark-2:#73767a;--el-bg-color:#fff;--el-bg-color-page:#f2f3f5;--el-bg-color-overlay:#fff;--el-text-color-primary:#303133;--el-text-color-regular:#606266;--el-text-color-secondary:#909399;--el-text-color-placeholder:#a8abb2;--el-text-color-disabled:#c0c4cc;--el-border-color:#dcdfe6;--el-border-color-light:#e4e7ed;--el-border-color-lighter:#ebeef5;--el-border-color-extra-light:#f2f6fc;--el-border-color-dark:#d4d7de;--el-border-color-darker:#cdd0d6;--el-fill-color:#f0f2f5;--el-fill-color-light:#f5f7fa;--el-fill-color-lighter:#fafafa;--el-fill-color-extra-light:#fafcff;--el-fill-color-dark:#ebedf0;--el-fill-color-darker:#e6e8eb;--el-fill-color-blank:#fff;--el-box-shadow:0px 12px 32px 4px #0000000a, 0px 8px 20px #00000014;--el-box-shadow-light:0px 0px 12px #0000001f;--el-box-shadow-lighter:0px 0px 6px #0000001f;--el-box-shadow-dark:0px 16px 48px 16px #00000014, 0px 12px 32px #0000001f, 0px 8px 16px -8px #00000029;--el-disabled-bg-color:var(--el-fill-color-light);--el-disabled-text-color:var(--el-text-color-placeholder);--el-disabled-border-color:var(--el-border-color-light);--el-overlay-color:#000c;--el-overlay-color-light:#000000b3;--el-overlay-color-lighter:#00000080;--el-mask-color:#ffffffe6;--el-mask-color-extra-light:#ffffff4d;--el-border-width:1px;--el-border-style:solid;--el-border-color-hover:var(--el-text-color-disabled);--el-border:var(--el-border-width) var(--el-border-style) var(--el-border-color);--el-svg-monochrome-grey:var(--el-border-color)}.fade-in-linear-enter-active,.fade-in-linear-leave-active{transition:var(--el-transition-fade-linear)}.fade-in-linear-enter-from,.fade-in-linear-leave-to{opacity:0}.el-fade-in-linear-enter-active,.el-fade-in-linear-leave-active{transition:var(--el-transition-fade-linear)}.el-fade-in-linear-enter-from,.el-fade-in-linear-leave-to{opacity:0}.el-fade-in-enter-active,.el-fade-in-leave-active{transition:all var(--el-transition-duration) cubic-bezier(.55, 0, .1, 1)}.el-fade-in-enter-from,.el-fade-in-leave-active{opacity:0}.el-zoom-in-center-enter-active,.el-zoom-in-center-leave-active{transition:all var(--el-transition-duration) cubic-bezier(.55, 0, .1, 1)}.el-zoom-in-center-enter-from,.el-zoom-in-center-leave-active{opacity:0;transform:scaleX(0)}.el-zoom-in-top-enter-active,.el-zoom-in-top-leave-active{opacity:1;transition:var(--el-transition-md-fade);transform-origin:top;transform:scaleY(1)}.el-zoom-in-top-enter-active[data-popper-placement^=top],.el-zoom-in-top-leave-active[data-popper-placement^=top]{transform-origin:bottom}.el-zoom-in-top-enter-from,.el-zoom-in-top-leave-active{opacity:0;transform:scaleY(0)}.el-zoom-in-bottom-enter-active,.el-zoom-in-bottom-leave-active{opacity:1;transition:var(--el-transition-md-fade);transform-origin:bottom;transform:scaleY(1)}.el-zoom-in-bottom-enter-from,.el-zoom-in-bottom-leave-active{opacity:0;transform:scaleY(0)}.el-zoom-in-left-enter-active,.el-zoom-in-left-leave-active{opacity:1;transition:var(--el-transition-md-fade);transform-origin:0 0;transform:scale(1)}.el-zoom-in-left-enter-from,.el-zoom-in-left-leave-active{opacity:0;transform:scale(.45)}.collapse-transition{transition:var(--el-transition-duration) height ease-in-out, var(--el-transition-duration) padding-top ease-in-out, var(--el-transition-duration) padding-bottom ease-in-out}.el-collapse-transition-leave-active,.el-collapse-transition-enter-active{transition:var(--el-transition-duration) max-height ease-in-out, var(--el-transition-duration) padding-top ease-in-out, var(--el-transition-duration) padding-bottom ease-in-out}.horizontal-collapse-transition{transition:var(--el-transition-duration) width ease-in-out, var(--el-transition-duration) padding-left ease-in-out, var(--el-transition-duration) padding-right ease-in-out}.el-list-enter-active,.el-list-leave-active{transition:all 1s}.el-list-enter-from,.el-list-leave-to{opacity:0;transform:translateY(-30px)}.el-list-leave-active{position:absolute!important}.el-opacity-transition{transition:opacity var(--el-transition-duration) cubic-bezier(.55, 0, .1, 1)}.el-icon--right{margin-left:5px}.el-icon--left{margin-right:5px}@keyframes rotating{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.el-icon{--color:inherit;fill:currentColor;width:1em;height:1em;color:var(--color);line-height:1em;font-size:inherit;justify-content:center;align-items:center;display:inline-flex;position:relative}.el-icon.is-loading{animation:2s linear infinite rotating}.el-icon svg{width:1em;height:1em}");
		_css(".el-switch{--el-switch-on-color:var(--el-color-primary);--el-switch-off-color:var(--el-border-color);vertical-align:middle;align-items:center;height:32px;font-size:14px;line-height:20px;display:inline-flex;position:relative}.el-switch.is-disabled .el-switch__core,.el-switch.is-disabled .el-switch__label{cursor:not-allowed}.el-switch__label{transition:var(--el-transition-duration-fast);cursor:pointer;vertical-align:middle;height:20px;color:var(--el-text-color-primary);font-size:14px;font-weight:500;display:inline-block}.el-switch__label.is-active{color:var(--el-color-primary)}.el-switch__label--left{margin-right:10px}.el-switch__label--right{margin-left:10px}.el-switch__label *{font-size:14px;line-height:1;display:inline-block}.el-switch__label .el-icon{height:inherit}.el-switch__label .el-icon svg{vertical-align:middle}.el-switch__input{opacity:0;width:0;height:0;margin:0;position:absolute}.el-switch__input:focus-visible~.el-switch__core{outline:2px solid var(--el-switch-on-color);outline-offset:1px}.el-switch__core{border:1px solid var(--el-switch-border-color,var(--el-switch-off-color));box-sizing:border-box;background:var(--el-switch-off-color);cursor:pointer;min-width:40px;height:20px;transition:border-color var(--el-transition-duration), background-color var(--el-transition-duration);border-radius:10px;outline:none;align-items:center;display:inline-flex;position:relative}.el-switch__core .el-switch__inner{width:100%;transition:all var(--el-transition-duration);justify-content:center;align-items:center;height:16px;padding:0 4px 0 18px;display:flex;overflow:hidden}.el-switch__core .el-switch__inner-wrapper{color:var(--el-color-white);-webkit-user-select:none;user-select:none;text-overflow:ellipsis;white-space:nowrap;align-items:center;font-size:12px;display:flex;overflow:hidden}.el-switch__core .el-switch__action{border-radius:var(--el-border-radius-circle);transition:all var(--el-transition-duration);background-color:var(--el-color-white);width:16px;height:16px;color:var(--el-switch-off-color);justify-content:center;align-items:center;display:flex;position:absolute;left:1px}.el-switch.is-checked .el-switch__core{border-color:var(--el-switch-border-color,var(--el-switch-on-color));background-color:var(--el-switch-on-color)}.el-switch.is-checked .el-switch__core .el-switch__action{color:var(--el-switch-on-color);left:calc(100% - 17px)}.el-switch.is-checked .el-switch__core .el-switch__inner{padding:0 18px 0 4px}.el-switch.is-disabled{opacity:.6}.el-switch--wide .el-switch__label.el-switch__label--left span{left:10px}.el-switch--wide .el-switch__label.el-switch__label--right span{right:10px}.el-switch .label-fade-enter-from,.el-switch .label-fade-leave-active{opacity:0}.el-switch--large{height:40px;font-size:14px;line-height:24px}.el-switch--large .el-switch__label{height:24px;font-size:14px}.el-switch--large .el-switch__label *{font-size:14px}.el-switch--large .el-switch__core{border-radius:12px;min-width:50px;height:24px}.el-switch--large .el-switch__core .el-switch__inner{height:20px;padding:0 6px 0 22px}.el-switch--large .el-switch__core .el-switch__action{width:20px;height:20px}.el-switch--large.is-checked .el-switch__core .el-switch__action{left:calc(100% - 21px)}.el-switch--large.is-checked .el-switch__core .el-switch__inner{padding:0 22px 0 6px}.el-switch--small{height:24px;font-size:12px;line-height:16px}.el-switch--small .el-switch__label{height:16px;font-size:12px}.el-switch--small .el-switch__label *{font-size:12px}.el-switch--small .el-switch__core{border-radius:8px;min-width:30px;height:16px}.el-switch--small .el-switch__core .el-switch__inner{height:12px;padding:0 2px 0 14px}.el-switch--small .el-switch__core .el-switch__action{width:12px;height:12px}.el-switch--small.is-checked .el-switch__core .el-switch__action{left:calc(100% - 13px)}.el-switch--small.is-checked .el-switch__core .el-switch__inner{padding:0 14px 0 2px}");
		_css(".el-button{--el-button-font-weight:var(--el-font-weight-primary);--el-button-border-color:var(--el-border-color);--el-button-bg-color:var(--el-fill-color-blank);--el-button-text-color:var(--el-text-color-regular);--el-button-disabled-text-color:var(--el-disabled-text-color);--el-button-disabled-bg-color:var(--el-fill-color-blank);--el-button-disabled-border-color:var(--el-border-color-light);--el-button-divide-border-color:#ffffff80;--el-button-hover-text-color:var(--el-color-primary);--el-button-hover-bg-color:var(--el-color-primary-light-9);--el-button-hover-border-color:var(--el-color-primary-light-7);--el-button-active-text-color:var(--el-button-hover-text-color);--el-button-active-border-color:var(--el-color-primary);--el-button-active-bg-color:var(--el-button-hover-bg-color);--el-button-outline-color:var(--el-color-primary-light-5);--el-button-hover-link-text-color:var(--el-text-color-secondary);--el-button-active-color:var(--el-text-color-primary);white-space:nowrap;cursor:pointer;height:32px;color:var(--el-button-text-color);text-align:center;box-sizing:border-box;line-height:1;font-weight:var(--el-button-font-weight);-webkit-user-select:none;user-select:none;vertical-align:middle;-webkit-appearance:none;background-color:var(--el-button-bg-color);border:var(--el-border);border-color:var(--el-button-border-color);outline:none;justify-content:center;align-items:center;transition:all .1s;display:inline-flex}.el-button:hover{color:var(--el-button-hover-text-color);border-color:var(--el-button-hover-border-color);background-color:var(--el-button-hover-bg-color);outline:none}.el-button:active{color:var(--el-button-active-text-color);border-color:var(--el-button-active-border-color);background-color:var(--el-button-active-bg-color);outline:none}.el-button:focus-visible{outline:2px solid var(--el-button-outline-color);outline-offset:1px;transition:outline-offset,outline}.el-button>span{align-items:center;display:inline-flex}.el-button+.el-button{margin-left:12px}.el-button{font-size:var(--el-font-size-base);border-radius:var(--el-border-radius-base);padding:8px 15px}.el-button.is-round{padding:8px 15px}.el-button::-moz-focus-inner{border:0}.el-button [class*=el-icon]+span{margin-left:6px}.el-button [class*=el-icon] svg{vertical-align:bottom}.el-button.is-plain{--el-button-hover-text-color:var(--el-color-primary);--el-button-hover-bg-color:var(--el-fill-color-blank);--el-button-hover-border-color:var(--el-color-primary)}.el-button.is-active{color:var(--el-button-active-text-color);border-color:var(--el-button-active-border-color);background-color:var(--el-button-active-bg-color);outline:none}.el-button.is-disabled,.el-button.is-disabled:hover{color:var(--el-button-disabled-text-color);cursor:not-allowed;background-image:none;background-color:var(--el-button-disabled-bg-color);border-color:var(--el-button-disabled-border-color)}.el-button.is-loading{pointer-events:none;position:relative}.el-button.is-loading:before{z-index:1;pointer-events:none;content:\"\";border-radius:inherit;background-color:var(--el-mask-color-extra-light);position:absolute;inset:-1px}.el-button.is-round{border-radius:var(--el-border-radius-round)}.el-button.is-dashed{--el-button-hover-text-color:var(--el-color-primary);--el-button-hover-bg-color:var(--el-fill-color-blank);--el-button-hover-border-color:var(--el-color-primary);border-style:dashed}.el-button.is-circle{border-radius:50%;width:32px;padding:8px}.el-button.is-text{color:var(--el-button-text-color);background-color:#0000;border:0 solid #0000}.el-button.is-text.is-disabled{color:var(--el-button-disabled-text-color);background-color:#0000!important}.el-button.is-text:not(.is-disabled):hover{background-color:var(--el-fill-color-light)}.el-button.is-text:not(.is-disabled):focus-visible{outline:2px solid var(--el-button-outline-color);outline-offset:1px;transition:outline-offset,outline}.el-button.is-text:not(.is-disabled):active{background-color:var(--el-fill-color)}.el-button.is-text:not(.is-disabled).is-has-bg{background-color:var(--el-fill-color-light)}.el-button.is-text:not(.is-disabled).is-has-bg:hover{background-color:var(--el-fill-color)}.el-button.is-text:not(.is-disabled).is-has-bg:active{background-color:var(--el-fill-color-dark)}.el-button__text--expand{letter-spacing:.3em;margin-right:-.3em}.el-button.is-link{color:var(--el-button-text-color);background:0 0;border-color:#0000;height:auto;padding:2px}.el-button.is-link:hover{color:var(--el-button-hover-link-text-color)}.el-button.is-link.is-disabled{color:var(--el-button-disabled-text-color);background-color:#0000!important;border-color:#0000!important}.el-button.is-link:not(.is-disabled):hover{background-color:#0000;border-color:#0000}.el-button.is-link:not(.is-disabled):active{color:var(--el-button-active-color);background-color:#0000;border-color:#0000}.el-button--text{color:var(--el-color-primary);background:0 0;border-color:#0000;padding-left:0;padding-right:0}.el-button--text.is-disabled{color:var(--el-button-disabled-text-color);background-color:#0000!important;border-color:#0000!important}.el-button--text:not(.is-disabled):hover{color:var(--el-color-primary-light-3);background-color:#0000;border-color:#0000}.el-button--text:not(.is-disabled):active{color:var(--el-color-primary-dark-2);background-color:#0000;border-color:#0000}.el-button__link--expand{letter-spacing:.3em;margin-right:-.3em}.el-button--primary{--el-button-text-color:var(--el-color-white);--el-button-bg-color:var(--el-color-primary);--el-button-border-color:var(--el-color-primary);--el-button-outline-color:var(--el-color-primary-light-5);--el-button-active-color:var(--el-color-primary-dark-2);--el-button-hover-text-color:var(--el-color-white);--el-button-hover-link-text-color:var(--el-color-primary-light-5);--el-button-hover-bg-color:var(--el-color-primary-light-3);--el-button-hover-border-color:var(--el-color-primary-light-3);--el-button-active-bg-color:var(--el-color-primary-dark-2);--el-button-active-border-color:var(--el-color-primary-dark-2);--el-button-disabled-text-color:var(--el-color-white);--el-button-disabled-bg-color:var(--el-color-primary-light-5);--el-button-disabled-border-color:var(--el-color-primary-light-5)}.el-button--primary.is-plain,.el-button--primary.is-text,.el-button--primary.is-link{--el-button-text-color:var(--el-color-primary);--el-button-bg-color:var(--el-color-primary-light-9);--el-button-border-color:var(--el-color-primary-light-5);--el-button-hover-text-color:var(--el-color-white);--el-button-hover-bg-color:var(--el-color-primary);--el-button-hover-border-color:var(--el-color-primary);--el-button-active-text-color:var(--el-color-white)}.el-button--primary.is-plain.is-disabled,.el-button--primary.is-plain.is-disabled:hover,.el-button--primary.is-plain.is-disabled:focus,.el-button--primary.is-plain.is-disabled:active,.el-button--primary.is-text.is-disabled,.el-button--primary.is-text.is-disabled:hover,.el-button--primary.is-text.is-disabled:focus,.el-button--primary.is-text.is-disabled:active,.el-button--primary.is-link.is-disabled,.el-button--primary.is-link.is-disabled:hover,.el-button--primary.is-link.is-disabled:focus,.el-button--primary.is-link.is-disabled:active{color:var(--el-color-primary-light-5);background-color:var(--el-color-primary-light-9);border-color:var(--el-color-primary-light-8)}.el-button--primary.is-dashed{--el-button-text-color:var(--el-color-primary);--el-button-bg-color:var(--el-color-primary-light-9);--el-button-border-color:var(--el-color-primary-light-5);--el-button-hover-text-color:var(--el-color-primary);--el-button-hover-bg-color:var(--el-color-primary-light-9);--el-button-hover-border-color:var(--el-color-primary-light-3);--el-button-active-text-color:var(--el-color-primary-dark-2);--el-button-active-bg-color:var(--el-color-primary-light-9);--el-button-active-border-color:var(--el-color-primary-dark-2)}.el-button--primary.is-dashed.is-disabled,.el-button--primary.is-dashed.is-disabled:hover,.el-button--primary.is-dashed.is-disabled:focus,.el-button--primary.is-dashed.is-disabled:active{color:var(--el-color-primary-light-5);background-color:var(--el-color-primary-light-9);border-color:var(--el-color-primary-light-8)}.el-button--success{--el-button-text-color:var(--el-color-white);--el-button-bg-color:var(--el-color-success);--el-button-border-color:var(--el-color-success);--el-button-outline-color:var(--el-color-success-light-5);--el-button-active-color:var(--el-color-success-dark-2);--el-button-hover-text-color:var(--el-color-white);--el-button-hover-link-text-color:var(--el-color-success-light-5);--el-button-hover-bg-color:var(--el-color-success-light-3);--el-button-hover-border-color:var(--el-color-success-light-3);--el-button-active-bg-color:var(--el-color-success-dark-2);--el-button-active-border-color:var(--el-color-success-dark-2);--el-button-disabled-text-color:var(--el-color-white);--el-button-disabled-bg-color:var(--el-color-success-light-5);--el-button-disabled-border-color:var(--el-color-success-light-5)}.el-button--success.is-plain,.el-button--success.is-text,.el-button--success.is-link{--el-button-text-color:var(--el-color-success);--el-button-bg-color:var(--el-color-success-light-9);--el-button-border-color:var(--el-color-success-light-5);--el-button-hover-text-color:var(--el-color-white);--el-button-hover-bg-color:var(--el-color-success);--el-button-hover-border-color:var(--el-color-success);--el-button-active-text-color:var(--el-color-white)}.el-button--success.is-plain.is-disabled,.el-button--success.is-plain.is-disabled:hover,.el-button--success.is-plain.is-disabled:focus,.el-button--success.is-plain.is-disabled:active,.el-button--success.is-text.is-disabled,.el-button--success.is-text.is-disabled:hover,.el-button--success.is-text.is-disabled:focus,.el-button--success.is-text.is-disabled:active,.el-button--success.is-link.is-disabled,.el-button--success.is-link.is-disabled:hover,.el-button--success.is-link.is-disabled:focus,.el-button--success.is-link.is-disabled:active{color:var(--el-color-success-light-5);background-color:var(--el-color-success-light-9);border-color:var(--el-color-success-light-8)}.el-button--success.is-dashed{--el-button-text-color:var(--el-color-success);--el-button-bg-color:var(--el-color-success-light-9);--el-button-border-color:var(--el-color-success-light-5);--el-button-hover-text-color:var(--el-color-success);--el-button-hover-bg-color:var(--el-color-success-light-9);--el-button-hover-border-color:var(--el-color-success-light-3);--el-button-active-text-color:var(--el-color-success-dark-2);--el-button-active-bg-color:var(--el-color-success-light-9);--el-button-active-border-color:var(--el-color-success-dark-2)}.el-button--success.is-dashed.is-disabled,.el-button--success.is-dashed.is-disabled:hover,.el-button--success.is-dashed.is-disabled:focus,.el-button--success.is-dashed.is-disabled:active{color:var(--el-color-success-light-5);background-color:var(--el-color-success-light-9);border-color:var(--el-color-success-light-8)}.el-button--warning{--el-button-text-color:var(--el-color-white);--el-button-bg-color:var(--el-color-warning);--el-button-border-color:var(--el-color-warning);--el-button-outline-color:var(--el-color-warning-light-5);--el-button-active-color:var(--el-color-warning-dark-2);--el-button-hover-text-color:var(--el-color-white);--el-button-hover-link-text-color:var(--el-color-warning-light-5);--el-button-hover-bg-color:var(--el-color-warning-light-3);--el-button-hover-border-color:var(--el-color-warning-light-3);--el-button-active-bg-color:var(--el-color-warning-dark-2);--el-button-active-border-color:var(--el-color-warning-dark-2);--el-button-disabled-text-color:var(--el-color-white);--el-button-disabled-bg-color:var(--el-color-warning-light-5);--el-button-disabled-border-color:var(--el-color-warning-light-5)}.el-button--warning.is-plain,.el-button--warning.is-text,.el-button--warning.is-link{--el-button-text-color:var(--el-color-warning);--el-button-bg-color:var(--el-color-warning-light-9);--el-button-border-color:var(--el-color-warning-light-5);--el-button-hover-text-color:var(--el-color-white);--el-button-hover-bg-color:var(--el-color-warning);--el-button-hover-border-color:var(--el-color-warning);--el-button-active-text-color:var(--el-color-white)}.el-button--warning.is-plain.is-disabled,.el-button--warning.is-plain.is-disabled:hover,.el-button--warning.is-plain.is-disabled:focus,.el-button--warning.is-plain.is-disabled:active,.el-button--warning.is-text.is-disabled,.el-button--warning.is-text.is-disabled:hover,.el-button--warning.is-text.is-disabled:focus,.el-button--warning.is-text.is-disabled:active,.el-button--warning.is-link.is-disabled,.el-button--warning.is-link.is-disabled:hover,.el-button--warning.is-link.is-disabled:focus,.el-button--warning.is-link.is-disabled:active{color:var(--el-color-warning-light-5);background-color:var(--el-color-warning-light-9);border-color:var(--el-color-warning-light-8)}.el-button--warning.is-dashed{--el-button-text-color:var(--el-color-warning);--el-button-bg-color:var(--el-color-warning-light-9);--el-button-border-color:var(--el-color-warning-light-5);--el-button-hover-text-color:var(--el-color-warning);--el-button-hover-bg-color:var(--el-color-warning-light-9);--el-button-hover-border-color:var(--el-color-warning-light-3);--el-button-active-text-color:var(--el-color-warning-dark-2);--el-button-active-bg-color:var(--el-color-warning-light-9);--el-button-active-border-color:var(--el-color-warning-dark-2)}.el-button--warning.is-dashed.is-disabled,.el-button--warning.is-dashed.is-disabled:hover,.el-button--warning.is-dashed.is-disabled:focus,.el-button--warning.is-dashed.is-disabled:active{color:var(--el-color-warning-light-5);background-color:var(--el-color-warning-light-9);border-color:var(--el-color-warning-light-8)}.el-button--danger{--el-button-text-color:var(--el-color-white);--el-button-bg-color:var(--el-color-danger);--el-button-border-color:var(--el-color-danger);--el-button-outline-color:var(--el-color-danger-light-5);--el-button-active-color:var(--el-color-danger-dark-2);--el-button-hover-text-color:var(--el-color-white);--el-button-hover-link-text-color:var(--el-color-danger-light-5);--el-button-hover-bg-color:var(--el-color-danger-light-3);--el-button-hover-border-color:var(--el-color-danger-light-3);--el-button-active-bg-color:var(--el-color-danger-dark-2);--el-button-active-border-color:var(--el-color-danger-dark-2);--el-button-disabled-text-color:var(--el-color-white);--el-button-disabled-bg-color:var(--el-color-danger-light-5);--el-button-disabled-border-color:var(--el-color-danger-light-5)}.el-button--danger.is-plain,.el-button--danger.is-text,.el-button--danger.is-link{--el-button-text-color:var(--el-color-danger);--el-button-bg-color:var(--el-color-danger-light-9);--el-button-border-color:var(--el-color-danger-light-5);--el-button-hover-text-color:var(--el-color-white);--el-button-hover-bg-color:var(--el-color-danger);--el-button-hover-border-color:var(--el-color-danger);--el-button-active-text-color:var(--el-color-white)}.el-button--danger.is-plain.is-disabled,.el-button--danger.is-plain.is-disabled:hover,.el-button--danger.is-plain.is-disabled:focus,.el-button--danger.is-plain.is-disabled:active,.el-button--danger.is-text.is-disabled,.el-button--danger.is-text.is-disabled:hover,.el-button--danger.is-text.is-disabled:focus,.el-button--danger.is-text.is-disabled:active,.el-button--danger.is-link.is-disabled,.el-button--danger.is-link.is-disabled:hover,.el-button--danger.is-link.is-disabled:focus,.el-button--danger.is-link.is-disabled:active{color:var(--el-color-danger-light-5);background-color:var(--el-color-danger-light-9);border-color:var(--el-color-danger-light-8)}.el-button--danger.is-dashed{--el-button-text-color:var(--el-color-danger);--el-button-bg-color:var(--el-color-danger-light-9);--el-button-border-color:var(--el-color-danger-light-5);--el-button-hover-text-color:var(--el-color-danger);--el-button-hover-bg-color:var(--el-color-danger-light-9);--el-button-hover-border-color:var(--el-color-danger-light-3);--el-button-active-text-color:var(--el-color-danger-dark-2);--el-button-active-bg-color:var(--el-color-danger-light-9);--el-button-active-border-color:var(--el-color-danger-dark-2)}.el-button--danger.is-dashed.is-disabled,.el-button--danger.is-dashed.is-disabled:hover,.el-button--danger.is-dashed.is-disabled:focus,.el-button--danger.is-dashed.is-disabled:active{color:var(--el-color-danger-light-5);background-color:var(--el-color-danger-light-9);border-color:var(--el-color-danger-light-8)}.el-button--info{--el-button-text-color:var(--el-color-white);--el-button-bg-color:var(--el-color-info);--el-button-border-color:var(--el-color-info);--el-button-outline-color:var(--el-color-info-light-5);--el-button-active-color:var(--el-color-info-dark-2);--el-button-hover-text-color:var(--el-color-white);--el-button-hover-link-text-color:var(--el-color-info-light-5);--el-button-hover-bg-color:var(--el-color-info-light-3);--el-button-hover-border-color:var(--el-color-info-light-3);--el-button-active-bg-color:var(--el-color-info-dark-2);--el-button-active-border-color:var(--el-color-info-dark-2);--el-button-disabled-text-color:var(--el-color-white);--el-button-disabled-bg-color:var(--el-color-info-light-5);--el-button-disabled-border-color:var(--el-color-info-light-5)}.el-button--info.is-plain,.el-button--info.is-text,.el-button--info.is-link{--el-button-text-color:var(--el-color-info);--el-button-bg-color:var(--el-color-info-light-9);--el-button-border-color:var(--el-color-info-light-5);--el-button-hover-text-color:var(--el-color-white);--el-button-hover-bg-color:var(--el-color-info);--el-button-hover-border-color:var(--el-color-info);--el-button-active-text-color:var(--el-color-white)}.el-button--info.is-plain.is-disabled,.el-button--info.is-plain.is-disabled:hover,.el-button--info.is-plain.is-disabled:focus,.el-button--info.is-plain.is-disabled:active,.el-button--info.is-text.is-disabled,.el-button--info.is-text.is-disabled:hover,.el-button--info.is-text.is-disabled:focus,.el-button--info.is-text.is-disabled:active,.el-button--info.is-link.is-disabled,.el-button--info.is-link.is-disabled:hover,.el-button--info.is-link.is-disabled:focus,.el-button--info.is-link.is-disabled:active{color:var(--el-color-info-light-5);background-color:var(--el-color-info-light-9);border-color:var(--el-color-info-light-8)}.el-button--info.is-dashed{--el-button-text-color:var(--el-color-info);--el-button-bg-color:var(--el-color-info-light-9);--el-button-border-color:var(--el-color-info-light-5);--el-button-hover-text-color:var(--el-color-info);--el-button-hover-bg-color:var(--el-color-info-light-9);--el-button-hover-border-color:var(--el-color-info-light-3);--el-button-active-text-color:var(--el-color-info-dark-2);--el-button-active-bg-color:var(--el-color-info-light-9);--el-button-active-border-color:var(--el-color-info-dark-2)}.el-button--info.is-dashed.is-disabled,.el-button--info.is-dashed.is-disabled:hover,.el-button--info.is-dashed.is-disabled:focus,.el-button--info.is-dashed.is-disabled:active{color:var(--el-color-info-light-5);background-color:var(--el-color-info-light-9);border-color:var(--el-color-info-light-8)}.el-button--large{--el-button-size:40px;height:var(--el-button-size)}.el-button--large [class*=el-icon]+span{margin-left:8px}.el-button--large{font-size:var(--el-font-size-base);border-radius:var(--el-border-radius-base);padding:12px 19px}.el-button--large.is-round{padding:12px 19px}.el-button--large.is-circle{width:var(--el-button-size);padding:12px}.el-button--small{--el-button-size:24px;height:var(--el-button-size)}.el-button--small [class*=el-icon]+span{margin-left:4px}.el-button--small{border-radius:calc(var(--el-border-radius-base) - 1px);padding:5px 11px;font-size:12px}.el-button--small.is-round{padding:5px 11px}.el-button--small.is-circle{width:var(--el-button-size);padding:5px}");
		_css(".el-scrollbar{--el-scrollbar-opacity:.3;--el-scrollbar-bg-color:var(--el-text-color-secondary);--el-scrollbar-hover-opacity:.5;--el-scrollbar-hover-bg-color:var(--el-text-color-secondary);--el-scrollbar-top-mask-height:40px;--el-scrollbar-top-mask-color:var(--el-bg-color);--el-scrollbar-bottom-mask-height:40px;--el-scrollbar-bottom-mask-color:var(--el-bg-color);--el-scrollbar-left-mask-width:40px;--el-scrollbar-left-mask-color:var(--el-bg-color);--el-scrollbar-right-mask-width:40px;--el-scrollbar-right-mask-color:var(--el-bg-color);height:100%;position:relative;overflow:hidden}.el-scrollbar__wrap{height:100%;overflow:auto}.el-scrollbar__wrap--hidden-default{scrollbar-width:none}.el-scrollbar__wrap--hidden-default::-webkit-scrollbar{display:none}.el-scrollbar__mask,.el-scrollbar__top-mask,.el-scrollbar__bottom-mask,.el-scrollbar__left-mask,.el-scrollbar__right-mask{z-index:1;pointer-events:none;position:absolute}.el-scrollbar__mask{inset:0}.el-scrollbar__top-mask{height:var(--el-scrollbar-top-mask-height);background:linear-gradient(to top, transparent, var(--el-scrollbar-top-mask-color))}.el-scrollbar__bottom-mask{height:var(--el-scrollbar-bottom-mask-height);background:linear-gradient(to bottom, transparent, var(--el-scrollbar-bottom-mask-color))}.el-scrollbar__left-mask{width:var(--el-scrollbar-left-mask-width);background:linear-gradient(to left, transparent, var(--el-scrollbar-left-mask-color))}.el-scrollbar__right-mask{width:var(--el-scrollbar-right-mask-width);background:linear-gradient(to right, transparent, var(--el-scrollbar-right-mask-color))}.el-scrollbar__thumb{cursor:pointer;border-radius:inherit;background-color:var(--el-scrollbar-bg-color,var(--el-text-color-secondary));width:0;height:0;transition:var(--el-transition-duration) background-color;opacity:var(--el-scrollbar-opacity,.3);display:block;position:relative}.el-scrollbar__thumb:hover{background-color:var(--el-scrollbar-hover-bg-color,var(--el-text-color-secondary));opacity:var(--el-scrollbar-hover-opacity,.5)}.el-scrollbar__bar{z-index:1;border-radius:4px;position:absolute;bottom:2px;right:2px}.el-scrollbar__bar.is-vertical{width:6px;top:2px}.el-scrollbar__bar.is-vertical>div{width:100%}.el-scrollbar__bar.is-horizontal{height:6px;left:2px}.el-scrollbar__bar.is-horizontal>div{height:100%}.el-scrollbar-mask-fade-enter-active,.el-scrollbar-mask-fade-leave-active{transition:opacity var(--el-transition-duration-fast) ease-in-out}@media (prefers-reduced-motion:reduce){.el-scrollbar-mask-fade-enter-active,.el-scrollbar-mask-fade-leave-active{transition:none}}.el-scrollbar-mask-fade-enter-from,.el-scrollbar-mask-fade-leave-to{opacity:0}.el-scrollbar-fade-enter-active{transition:opacity .34s ease-out}.el-scrollbar-fade-leave-active{transition:opacity .12s ease-out}.el-scrollbar-fade-enter-from,.el-scrollbar-fade-leave-active{opacity:0}");
		_css(".el-popper{--el-popper-border-radius:var(--el-popover-border-radius,4px);--el-popper-bg-color-light:var(--el-bg-color-overlay);--el-popper-bg-color-dark:var(--el-text-color-primary);border-radius:var(--el-popper-border-radius);z-index:2000;overflow-wrap:break-word;word-break:normal;visibility:visible;min-width:10px;padding:5px 11px;font-size:12px;line-height:20px;position:absolute}.el-popper.is-dark{color:var(--el-bg-color);background:var(--el-popper-bg-color-dark);border:1px solid var(--el-text-color-primary)}.el-popper.is-dark>.el-popper__arrow:before{border:1px solid var(--el-text-color-primary);background:var(--el-popper-bg-color-dark);right:0}.el-popper.is-light{background:var(--el-popper-bg-color-light);border:1px solid var(--el-border-color-light)}.el-popper.is-light>.el-popper__arrow:before{border:1px solid var(--el-border-color-light);background:var(--el-popper-bg-color-light);right:0}.el-popper.is-pure{padding:0}.el-popper__arrow{z-index:-1;width:10px;height:10px;position:absolute}.el-popper__arrow:before{z-index:-1;content:\" \";background:var(--el-text-color-primary);box-sizing:border-box;width:10px;height:10px;position:absolute;transform:rotate(45deg)}.el-popper[data-popper-placement^=top]>.el-popper__arrow{bottom:-5px}.el-popper[data-popper-placement^=top]>.el-popper__arrow:before{border-bottom-right-radius:2px}.el-popper[data-popper-placement^=bottom]>.el-popper__arrow{top:-5px}.el-popper[data-popper-placement^=bottom]>.el-popper__arrow:before{border-top-left-radius:2px}.el-popper[data-popper-placement^=left]>.el-popper__arrow{right:-5px}.el-popper[data-popper-placement^=left]>.el-popper__arrow:before{border-top-right-radius:2px}.el-popper[data-popper-placement^=right]>.el-popper__arrow{left:-5px}.el-popper[data-popper-placement^=right]>.el-popper__arrow:before{border-bottom-left-radius:2px}.el-popper[data-popper-placement^=top]>.el-popper__arrow:before{border-top-color:#0000!important;border-left-color:#0000!important}.el-popper[data-popper-placement^=bottom]>.el-popper__arrow:before{border-bottom-color:#0000!important;border-right-color:#0000!important}.el-popper[data-popper-placement^=left]>.el-popper__arrow:before{border-bottom-color:#0000!important;border-left-color:#0000!important}.el-popper[data-popper-placement^=right]>.el-popper__arrow:before{border-top-color:#0000!important;border-right-color:#0000!important}");
		_css(".el-tag{--el-tag-font-size:12px;--el-tag-border-radius:4px;--el-tag-border-radius-rounded:9999px;background-color:var(--el-tag-bg-color);border-color:var(--el-tag-border-color);color:var(--el-tag-text-color);vertical-align:middle;height:24px;font-size:var(--el-tag-font-size);border-radius:var(--el-tag-border-radius);box-sizing:border-box;white-space:nowrap;--el-icon-size:14px;--el-tag-bg-color:var(--el-color-primary-light-9);--el-tag-border-color:var(--el-color-primary-light-8);--el-tag-hover-color:var(--el-color-primary);border-style:solid;border-width:1px;justify-content:center;align-items:center;padding:0 9px;line-height:1;display:inline-flex}.el-tag.el-tag--primary{--el-tag-bg-color:var(--el-color-primary-light-9);--el-tag-border-color:var(--el-color-primary-light-8);--el-tag-hover-color:var(--el-color-primary)}.el-tag.el-tag--success{--el-tag-bg-color:var(--el-color-success-light-9);--el-tag-border-color:var(--el-color-success-light-8);--el-tag-hover-color:var(--el-color-success)}.el-tag.el-tag--warning{--el-tag-bg-color:var(--el-color-warning-light-9);--el-tag-border-color:var(--el-color-warning-light-8);--el-tag-hover-color:var(--el-color-warning)}.el-tag.el-tag--danger{--el-tag-bg-color:var(--el-color-danger-light-9);--el-tag-border-color:var(--el-color-danger-light-8);--el-tag-hover-color:var(--el-color-danger)}.el-tag.el-tag--error{--el-tag-bg-color:var(--el-color-error-light-9);--el-tag-border-color:var(--el-color-error-light-8);--el-tag-hover-color:var(--el-color-error)}.el-tag.el-tag--info{--el-tag-bg-color:var(--el-color-info-light-9);--el-tag-border-color:var(--el-color-info-light-8);--el-tag-hover-color:var(--el-color-info)}.el-tag.is-hit{border-color:var(--el-color-primary)}.el-tag.is-round{border-radius:var(--el-tag-border-radius-rounded)}.el-tag .el-tag__close{color:var(--el-tag-text-color);flex-shrink:0}.el-tag .el-tag__close:hover{color:var(--el-color-white);background-color:var(--el-tag-hover-color)}.el-tag.el-tag--primary{--el-tag-text-color:var(--el-color-primary)}.el-tag.el-tag--success{--el-tag-text-color:var(--el-color-success)}.el-tag.el-tag--warning{--el-tag-text-color:var(--el-color-warning)}.el-tag.el-tag--danger{--el-tag-text-color:var(--el-color-danger)}.el-tag.el-tag--error{--el-tag-text-color:var(--el-color-error)}.el-tag.el-tag--info{--el-tag-text-color:var(--el-color-info)}.el-tag .el-icon{cursor:pointer;font-size:calc(var(--el-icon-size) - 2px);height:var(--el-icon-size);width:var(--el-icon-size);border-radius:50%}.el-tag .el-tag__close{background-color:#0000;border:none;border-radius:50%;outline:none;margin-left:6px;padding:0;overflow:hidden}.el-tag .el-tag__close:focus-visible{outline:2px solid var(--el-color-primary);outline-offset:2px}.el-tag .el-tag__close .el-icon{display:flex}.el-tag--dark{--el-tag-text-color:var(--el-color-white);--el-tag-bg-color:var(--el-color-primary);--el-tag-border-color:var(--el-color-primary);--el-tag-hover-color:var(--el-color-primary-light-3)}.el-tag--dark.el-tag--primary{--el-tag-bg-color:var(--el-color-primary);--el-tag-border-color:var(--el-color-primary);--el-tag-hover-color:var(--el-color-primary-light-3)}.el-tag--dark.el-tag--success{--el-tag-bg-color:var(--el-color-success);--el-tag-border-color:var(--el-color-success);--el-tag-hover-color:var(--el-color-success-light-3)}.el-tag--dark.el-tag--warning{--el-tag-bg-color:var(--el-color-warning);--el-tag-border-color:var(--el-color-warning);--el-tag-hover-color:var(--el-color-warning-light-3)}.el-tag--dark.el-tag--danger{--el-tag-bg-color:var(--el-color-danger);--el-tag-border-color:var(--el-color-danger);--el-tag-hover-color:var(--el-color-danger-light-3)}.el-tag--dark.el-tag--error{--el-tag-bg-color:var(--el-color-error);--el-tag-border-color:var(--el-color-error);--el-tag-hover-color:var(--el-color-error-light-3)}.el-tag--dark.el-tag--info{--el-tag-bg-color:var(--el-color-info);--el-tag-border-color:var(--el-color-info);--el-tag-hover-color:var(--el-color-info-light-3)}.el-tag--dark.el-tag--primary,.el-tag--dark.el-tag--success,.el-tag--dark.el-tag--warning,.el-tag--dark.el-tag--danger,.el-tag--dark.el-tag--error,.el-tag--dark.el-tag--info{--el-tag-text-color:var(--el-color-white)}.el-tag--plain,.el-tag--plain.el-tag--primary{--el-tag-bg-color:var(--el-fill-color-blank);--el-tag-border-color:var(--el-color-primary-light-5);--el-tag-hover-color:var(--el-color-primary)}.el-tag--plain.el-tag--success{--el-tag-bg-color:var(--el-fill-color-blank);--el-tag-border-color:var(--el-color-success-light-5);--el-tag-hover-color:var(--el-color-success)}.el-tag--plain.el-tag--warning{--el-tag-bg-color:var(--el-fill-color-blank);--el-tag-border-color:var(--el-color-warning-light-5);--el-tag-hover-color:var(--el-color-warning)}.el-tag--plain.el-tag--danger{--el-tag-bg-color:var(--el-fill-color-blank);--el-tag-border-color:var(--el-color-danger-light-5);--el-tag-hover-color:var(--el-color-danger)}.el-tag--plain.el-tag--error{--el-tag-bg-color:var(--el-fill-color-blank);--el-tag-border-color:var(--el-color-error-light-5);--el-tag-hover-color:var(--el-color-error)}.el-tag--plain.el-tag--info{--el-tag-bg-color:var(--el-fill-color-blank);--el-tag-border-color:var(--el-color-info-light-5);--el-tag-hover-color:var(--el-color-info)}.el-tag.is-closable{padding-right:5px}.el-tag--large{--el-icon-size:16px;height:32px;padding:0 11px}.el-tag--large .el-tag__close{margin-left:8px}.el-tag--large.is-closable{padding-right:7px}.el-tag--small{--el-icon-size:12px;height:20px;padding:0 7px}.el-tag--small .el-tag__close{margin-left:4px}.el-tag--small.is-closable{padding-right:3px}.el-tag--small .el-icon-close{transform:scale(.8)}.el-tag.el-tag--primary.is-hit{border-color:var(--el-color-primary)}.el-tag.el-tag--success.is-hit{border-color:var(--el-color-success)}.el-tag.el-tag--warning.is-hit{border-color:var(--el-color-warning)}.el-tag.el-tag--danger.is-hit{border-color:var(--el-color-danger)}.el-tag.el-tag--error.is-hit{border-color:var(--el-color-error)}.el-tag.el-tag--info.is-hit{border-color:var(--el-color-info)}");
		_css(".el-select-dropdown__item{font-size:var(--el-font-size-base);white-space:nowrap;text-overflow:ellipsis;color:var(--el-text-color-regular);box-sizing:border-box;cursor:pointer;height:34px;padding:0 32px 0 20px;line-height:34px;position:relative;overflow:hidden}.el-select-dropdown__item.is-hovering{background-color:var(--el-fill-color-light)}.el-select-dropdown__item.is-selected{color:var(--el-color-primary);font-weight:700}.el-select-dropdown__item.is-disabled{color:var(--el-text-color-placeholder);cursor:not-allowed;background-color:unset}.el-select-dropdown.is-multiple .el-select-dropdown__item.is-selected:after{content:\"\";background-position:50%;background-repeat:no-repeat;background-color:var(--el-color-primary);border-top:none;border-right:none;width:12px;height:12px;position:absolute;top:50%;right:20px;transform:translateY(-50%);-webkit-mask:url(\"data:image/svg+xml;utf8,%3Csvg class='icon' width='200' height='200' viewBox='0 0 1024 1024' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill='currentColor' d='M406.656 706.944L195.84 496.256a32 32 0 10-45.248 45.248l256 256 512-512a32 32 0 00-45.248-45.248L406.592 706.944z'%3E%3C/path%3E%3C/svg%3E\") 0 0/100% 100% no-repeat;mask:url(\"data:image/svg+xml;utf8,%3Csvg class='icon' width='200' height='200' viewBox='0 0 1024 1024' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill='currentColor' d='M406.656 706.944L195.84 496.256a32 32 0 10-45.248 45.248l256 256 512-512a32 32 0 00-45.248-45.248L406.592 706.944z'%3E%3C/path%3E%3C/svg%3E\") 0 0/100% 100% no-repeat}.el-select-dropdown.is-multiple .el-select-dropdown__item.is-disabled:after{background-color:var(--el-text-color-placeholder)}");
		_css(".el-select-group{margin:0;padding:0}.el-select-group__wrap{margin:0;padding:0;list-style:none;position:relative}.el-select-group__title{box-sizing:border-box;color:var(--el-color-info);text-overflow:ellipsis;white-space:nowrap;padding:0 20px;font-size:12px;line-height:34px;overflow:hidden}.el-select-group .el-select-dropdown__item{padding-left:20px}");
		_css(".el-select-dropdown{z-index:calc(var(--el-index-top) + 1);border-radius:var(--el-border-radius-base);box-sizing:border-box}.el-select-dropdown .el-scrollbar.is-empty .el-select-dropdown__list{padding:0}.el-select-dropdown__loading,.el-select-dropdown__empty{text-align:center;color:var(--el-text-color-secondary);font-size:var(--el-select-font-size);margin:0;padding:10px 0}.el-select-dropdown__wrap{max-height:274px}.el-select-dropdown__list{box-sizing:border-box;margin:0;padding:6px 0;list-style:none}.el-select-dropdown__list.el-vl__window{margin:6px 0;padding:0}.el-select-dropdown__header{border-bottom:1px solid var(--el-border-color-light);padding:10px}.el-select-dropdown__footer{border-top:1px solid var(--el-border-color-light);padding:10px}.el-select-dropdown__item{font-size:var(--el-font-size-base);white-space:nowrap;text-overflow:ellipsis;color:var(--el-text-color-regular);box-sizing:border-box;cursor:pointer;height:34px;padding:0 32px 0 20px;line-height:34px;position:relative;overflow:hidden}.el-select-dropdown__item.is-hovering{background-color:var(--el-fill-color-light)}.el-select-dropdown__item.is-selected{color:var(--el-color-primary);font-weight:700}.el-select-dropdown__item.is-disabled{color:var(--el-text-color-placeholder);cursor:not-allowed;background-color:unset}.el-select-dropdown.is-multiple .el-select-dropdown__item.is-selected:after{content:\"\";background-position:50%;background-repeat:no-repeat;background-color:var(--el-color-primary);border-top:none;border-right:none;width:12px;height:12px;position:absolute;top:50%;right:20px;transform:translateY(-50%);-webkit-mask:url(\"data:image/svg+xml;utf8,%3Csvg class='icon' width='200' height='200' viewBox='0 0 1024 1024' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill='currentColor' d='M406.656 706.944L195.84 496.256a32 32 0 10-45.248 45.248l256 256 512-512a32 32 0 00-45.248-45.248L406.592 706.944z'%3E%3C/path%3E%3C/svg%3E\") 0 0/100% 100% no-repeat;mask:url(\"data:image/svg+xml;utf8,%3Csvg class='icon' width='200' height='200' viewBox='0 0 1024 1024' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill='currentColor' d='M406.656 706.944L195.84 496.256a32 32 0 10-45.248 45.248l256 256 512-512a32 32 0 00-45.248-45.248L406.592 706.944z'%3E%3C/path%3E%3C/svg%3E\") 0 0/100% 100% no-repeat}.el-select-dropdown.is-multiple .el-select-dropdown__item.is-disabled:after{background-color:var(--el-text-color-placeholder)}.el-select-group{margin:0;padding:0}.el-select-group__wrap{margin:0;padding:0;list-style:none;position:relative}.el-select-group__title{box-sizing:border-box;color:var(--el-color-info);text-overflow:ellipsis;white-space:nowrap;padding:0 20px;font-size:12px;line-height:34px;overflow:hidden}.el-select-group .el-select-dropdown__item{padding-left:20px}.el-select{--el-select-border-color-hover:var(--el-border-color-hover);--el-select-disabled-color:var(--el-disabled-text-color);--el-select-disabled-border:var(--el-disabled-border-color);--el-select-font-size:var(--el-font-size-base);--el-select-close-hover-color:var(--el-text-color-secondary);--el-select-input-color:var(--el-text-color-placeholder);--el-select-multiple-input-color:var(--el-text-color-regular);--el-select-input-focus-border-color:var(--el-color-primary);--el-select-input-font-size:14px;--el-select-width:100%;vertical-align:middle;width:var(--el-select-width);display:inline-block;position:relative}.el-select__wrapper{box-sizing:border-box;cursor:pointer;text-align:left;border-radius:var(--el-border-radius-base);background-color:var(--el-fill-color-blank);min-height:32px;transition:var(--el-transition-box-shadow);box-shadow:0 0 0 1px var(--el-border-color) inset;align-items:center;gap:6px;padding:4px 12px;font-size:14px;line-height:24px;display:flex;position:relative;transform:translateZ(0)}.el-select__wrapper.is-filterable{cursor:text}.el-select__wrapper.is-focused{box-shadow:0 0 0 1px var(--el-color-primary) inset}.el-select__wrapper.is-hovering:not(.is-focused){box-shadow:0 0 0 1px var(--el-border-color-hover) inset}.el-select__wrapper.is-disabled{cursor:not-allowed;background-color:var(--el-fill-color-light);color:var(--el-text-color-placeholder);box-shadow:0 0 0 1px var(--el-select-disabled-border) inset}.el-select__wrapper.is-disabled:hover{box-shadow:0 0 0 1px var(--el-select-disabled-border) inset}.el-select__wrapper.is-disabled.is-focus{box-shadow:0 0 0 1px var(--el-input-focus-border-color) inset}.el-select__wrapper.is-disabled .el-select__selected-item{color:var(--el-select-disabled-color)}.el-select__wrapper.is-disabled .el-select__caret,.el-select__wrapper.is-disabled .el-tag,.el-select__wrapper.is-disabled input{cursor:not-allowed}.el-select__wrapper.is-disabled .el-select__prefix,.el-select__wrapper.is-disabled .el-select__suffix{pointer-events:none}.el-select__prefix,.el-select__suffix{color:var(--el-input-icon-color,var(--el-text-color-placeholder));flex-shrink:0;align-items:center;gap:6px;display:flex}.el-select__caret{color:var(--el-select-input-color);font-size:var(--el-select-input-font-size);transition:var(--el-transition-duration);cursor:pointer;transform:rotate(0)}.el-select__caret.is-reverse{transform:rotate(180deg)}.el-select__clear{cursor:pointer}.el-select__clear:hover{color:var(--el-select-close-hover-color)}.el-select__selection{flex-wrap:wrap;flex:1;align-items:center;gap:6px;min-width:0;display:flex;position:relative}.el-select__selection.is-near{margin-left:-8px}.el-select__selection .el-tag{cursor:pointer;border-color:#0000}.el-select__selection .el-tag.el-tag--plain{border-color:var(--el-tag-border-color)}.el-select__selection .el-tag .el-tag__content{min-width:0}.el-select__selected-item{-webkit-user-select:none;user-select:none;flex-wrap:wrap;display:flex}.el-select__selected-item>.el-tag{max-width:100%}.el-select__collapse-item{flex-shrink:0;max-width:100%}.el-select__tags-text{text-overflow:ellipsis;white-space:nowrap;line-height:normal;display:block;overflow:hidden}.el-select__placeholder{z-index:-1;text-overflow:ellipsis;white-space:nowrap;width:100%;color:var(--el-input-text-color,var(--el-text-color-regular));display:block;position:absolute;top:50%;overflow:hidden;transform:translateY(-50%)}.el-select__placeholder.is-transparent{-webkit-user-select:none;user-select:none;color:var(--el-text-color-placeholder)}.el-select__popper.el-popper{background:var(--el-bg-color-overlay);border:1px solid var(--el-border-color-light);box-shadow:var(--el-box-shadow-light)}.el-select__popper.el-popper .el-popper__arrow:before{border:1px solid var(--el-border-color-light)}.el-select__popper.el-popper[data-popper-placement^=top] .el-popper__arrow:before{border-top-color:#0000;border-left-color:#0000}.el-select__popper.el-popper[data-popper-placement^=bottom] .el-popper__arrow:before{border-bottom-color:#0000;border-right-color:#0000}.el-select__popper.el-popper[data-popper-placement^=left] .el-popper__arrow:before{border-bottom-color:#0000;border-left-color:#0000}.el-select__popper.el-popper[data-popper-placement^=right] .el-popper__arrow:before{border-top-color:#0000;border-right-color:#0000}.el-select__input-wrapper{flex:1}.el-select__input-wrapper.is-hidden{opacity:0;z-index:-1;position:absolute}.el-select__input{color:var(--el-select-multiple-input-color);font-size:inherit;appearance:none;background-color:#0000;border:none;outline:none;width:100%;height:24px;padding:0;font-family:inherit}.el-select__input-calculator{visibility:hidden;white-space:pre;max-width:100%;position:absolute;top:0;left:0;overflow:hidden}.el-select--large .el-select__wrapper{gap:6px;min-height:40px;padding:8px 16px;font-size:14px;line-height:24px}.el-select--large .el-select__selection{gap:6px}.el-select--large .el-select__selection.is-near{margin-left:-8px}.el-select--large .el-select__prefix,.el-select--large .el-select__suffix{gap:6px}.el-select--large .el-select__input{height:24px}.el-select--small .el-select__wrapper{gap:4px;min-height:24px;padding:2px 8px;font-size:12px;line-height:20px}.el-select--small .el-select__selection{gap:4px}.el-select--small .el-select__selection.is-near{margin-left:-6px}.el-select--small .el-select__prefix,.el-select--small .el-select__suffix{gap:4px}.el-select--small .el-select__input{height:20px}");
		_css(".el-textarea{--el-input-text-color:var(--el-text-color-regular);--el-input-border:var(--el-border);--el-input-hover-border:var(--el-border-color-hover);--el-input-focus-border:var(--el-color-primary);--el-input-transparent-border:0 0 0 1px transparent inset;--el-input-border-color:var(--el-border-color);--el-input-border-radius:var(--el-border-radius-base);--el-input-bg-color:var(--el-fill-color-blank);--el-input-icon-color:var(--el-text-color-placeholder);--el-input-placeholder-color:var(--el-text-color-placeholder);--el-input-hover-border-color:var(--el-border-color-hover);--el-input-clear-hover-color:var(--el-text-color-secondary);--el-input-focus-border-color:var(--el-color-primary);--el-input-width:100%;vertical-align:bottom;width:100%;font-size:var(--el-font-size-base);display:inline-block;position:relative}.el-textarea__inner{cursor:auto;resize:vertical;box-sizing:border-box;width:100%;line-height:1.5;font-size:inherit;color:var(--el-input-text-color,var(--el-text-color-regular));background-color:var(--el-input-bg-color,var(--el-fill-color-blank));-webkit-appearance:none;box-shadow:0 0 0 1px var(--el-input-border-color,var(--el-border-color)) inset;border-radius:var(--el-input-border-radius,var(--el-border-radius-base));transition:var(--el-transition-box-shadow);background-image:none;border:none;padding:5px 11px;font-family:inherit;display:block;position:relative;overflow-y:auto}.el-textarea__inner.is-clearable{padding:5px 26px 5px 11px}.el-textarea__inner::placeholder{color:var(--el-input-placeholder-color,var(--el-text-color-placeholder))}.el-textarea__inner:hover{box-shadow:0 0 0 1px var(--el-input-hover-border-color) inset}.el-textarea__inner:focus{box-shadow:0 0 0 1px var(--el-input-focus-border-color) inset;outline:none}.el-textarea__clear{color:var(--el-input-icon-color);cursor:pointer;font-size:14px;position:absolute;top:15px;right:11px;transform:translateY(-50%)}.el-textarea__clear:hover{color:var(--el-input-clear-hover-color)}.el-textarea .el-input__count{color:var(--el-color-info);background:var(--el-fill-color-blank);font-size:12px;line-height:14px;position:absolute;bottom:5px;right:10px}.el-textarea .el-input__count.is-outside{top:100%;right:0;bottom:unset;background:0 0;padding-top:2px;line-height:1;position:absolute}.el-textarea.is-disabled .el-textarea__inner{box-shadow:0 0 0 1px var(--el-disabled-border-color) inset;background-color:var(--el-disabled-bg-color);color:var(--el-disabled-text-color);cursor:not-allowed}.el-textarea.is-disabled .el-textarea__inner::placeholder{color:var(--el-text-color-placeholder)}.el-textarea.is-exceed .el-textarea__inner{box-shadow:0 0 0 1px var(--el-color-danger) inset}.el-textarea.is-exceed .el-input__count{color:var(--el-color-danger)}.el-input{--el-input-text-color:var(--el-text-color-regular);--el-input-border:var(--el-border);--el-input-hover-border:var(--el-border-color-hover);--el-input-focus-border:var(--el-color-primary);--el-input-transparent-border:0 0 0 1px transparent inset;--el-input-border-color:var(--el-border-color);--el-input-border-radius:var(--el-border-radius-base);--el-input-bg-color:var(--el-fill-color-blank);--el-input-icon-color:var(--el-text-color-placeholder);--el-input-placeholder-color:var(--el-text-color-placeholder);--el-input-hover-border-color:var(--el-border-color-hover);--el-input-clear-hover-color:var(--el-text-color-secondary);--el-input-focus-border-color:var(--el-color-primary);--el-input-width:100%;--el-input-height:var(--el-component-size);font-size:var(--el-font-size-base);width:var(--el-input-width);line-height:var(--el-input-height);box-sizing:border-box;vertical-align:middle;display:inline-flex;position:relative}.el-input::-webkit-scrollbar{z-index:11;width:6px}.el-input::-webkit-scrollbar:horizontal{height:6px}.el-input::-webkit-scrollbar-thumb{background:var(--el-text-color-disabled);border-radius:5px;width:6px}.el-input::-webkit-scrollbar-corner{background:var(--el-fill-color-blank)}.el-input::-webkit-scrollbar-track{background:var(--el-fill-color-blank)}.el-input::-webkit-scrollbar-track-piece{background:var(--el-fill-color-blank);width:6px}.el-input .el-input__clear,.el-input .el-input__password{color:var(--el-input-icon-color);cursor:pointer;font-size:14px}.el-input .el-input__clear:hover,.el-input .el-input__password:hover{color:var(--el-input-clear-hover-color)}.el-input .el-input__count{height:100%;color:var(--el-color-info);align-items:center;font-size:12px;display:inline-flex}.el-input .el-input__count .el-input__count-inner{background:var(--el-fill-color-blank);line-height:initial;padding-left:8px;display:inline-block}.el-input .el-input__count.is-outside{height:unset;padding-top:2px;position:absolute;top:100%;right:0}.el-input .el-input__count.is-outside .el-input__count-inner{background:0 0;padding-left:0;line-height:1}.el-input__wrapper{background-color:var(--el-input-bg-color,var(--el-fill-color-blank));border-radius:var(--el-input-border-radius,var(--el-border-radius-base));cursor:text;transition:var(--el-transition-box-shadow);box-shadow:0 0 0 1px var(--el-input-border-color,var(--el-border-color)) inset;background-image:none;flex-grow:1;justify-content:center;align-items:center;padding:1px 11px;display:inline-flex;transform:translateZ(0)}.el-input__wrapper:hover{box-shadow:0 0 0 1px var(--el-input-hover-border-color) inset}.el-input__wrapper.is-focus{box-shadow:0 0 0 1px var(--el-input-focus-border-color) inset}.el-input{--el-input-inner-height:calc(var(--el-input-height,32px) - 2px)}.el-input__inner{-webkit-appearance:none;width:100%;color:var(--el-input-text-color,var(--el-text-color-regular));font-size:inherit;height:var(--el-input-inner-height);line-height:var(--el-input-inner-height);box-sizing:border-box;background:0 0;border:none;outline:none;flex-grow:1;padding:0}.el-input__inner:focus{outline:none}.el-input__inner::placeholder{color:var(--el-input-placeholder-color,var(--el-text-color-placeholder))}.el-input__inner[type=password]::-ms-reveal{display:none}.el-input__inner[type=number]{line-height:1}.el-input__prefix{white-space:nowrap;height:100%;line-height:var(--el-input-inner-height);text-align:center;color:var(--el-input-icon-color,var(--el-text-color-placeholder));transition:all var(--el-transition-duration);pointer-events:none;flex-wrap:nowrap;flex-shrink:0;display:inline-flex}.el-input__prefix-inner{pointer-events:all;justify-content:center;align-items:center;display:inline-flex}.el-input__prefix-inner>:last-child{margin-right:8px}.el-input__prefix-inner>:first-child,.el-input__prefix-inner>:first-child.el-input__icon{margin-left:0}.el-input__suffix{white-space:nowrap;height:100%;line-height:var(--el-input-inner-height);text-align:center;color:var(--el-input-icon-color,var(--el-text-color-placeholder));transition:all var(--el-transition-duration);pointer-events:none;flex-wrap:nowrap;flex-shrink:0;display:inline-flex}.el-input__suffix-inner{pointer-events:all;justify-content:center;align-items:center;display:inline-flex}.el-input__suffix-inner>:first-child{margin-left:8px}.el-input .el-input__icon{height:inherit;line-height:inherit;transition:all var(--el-transition-duration);justify-content:center;align-items:center;margin-left:8px;display:flex}.el-input .el-input__clear{transition:color var(--el-transition-duration)}.el-input__validateIcon{pointer-events:none}.el-input.is-active .el-input__wrapper{box-shadow:0 0 0 1px var(--el-input-focus-color, ) inset}.el-input.is-disabled{cursor:not-allowed}.el-input.is-disabled .el-input__wrapper{background-color:var(--el-disabled-bg-color);cursor:not-allowed;box-shadow:0 0 0 1px var(--el-disabled-border-color) inset}.el-input.is-disabled .el-input__inner{color:var(--el-disabled-text-color);-webkit-text-fill-color:var(--el-disabled-text-color);cursor:not-allowed}.el-input.is-disabled .el-input__inner::placeholder{color:var(--el-text-color-placeholder)}.el-input.is-disabled .el-input__icon{cursor:not-allowed}.el-input.is-disabled .el-input__prefix-inner,.el-input.is-disabled .el-input__suffix-inner{pointer-events:none}.el-input.is-exceed .el-input__wrapper{box-shadow:0 0 0 1px var(--el-color-danger) inset}.el-input.is-exceed .el-input__suffix .el-input__count{color:var(--el-color-danger)}.el-input--large{--el-input-height:var(--el-component-size-large);font-size:14px}.el-input--large .el-input__wrapper{padding:1px 15px}.el-input--large{--el-input-inner-height:calc(var(--el-input-height,40px) - 2px)}.el-input--small{--el-input-height:var(--el-component-size-small);font-size:12px}.el-input--small .el-input__wrapper{padding:1px 7px}.el-input--small{--el-input-inner-height:calc(var(--el-input-height,24px) - 2px)}.el-input-group{align-items:stretch;width:100%;display:inline-flex}.el-input-group__append,.el-input-group__prepend{background-color:var(--el-fill-color-light);color:var(--el-color-info);border-radius:var(--el-input-border-radius);white-space:nowrap;justify-content:center;align-items:center;min-height:100%;padding:0 20px;display:inline-flex;position:relative}.el-input-group__append:focus,.el-input-group__prepend:focus{outline:none}.el-input-group__append .el-select,.el-input-group__append .el-button,.el-input-group__prepend .el-select,.el-input-group__prepend .el-button{flex:1;margin:0 -20px;display:inline-block}.el-input-group__append button.el-button,.el-input-group__append button.el-button:hover,.el-input-group__append div.el-select .el-select__wrapper,.el-input-group__append div.el-select:hover .el-select__wrapper,.el-input-group__prepend button.el-button,.el-input-group__prepend button.el-button:hover,.el-input-group__prepend div.el-select .el-select__wrapper,.el-input-group__prepend div.el-select:hover .el-select__wrapper{color:inherit;background-color:#0000;border-color:#0000}.el-input-group__append .el-button,.el-input-group__append .el-input,.el-input-group__prepend .el-button,.el-input-group__prepend .el-input{font-size:inherit}.el-input-group__prepend{box-shadow:1px 0 0 0 var(--el-input-border-color) inset, 0 1px 0 0 var(--el-input-border-color) inset, 0 -1px 0 0 var(--el-input-border-color) inset;border-right:0;border-top-right-radius:0;border-bottom-right-radius:0}.el-input-group__append{box-shadow:0 1px 0 0 var(--el-input-border-color) inset, 0 -1px 0 0 var(--el-input-border-color) inset, -1px 0 0 0 var(--el-input-border-color) inset;border-left:0;border-top-left-radius:0;border-bottom-left-radius:0}.el-input-group--prepend>.el-input__wrapper{border-top-left-radius:0;border-bottom-left-radius:0}.el-input-group--prepend .el-input-group__prepend .el-select .el-select__wrapper{box-shadow:1px 0 0 0 var(--el-input-border-color) inset, 0 1px 0 0 var(--el-input-border-color) inset, 0 -1px 0 0 var(--el-input-border-color) inset;border-top-right-radius:0;border-bottom-right-radius:0}.el-input-group--append>.el-input__wrapper{border-top-right-radius:0;border-bottom-right-radius:0}.el-input-group--append .el-input-group__append .el-select .el-select__wrapper{box-shadow:0 1px 0 0 var(--el-input-border-color) inset, 0 -1px 0 0 var(--el-input-border-color) inset, -1px 0 0 0 var(--el-input-border-color) inset;border-top-left-radius:0;border-bottom-left-radius:0}.el-input-hidden{display:none!important}");
		_css(".el-input-number{vertical-align:middle;width:150px;line-height:30px;display:inline-flex;position:relative}.el-input-number .el-input__wrapper{padding-left:42px;padding-right:42px}.el-input-number .el-input__inner{-webkit-appearance:none;-moz-appearance:textfield;text-align:center;line-height:1}.el-input-number .el-input__inner::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}.el-input-number .el-input__inner::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.el-input-number.is-left .el-input__inner{text-align:left}.el-input-number.is-right .el-input__inner{text-align:right}.el-input-number.is-center .el-input__inner{text-align:center}.el-input-number__increase,.el-input-number__decrease{z-index:1;background:var(--el-fill-color-light);width:32px;height:auto;color:var(--el-text-color-regular);cursor:pointer;-webkit-user-select:none;user-select:none;justify-content:center;align-items:center;font-size:13px;display:flex;position:absolute;top:1px;bottom:1px}.el-input-number__increase:hover,.el-input-number__decrease:hover{color:var(--el-color-primary)}.el-input-number__increase:hover~.el-input:not(.is-disabled) .el-input__wrapper,.el-input-number__decrease:hover~.el-input:not(.is-disabled) .el-input__wrapper{box-shadow:0 0 0 1px var(--el-input-focus-border-color,var(--el-color-primary)) inset}.el-input-number__increase.is-disabled,.el-input-number__decrease.is-disabled{color:var(--el-disabled-text-color);cursor:not-allowed}.el-input-number__increase{border-radius:0 var(--el-border-radius-base) var(--el-border-radius-base) 0;border-left:var(--el-border);right:1px}.el-input-number__decrease{border-radius:var(--el-border-radius-base) 0 0 var(--el-border-radius-base);border-right:var(--el-border);left:1px}.el-input-number.is-disabled .el-input-number__increase,.el-input-number.is-disabled .el-input-number__decrease{border-color:var(--el-disabled-border-color);color:var(--el-disabled-border-color)}.el-input-number.is-disabled .el-input-number__increase:hover,.el-input-number.is-disabled .el-input-number__decrease:hover{color:var(--el-disabled-border-color);cursor:not-allowed}.el-input-number--large{width:180px;line-height:38px}.el-input-number--large .el-input-number__increase,.el-input-number--large .el-input-number__decrease{width:40px;font-size:14px}.el-input-number--large.is-controls-right .el-input--large .el-input__wrapper{padding-right:47px}.el-input-number--large .el-input--large .el-input__wrapper{padding-left:47px;padding-right:47px}.el-input-number--small{width:120px;line-height:22px}.el-input-number--small .el-input-number__increase,.el-input-number--small .el-input-number__decrease{width:24px;font-size:12px}.el-input-number--small.is-controls-right .el-input--small .el-input__wrapper{padding-right:31px}.el-input-number--small .el-input--small .el-input__wrapper{padding-left:31px;padding-right:31px}.el-input-number--small .el-input-number__increase [class*=el-icon],.el-input-number--small .el-input-number__decrease [class*=el-icon]{transform:scale(.9)}.el-input-number.is-without-controls .el-input__wrapper{padding-left:15px;padding-right:15px}.el-input-number.is-controls-right .el-input__wrapper{padding-left:15px;padding-right:42px}.el-input-number.is-controls-right .el-input-number__increase,.el-input-number.is-controls-right .el-input-number__decrease{--el-input-number-controls-height:15px;height:var(--el-input-number-controls-height);line-height:var(--el-input-number-controls-height)}.el-input-number.is-controls-right .el-input-number__increase [class*=el-icon],.el-input-number.is-controls-right .el-input-number__decrease [class*=el-icon]{transform:scale(.8)}.el-input-number.is-controls-right .el-input-number__increase{border-radius:0 var(--el-border-radius-base) 0 0;border-bottom:var(--el-border);bottom:auto;left:auto}.el-input-number.is-controls-right .el-input-number__decrease{border-right:none;border-left:var(--el-border);border-radius:0 0 var(--el-border-radius-base) 0;top:auto;left:auto;right:1px}.el-input-number.is-controls-right[class*=large] [class*=increase],.el-input-number.is-controls-right[class*=large] [class*=decrease]{--el-input-number-controls-height:19px}.el-input-number.is-controls-right[class*=small] [class*=increase],.el-input-number.is-controls-right[class*=small] [class*=decrease]{--el-input-number-controls-height:11px}");
		_css(".el-slider{--el-slider-main-bg-color:var(--el-color-primary);--el-slider-runway-bg-color:var(--el-border-color-light);--el-slider-stop-bg-color:var(--el-color-white);--el-slider-disabled-color:var(--el-text-color-placeholder);--el-slider-border-radius:3px;--el-slider-height:6px;--el-slider-button-size:20px;--el-slider-button-wrapper-size:36px;--el-slider-button-wrapper-offset:-15px;align-items:center;width:100%;height:32px;display:flex}.el-slider__runway{height:var(--el-slider-height);background-color:var(--el-slider-runway-bg-color);border-radius:var(--el-slider-border-radius);cursor:pointer;flex:1;position:relative}.el-slider__runway.show-input{width:auto;margin-right:30px}.el-slider__runway.is-disabled{cursor:default}.el-slider__runway.is-disabled .el-slider__bar{background-color:var(--el-slider-disabled-color)}.el-slider__runway.is-disabled .el-slider__button{border-color:var(--el-slider-disabled-color)}.el-slider__runway.is-disabled .el-slider__button-wrapper:hover,.el-slider__runway.is-disabled .el-slider__button-wrapper.hover,.el-slider__runway.is-disabled .el-slider__button-wrapper.dragging{cursor:not-allowed}.el-slider__runway.is-disabled .el-slider__button:hover,.el-slider__runway.is-disabled .el-slider__button.hover,.el-slider__runway.is-disabled .el-slider__button.dragging{cursor:not-allowed;transform:scale(1)}.el-slider__input{flex-shrink:0;width:130px}.el-slider__bar{height:var(--el-slider-height);background-color:var(--el-slider-main-bg-color);border-top-left-radius:var(--el-slider-border-radius);border-bottom-left-radius:var(--el-slider-border-radius);position:absolute}.el-slider__button-wrapper{height:var(--el-slider-button-wrapper-size);width:var(--el-slider-button-wrapper-size);z-index:1;top:var(--el-slider-button-wrapper-offset);text-align:center;-webkit-user-select:none;user-select:none;background-color:#0000;outline:none;line-height:normal;position:absolute;transform:translate(-50%)}.el-slider__button-wrapper:after{content:\"\";vertical-align:middle;height:100%;display:inline-block}.el-slider__button-wrapper:hover,.el-slider__button-wrapper.hover{cursor:grab}.el-slider__button-wrapper.dragging{cursor:grabbing}.el-slider__button{width:var(--el-slider-button-size);height:var(--el-slider-button-size);vertical-align:middle;border:solid 2px var(--el-slider-main-bg-color);background-color:var(--el-color-white);box-sizing:border-box;transition:var(--el-transition-duration-fast);-webkit-user-select:none;user-select:none;border-radius:50%;display:inline-block}.el-slider__button:hover,.el-slider__button.hover,.el-slider__button.dragging{transform:scale(1.2)}.el-slider__button:hover,.el-slider__button.hover{cursor:grab}.el-slider__button.dragging{cursor:grabbing}.el-slider__stop{height:var(--el-slider-height);width:var(--el-slider-height);border-radius:var(--el-border-radius-circle);background-color:var(--el-slider-stop-bg-color);position:absolute;transform:translate(-50%)}.el-slider__marks{width:18px;height:100%;top:0;left:12px}.el-slider__marks-text{color:var(--el-color-info);white-space:pre;margin-top:15px;font-size:14px;position:absolute;transform:translate(-50%)}.el-slider.is-vertical{flex:0;width:auto;height:100%;display:inline-flex;position:relative}.el-slider.is-vertical .el-slider__runway{width:var(--el-slider-height);height:100%;margin:0 16px}.el-slider.is-vertical .el-slider__bar{width:var(--el-slider-height);border-radius:0 0 3px 3px;height:auto}.el-slider.is-vertical .el-slider__button-wrapper{top:auto;left:var(--el-slider-button-wrapper-offset);transform:translateY(50%)}.el-slider.is-vertical .el-slider__stop{transform:translateY(50%)}.el-slider.is-vertical .el-slider__marks-text{margin-top:0;left:15px;transform:translateY(50%)}.el-slider--large{height:40px}.el-slider--small{height:24px}");
		_css(".el-checkbox{--el-checkbox-font-size:14px;--el-checkbox-font-weight:var(--el-font-weight-primary);--el-checkbox-text-color:var(--el-text-color-regular);--el-checkbox-input-height:14px;--el-checkbox-input-width:14px;--el-checkbox-border-radius:var(--el-border-radius-small);--el-checkbox-bg-color:var(--el-fill-color-blank);--el-checkbox-input-border:var(--el-border);--el-checkbox-disabled-border-color:var(--el-border-color);--el-checkbox-disabled-input-fill:var(--el-fill-color-light);--el-checkbox-disabled-icon-color:var(--el-text-color-placeholder);--el-checkbox-disabled-checked-input-fill:var(--el-border-color-extra-light);--el-checkbox-disabled-checked-input-border-color:var(--el-border-color);--el-checkbox-disabled-checked-icon-color:var(--el-text-color-placeholder);--el-checkbox-checked-text-color:var(--el-color-primary);--el-checkbox-checked-input-border-color:var(--el-color-primary);--el-checkbox-checked-bg-color:var(--el-color-primary);--el-checkbox-checked-icon-color:var(--el-color-white);--el-checkbox-input-border-color-hover:var(--el-color-primary);color:var(--el-checkbox-text-color);font-weight:var(--el-checkbox-font-weight);font-size:var(--el-font-size-base);cursor:pointer;white-space:nowrap;-webkit-user-select:none;user-select:none;height:var(--el-checkbox-height,32px);align-items:center;margin-right:30px;display:inline-flex;position:relative}.el-checkbox.is-disabled{cursor:not-allowed}.el-checkbox.is-bordered{border-radius:var(--el-border-radius-base);border:var(--el-border);box-sizing:border-box;padding:0 15px 0 9px}.el-checkbox.is-bordered.is-checked{border-color:var(--el-color-primary)}.el-checkbox.is-bordered.is-disabled{border-color:var(--el-border-color-lighter)}.el-checkbox.is-bordered.el-checkbox--large{border-radius:var(--el-border-radius-base);padding:0 19px 0 11px}.el-checkbox.is-bordered.el-checkbox--large .el-checkbox__label{font-size:var(--el-font-size-base)}.el-checkbox.is-bordered.el-checkbox--large .el-checkbox__inner{width:14px;height:14px}.el-checkbox.is-bordered.el-checkbox--small{border-radius:calc(var(--el-border-radius-base) - 1px);padding:0 11px 0 7px}.el-checkbox.is-bordered.el-checkbox--small .el-checkbox__label{font-size:12px}.el-checkbox.is-bordered.el-checkbox--small .el-checkbox__inner{width:12px;height:12px}.el-checkbox.is-bordered.el-checkbox--small .el-checkbox__inner:after{width:2px;height:6px}.el-checkbox input:focus-visible+.el-checkbox__inner{outline:2px solid var(--el-checkbox-input-border-color-hover);outline-offset:1px;border-radius:var(--el-checkbox-border-radius)}.el-checkbox__input{white-space:nowrap;cursor:pointer;outline:none;display:inline-flex;position:relative}.el-checkbox__input.is-disabled .el-checkbox__inner{background-color:var(--el-checkbox-disabled-input-fill);border-color:var(--el-checkbox-disabled-border-color);cursor:not-allowed}.el-checkbox__input.is-disabled .el-checkbox__inner:after{cursor:not-allowed;border-color:var(--el-checkbox-disabled-icon-color);will-change:transform}.el-checkbox__input.is-disabled.is-checked .el-checkbox__inner{background-color:var(--el-checkbox-disabled-checked-input-fill);border-color:var(--el-checkbox-disabled-checked-input-border-color)}.el-checkbox__input.is-disabled.is-checked .el-checkbox__inner:after{border-color:var(--el-checkbox-disabled-checked-icon-color)}.el-checkbox__input.is-disabled.is-indeterminate .el-checkbox__inner{background-color:var(--el-checkbox-disabled-checked-input-fill);border-color:var(--el-checkbox-disabled-checked-input-border-color)}.el-checkbox__input.is-disabled.is-indeterminate .el-checkbox__inner:before{background-color:var(--el-checkbox-disabled-checked-icon-color);border-color:var(--el-checkbox-disabled-checked-icon-color)}.el-checkbox__input.is-disabled+span.el-checkbox__label{color:var(--el-disabled-text-color);cursor:not-allowed}.el-checkbox__input.is-checked .el-checkbox__inner{background-color:var(--el-checkbox-checked-bg-color);border-color:var(--el-checkbox-checked-input-border-color)}.el-checkbox__input.is-checked .el-checkbox__inner:after{border-color:var(--el-checkbox-checked-icon-color);transform:translate(-45%,-60%)rotate(45deg)scaleY(1)}.el-checkbox__input.is-checked+.el-checkbox__label{color:var(--el-checkbox-checked-text-color)}.el-checkbox__input.is-focus:not(.is-checked) .el-checkbox__original:not(:focus-visible){border-color:var(--el-checkbox-input-border-color-hover)}.el-checkbox__input.is-indeterminate .el-checkbox__inner{background-color:var(--el-checkbox-checked-bg-color);border-color:var(--el-checkbox-checked-input-border-color)}.el-checkbox__input.is-indeterminate .el-checkbox__inner:before{content:\"\";background-color:var(--el-checkbox-checked-icon-color);height:2px;display:block;position:absolute;top:5px;left:0;right:0;transform:scale(.5)}.el-checkbox__input.is-indeterminate .el-checkbox__inner:after{display:none}.el-checkbox__inner{border:var(--el-checkbox-input-border);border-radius:var(--el-checkbox-border-radius);box-sizing:border-box;width:var(--el-checkbox-input-width);height:var(--el-checkbox-input-height);background-color:var(--el-checkbox-bg-color);z-index:var(--el-index-normal);transition:border-color .25s cubic-bezier(.71,-.46,.29,1.46),background-color .25s cubic-bezier(.71,-.46,.29,1.46),outline .25s cubic-bezier(.71,-.46,.29,1.46);display:inline-block;position:relative}.el-checkbox__inner:hover{border-color:var(--el-checkbox-input-border-color-hover)}.el-checkbox__inner:after{box-sizing:content-box;content:\"\";transform-origin:50%;border:1px solid #0000;border-top:0;border-left:0;width:3px;height:7px;transition:transform .15s ease-in 50ms;position:absolute;top:50%;left:50%;transform:translate(-45%,-60%)rotate(45deg)scaleY(0)}.el-checkbox__original{opacity:0;z-index:-1;outline:none;width:0;height:0;margin:0;position:absolute}.el-checkbox__label{line-height:1;font-size:var(--el-checkbox-font-size);padding-left:8px;display:inline-block}.el-checkbox.el-checkbox--large{height:40px}.el-checkbox.el-checkbox--large .el-checkbox__label{font-size:14px}.el-checkbox.el-checkbox--large .el-checkbox__inner{width:14px;height:14px}.el-checkbox.el-checkbox--small{height:24px}.el-checkbox.el-checkbox--small .el-checkbox__label{font-size:12px}.el-checkbox.el-checkbox--small .el-checkbox__inner{width:12px;height:12px}.el-checkbox.el-checkbox--small .el-checkbox__input.is-indeterminate .el-checkbox__inner:before{top:4px}.el-checkbox.el-checkbox--small .el-checkbox__inner:after{width:2px;height:6px}.el-checkbox:last-of-type{margin-right:0}");
		_css(".el-overlay{z-index:2000;background-color:var(--el-overlay-color-lighter);height:100%;position:fixed;inset:0;overflow:auto}.el-overlay .el-overlay-root{height:0}");
		_css(":root{--el-popup-modal-bg-color:var(--el-color-black);--el-popup-modal-opacity:.5}.v-modal-enter{animation:v-modal-in var(--el-transition-duration-fast) ease}.v-modal-leave{animation:v-modal-out var(--el-transition-duration-fast) ease forwards}@keyframes v-modal-in{0%{opacity:0}}@keyframes v-modal-out{to{opacity:0}}.v-modal{width:100%;height:100%;opacity:var(--el-popup-modal-opacity);background:var(--el-popup-modal-bg-color);position:fixed;top:0;left:0}.el-popup-parent--hidden{overflow:hidden}.el-dialog{--el-dialog-width:50%;--el-dialog-margin-top:15vh;--el-dialog-bg-color:var(--el-bg-color);--el-dialog-box-shadow:var(--el-box-shadow);--el-dialog-title-font-size:var(--el-font-size-large);--el-dialog-content-font-size:14px;--el-dialog-font-line-height:var(--el-font-line-height-primary);--el-dialog-padding-primary:16px;--el-dialog-border-radius:var(--el-border-radius-base);margin:var(--el-dialog-margin-top,15vh) auto 50px;background:var(--el-dialog-bg-color);border-radius:var(--el-dialog-border-radius);box-shadow:var(--el-dialog-box-shadow);box-sizing:border-box;padding:var(--el-dialog-padding-primary);width:var(--el-dialog-width,50%);overflow-wrap:break-word;position:relative}.el-dialog:focus{outline:none!important}.el-dialog.is-align-center{margin:auto}.el-dialog.is-fullscreen{--el-dialog-width:100%;--el-dialog-margin-top:0;border-radius:0;height:100%;margin-bottom:0;overflow:auto}.el-dialog__wrapper{margin:0;position:fixed;inset:0;overflow:auto}.el-dialog.is-draggable .el-dialog__header{cursor:move;-webkit-user-select:none;user-select:none}.el-dialog__header{padding-bottom:var(--el-dialog-padding-primary)}.el-dialog__header.show-close{padding-right:calc(var(--el-dialog-padding-primary) + var(--el-message-close-size,16px))}.el-dialog__headerbtn{cursor:pointer;width:48px;height:48px;font-size:var(--el-message-close-size,16px);background:0 0;border:none;outline:none;padding:0;position:absolute;top:0;right:0}.el-dialog__headerbtn .el-dialog__close{color:var(--el-color-info);font-size:inherit}.el-dialog__headerbtn:focus .el-dialog__close,.el-dialog__headerbtn:hover .el-dialog__close{color:var(--el-color-primary)}.el-dialog__title{line-height:var(--el-dialog-font-line-height);font-size:var(--el-dialog-title-font-size);color:var(--el-text-color-primary)}.el-dialog__body{color:var(--el-text-color-regular);font-size:var(--el-dialog-content-font-size)}.el-dialog__footer{padding-top:var(--el-dialog-padding-primary);text-align:right;box-sizing:border-box}.el-dialog--center{text-align:center}.el-dialog--center .el-dialog__body{text-align:initial}.el-dialog--center .el-dialog__footer{text-align:inherit}.el-modal-dialog.is-penetrable{pointer-events:none}.el-modal-dialog.is-penetrable .el-dialog{pointer-events:auto}.el-overlay-dialog{position:fixed;inset:0;overflow:auto}.el-overlay-dialog.is-closing .el-dialog{pointer-events:none}.dialog-fade-enter-active{animation:modal-fade-in var(--el-transition-duration)}.dialog-fade-enter-active .el-overlay-dialog{animation:dialog-fade-in var(--el-transition-duration)}.dialog-fade-leave-active{animation:modal-fade-out var(--el-transition-duration)}.dialog-fade-leave-active .el-overlay-dialog{animation:dialog-fade-out var(--el-transition-duration)}@keyframes dialog-fade-in{0%{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:translate(0)}}@keyframes dialog-fade-out{0%{opacity:1;transform:translate(0)}to{opacity:0;transform:translateY(-20px)}}@keyframes modal-fade-in{0%{opacity:0}to{opacity:1}}@keyframes modal-fade-out{0%{opacity:1}to{opacity:0}}");
		_css(".el-badge{--el-badge-bg-color:var(--el-color-danger);--el-badge-radius:10px;--el-badge-font-size:12px;--el-badge-padding:6px;--el-badge-size:18px;vertical-align:middle;width:fit-content;display:inline-block;position:relative}.el-badge__content{background-color:var(--el-badge-bg-color);border-radius:var(--el-badge-radius);color:var(--el-color-white);font-size:var(--el-badge-font-size);height:var(--el-badge-size);padding:0 var(--el-badge-padding);white-space:nowrap;border:1px solid var(--el-bg-color);justify-content:center;align-items:center;display:inline-flex}.el-badge__content.is-fixed{top:0;right:calc(1px + var(--el-badge-size) / 2);z-index:var(--el-index-normal);position:absolute;transform:translateY(-50%)translate(100%)}.el-badge__content.is-fixed.is-dot{right:5px}.el-badge__content.is-dot{border-radius:50%;width:8px;height:8px;padding:0;right:0}.el-badge__content.is-hide-zero{display:none}.el-badge__content--primary{background-color:var(--el-color-primary)}.el-badge__content--success{background-color:var(--el-color-success)}.el-badge__content--warning{background-color:var(--el-color-warning)}.el-badge__content--info{background-color:var(--el-color-info)}.el-badge__content--danger{background-color:var(--el-color-danger)}");
		_css(".el-message{--el-message-bg-color:var(--el-color-info-light-9);--el-message-border-color:var(--el-border-color-lighter);--el-message-padding:11px 15px;--el-message-close-size:16px;--el-message-close-icon-color:var(--el-text-color-placeholder);--el-message-close-hover-color:var(--el-text-color-secondary);box-sizing:border-box;border-radius:var(--el-border-radius-base);border-width:var(--el-border-width);border-style:var(--el-border-style);border-color:var(--el-message-border-color);background-color:var(--el-message-bg-color);width:max-content;max-width:calc(100% - 32px);transition:opacity var(--el-transition-duration), transform .4s, top .4s, bottom .4s;padding:var(--el-message-padding);align-items:center;gap:8px;display:flex;position:fixed}.el-message.is-left{left:16px}.el-message.is-right{right:16px}.el-message.is-center{left:50%;transform:translate(-50%)}.el-message.is-plain{background-color:var(--el-bg-color-overlay);border-color:var(--el-bg-color-overlay);box-shadow:var(--el-box-shadow-light)}.el-message p{margin:0}.el-message--primary{--el-message-bg-color:var(--el-color-primary-light-9);--el-message-border-color:var(--el-color-primary-light-8);--el-message-text-color:var(--el-color-primary)}.el-message--primary .el-message__content{color:var(--el-message-text-color);overflow-wrap:break-word}.el-message .el-message-icon--primary{color:var(--el-message-text-color)}.el-message--success{--el-message-bg-color:var(--el-color-success-light-9);--el-message-border-color:var(--el-color-success-light-8);--el-message-text-color:var(--el-color-success)}.el-message--success .el-message__content{color:var(--el-message-text-color);overflow-wrap:break-word}.el-message .el-message-icon--success{color:var(--el-message-text-color)}.el-message--info{--el-message-bg-color:var(--el-color-info-light-9);--el-message-border-color:var(--el-color-info-light-8);--el-message-text-color:var(--el-color-info)}.el-message--info .el-message__content{color:var(--el-message-text-color);overflow-wrap:break-word}.el-message .el-message-icon--info{color:var(--el-message-text-color)}.el-message--warning{--el-message-bg-color:var(--el-color-warning-light-9);--el-message-border-color:var(--el-color-warning-light-8);--el-message-text-color:var(--el-color-warning)}.el-message--warning .el-message__content{color:var(--el-message-text-color);overflow-wrap:break-word}.el-message .el-message-icon--warning{color:var(--el-message-text-color)}.el-message--error{--el-message-bg-color:var(--el-color-error-light-9);--el-message-border-color:var(--el-color-error-light-8);--el-message-text-color:var(--el-color-error)}.el-message--error .el-message__content{color:var(--el-message-text-color);overflow-wrap:break-word}.el-message .el-message-icon--error{color:var(--el-message-text-color)}.el-message .el-message__badge{position:absolute;top:-8px;right:-8px}.el-message__content{padding:0;font-size:14px;line-height:1}.el-message__content:focus{outline-width:0}.el-message .el-message__closeBtn{cursor:pointer;color:var(--el-message-close-icon-color);font-size:var(--el-message-close-size)}.el-message .el-message__closeBtn:focus{outline-width:0}.el-message .el-message__closeBtn:hover{color:var(--el-message-close-hover-color)}.el-message-fade-enter-from,.el-message-fade-leave-to{opacity:0}.el-message-fade-enter-from.is-left,.el-message-fade-enter-from.is-right,.el-message-fade-leave-to.is-left,.el-message-fade-leave-to.is-right{transform:translateY(-100%)}.el-message-fade-enter-from.is-left.is-bottom,.el-message-fade-enter-from.is-right.is-bottom,.el-message-fade-leave-to.is-left.is-bottom,.el-message-fade-leave-to.is-right.is-bottom{transform:translateY(100%)}.el-message-fade-enter-from.is-center,.el-message-fade-leave-to.is-center{transform:translate(-50%,-100%)}.el-message-fade-enter-from.is-center.is-bottom,.el-message-fade-leave-to.is-center.is-bottom{transform:translate(-50%,100%)}");
		_css(".el-divider{position:relative}.el-divider--horizontal{border-top:1px var(--el-border-color) var(--el-border-style);width:100%;height:1px;margin:24px 0;display:block}.el-divider--vertical{vertical-align:middle;border-left:1px var(--el-border-color) var(--el-border-style);width:1px;height:1em;margin:0 8px;display:inline-block;position:relative}.el-divider__text{background-color:var(--el-bg-color);color:var(--el-text-color-primary);padding:0 20px;font-size:14px;font-weight:500;position:absolute}.el-divider__text.is-left{left:20px;transform:translateY(-50%)}.el-divider__text.is-center{left:50%;transform:translate(-50%)translateY(-50%)}.el-divider__text.is-right{right:20px;transform:translateY(-50%)}");
		_css(".el-segmented--vertical{flex-direction:column}.el-segmented--vertical .el-segmented__item{padding:11px}.el-segmented{--el-segmented-color:var(--el-text-color-regular);--el-segmented-bg-color:var(--el-fill-color-light);--el-segmented-padding:2px;--el-segmented-item-selected-color:var(--el-color-white);--el-segmented-item-selected-bg-color:var(--el-color-primary);--el-segmented-item-selected-disabled-bg-color:var(--el-color-primary-light-5);--el-segmented-item-hover-color:var(--el-text-color-primary);--el-segmented-item-hover-bg-color:var(--el-fill-color-dark);--el-segmented-item-active-bg-color:var(--el-fill-color-darker);--el-segmented-item-disabled-color:var(--el-text-color-placeholder);background:var(--el-segmented-bg-color);min-height:32px;padding:var(--el-segmented-padding);border-radius:var(--el-border-radius-base);color:var(--el-segmented-color);box-sizing:border-box;align-items:stretch;font-size:14px;display:inline-flex}.el-segmented__group{align-items:stretch;width:100%;display:flex;position:relative}.el-segmented__item-selected{background:var(--el-segmented-item-selected-bg-color);border-radius:calc(var(--el-border-radius-base) - 2px);pointer-events:none;width:10px;height:100%;transition:all .3s;position:absolute;top:0;left:0}.el-segmented__item-selected.is-disabled{background:var(--el-segmented-item-selected-disabled-bg-color)}.el-segmented__item-selected.is-focus-visible:before{content:\"\";border-radius:inherit;outline:2px solid var(--el-segmented-item-selected-bg-color);outline-offset:1px;position:absolute;inset:0}.el-segmented__item{cursor:pointer;border-radius:calc(var(--el-border-radius-base) - 2px);flex:1;align-items:center;padding:0 11px;display:flex}.el-segmented__item:not(.is-disabled):not(.is-selected):hover{color:var(--el-segmented-item-hover-color);background:var(--el-segmented-item-hover-bg-color)}.el-segmented__item:not(.is-disabled):not(.is-selected):active{background:var(--el-segmented-item-active-bg-color)}.el-segmented__item.is-selected,.el-segmented__item.is-selected.is-disabled{color:var(--el-segmented-item-selected-color)}.el-segmented__item.is-disabled{cursor:not-allowed;color:var(--el-segmented-item-disabled-color)}.el-segmented__item-input{opacity:0;pointer-events:none;width:0;height:0;margin:0;position:absolute}.el-segmented__item-label{text-align:center;text-overflow:ellipsis;white-space:nowrap;z-index:1;flex:1;line-height:normal;transition:color .3s;overflow:hidden}.el-segmented.is-block{display:flex}.el-segmented.is-block .el-segmented__item{min-width:0}.el-segmented--large{border-radius:var(--el-border-radius-base);min-height:40px;font-size:16px}.el-segmented--large .el-segmented__item-selected{border-radius:calc(var(--el-border-radius-base) - 2px)}.el-segmented--large .el-segmented--vertical .el-segmented__item{padding:11px}.el-segmented--large .el-segmented__item{border-radius:calc(var(--el-border-radius-base) - 2px);padding:0 11px}.el-segmented--small{border-radius:calc(var(--el-border-radius-base) - 1px);min-height:24px;font-size:14px}.el-segmented--small .el-segmented__item-selected{border-radius:calc(calc(var(--el-border-radius-base) - 1px) - 2px)}.el-segmented--small .el-segmented--vertical .el-segmented__item{padding:7px}.el-segmented--small .el-segmented__item{border-radius:calc(calc(var(--el-border-radius-base) - 1px) - 2px);padding:0 7px}");
		_css("/*! Modified from element-plus/theme-chalk/dark/css-vars.css */\nhtml[lab-style*=dark]{--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;--lightningcss-light: ;--lightningcss-dark:initial;--el-color-primary:#409eff;--el-color-primary-light-3:#3375b9;--el-color-primary-light-5:#2a598a;--el-color-primary-light-7:#213d5b;--el-color-primary-light-8:#1d3043;--el-color-primary-light-9:#18222b;--el-color-primary-dark-2:#66b1ff;--el-color-success:#67c23a;--el-color-success-light-3:#4e8e2f;--el-color-success-light-5:#3e6b27;--el-color-success-light-7:#2d481f;--el-color-success-light-8:#25371c;--el-color-success-light-9:#1c2518;--el-color-success-dark-2:#85ce61;--el-color-warning:#e6a23c;--el-color-warning-light-3:#a77730;--el-color-warning-light-5:#7d5b28;--el-color-warning-light-7:#533f20;--el-color-warning-light-8:#3e301c;--el-color-warning-light-9:#292218;--el-color-warning-dark-2:#ebb563;--el-color-danger:#f56c6c;--el-color-danger-light-3:#b25252;--el-color-danger-light-5:#854040;--el-color-danger-light-7:#582e2e;--el-color-danger-light-8:#412626;--el-color-danger-light-9:#2a1d1d;--el-color-danger-dark-2:#f78989;--el-color-error:#f56c6c;--el-color-error-light-3:#b25252;--el-color-error-light-5:#854040;--el-color-error-light-7:#582e2e;--el-color-error-light-8:#412626;--el-color-error-light-9:#2a1d1d;--el-color-error-dark-2:#f78989;--el-color-info:#909399;--el-color-info-light-3:#6b6d71;--el-color-info-light-5:#525457;--el-color-info-light-7:#393a3c;--el-color-info-light-8:#2d2d2f;--el-color-info-light-9:#202121;--el-color-info-dark-2:#a6a9ad;--el-box-shadow:0px 12px 32px 4px #0000005c, 0px 8px 20px #000000b8;--el-box-shadow-light:0px 0px 12px #000000b8;--el-box-shadow-lighter:0px 0px 6px #000000b8;--el-box-shadow-dark:0px 16px 48px 16px #000000b8, 0px 12px 32px #000, 0px 8px 16px -8px #000;--el-bg-color-page:#0a0a0a;--el-bg-color:#141414;--el-bg-color-overlay:#1d1e1f;--el-text-color-primary:#e5eaf3;--el-text-color-regular:#cfd3dc;--el-text-color-secondary:#a3a6ad;--el-text-color-placeholder:#8d9095;--el-text-color-disabled:#6c6e72;--el-border-color-darker:#636466;--el-border-color-dark:#58585b;--el-border-color:#4c4d4f;--el-border-color-light:#414243;--el-border-color-lighter:#363637;--el-border-color-extra-light:#2b2b2c;--el-fill-color-darker:#424243;--el-fill-color-dark:#39393a;--el-fill-color:#303030;--el-fill-color-light:#262727;--el-fill-color-lighter:#1d1d1d;--el-fill-color-extra-light:#191919;--el-fill-color-blank:#141414;--el-mask-color:#000c;--el-mask-color-extra-light:#0000004d}html[lab-style*=dark] .el-button{--el-button-disabled-text-color:#ffffff80}html[lab-style*=dark] .el-card{--el-card-bg-color:var(--el-bg-color-overlay);--el-fill-color-blank:var(--el-card-bg-color)}html[lab-style*=dark] .el-empty{--el-empty-fill-color-0:var(--el-color-black);--el-empty-fill-color-1:#4b4b52;--el-empty-fill-color-2:#36383d;--el-empty-fill-color-3:#1e1e20;--el-empty-fill-color-4:#262629;--el-empty-fill-color-5:#202124;--el-empty-fill-color-6:#212224;--el-empty-fill-color-7:#1b1c1f;--el-empty-fill-color-8:#1c1d1f;--el-empty-fill-color-9:#18181a}");
		_css(".blth-btn{z-index:1003;color:#fff;cursor:pointer;background-color:#23ade5;border:none;border-radius:4px;padding:5px;font-size:small;line-height:10px;position:absolute;top:50%;transform:translateY(-50%);box-shadow:0 0 2px #00000075}.blth-btn:hover{background-color:#1097cc}.blth-btn:hover:active{background-color:#0e86b6;transform:translateY(calc(1px - 50%))}.el-message-box ul,ol{padding-left:1em!important}.el-message-box ul{list-style:initial!important}.el-message-box ol{list-style:decimal!important}@media screen and (width>=1930px){html[lab-style*=adaptive] .base{zoom:calc(15 / 16)}}@media screen and (width>=2058px){html[lab-style*=adaptive] .base{zoom:calc(3 / 4)}}@media screen and (width>=2570px){html[lab-style*=adaptive] .base{zoom:calc(2 / 3)}}@media screen and (width>=3210px){html[lab-style*=adaptive] .base{zoom:calc(1 / 2)}}@media screen and (width>=3850px){html[lab-style*=adaptive] .base{zoom:calc(15 / 32)}}");
		_css(".blth-root{color:var(--el-text-color-primary);font-family:-apple-system,blinkmacsystemfont,Segoe UI,PingFang SC,Hiragino Sans GB,Microsoft YaHei,sans-serif;font-size:13px;line-height:1.5}.blth-root *,.blth-root :before,.blth-root :after,.blth-dialog *,.blth-dialog :before,.blth-dialog :after{box-sizing:border-box}.blth-help-body{color:var(--el-text-color-primary);font-size:13px;line-height:1.65}.blth-help-body ul,.blth-help-body ol{margin:6px 0;padding-left:1.4em}.blth-help-body ul{list-style:outside}.blth-help-body ol{list-style:decimal}.blth-help-body p,.blth-help-body div{margin:4px 0}.blth-root ::-webkit-scrollbar{width:6px;height:6px}.blth-dialog ::-webkit-scrollbar{width:6px;height:6px}.blth-root ::-webkit-scrollbar-thumb{background-color:var(--el-border-color-darker);border-radius:3px}.blth-dialog ::-webkit-scrollbar-thumb{background-color:var(--el-border-color-darker);border-radius:3px}.blth-root ::-webkit-scrollbar-track{background:0 0}.blth-dialog ::-webkit-scrollbar-track{background:0 0}.blth-section{flex-direction:column;gap:8px;display:flex}.blth-card{background-color:var(--el-bg-color-overlay);border:1px solid var(--el-border-color-lighter);border-radius:8px;flex-direction:column;gap:8px;padding:12px 14px;display:flex}.blth-row{flex-wrap:wrap;align-items:center;gap:8px;min-height:28px;display:flex}.blth-sub-group{border-left:2px solid var(--el-border-color-lighter);flex-direction:column;gap:8px;margin-left:8px;padding-left:14px;display:flex}.blth-link{color:var(--el-color-primary);text-decoration:none}.blth-link:hover{text-decoration:underline}.blth-note{color:var(--el-text-color-secondary);font-size:12px;line-height:1.6}@media screen and (width>=1930px){html[lab-style*=adaptive] .blth-panel{zoom:calc(15 / 16)}}@media screen and (width>=2058px){html[lab-style*=adaptive] .blth-panel{zoom:calc(3 / 4)}}@media screen and (width>=2570px){html[lab-style*=adaptive] .blth-panel{zoom:calc(2 / 3)}}@media screen and (width>=3210px){html[lab-style*=adaptive] .blth-panel{zoom:calc(1 / 2)}}@media screen and (width>=3850px){html[lab-style*=adaptive] .blth-panel{zoom:calc(15 / 32)}}");
		async function bootstrap() {
			const logger = new Logger("Main");
			logger.log("document.readyState", document.readyState);
			const pinia$1 = (0, pinia.createPinia)();
			const cacheStore = useCacheStore(pinia$1);
			const moduleStore = useModuleStore(pinia$1);
			useExtStore(pinia$1);
			cacheStore.checkCurrentScriptType();
			logger.log("当前脚本的类型为", cacheStore.currentScriptType);
			if (cacheStore.currentScriptType === "Main") cacheStore.startMainBLTHAliveHeartBeat();
			moduleStore.loadModules("unknown");
			await waitForMoment("document-body");
			if (isTargetFrame()) {
				const app = (0, vue.createApp)(App_default);
				app.use(pinia$1);
				moduleStore.loadModules("yes");
				await waitForMoment("document-end");
				const div = dce("div");
				div.id = "BLTH";
				div.className = "blth-root";
				document.body.append(div);
				app.mount(div);
			}
		}
		bootstrap();
	}))();
})(Vue, Pinia, CryptoJS, luxon, ah);
