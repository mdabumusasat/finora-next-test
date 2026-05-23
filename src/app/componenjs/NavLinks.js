"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _link = _interopRequireDefault(require("next/link"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
// Server Component - no hooks or browser APIs
var NavLinks = function NavLinks(_ref) {
  var _ref$extraClassName = _ref.extraClassName,
    extraClassName = _ref$extraClassName === void 0 ? "" : _ref$extraClassName;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("ul", {
    className: "navigation ".concat(extraClassName)
  }, /*#__PURE__*/React.createElement("li", {
    className: "dropdown"
  }, /*#__PURE__*/React.createElement(_link.default, {
    href: "/"
  }, "Home"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/"
  }, "Home 01")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/index-2"
  }, "Home 02")))), /*#__PURE__*/React.createElement("li", {
    className: "current dropdown"
  }, /*#__PURE__*/React.createElement(_link.default, {
    href: "#"
  }, "Pages"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/page-about"
  }, "About")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/page-contact"
  }, "Contact")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/page-pricing"
  }, "Pricing")), /*#__PURE__*/React.createElement("li", {
    className: "dropdown"
  }, /*#__PURE__*/React.createElement(_link.default, {
    href: "#"
  }, "Team"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/page-team"
  }, "Team List")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/page-team-details"
  }, "Team Details")))), /*#__PURE__*/React.createElement("li", {
    className: "dropdown"
  }, /*#__PURE__*/React.createElement(_link.default, {
    href: "#"
  }, "Shop"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/shop-products"
  }, "Products")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/shop-products-sidebar"
  }, "Products with Sidebar")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/shop-product-details"
  }, "Product Details")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/shop-cart"
  }, "Cart")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/shop-checkout"
  }, "Checkout")))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/page-testimonial"
  }, "Testimonials")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/page-faq"
  }, "Faq")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/page-404"
  }, "404")))), /*#__PURE__*/React.createElement("li", {
    className: "dropdown"
  }, /*#__PURE__*/React.createElement(_link.default, {
    href: "#"
  }, "Projects"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/page-projects"
  }, "Our Projects")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/page-project-details"
  }, "Project Details")))), /*#__PURE__*/React.createElement("li", {
    className: "dropdown"
  }, /*#__PURE__*/React.createElement(_link.default, {
    href: "#"
  }, "Services"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/page-services"
  }, "Services List")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/page-service-details"
  }, "Services Details")))), /*#__PURE__*/React.createElement("li", {
    className: "dropdown"
  }, /*#__PURE__*/React.createElement(_link.default, {
    href: "#"
  }, "News"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/news-grid"
  }, "News Grid")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(_link.default, {
    href: "/news-details"
  }, "News Details"))))));
};
var _default = exports.default = NavLinks;