"use strict";

const apickliModule = require("apickli");
const { Before, Given, setDefaultTimeout } = require("@cucumber/cucumber");
const request = require('request');

setDefaultTimeout(5 * 1000000); // this is in ms

Before(function () {
  const host = process.env.HOST_URL ;
  const basePath = "v1/bankigee";
  const baseUri = `${host}${basePath}`;
  this.apickli = new apickliModule.Apickli("https", baseUri);
  this.apickli.addRequestHeader("Cache-Control", "no-cache");
});


Given(/^I configure authentication$/, function (callback) {
  let token = process.env.API_KEY;
  this.apickli.addRequestHeader("apiKey", token);
  return callback(null, token);

});
