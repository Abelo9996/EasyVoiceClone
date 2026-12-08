# Contributing to Easy Voice Clone

For bugs and feature requests, search the [issue tracker](https://github.com/Abelo9996/EasyVoiceClone/issues) first. For a bug, include your operating system, Python version, entry point, steps to reproduce, and expected and actual results. A synthetic example is enough for an argument-handling or file-path bug.

## Run the CLI checks

From the repository root, run the same command as GitHub Actions.

```sh
python3 -m unittest discover -s tests -v
```

The suite uses Python's standard library and Bash. It substitutes a local test double for the speech model and exercises the two shell entry points, including filenames with spaces and a missing reference file. It runs without downloading a model. Add a case to [the CLI tests](tests/test_cli.py) when changing those entry points.

## Check a web change

For frontend changes, build the production React app from a clean dependency install.

```sh
cd app/frontend
npm ci
npm run build
```

The [installation guide](README.md#-installation) covers starting the app for a manual check. Use synthetic inputs or a recording you have permission to use. Keep personal recordings and generated audio out of pull requests.

## Submit the change

Fork the repository, create a branch and keep the change focused. In the pull request, link the issue, describe the user-visible effect and list the checks you ran. Include the browser and steps for testing a web interface change.
