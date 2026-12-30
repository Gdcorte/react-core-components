.PHONY: help link

help:
	@echo "make link SITE=<path>  Rebuild on change and sync into a local project"

# Usage: make link SITE=../my-project
link:
	@./scripts/link.sh "$(SITE)"
