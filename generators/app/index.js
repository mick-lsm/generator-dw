"use strict";
const Generator = require("yeoman-generator");
const chalk = require("chalk");
const yosay = require("yosay");

module.exports = class extends Generator {
  prompting() {
    const prompts = [
      {
        type: "confirm",
        name: "someAnswer",
        message: "Would you like to enable this option?",
        default: true
      }
    ];

    return this.prompt([
      {
        type: "input",
        name: "name",
        message: "Component name",
        default: this.appname
      },
      {
        type: "input",
        name: "description",
        message: "Simple description"
      },
      {
        type: "input",
        name: "authorName",
        message: "Author name"
      },
      {
        type: "input",
        name: "authorURL",
        message: "Author URL"
      }
    ]).then(props => {
      // To access props later use this.props.someAnswer;
      this.props = props;
    });
  }

  writing() {
    const templateData = this.props;

    this.fs.copyTpl(
      this.templatePath("**/*"),
      this.destinationPath(),
      templateData,
      {},
      { globOptions: { dot: true } }
    );
  }

  install() {
    this.installDependencies({
      bower: false,
      npm: true
    });
  }
};
