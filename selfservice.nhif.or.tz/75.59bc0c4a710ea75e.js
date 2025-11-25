"use strict";
(self.webpackChunkSelfService = self.webpackChunkSelfService || []).push([
    [75], {
        76075: (tt, f, o) => {
            o.r(f), o.d(f, {
                WebsiteModule: () => Z
            });
            var h = o(60177),
                m = o(51188),
                l = o(75309),
                t = o(17705),
                p = o(21626),
                z = o(50611),
                u = o(73955),
                R = o(50513),
                x = o(16389),
                S = o(25930),
                A = o(25703),
                b = o(88799),
                v = o(52096),
                E = o(90342);

            function w(n, g) {
                1 & n && (t.j41(0, "div", 40)(1, "div", 41), t.nrm(2, "i", 42), t.k0s(), t.j41(3, "span", 43), t.EFF(4), t.nI1(5, "translate"), t.k0s()()), 2 & n && (t.R7$(4), t.JRh(t.bMT(5, 1, "Individual")))
            }

            function F(n, g) {
                1 & n && (t.j41(0, "div", 40)(1, "div", 41), t.nrm(2, "i", 44), t.k0s(), t.j41(3, "span", 43), t.EFF(4), t.nI1(5, "translate"), t.k0s()()), 2 & n && (t.R7$(4), t.JRh(t.bMT(5, 1, "ServiceProvider")))
            }

            function Q(n, g) {
                1 & n && (t.j41(0, "div", 40)(1, "div", 41), t.nrm(2, "i", 45), t.k0s(), t.j41(3, "span", 43), t.EFF(4), t.nI1(5, "translate"), t.k0s()()), 2 & n && (t.R7$(4), t.JRh(t.bMT(5, 1, "Employer")))
            }

            function k(n, g) {
                1 & n && (t.j41(0, "div", 40)(1, "div", 41), t.nrm(2, "i", 46), t.k0s(), t.j41(3, "span", 43), t.EFF(4), t.nI1(5, "translate"), t.k0s()()), 2 & n && (t.R7$(4), t.JRh(t.bMT(5, 1, "Agent")))
            }

            function B(n, g) {
                1 & n && (t.qex(0), t.nrm(1, "app-know-your-membership-number", 47), t.bVm()), 2 & n && (t.R7$(1), t.Y8G("showOketBtn", !0))
            }
            const d = function() {
                    return {
                        padding: "16px"
                    }
                },
                j = function() {
                    return {
                        top: "20px"
                    }
                };
            let N = (() => {
                class n {
                    constructor(e, a, i, r) {
                        this.http = e, this.router = a, this.encryptionService = i, this.translate = r, this.showMembershipNoRetrievalBox = !1
                    }
                    ngOnInit() {}
                    test() {
                        console.log("test")
                    }
                    goToLoginPage() {
                        window.location.href = this.baseUrl() + "/loader"
                    }
                    register(e) {
                        this.router.navigate(["/register"], {
                            queryParams: {
                                accountType: this.encryptionService.cipher(e)
                            }
                        })
                    }
                    baseUrl() {
                        const e = window.location.origin,
                            a = window.location.pathname;
                        return e + a.substring(0, a.lastIndexOf("/"))
                    }
                    retrieveMembershipNo() {
                        this.showMembershipNoRetrievalBox = !0
                    }
                    handleCancel() {
                        this.showMembershipNoRetrievalBox = !1
                    }
                    static {
                        this.\u0275fac = function(a) {
                            return new(a || n)(t.rXU(p.Qq), t.rXU(m.Ix), t.rXU(z.g), t.rXU(u.c$))
                        }
                    }
                    static {
                        this.\u0275cmp = t.VBU({
                            type: n,
                            selectors: [
                                ["app-home"]
                            ],
                            decls: 122,
                            vars: 97,
                            consts: [
                                [1, "min-h-[280px]", "h-[300px]", "sm:h-[350px]", "md:h-[400px]", "xl:h-[270px]", "relative", "overflow-hidden"],
                                [1, "absolute", "inset-0"],
                                ["src", "assets/images/hero-bg-2.png", "alt", "NHIF HERO BACKGROUND IMAGE", "loading", "lazy", 1, "w-full", "h-full", "xl:h-[89%]", "max-xl:h-full", "origin-top", "object-cover"],
                                [1, "mx-auto", "absolute", "inset-0", "px-4", "sm:px-6", "lg:px-8", "xl:px-0", "xl:mt-8", "max-w-screen-xl", "flex", "flex-col", "justify-center", "lg:flex-row", "lg:justify-between", "xl:scale-75", "max-xl:scale-100", "origin-top"],
                                [1, "flex", "flex-col", "justify-center", "rounded-sm", "md:px-6", "max-w-3xl"],
                                [1, "text-xl", "sm:text-2xl", "md:text-4xl", "lg:text-5xl", "font-bold", "text-white", "uppercase", "leading-tight"],
                                [1, "mt-3", "sm:mt-4", "md:mt-6", "mb-4", "sm:mb-6", "md:mb-8", "text-base", "sm:text-xl", "md:text-2xl", "lg:text-3xl", "xl:text-4xl", "text-white", "text-exo2", "leading-relaxed"],
                                [1, "hidden", "sm:block"],
                                [1, "flex", "flex-col", "xs:flex-row", "flex-wrap", "gap-2", "sm:gap-3", "md:gap-4"],
                                ["rel", "noopener noreferrer", "routerLink", "/register", 1, "text-exo2", "px-4", "sm:px-6", "md:px-8", "py-2", "sm:py-2.5", "md:py-3", "text-sm", "sm:text-base", "md:text-lg", "hover:bg-sky-600", "hover:text-white", "font-semibold", "text-white", "bg-sky-500", "rounded", "text-center", "transition-colors", "duration-200", "whitespace-nowrap"],
                                ["rel", "noopener noreferrer", 1, "text-exo2", "px-4", "sm:px-6", "md:px-8", "py-2", "sm:py-2.5", "md:py-3", "text-sm", "sm:text-base", "md:text-lg", "hover:bg-black-200", "font-semibold", "hover:text-white", "hover:opacity-60", "text-white", "bg-black", "rounded", "text-center", "transition-colors", "duration-200", "whitespace-nowrap", 3, "routerLink"],
                                [1, "hidden", "lg:flex", "items-center", "justify-center", "mt-8", "lg:mt-0", "h-72", "sm:h-80", "lg:h-96", "xl:h-[100%]", "2xl:h-128"],
                                ["src", "assets/images/doctor.png", "alt", "NHIF DOCTOR IMAGE", "loading", "lazy", 1, "object-contain", "h-72", "sm:h-80", "lg:h-96", "xl:scale-75", "xl:h-112", "2xl:h-128", "mt-8"],
                                [1, "md:hidden", "w-full", "px-4", "sm:px-6", "py-8", "sm:py-10", "mx-auto", "max-w-screen-xl"],
                                [1, "grid", "grid-cols-1", "xs:grid-cols-1", "sm:grid-cols-2", "gap-4", "sm:gap-5", "md:gap-6"],
                                [1, "transform", "hover:-translate-y-2", "transition-all", "duration-300", "hover:shadow-2xl", "h-full", 3, "nzTitle", "nzHoverable", "nzBodyStyle"],
                                ["individualTitle", ""],
                                [1, "space-y-4"],
                                [1, "text-gray-600", "text-sm", "sm:text-base", "leading-relaxed", "min-h-[60px]"],
                                ["nz-button", "", "nzType", "primary", "nzBlock", "", 1, "w-full", 3, "click"],
                                ["providerTitle", ""],
                                ["employerTitle", ""],
                                ["agentTitle", ""],
                                [1, "hidden", "md:flex", "items-center", "justify-center", "mx-auto", "max-w-screen-xl", "xl:scale-75", "max-xl:scale-100", "origin-top"],
                                [1, "mx-auto", "relative", "mt-8", "xl:mt-0", "sm:px-12"],
                                [1, "grid", "lg:grid-cols-4", "md:grid-cols-2", "grid-cols-1", "gap-6"],
                                [1, "relative", "cursor-pointer", "p-5", "overflow-hidden", "transform", "hover:scale-110", "transition-transform", "duration-300", "flex", "flex-col"],
                                ["src", "assets/images/Curve1.png", "alt", "NHIF CURVE IMAGE CARD", "loading", "lazy", 1, "h-full", "w-full"],
                                [1, "z-50", "inset-0", "flex", "flex-col", "justify-around", "h-full", "mb-4"],
                                [1, "text-2xl", "font-semibold", "text-center", "text-white"],
                                [1, "text-lg", "font-medium", "text-gray-500", "mt-8", "text-center", "mx-2"],
                                [1, "hover:bg-blue-200", "hover:text-blue-600", "mx-auto", "mt-4", "text-white", "bg-blue-500", "text-base", "font-medium", "py-[6px]", "px-5", "rounded-full", 3, "click"],
                                [1, "relative", "cursor-pointer", "p-5", "overflow-hidden", "transform", "hover:scale-110", "transition-transform", "duration-300", "flex", "flex-col", "h-full"],
                                ["src", "assets/images/Curve2.png", "alt", "NHIF CURVE IMAGE CARD", "loading", "lazy", 1, "h-full", "w-full"],
                                [1, "text-lg", "font-medium", "text-gray-500", "mt-8", "text-center", "mx-6"],
                                [1, "relative", "cursor-pointer", "overflow-hidden", "transform", "hover:scale-110", "transition-transform", "duration-300", "flex", "flex-col", "h-full"],
                                [1, "z-50", "flex", "flex-col", "justify-around", "h-full", "relative", "mb-4"],
                                [1, "text-lg", "font-medium", "text-gray-500", "text-center", "mx-4"],
                                ["nz", "", "nzClassName", "!w-[95%] sm:!w-[90%] md:!w-[75%] lg:!w-[60%] xl:!w-[50%]", "nzCentered", "", 3, "nzMaskClosable", "nzStyle", "nzVisible", "nzTitle", "nzFooter", "nzVisibleChange", "nzOnCancel"],
                                [4, "nzModalContent"],
                                [1, "flex", "items-center", "space-x-3"],
                                [1, "w-10", "h-10", "bg-gradient-to-br", "from-blue-500", "to-blue-600", "rounded-lg", "flex", "items-center", "justify-center", "flex-shrink-0"],
                                ["nz-icon", "", "nzType", "user", "nzTheme", "outline", 1, "text-lg", "text-white"],
                                [1, "font-bold", "text-gray-900", "text-base", "sm:text-lg"],
                                ["nz-icon", "", "nzType", "medicine-box", "nzTheme", "outline", 1, "text-lg", "text-white"],
                                ["nz-icon", "", "nzType", "bank", "nzTheme", "outline", 1, "text-lg", "text-white"],
                                ["nz-icon", "", "nzType", "team", "nzTheme", "outline", 1, "text-lg", "text-white"],
                                [3, "showOketBtn"]
                            ],
                            template: function(a, i) {
                                if (1 & a && (t.j41(0, "section", 0)(1, "div", 1), t.nrm(2, "img", 2), t.k0s(), t.j41(3, "div", 3)(4, "div", 4)(5, "h1", 5), t.EFF(6), t.nI1(7, "translate"), t.k0s(), t.j41(8, "p", 6), t.EFF(9), t.nI1(10, "translate"), t.nrm(11, "br", 7), t.EFF(12), t.nI1(13, "translate"), t.k0s(), t.j41(14, "div", 8)(15, "a", 9), t.EFF(16), t.nI1(17, "translate"), t.k0s(), t.j41(18, "a", 10), t.EFF(19), t.nI1(20, "translate"), t.k0s()()(), t.j41(21, "div", 11), t.nrm(22, "img", 12), t.k0s()()(), t.j41(23, "section", 13)(24, "div", 14)(25, "nz-card", 15), t.DNE(26, w, 6, 3, "ng-template", null, 16, t.C5r), t.j41(28, "div", 17)(29, "p", 18), t.EFF(30), t.nI1(31, "translate"), t.k0s(), t.j41(32, "button", 19), t.bIt("click", function() {
                                        return i.register("MEMBER")
                                    }), t.EFF(33), t.nI1(34, "translate"), t.k0s()()(), t.j41(35, "nz-card", 15), t.DNE(36, F, 6, 3, "ng-template", null, 20, t.C5r), t.j41(38, "div", 17)(39, "p", 18), t.EFF(40), t.nI1(41, "translate"), t.k0s(), t.j41(42, "button", 19), t.bIt("click", function() {
                                        return i.register("SERVICE_PROVIDER")
                                    }), t.EFF(43), t.nI1(44, "translate"), t.k0s()()(), t.j41(45, "nz-card", 15), t.DNE(46, Q, 6, 3, "ng-template", null, 21, t.C5r), t.j41(48, "div", 17)(49, "p", 18), t.EFF(50), t.nI1(51, "translate"), t.k0s(), t.j41(52, "button", 19), t.bIt("click", function() {
                                        return i.register("EMPLOYER")
                                    }), t.EFF(53), t.nI1(54, "translate"), t.k0s()()(), t.j41(55, "nz-card", 15), t.DNE(56, k, 6, 3, "ng-template", null, 22, t.C5r), t.j41(58, "div", 17)(59, "p", 18), t.EFF(60), t.nI1(61, "translate"), t.k0s(), t.j41(62, "button", 19), t.bIt("click", function() {
                                        return i.register("AGENT")
                                    }), t.EFF(63), t.nI1(64, "translate"), t.k0s()()()()(), t.j41(65, "section", 23)(66, "div", 24)(67, "div", 25)(68, "div", 26)(69, "div", 1), t.nrm(70, "img", 27), t.k0s(), t.j41(71, "div", 28)(72, "h2", 29), t.EFF(73), t.nI1(74, "translate"), t.k0s(), t.j41(75, "p", 30), t.EFF(76), t.nI1(77, "translate"), t.k0s(), t.j41(78, "button", 31), t.bIt("click", function() {
                                        return i.register("MEMBER")
                                    }), t.EFF(79), t.nI1(80, "translate"), t.k0s()()(), t.j41(81, "div", 32)(82, "div", 1), t.nrm(83, "img", 33), t.k0s(), t.j41(84, "div", 28)(85, "h2", 29), t.EFF(86), t.nI1(87, "translate"), t.k0s(), t.j41(88, "p", 34), t.EFF(89), t.nI1(90, "translate"), t.k0s(), t.j41(91, "button", 31), t.bIt("click", function() {
                                        return i.register("SERVICE_PROVIDER")
                                    }), t.EFF(92), t.nI1(93, "translate"), t.k0s()()(), t.j41(94, "div", 32)(95, "div", 1), t.nrm(96, "img", 27), t.k0s(), t.j41(97, "div", 28)(98, "h2", 29), t.EFF(99), t.nI1(100, "translate"), t.k0s(), t.j41(101, "p", 34), t.EFF(102), t.nI1(103, "translate"), t.k0s(), t.j41(104, "button", 31), t.bIt("click", function() {
                                        return i.register("EMPLOYER")
                                    }), t.EFF(105), t.nI1(106, "translate"), t.k0s()()(), t.j41(107, "div", 35)(108, "div", 1), t.nrm(109, "img", 33), t.k0s(), t.j41(110, "div", 36)(111, "h2", 29), t.EFF(112), t.nI1(113, "translate"), t.k0s(), t.j41(114, "p", 37), t.EFF(115), t.nI1(116, "translate"), t.k0s(), t.j41(117, "button", 31), t.bIt("click", function() {
                                        return i.register("AGENT")
                                    }), t.EFF(118), t.nI1(119, "translate"), t.k0s()()()()()(), t.j41(120, "nz-modal", 38), t.bIt("nzVisibleChange", function(s) {
                                        return i.showMembershipNoRetrievalBox = s
                                    })("nzOnCancel", function() {
                                        return i.handleCancel()
                                    }), t.DNE(121, B, 2, 1, "ng-container", 39), t.k0s()), 2 & a) {
                                    const r = t.sdS(27),
                                        s = t.sdS(37),
                                        W = t.sdS(47),
                                        q = t.sdS(57);
                                    t.R7$(6), t.SpI(" ", t.bMT(7, 42, "Nhif_self_service"), " "), t.R7$(3), t.SpI(" ", t.bMT(10, 44, "Nhif_3"), " "), t.R7$(3), t.SpI("", t.bMT(13, 46, "Nhif_4"), " "), t.R7$(4), t.SpI(" ", t.bMT(17, 48, "Register"), " "), t.R7$(2), t.Y8G("routerLink", "/loader"), t.R7$(1), t.SpI(" ", t.bMT(20, 50, "Login"), " "), t.R7$(6), t.Y8G("nzTitle", r)("nzHoverable", !0)("nzBodyStyle", t.lJ4(92, d)), t.R7$(5), t.SpI(" ", t.bMT(31, 52, "IndividualCard"), " "), t.R7$(3), t.SpI(" ", t.bMT(34, 54, "Register"), " "), t.R7$(2), t.Y8G("nzTitle", s)("nzHoverable", !0)("nzBodyStyle", t.lJ4(93, d)), t.R7$(5), t.SpI(" ", t.bMT(41, 56, "ServiceProviderCard"), " "), t.R7$(3), t.SpI(" ", t.bMT(44, 58, "Register"), " "), t.R7$(2), t.Y8G("nzTitle", W)("nzHoverable", !0)("nzBodyStyle", t.lJ4(94, d)), t.R7$(5), t.SpI(" ", t.bMT(51, 60, "EmployerCard"), " "), t.R7$(3), t.SpI(" ", t.bMT(54, 62, "Register"), " "), t.R7$(2), t.Y8G("nzTitle", q)("nzHoverable", !0)("nzBodyStyle", t.lJ4(95, d)), t.R7$(5), t.SpI(" ", t.bMT(61, 64, "AgentCard"), " "), t.R7$(3), t.SpI(" ", t.bMT(64, 66, "Register"), " "), t.R7$(10), t.JRh(t.bMT(74, 68, "Individual")), t.R7$(3), t.SpI(" ", t.bMT(77, 70, "IndividualCard"), " "), t.R7$(3), t.SpI(" ", t.bMT(80, 72, "Register"), " "), t.R7$(7), t.JRh(t.bMT(87, 74, "ServiceProvider")), t.R7$(3), t.SpI(" ", t.bMT(90, 76, "ServiceProviderCard"), " "), t.R7$(3), t.SpI(" ", t.bMT(93, 78, "Register"), " "), t.R7$(7), t.JRh(t.bMT(100, 80, "Employer")), t.R7$(3), t.SpI(" ", t.bMT(103, 82, "EmployerCard"), " "), t.R7$(3), t.SpI(" ", t.bMT(106, 84, "Register"), " "), t.R7$(7), t.JRh(t.bMT(113, 86, "Agent")), t.R7$(3), t.SpI(" ", t.bMT(116, 88, "AgentCard"), " "), t.R7$(3), t.SpI(" ", t.bMT(119, 90, "Register"), " "), t.R7$(2), t.Y8G("nzMaskClosable", !1)("nzStyle", t.lJ4(96, j))("nzVisible", i.showMembershipNoRetrievalBox)("nzFooter", null)
                                }
                            },
                            dependencies: [m.Wk, R.aO, x.c, S.p, A.cK, b.Dn, v.F2, v.A9, E.R, u.D9],
                            styles: [".header-shadow[_ngcontent-%COMP%]{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 rgba(0, 0, 0, 0)),var(--tw-ring-shadow, 0 0 rgba(0, 0, 0, 0)),var(--tw-shadow)}.custom-heading[_ngcontent-%COMP%]{font-weight:600;font-size:30px;line-height:3rem}.custom-subtext[_ngcontent-%COMP%]{font-size:1.125rem;font-weight:500}@media (min-width: 768px){.custom-heading[_ngcontent-%COMP%]{font-size:40px}}.main-title[_ngcontent-%COMP%]{background-image:linear-gradient(to right,var(--tw-gradient-stops));--tw-gradient-from: #e7f2ef var(--tw-gradient-from-position);--tw-gradient-to: rgb(231 242 239 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);--tw-gradient-to: #e7f2ef var(--tw-gradient-to-position);-webkit-background-clip:text;background-clip:text;font-size:50px;font-weight:500;line-height:100px;color:transparent}"],
                            data: {
                                animation: [l.qG]
                            }
                        })
                    }
                }
                return n
            })();
            var M = o(35154);
            const P = function() {
                    return ["/loader"]
                },
                D = function() {
                    return ["/home/complaint-with-mydetails"]
                },
                J = function() {
                    return ["/home/complaint-without-mydetails"]
                };
            let G = (() => {
                class n {
                    constructor(e) {
                        this.http = e, this.isFlipped = !1, this.base64 = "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"
                    }
                    ngOnInit() {}
                    onRatingSubmission(e) {
                        console.log("")
                    }
                    flipCard() {
                        this.isFlipped = !this.isFlipped
                    }
                    changeToPNG(e) {
                        return `data:image/png;base64,${e}`
                    }
                    static {
                        this.\u0275fac = function(a) {
                            return new(a || n)(t.rXU(p.Qq))
                        }
                    }
                    static {
                        this.\u0275cmp = t.VBU({
                            type: n,
                            selectors: [
                                ["app-feedback"]
                            ],
                            decls: 38,
                            vars: 28,
                            consts: [
                                [1, ""],
                                [1, "relative", "overflow-hidden", "pb-52", "md:pb-96", "xl:h-[180px]"],
                                [1, "absolute", "inset-0", "xl:h-[280px]"],
                                ["src", "assets/images/hero-bg-2.png", "alt", "NHIF BACKGROUND", 1, "w-full", "h-full"],
                                [1, "xl:scale-75", "max-xl:scale-100", "origin-top", "mx-auto", "absolute", "inset-0", "px-4", "lg:px-0", "max-w-screen-xl", "flex", "flex-col", "justify-center", "lg:flex-row", "lg:justify-between"],
                                [1, "flex", "flex-col", "justify-center", "rounded-sm", "md:px-6"],
                                [1, "mt-0", "md:mt-6", "mb-8", "text-center", "md:text-justify", "text-xl", "md:text-4xl", "sm:mb-12", "text-white", "text-exo2"],
                                [1, "hidden", "lg:flex", "items-center", "justify-center", "mt-8", "lg:mt-0", "h-72", "sm:h-80", "lg:h-96", "xl:h-112", "2xl:h-128"],
                                ["src", "assets/images/doctor.png", "alt", "NHIF DOCTOR", 1, "object-contain", "h-72", "sm:h-80", "lg:h-96", "xl:scale-75", "2xl:h-128", "mt-8"],
                                [1, "relative", "-mt-16", "xl:-mt-[150px]", "md:-mt-16", "xl:scale-75", "max-xl:scale-100", "origin-top"],
                                [1, "mx-auto", "max-w-screen-xl", "mt-5", "md:mt-0", "px-4", "pb-6", "sm:px-6", "lg:px-4", "lg:pb-16", "relative"],
                                [1, "grid", "grid-cols-1", "md:grid-cols-3", "gap-4", "md:gap-8", "mx-4"],
                                ["nz-tooltip", "", 1, "shadow-lg", "hover:cursor-pointer", "border", 3, "routerLink", "nzTooltipTitle", "nzTooltipPlacement"],
                                [1, "items-center", "h-16"],
                                [1, "p-2"],
                                [1, "text-center", "text-black", "text-xl", "md:text-2xl", "text-bold"],
                                ["nz-icon", "", "nzType", "login", 2, "font-size", "32px"],
                                ["nz-tooltip", "", 1, "shadow-lg", "hover:cursor-pointer", 3, "routerLink", "nzTooltipTitle", "nzTooltipPlacement"],
                                ["nz-icon", "", "nzType", "save", 2, "font-size", "32px"],
                                ["nz-icon", "", "nzType", "question-circle", 2, "font-size", "32px"]
                            ],
                            template: function(a, i) {
                                1 & a && (t.j41(0, "section", 0)(1, "div", 1)(2, "div", 2), t.nrm(3, "img", 3), t.k0s(), t.j41(4, "div", 4)(5, "div", 5)(6, "p", 6), t.EFF(7), t.nI1(8, "translate"), t.nrm(9, "br"), t.EFF(10), t.nI1(11, "translate"), t.k0s()(), t.j41(12, "div", 7), t.nrm(13, "img", 8), t.k0s()()(), t.j41(14, "div", 9)(15, "div", 10)(16, "div", 11)(17, "nz-card", 12)(18, "div", 13)(19, "div", 14)(20, "h2", 15), t.nrm(21, "span", 16), t.EFF(22), t.nI1(23, "translate"), t.k0s()()()(), t.j41(24, "nz-card", 17)(25, "div", 13)(26, "div", 14)(27, "h2", 15), t.nrm(28, "span", 18), t.EFF(29), t.nI1(30, "translate"), t.k0s()()()(), t.j41(31, "nz-card", 17)(32, "div", 13)(33, "div", 14)(34, "h2", 15), t.nrm(35, "span", 19), t.EFF(36), t.nI1(37, "translate"), t.k0s()()()()()()()()), 2 & a && (t.R7$(1), t.Y8G("@fadeIn", void 0), t.R7$(6), t.SpI(" ", t.bMT(8, 15, "FeedbackDesc1"), " "), t.R7$(3), t.SpI(" ", t.bMT(11, 17, "FeedbackDesc2"), " "), t.R7$(7), t.Y8G("routerLink", t.lJ4(25, P))("nzTooltipTitle", "To submit a complaint through this method, you must register in the system, after which you can proceed with the process of submitting your complaint. This method will make it easier for you to track your complaint and maintain records of your complaints.")("nzTooltipPlacement", "bottom"), t.R7$(5), t.SpI(" ", t.bMT(23, 19, "FeedbackDescCard1"), " "), t.R7$(2), t.Y8G("routerLink", t.lJ4(26, D))("nzTooltipTitle", "To submit a complaint through this method, you must provide phone numbers, your name, and the region you are from, to make it easier to receive a response to your complaint once it is addressed.")("nzTooltipPlacement", "bottom"), t.R7$(5), t.SpI(" ", t.bMT(30, 21, "FeedbackDescCard2"), " "), t.R7$(2), t.Y8G("routerLink", t.lJ4(27, J))("nzTooltipTitle", "The system will not collect any information that identifies you until you choose to provide it yourself through your complaint, suggestion, compliment, or inquiry.")("nzTooltipPlacement", "bottom"), t.R7$(5), t.SpI(" ", t.bMT(37, 23, "FeedbackDescCard3"), " "))
                            },
                            dependencies: [m.Wk, x.c, A.cK, b.Dn, M.LH, u.D9],
                            styles: [".card-container[_ngcontent-%COMP%]{perspective:1000px}.card[_ngcontent-%COMP%]{width:480px;height:220px;position:relative;transform-style:preserve-3d;transition:transform .6s;cursor:pointer}.card.is-flipped[_ngcontent-%COMP%]{transform:rotateY(180deg)}.card-side[_ngcontent-%COMP%]{width:100%;height:100%;position:absolute;backface-visibility:hidden;border-radius:10px;display:flex;justify-content:center;align-items:center;text-align:justify;padding:20px;box-shadow:0 4px 8px #0003}.card-front[_ngcontent-%COMP%]{color:#000}.card-back[_ngcontent-%COMP%]{transform:rotateY(180deg)}"],
                            data: {
                                animation: [l.qG]
                            }
                        })
                    }
                }
                return n
            })();
            var U = o(481);
            let H = (() => {
                class n {
                    static {
                        this.\u0275fac = function(a) {
                            return new(a || n)
                        }
                    }
                    static {
                        this.\u0275cmp = t.VBU({
                            type: n,
                            selectors: [
                                ["website-detailed-complaint"]
                            ],
                            decls: 4,
                            vars: 1,
                            consts: [
                                [1, "h-full", "xl:scale-75", "max-xl:scale-100", "origin-top", "mt-4"],
                                [1, "pt-10", "mx-auto", "max-w-screen-xl", "px-4", "pb-6", "sm:px-6", "lg:px-4", "lg:pb-16", "relative"]
                            ],
                            template: function(a, i) {
                                1 & a && (t.j41(0, "div", 0)(1, "div", 1)(2, "div"), t.nrm(3, "inquiry-form-with-mydetails"), t.k0s()()()), 2 & a && (t.R7$(2), t.Y8G("@fadeIn", void 0))
                            },
                            dependencies: [U.P],
                            data: {
                                animation: [l.qG]
                            }
                        })
                    }
                }
                return n
            })();
            var _ = o(91523);
            let Y = (() => {
                class n {
                    static {
                        this.\u0275fac = function(a) {
                            return new(a || n)
                        }
                    }
                    static {
                        this.\u0275cmp = t.VBU({
                            type: n,
                            selectors: [
                                ["website-detailed-complaint"]
                            ],
                            decls: 4,
                            vars: 1,
                            consts: [
                                [1, "h-full", "xl:scale-75", "max-xl:scale-100", "origin-top", "mt-4"],
                                [1, "pt-10", "mx-auto", "max-w-screen-xl", "px-4", "pb-6", "sm:px-6", "lg:px-4", "lg:pb-16", "relative"]
                            ],
                            template: function(a, i) {
                                1 & a && (t.j41(0, "div", 0)(1, "div", 1)(2, "div"), t.nrm(3, "inquiry-form-anonymous"), t.k0s()()()), 2 & a && (t.R7$(2), t.Y8G("@fadeIn", void 0))
                            },
                            dependencies: [_.I],
                            data: {
                                animation: [l.qG]
                            }
                        })
                    }
                }
                return n
            })();
            var $ = o(55221);
            let K = (() => {
                class n {
                    static {
                        this.\u0275fac = function(a) {
                            return new(a || n)
                        }
                    }
                    static {
                        this.\u0275cmp = t.VBU({
                            type: n,
                            selectors: [
                                ["app-product"]
                            ],
                            decls: 1,
                            vars: 0,
                            template: function(a, i) {
                                1 & a && t.nrm(0, "app-nhifinformation")
                            },
                            dependencies: [$.X],
                            styles: [".responsive-radio-group[_ngcontent-%COMP%]{display:flex;flex-direction:row;gap:16px}@media screen and (max-width: 768px){.responsive-radio-group[_ngcontent-%COMP%]{flex-direction:column;gap:8px}}"]
                        })
                    }
                }
                return n
            })();
            var C = o(10467),
                y = o(96354),
                c = o(45312),
                I = o(57094),
                T = o(91901);
            const L = [{
                path: "",
                component: N
            }, {
                path: "feedback",
                component: G
            }, {
                path: "complaint-with-mydetails",
                component: H
            }, {
                path: "complaint-without-mydetails",
                component: Y
            }, {
                path: "products",
                component: K
            }, {
                path: "services",
                component: (() => {
                    class n {
                        constructor(e, a) {
                            this.httpCliet = e, this.messageService = a, this.isleft = !0, this.formTitle = "Services", this.pageNumber = c.c.PAGE_NUMBER, this.pageSize = c.c.PAGE_SIZE, this.searchTerm = "", this.tableConfigurations = {
                                tableSize: "small",
                                tableColumns: [{
                                    name: "sn",
                                    caption: "SN:",
                                    type: "number"
                                }, {
                                    name: "itemCode",
                                    caption: "Item Code",
                                    type: "string"
                                }, {
                                    name: "itemName",
                                    caption: "Item Name",
                                    type: "string"
                                }, {
                                    name: "typeName",
                                    caption: "Type Name",
                                    type: "string"
                                }, {
                                    name: "strength",
                                    caption: "Strength",
                                    type: "string"
                                }],
                                tableCaption: "Services",
                                showPagination: !0,
                                frontEndPagination: !1,
                                loadingMessage: "Loading data... please wait...",
                                showCustomFilter: !0,
                                actionIcons: {
                                    view: !1,
                                    edit: !1,
                                    delete: !1,
                                    more: !1
                                },
                                useFullObject: !0
                            }, this.fetchingData = !0, this.loading = !1, this.getData()
                        }
                        getData() {
                            var e = this;
                            return (0, C.A)(function*() {
                                try {
                                    e.fetchingData = !0, e.services$ = e.httpCliet.get(`${c.c.SERVER_URL}/api/Package/Items?pageNo=${e.pageNumber}&pageSize=${e.pageSize}&searchTerm=${e.searchTerm}`).pipe((0, y.T)(a => (e.fetchingData = !1, { ...a,
                                        data: a ? .data ? .map((i, r) => ({ ...i,
                                            sn: r + 1
                                        })),
                                        totalRecords: a.totalCount,
                                        isLoading: !1
                                    })))
                                } catch {
                                    e.fetchingData = !1
                                }
                            })()
                        }
                        onSearch(e) {
                            this.searchTerm = e ? .searchTerm, this.getData()
                        }
                        onPageIndexChange(e) {
                            this.pageNumber = e.pageNumber, this.getData()
                        }
                        onPageSizeChange(e) {
                            this.pageSize = e.pageSize, this.getData()
                        }
                        static {
                            this.\u0275fac = function(a) {
                                return new(a || n)(t.rXU(p.Qq), t.rXU(I.xh))
                            }
                        }
                        static {
                            this.\u0275cmp = t.VBU({
                                type: n,
                                selectors: [
                                    ["app-service"]
                                ],
                                inputs: {
                                    isleft: "isleft"
                                },
                                decls: 5,
                                vars: 7,
                                consts: [
                                    [1, "xl:scale-75", "max-xl:scale-100", "origin-top", "mt-4", "h-full"],
                                    [1, "pt-10", "mx-auto", "max-w-screen-xl", "px-4", "pb-6", "sm:px-6", "lg:px-4", "lg:pb-16", "relative"],
                                    [1, "bg-white", "p-6", "shadow-md", "!overflow-x-auto", "w-full", "overflow-y-hidden"],
                                    [3, "tableConfigurations", "moreActionButtons", "dataSource", "fetchingData", "onSearchFilter", "onPageIndexChange", "onPageSizeChange"]
                                ],
                                template: function(a, i) {
                                    1 & a && (t.j41(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "app-full-data-table", 3), t.bIt("onSearchFilter", function(s) {
                                        return i.onSearch(s)
                                    })("onPageIndexChange", function(s) {
                                        return i.onPageIndexChange(s)
                                    })("onPageSizeChange", function(s) {
                                        return i.onPageSizeChange(s)
                                    }), t.nI1(4, "async"), t.k0s()()()()), 2 & a && (t.R7$(2), t.Y8G("@fadeIn", void 0), t.R7$(1), t.Y8G("tableConfigurations", i.tableConfigurations)("moreActionButtons", i.tableConfigurations.moreActionButtons)("dataSource", t.bMT(4, 5, i.services$))("fetchingData", i.fetchingData))
                                },
                                dependencies: [T.H, h.Jj],
                                data: {
                                    animation: [l.qG]
                                }
                            })
                        }
                    }
                    return n
                })()
            }, {
                path: "facilities",
                component: (() => {
                    class n {
                        constructor(e, a) {
                            this.httpCliet = e, this.messageService = a, this.isleft = !0, this.formTitle = "Accredited Facilities", this.pageNumber = c.c.PAGE_NUMBER, this.pageSize = c.c.PAGE_SIZE, this.searchTerm = "", this.tableConfigurations = {
                                tableSize: "small",
                                tableColumns: [{
                                    name: "sn",
                                    caption: "SN:",
                                    type: "number"
                                }, {
                                    name: "facilityName",
                                    caption: "Facility Name",
                                    type: "string"
                                }, {
                                    name: "facilityLevelName",
                                    caption: "Facility Level",
                                    type: "string"
                                }, {
                                    name: "regionName",
                                    caption: "Region",
                                    type: "string"
                                }, {
                                    name: "districtName",
                                    caption: "District",
                                    type: "string"
                                }, {
                                    name: "wardName",
                                    caption: "Ward",
                                    type: "string"
                                }, {
                                    name: "status",
                                    caption: "Status",
                                    type: "string"
                                }],
                                tableCaption: "Accredited Facilities",
                                showPagination: !0,
                                frontEndPagination: !1,
                                loadingMessage: "Loading data... please wait...",
                                showCustomFilter: !0,
                                actionIcons: {
                                    view: !1,
                                    edit: !1,
                                    delete: !1,
                                    more: !1
                                },
                                useFullObject: !0
                            }, this.fetchingData = !0, this.loading = !1, this.getData(), this.getTextWidth("kansel john")
                        }
                        getData() {
                            var e = this;
                            return (0, C.A)(function*() {
                                try {
                                    e.fetchingData = !0, e.facilities$ = e.httpCliet.get(`${c.c.SERVER_URL}/api/Facilities/All?pageNo=${e.pageNumber}&pageSize=${e.pageSize}&searchTerm=${e.searchTerm}`).pipe((0, y.T)(a => (e.fetchingData = !1, { ...a,
                                        data: a ? .data ? .map((i, r) => ({ ...i,
                                            sn: r + 1
                                        })),
                                        totalRecords: a.totalCount
                                    })))
                                } catch (a) {
                                    console.log("ERROR-FACILITIES:", a), e.fetchingData = !1
                                }
                            })()
                        }
                        onSearch(e) {
                            this.searchTerm = e ? .searchTerm, this.getData()
                        }
                        onPageIndexChange(e) {
                            this.pageNumber = e.pageNumber, this.getData()
                        }
                        onPageSizeChange(e) {
                            this.pageSize = e.pageSize, this.getData()
                        }
                        getTextWidth(e) {
                            const i = document.createElement("canvas").getContext("2d");
                            i.font = "16px Arial";
                            const r = i.measureText(e).width;
                            return console.log("textWidth:", r), r
                        }
                        static {
                            this.\u0275fac = function(a) {
                                return new(a || n)(t.rXU(p.Qq), t.rXU(I.xh))
                            }
                        }
                        static {
                            this.\u0275cmp = t.VBU({
                                type: n,
                                selectors: [
                                    ["app-facility"]
                                ],
                                inputs: {
                                    isleft: "isleft"
                                },
                                decls: 5,
                                vars: 7,
                                consts: [
                                    [1, "h-full", "xl:scale-75", "max-xl:scale-100", "origin-top", "mt-4"],
                                    [1, "pt-10", "mx-auto", "max-w-screen-xl", "px-4", "pb-6", "sm:px-6", "lg:px-4", "lg:pb-16", "relative"],
                                    [1, "bg-white", "p-6", "shadow-md", "!overflow-x-auto", "w-full", "overflow-y-hidden"],
                                    [3, "tableConfigurations", "moreActionButtons", "dataSource", "fetchingData", "onSearchFilter", "onPageIndexChange", "onPageSizeChange"]
                                ],
                                template: function(a, i) {
                                    1 & a && (t.j41(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "app-full-data-table", 3), t.bIt("onSearchFilter", function(s) {
                                        return i.onSearch(s)
                                    })("onPageIndexChange", function(s) {
                                        return i.onPageIndexChange(s)
                                    })("onPageSizeChange", function(s) {
                                        return i.onPageSizeChange(s)
                                    }), t.nI1(4, "async"), t.k0s()()()()), 2 & a && (t.R7$(2), t.Y8G("@fadeIn", void 0), t.R7$(1), t.Y8G("tableConfigurations", i.tableConfigurations)("moreActionButtons", i.tableConfigurations.moreActionButtons)("dataSource", t.bMT(4, 5, i.facilities$))("fetchingData", i.fetchingData))
                                },
                                dependencies: [T.H, h.Jj],
                                data: {
                                    animation: [l.qG]
                                }
                            })
                        }
                    }
                    return n
                })()
            }, {
                path: "know-your-membershipNo",
                component: E.R
            }];
            let O = (() => {
                class n {
                    static {
                        this.\u0275fac = function(a) {
                            return new(a || n)
                        }
                    }
                    static {
                        this.\u0275mod = t.$C({
                            type: n
                        })
                    }
                    static {
                        this.\u0275inj = t.G2t({
                            imports: [m.iI.forChild(L), m.iI]
                        })
                    }
                }
                return n
            })();
            var V = o(94529);
            o(11971);
            let Z = (() => {
                class n {
                    static {
                        this.\u0275fac = function(a) {
                            return new(a || n)
                        }
                    }
                    static {
                        this.\u0275mod = t.$C({
                            type: n
                        })
                    }
                    static {
                        this.\u0275inj = t.G2t({
                            imports: [h.MD, O, V.G]
                        })
                    }
                }
                return n
            })()
        }
    }
]);