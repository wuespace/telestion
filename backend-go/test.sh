#!/bin/sh

script_dir="$(dirname "$(realpath "$0")")"
backend_features_dir="$script_dir/../backend-features"

uv run --project "$backend_features_dir" "$backend_features_dir/run-tests.py" "$script_dir"
