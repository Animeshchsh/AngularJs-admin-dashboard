/*global module */
module.exports = function (grunt) {
    'use strict';

    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        concat: {
            options: {
                separator: ';'
            },
            js: {
                src: [
                    'js/helpers.js',
                    'app/app.js',
                    'app/routes.js',
                    'app/services/*.js',
                    'app/directives/*.js',
                    'app/controllers/*.js'
                ],
                dest: 'dist/js/app.concat.js'
            },
            css: {
                src: [
                    'css/style.css',
                    'css/dashboard.css'
                ],
                dest: 'dist/css/app.concat.css'
            }
        },

        uglify: {
            options: {
                mangle: {},
                compress: {}
            },
            dist: {
                files: {
                    'dist/js/app.min.js': ['dist/js/app.concat.js']
                }
            }
        },

        less: {
            // Optional: if you add .less files later
            styles: {
                files: {
                    'css/style.css': 'less/style.less'
                }
            }
        },

        watch: {
            scripts: {
                files: ['app/**/*.js', 'js/**/*.js'],
                tasks: ['concat:js'],
                options: {
                    spawn: false
                }
            },
            styles: {
                files: ['css/**/*.css'],
                tasks: ['concat:css'],
                options: {
                    spawn: false
                }
            }
        }
    });

    grunt.loadNpmTasks('grunt-contrib-concat');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-watch');

    grunt.registerTask('default', ['concat', 'uglify']);
    grunt.registerTask('dev', ['concat', 'watch']);
};


