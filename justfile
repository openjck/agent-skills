# Build the plugin as a ZIP file for installation on Claude and other platforms.

dist_dir := justfile_directory() / "dist"

[doc("List available tasks.")]
default:
    @just --list

# See bin/build-plugin for how the ZIP is built.
[doc("Build the plugin ZIP.")]
build: clean
    ./bin/build-plugin

[doc("Tag every commit where the plugin or a skill changes version.")]
tag *args:
    ./bin/tag-versions.js {{args}}

[doc("Remove build output.")]
clean:
    rm -rf {{dist_dir}}
