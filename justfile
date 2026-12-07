# Build the plugin as a ZIP file for installation on Claude and other platforms.

plugin_name := "agent-skills-openjck"
dist_dir := justfile_directory() / "dist"
zip_path := dist_dir / plugin_name + ".zip"

[doc("List available tasks.")]
default:
    @just --list

# The plugin's files are first copied into a temporary staging directory, which
# mirrors the contents of the ZIP. The staging directory is removed when the
# build finishes, even if it fails or is interrupted. Only plugin files are
# copied. Development files like bin/ are left out, and claude.ai and Cowork
# won't install a plugin with a top-level bin/ directory anyway.
#
# The root plugin.json follows the open Agent Plugins standard, which tools like
# GitHub Copilot and VS Code read. Claude doesn't read it. Claude reads only
# .claude-plugin/plugin.json. So that we don't have to maintain two identical
# manifests, the build copies the root plugin.json to .claude-plugin/plugin.json
# in the staging directory. The copy keeps the $schema key, which is only meant
# for the Agent Plugins standard. That's fine, because Claude ignores $schema
# when it loads a plugin. If Claude ever starts reading the root plugin.json,
# this copy step can be removed.
[doc("Build the plugin ZIP.")]
build: clean
    #!/usr/bin/env bash
    # Use Bash's unofficial "strict mode."
    #
    # http://redsymbol.net/articles/unofficial-bash-strict-mode/
    set -o errexit
    set -o nounset
    set -o pipefail
    IFS=$'\n\t'

    staging_dir=$(mktemp -d)
    trap 'rm -rf "$staging_dir"' EXIT

    mkdir -p "$staging_dir/.claude-plugin" "{{dist_dir}}"
    cp -r plugin.json skills README.md LICENSE "$staging_dir"
    cp plugin.json "$staging_dir/.claude-plugin/plugin.json"

    cd "$staging_dir"
    zip --quiet --recurse-paths "{{zip_path}}" . --exclude '*.DS_Store' '*~'

    echo "Built {{zip_path}}"

[doc("Tag every commit where the plugin or a skill changes version.")]
tag *args:
    ./bin/tag-versions.js {{args}}

[doc("Remove build output.")]
clean:
    rm -rf {{dist_dir}}
